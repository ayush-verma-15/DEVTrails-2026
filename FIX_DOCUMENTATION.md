# GigShield Connection Error Fix

## ✅ What Was Fixed

### 1. **Hard-coded API URLs to Dynamic Configuration**
- **Problem**: Frontend was trying to fetch from `https://api.gigshield.dev` which doesn't exist
- **Solution**: Created `config.js` with environment-based API endpoints
  - Development: `http://localhost:8000` (for local testing)
  - Production: `https://api.gigshield.dev` (when deployed)

### 2. **Improved Error Handling & Retry Logic**
- Added `fetchWithRetry()` function with:
  - **3 automatic retries** on network failure
  - **Exponential backoff** (waits 1s, 2s, 3s between retries)
  - **5-second timeout** per request
  - User-friendly error messages

### 3. **Accurate Update Checking**
- Created `checkForUpdate()` function with:
  - **Semantic versioning** comparison (major.minor.patch)
  - Non-blocking update checks (errors don't crash the app)
  - Returns: `updateAvailable`, `version`, `requiresUpdate`, `changeLog`
  - Endpoint: `GET /v1/app/version`

### 4. **Backend Enhancements**
- Added `/v1/app/version` endpoint for version checking
- Health check endpoint available at `/health`
- Proper error responses for failed requests

## 🚀 How to Use

### Start Both Services:

```powershell
# Terminal 1: Start Frontend (port 3000)
cd frontend
python server.py

# Terminal 2: Start Backend API (port 8000)
cd backend
python main.py
```

### Access Points:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

### Configuration:
Edit `frontend/config.js` to change:
- API endpoint (DEV vs PROD)
- Timeout duration
- Max retries
- Check interval for updates

## 📁 New Files Created

1. **`frontend/config.js`** - Centralized configuration
2. **`frontend/apiUtils.js`** - Network utilities with retry logic
3. **`backend/main.py` (updated)** - Added `/v1/app/version` endpoint

## 🔧 Key Functions

### `fetchWithRetry(url, options, retries)`
Handles all network requests with automatic retries and timeout

### `checkForUpdate()`
Checks for app updates without blocking execution

### `callAPI(path, options)`
Wrapper for calling backend endpoints with full error handling

## 🎯 Status Codes

- ✅ **APPROVED** - Claim approved, payout confirmed
- ⚠️ **QUICK_VERIFY** - Quick verification challenge needed
- ❌ **DENIED** - Fraud detected, claim rejected
- 🔴 **ERROR** - Connection/network error, allow retry

