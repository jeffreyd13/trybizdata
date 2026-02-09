# trybizdata - Product Requirements Document

## Original Problem Statement
Create a SaaS product named "trybizdata" - a CRM live dashboard that syncs with Google Sheets for e-commerce operations.

## Core Requirements
1. **Dashboard:** Display key business intelligence KPIs for e-commerce operations
2. **Metrics:** Total sales (€), total orders, failed orders, refunds, customer satisfaction, revenue per product, gross margin, contribution margin/order, returning vs new customers, revenue per visitor
3. **Data Source:** Generic REST API integration
4. **Authentication:** Google OAuth for login and Google Sheets sync
5. **Business Model:** 1-month free trial + €20 one-time payment
6. **Branding:** "trybizdata" name with clean white background theme
7. **Responsiveness:** Mobile-responsive dashboards and documentation

## Architecture
```
/app/
├── backend/
│   ├── server.py           # FastAPI app with all endpoints
│   ├── .env                 # MongoDB, Google OAuth credentials
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.js          # Main router
│   │   ├── pages/          # Landing, Dashboard, Docs, Subscription, etc.
│   │   └── components/     # AuthCallback, ProtectedRoute
│   ├── public/index.html
│   └── package.json
└── USER_MANUAL.md
```

## Key API Endpoints
- `/api/auth/google` - Google OAuth flow
- `/api/auth/callback` - OAuth redirect handler
- `/api/auth/user` - Get authenticated user
- `/api/dashboard-stats` - KPI metrics
- `/api/api-config` - API configuration
- `/api/subscription` - Subscription management

## What's Been Implemented
- [x] Full-stack React + FastAPI + MongoDB application
- [x] Google OAuth authentication
- [x] Dashboard with 10 KPIs
- [x] Subscription model (trial + payment)
- [x] Mobile-responsive documentation
- [x] White theme with "trybizdata" branding
- [x] Production build cache fix (December 2025)
- [x] Fixed .gitignore blocking .env files (deployment blocker)
- [x] Improved cookie handling for cross-domain compatibility
- [x] **Full mobile responsiveness** - All pages optimized for mobile devices
- [x] **Date period filter** - Year, Month, Week, Day, Custom range
- [x] **Year-over-year comparison** - Total Sales and Gross Margin show YoY changes
- [x] **Projected Sales with Progress** - Replaced Customer Satisfaction with Projected Total Sales (Year) including progress bar

## Known Limitations
- Dashboard metrics are currently MOCKED data
- Requires user to connect their own data source via API config

## Backlog
- Connect real data source (replace mocked dashboard metrics)
- Stripe payment integration for €20 one-time payment

---
*Last Updated: December 2025*
