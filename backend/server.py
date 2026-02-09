from fastapi import FastAPI, APIRouter, HTTPException, Request, Response
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone, timedelta
import httpx
from googleapiclient.discovery import build
from google.oauth2.credentials import Credentials

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
origins = [origin.strip() for origin in os.getenv("CORS_ORIGINS", "").split(",") if origin.strip()]
# print(":white_tick: CORS Origins:", origins)
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
api_router = APIRouter(prefix="/api")

# Models
class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    user_id: str
    email: str
    name: str
    picture: Optional[str] = None
    subscription_status: str = "trial"
    trial_started_at: Optional[datetime] = None
    subscription_paid_at: Optional[datetime] = None
    created_at: datetime

class UserSession(BaseModel):
    model_config = ConfigDict(extra="ignore")
    user_id: str
    session_token: str
    expires_at: datetime
    created_at: datetime

class APIConfig(BaseModel):
    model_config = ConfigDict(extra="ignore")
    config_id: str = Field(default_factory=lambda: f"config_{uuid.uuid4().hex[:12]}")
    user_id: str
    name: str
    base_url: str
    endpoints: Dict[str, str]
    headers: Optional[Dict[str, str]] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class SheetConnection(BaseModel):
    model_config = ConfigDict(extra="ignore")
    connection_id: str = Field(default_factory=lambda: f"sheet_{uuid.uuid4().hex[:12]}")
    user_id: str
    spreadsheet_id: str
    spreadsheet_name: str
    sheet_name: str
    access_token: str
    refresh_token: str
    token_expires_at: datetime
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class SyncLog(BaseModel):
    model_config = ConfigDict(extra="ignore")
    log_id: str = Field(default_factory=lambda: f"log_{uuid.uuid4().hex[:12]}")
    user_id: str
    connection_id: str
    status: str
    records_synced: int
    error_message: Optional[str] = None
    synced_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Root endpoint
@api_router.get("/")
async def root():
    return {"message": "trybizdata API", "status": "online"}

# Helper functions
async def get_user_from_cookie(request: Request) -> Optional[Dict]:
    session_token = request.cookies.get("session_token")
    if not session_token:
        auth_header = request.headers.get("Authorization")
        if auth_header and auth_header.startswith("Bearer "):
            session_token = auth_header.split(" ")[1]
    
    if not session_token:
        return None
    
    session = await db.user_sessions.find_one({"session_token": session_token}, {"_id": 0})
    if not session:
        return None
    
    expires_at = session["expires_at"]
    if isinstance(expires_at, str):
        expires_at = datetime.fromisoformat(expires_at)
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)
    
    if expires_at < datetime.now(timezone.utc):
        await db.user_sessions.delete_one({"session_token": session_token})
        return None
    
    user = await db.users.find_one({"user_id": session["user_id"]}, {"_id": 0})
    return user

