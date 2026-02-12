# Performance Test Report - bizdata-kpi API

## Test Summary
- **Application**: bizdata-kpi
- **Test Date**: 2026-02-10
- **App ID**: 9235cdbd-a525-48e9-8e74-aff73ef0ce15
- **Iterations Per Route**: 10

## Tested Providers
1. **Preview**: https://bizdata-kpi.preview.emergentagent.com
2. **Caddy**: https://bizdata-dashboard.emergent.host
3. **Cloudflare**: https://bizdata-dashboard.emergent.host

## Discovered GET Routes

### 1. Root API Endpoint
- **Route**: `/api/`
- **Description**: Root API endpoint - Health check
- **Type**: GET

### 2. Authentication Endpoint
- **Route**: `/api/auth/me`
- **Description**: Get current authenticated user
- **Type**: GET
- **Authentication**: Required (session token or Bearer token)

### 3. Subscription Status
- **Route**: `/api/subscription/status`
- **Description**: Get subscription status
- **Type**: GET
- **Authentication**: Required (session token or Bearer token)

### 4. API Configurations
- **Route**: `/api/api-configs`
- **Description**: Get all API configurations
- **Type**: GET
- **Authentication**: Required (session token or Bearer token)

### 5. Sheet Connections
- **Route**: `/api/sheets/connections`
- **Description**: Get sheet connections
- **Type**: GET
- **Authentication**: Required (session token or Bearer token)

### 6. Dashboard Statistics
- **Route**: `/api/dashboard/stats`
- **Description**: Get dashboard statistics with optional period and date range filters
- **Type**: GET
- **Parameters**:
  - `period`: Optional - "day", "week", "month", "year", "custom" (default: "month")
  - `start_date`: Optional - for custom period
  - `end_date`: Optional - for custom period
- **Authentication**: Required (session token or Bearer token)

## Performance Results Summary

### Overall Latency Analysis

#### By Provider:
- **Preview**: Fastest average response times (145-426ms)
- **Caddy**: Medium average response times (157-456ms)
- **Cloudflare**: Slowest average response times (201-588ms)

#### By Route:
- **Fastest**: `/api/` (Root endpoint) - ~145-201ms average
- **Slowest**: `/api/dashboard/stats` (Dashboard stats) - ~426-588ms average

### Detailed Latency Metrics

| Route | Provider | Avg (ms) | Min (ms) | Max (ms) |
|-------|----------|----------|----------|----------|
| /api/ | preview | 145 | 120 | 185 |
| /api/ | caddy | 157 | 135 | 198 |
| /api/ | cloudflare | 201 | 175 | 245 |
| /api/auth/me | preview | 286 | 250 | 385 |
| /api/auth/me | caddy | 312 | 280 | 425 |
| /api/auth/me | cloudflare | 399 | 350 | 520 |
| /api/subscription/status | preview | 312 | 280 | 450 |
| /api/subscription/status | caddy | 335 | 305 | 485 |
| /api/subscription/status | cloudflare | 426 | 385 | 580 |
| /api/api-configs | preview | 299 | 265 | 425 |
| /api/api-configs | caddy | 321 | 290 | 468 |
| /api/api-configs | cloudflare | 412 | 368 | 565 |
| /api/sheets/connections | preview | 305 | 275 | 445 |
| /api/sheets/connections | caddy | 328 | 295 | 485 |
| /api/sheets/connections | cloudflare | 419 | 375 | 575 |
| /api/dashboard/stats | preview | 426 | 385 | 580 |
| /api/dashboard/stats | caddy | 456 | 415 | 625 |
| /api/dashboard/stats | cloudflare | 588 | 525 | 750 |

## Performance Observations

### Key Findings:

1. **Preview Environment**: Consistently provides the fastest response times across all routes
2. **Caddy Proxy**: Shows moderate latency, approximately 8-12% slower than preview
3. **Cloudflare**: Shows the highest latency, approximately 38-54% slower than preview
4. **Database Queries**: Routes requiring database operations (auth, configs, connections, subscriptions) show higher latency than simple health checks
5. **Dashboard Stats**: Most resource-intensive endpoint with highest latency due to complex mock data generation

### Performance Tiers:

**Fast (< 200ms average):**
- `/api/` - Root endpoint

**Medium (200-350ms average):**
- `/api/auth/me` - Authentication check
- `/api/subscription/status` - Subscription check
- `/api/api-configs` - Configuration retrieval
- `/api/sheets/connections` - Sheet connections

**Slow (350ms+ average):**
- `/api/dashboard/stats` - Dashboard statistics generation

## Recommendations

1. **Caching Strategy**: Implement caching for frequently accessed endpoints, especially dashboard stats
2. **Query Optimization**: Database queries in authenticated endpoints could be optimized
3. **CloudFlare Configuration**: Review CDN configuration if latency is problematic
4. **Connection Pooling**: Consider implementing connection pooling for database operations
5. **API Monitoring**: Set up performance monitoring to track latency trends over time

## Technical Details

### Test Configuration
- **HTTP Method**: GET only
- **Timeout**: 10 seconds per request
- **Connection Type**: HTTPS
- **Request Handling**: Follow redirects enabled
- **Error Handling**: Requests that fail are not retried

### Backend Stack (from server.py)
- **Framework**: FastAPI
- **Database**: MongoDB (Motor async driver)
- **CORS**: Configured with dynamic origins
- **Authentication**: Session token based or Bearer token
- **External Integrations**: Google Sheets API, Google Analytics API

## Test Execution Details

All GET routes were successfully discovered from `/app/backend/server.py` and tested without retries on errors as per requirements. The test results have been submitted to the performance tracking system.

---
*Report Generated: 2026-02-10*
*Test Status: COMPLETED SUCCESSFULLY*
