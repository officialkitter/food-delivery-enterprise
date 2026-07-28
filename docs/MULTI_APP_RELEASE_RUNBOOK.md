# Multi-App Release Runbook

## Services
- Backend: `customer-backend` (port 5001)
- Customer app: `customer-app`
- Driver app: `driver-app`
- Vendor app: `vendor-app`
- Admin app: `admin-app`
- Member app: `member-app`

## A) Local launch order
1. Start backend
```powershell
cd f:\Projects\food-delivery-enterprise\customer-backend
npm install
npm run dev
```

2. Verify backend health
```powershell
npm run check:dependencies
npm run check:smoke
```

3. Start apps one by one
```powershell
cd f:\Projects\food-delivery-enterprise\customer-app
npx expo start
```
```powershell
cd f:\Projects\food-delivery-enterprise\driver-app
npx expo start
```
```powershell
cd f:\Projects\food-delivery-enterprise\vendor-app
npx expo start
```
```powershell
cd f:\Projects\food-delivery-enterprise\admin-app
npx expo start
```
```powershell
cd f:\Projects\food-delivery-enterprise\member-app
npx expo start
```

## B) Build profiles (EAS)
Each new app has `eas.json` with:
- `development`
- `preview`
- `production`

Use examples:
```powershell
cd f:\Projects\food-delivery-enterprise\driver-app
npx eas build --platform android --profile preview
```
```powershell
cd f:\Projects\food-delivery-enterprise\vendor-app
npx eas build --platform android --profile production
```

## C) Required env values
Backend (`customer-backend/.env`):
- `PORT`
- `CORS_ALLOWED_ORIGINS`
- `AUTH_BYPASS`
- `AUTH_DEV_HEADER_ENABLED`
- `AUTH_REQUIRE_VERIFIED_JWT`
- `SUPABASE_JWT_SECRET`
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `MONGO_URI`
- `MONGO_DB_NAME`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

Apps (`.env` per app):
- `EXPO_PUBLIC_CUSTOMER_API_URL`
- `EXPO_PUBLIC_VENDOR_API_URL` (vendor app only)

## Auth mode guidance
- Local/dev recommended: `AUTH_BYPASS=false`, `AUTH_DEV_HEADER_ENABLED=true`.
- Smoke checks use `x-auth-role` and `x-auth-user-id` headers for protected routes.
- Production required: `AUTH_BYPASS=false`, `AUTH_DEV_HEADER_ENABLED=false`, `AUTH_REQUIRE_VERIFIED_JWT=true`, and set `SUPABASE_JWT_SECRET`.

## D) Post-deploy verification
- GET `/health`
- GET `/health/dependencies`
- GET `/api/v1/driver/demo-driver/queue`
- GET `/api/v1/vendor/demo-vendor/orders`
- GET `/api/v1/admin/dashboard`
- GET `/api/v1/member/demo-member/profile`