# Auth endpoints
@api_router.post("/auth/session")
async def create_session(request: Request):
    body = await request.json()
    session_id = body.get("session_id")
    
    if not session_id:
        raise HTTPException(status_code=400, detail="session_id required")
    
    async with httpx.AsyncClient() as client:
        response = await client.get(
            "https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data",
            headers={"X-Session-ID": session_id}
        )
        
        if response.status_code != 200:
            raise HTTPException(status_code=401, detail="Invalid session")
        
        data = response.json()
    
    user_id = f"user_{uuid.uuid4().hex[:12]}"
    existing_user = await db.users.find_one({"email": data["email"]}, {"_id": 0})
    
    if existing_user:
        user_id = existing_user["user_id"]
        await db.users.update_one(
            {"user_id": user_id},
            {"$set": {
                "name": data["name"],
                "picture": data.get("picture")
            }}
        )
    else:
        user_doc = {
            "user_id": user_id,
            "email": data["email"],
            "name": data["name"],
            "picture": data.get("picture"),
            "subscription_status": "trial",
            "trial_started_at": datetime.now(timezone.utc).isoformat(),
            "created_at": datetime.now(timezone.utc).isoformat()
        }
        await db.users.insert_one(user_doc)
    
    session_token = data["session_token"]
    session_doc = {
        "user_id": user_id,
        "session_token": session_token,
        "expires_at": (datetime.now(timezone.utc) + timedelta(days=7)).isoformat(),
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.user_sessions.insert_one(session_doc)
    
    user = await db.users.find_one({"user_id": user_id}, {"_id": 0})
    
    return {
        "user": user,
        "session_token": session_token
    }

@api_router.get("/auth/me")
async def get_current_user(request: Request):
    user = await get_user_from_cookie(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    return user

@api_router.post("/auth/logout")
async def logout(request: Request):
    session_token = request.cookies.get("session_token")
    if session_token:
        await db.user_sessions.delete_one({"session_token": session_token})
    return {"message": "Logged out"}

# Subscription endpoints
@api_router.get("/subscription/status")
async def get_subscription_status(request: Request):
    user = await get_user_from_cookie(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    trial_started = user.get("trial_started_at")
    if trial_started:
        if isinstance(trial_started, str):
            trial_started = datetime.fromisoformat(trial_started)
        if trial_started.tzinfo is None:
            trial_started = trial_started.replace(tzinfo=timezone.utc)
        
        days_since_trial = (datetime.now(timezone.utc) - trial_started).days
        trial_days_left = max(0, 30 - days_since_trial)
        trial_expired = days_since_trial >= 30
    else:
        trial_days_left = 30
        trial_expired = False
    
    subscription_status = user.get("subscription_status", "trial")
    
    if subscription_status == "trial" and trial_expired:
        subscription_status = "expired"
    
    return {
        "status": subscription_status,
        "trial_days_left": trial_days_left,
        "trial_expired": trial_expired,
        "payment_amount": 20.0,
        "payment_url": "https://stripe.com/payment"
    }

@api_router.post("/subscription/activate")
async def activate_subscription(request: Request):
    user = await get_user_from_cookie(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    body = await request.json()
    payment_confirmed = body.get("payment_confirmed", False)
    
    if payment_confirmed:
        await db.users.update_one(
            {"user_id": user["user_id"]},
            {"$set": {
                "subscription_status": "active",
                "subscription_paid_at": datetime.now(timezone.utc).isoformat()
            }}
        )
        return {"message": "Subscription activated", "status": "active"}
    
    raise HTTPException(status_code=400, detail="Payment not confirmed")

# API Config endpoints
class APIConfigCreate(BaseModel):
    name: str
    base_url: str
    endpoints: Dict[str, str]
    headers: Optional[Dict[str, str]] = None

@api_router.post("/api-configs")
async def create_api_config(request: Request, config_data: APIConfigCreate):
    user = await get_user_from_cookie(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    config = APIConfig(
        user_id=user["user_id"],
        name=config_data.name,
        base_url=config_data.base_url,
        endpoints=config_data.endpoints,
        headers=config_data.headers
    )
    
    doc = config.model_dump()
    doc["created_at"] = doc["created_at"].isoformat()
    
    await db.api_configs.insert_one(doc)
    return config

@api_router.get("/api-configs")
async def get_api_configs(request: Request):
    user = await get_user_from_cookie(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    configs = await db.api_configs.find({"user_id": user["user_id"]}, {"_id": 0}).to_list(100)
    for config in configs:
        if isinstance(config.get("created_at"), str):
            config["created_at"] = datetime.fromisoformat(config["created_at"])
    
    return configs

@api_router.delete("/api-configs/{config_id}")
async def delete_api_config(request: Request, config_id: str):
    user = await get_user_from_cookie(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    result = await db.api_configs.delete_one({"config_id": config_id, "user_id": user["user_id"]})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Config not found")
    
    return {"message": "Config deleted"}

# Google Sheets endpoints
@api_router.post("/sheets/connect")
async def connect_sheet(request: Request):
    user = await get_user_from_cookie(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    body = await request.json()
    
    connection_doc = {
        "connection_id": f"sheet_{uuid.uuid4().hex[:12]}",
        "user_id": user["user_id"],
        "spreadsheet_id": body["spreadsheet_id"],
        "spreadsheet_name": body["spreadsheet_name"],
        "sheet_name": body["sheet_name"],
        "access_token": body["access_token"],
        "refresh_token": body["refresh_token"],
        "token_expires_at": (datetime.now(timezone.utc) + timedelta(hours=1)).isoformat(),
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    
    await db.sheet_connections.insert_one(connection_doc)
    
    return {"connection_id": connection_doc["connection_id"]}

@api_router.get("/sheets/connections")
async def get_sheet_connections(request: Request):
    user = await get_user_from_cookie(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    connections = await db.sheet_connections.find({"user_id": user["user_id"]}, {"_id": 0, "access_token": 0, "refresh_token": 0}).to_list(100)
    
    for conn in connections:
        if isinstance(conn.get("created_at"), str):
            conn["created_at"] = datetime.fromisoformat(conn["created_at"])
        if isinstance(conn.get("token_expires_at"), str):
            conn["token_expires_at"] = datetime.fromisoformat(conn["token_expires_at"])
    
    return connections

@api_router.post("/sheets/sync/{connection_id}")
async def sync_data(request: Request, connection_id: str):
    user = await get_user_from_cookie(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    connection = await db.sheet_connections.find_one({"connection_id": connection_id, "user_id": user["user_id"]}, {"_id": 0})
    if not connection:
        raise HTTPException(status_code=404, detail="Connection not found")
    
    api_config = await db.api_configs.find_one({"user_id": user["user_id"]}, {"_id": 0})
    if not api_config:
        raise HTTPException(status_code=400, detail="API config not found")
    
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(
                f"{api_config['base_url']}{api_config['endpoints'].get('sales', '/sales')}",
                headers=api_config.get("headers", {})
            )
            data = response.json()
        
        creds = Credentials(token=connection["access_token"])
        service = build('sheets', 'v4', credentials=creds)
        
        values = [
            ["Total Sales (EUR)", "Total Orders", "Failed Orders", "Refunds", "Customer Satisfaction", "Last Updated"],
            [
                data.get("total_sales", 0),
                data.get("total_orders", 0),
                data.get("failed_orders", 0),
                data.get("refunds", 0),
                data.get("customer_satisfaction", 0),
                datetime.now(timezone.utc).isoformat()
            ]
        ]
        
        body = {"values": values}
        service.spreadsheets().values().update(
            spreadsheetId=connection["spreadsheet_id"],
            range=f"{connection['sheet_name']}!A1",
            valueInputOption="RAW",
            body=body
        ).execute()
        
        log_doc = {
            "log_id": f"log_{uuid.uuid4().hex[:12]}",
            "user_id": user["user_id"],
            "connection_id": connection_id,
            "status": "success",
            "records_synced": 1,
            "synced_at": datetime.now(timezone.utc).isoformat()
        }
        await db.sync_logs.insert_one(log_doc)
        
        return {"message": "Sync successful", "records": 1}
        
    except Exception as e:
        log_doc = {
            "log_id": f"log_{uuid.uuid4().hex[:12]}",
            "user_id": user["user_id"],
            "connection_id": connection_id,
            "status": "failed",
            "records_synced": 0,
            "error_message": str(e),
            "synced_at": datetime.now(timezone.utc).isoformat()
        }
        await db.sync_logs.insert_one(log_doc)
        
        raise HTTPException(status_code=500, detail=f"Sync failed: {str(e)}")

@api_router.get("/dashboard/stats")
async def get_dashboard_stats(request: Request, period: str = "month", start_date: Optional[str] = None, end_date: Optional[str] = None):
    user = await get_user_from_cookie(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    api_config = await db.api_configs.find_one({"user_id": user["user_id"]}, {"_id": 0})
    
    if api_config:
        try:
            async with httpx.AsyncClient() as client:
                url = f"{api_config['base_url']}{api_config['endpoints'].get('sales', '/sales')}?period={period}"
                if start_date and end_date:
                    url += f"&start_date={start_date}&end_date={end_date}"
                response = await client.get(
                    url,
                    headers=api_config.get("headers", {}),
                    timeout=10.0
                )
                return response.json()
        except:
            pass
    
    # Generate mock data based on period
    # Base values that scale based on period
    period_multipliers = {
        "day": 0.033,
        "week": 0.23,
        "month": 1,
        "year": 12,
        "custom": 1
    }
    multiplier = period_multipliers.get(period, 1)
    
    base_sales = 125430.50
    total_sales = round(base_sales * multiplier, 2)
    total_sales_prev_year = round(total_sales * 0.85, 2)  # 15% growth YoY
    
    base_orders = 1847
    total_orders = int(base_orders * multiplier)
    
    gross_margin = 42.5
    gross_margin_prev_year = 39.8  # 2.7pp improvement YoY
    
    # Projected total sales for the year
    projected_total_sales_year = round(base_sales * 12 * 1.2, 2)  # 20% growth target
    
    # Generate sales trend based on period
    sales_trend = []
    if period == "day":
        for i in range(24):
            sales_trend.append({"date": f"{i:02d}:00", "amount": int(500 + (i * 50) + (i % 3) * 100)})
    elif period == "week":
        days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
        for day in days:
            sales_trend.append({"date": day, "amount": int(15000 + (days.index(day) * 1000))})
    elif period == "month":
        for i in range(1, 8):
            sales_trend.append({"date": f"2025-01-0{i}", "amount": 12500 + (i * 500)})
    else:  # year
        months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
        for month in months:
            sales_trend.append({"date": month, "amount": int(100000 + (months.index(month) * 5000))})
    
    return {
        "total_sales": total_sales,
        "total_sales_prev_year": total_sales_prev_year,
        "total_orders": total_orders,
        "failed_orders": int(23 * multiplier),
        "refunds": int(12 * multiplier),
        "projected_total_sales_year": projected_total_sales_year,
        "revenue_per_product": 67.95,
        "gross_margin": gross_margin,
        "gross_margin_prev_year": gross_margin_prev_year,
        "contribution_margin_per_order": 28.50,
        "returning_customers": int(645 * multiplier),
        "new_customers": int(1202 * multiplier),
        "revenue_per_visitor": 15.75,
        "sales_trend": sales_trend,
        "revenue_by_product": [
            {"product": "Product A", "revenue": int(45000 * multiplier)},
            {"product": "Product B", "revenue": int(35000 * multiplier)},
            {"product": "Product C", "revenue": int(25000 * multiplier)},
            {"product": "Product D", "revenue": int(20430 * multiplier)}
        ],
        "recent_transactions": [
            {"id": "TXN001", "customer": "John Doe", "amount": 234.50, "status": "completed", "date": "2025-01-07"},
            {"id": "TXN002", "customer": "Jane Smith", "amount": 456.00, "status": "completed", "date": "2025-01-07"},
            {"id": "TXN003", "customer": "Bob Johnson", "amount": 123.75, "status": "failed", "date": "2025-01-07"},
            {"id": "TXN004", "customer": "Alice Williams", "amount": 678.90, "status": "completed", "date": "2025-01-06"},
            {"id": "TXN005", "customer": "Charlie Brown", "amount": 345.20, "status": "refunded", "date": "2025-01-06"}
        ]
    }

app.include_router(api_router)

# app.add_middleware(
#     CORSMiddleware,
#     allow_credentials=True,
#     allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
