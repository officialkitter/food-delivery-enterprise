# Launch Today Runbook

This runbook starts all apps in the current stack for local launch validation.

## 1) Prerequisites
- Node.js LTS recommended: 22.x
- npm 10+
- Expo CLI via `npx expo`

Note:
- Current machine uses Node 23.x, which works but shows engine warnings for React Native packages.
- For cleaner stability, switch to Node 22 LTS.

## 2) Backend startup
Path: `customer-backend`

```powershell
cd f:\Projects\food-delivery-enterprise\customer-backend
npm install
npm run dev
```

Required env file:
- `customer-backend/.env`

Core checks:
- `GET http://localhost:5001/health`
- `GET http://localhost:5001/health/dependencies`

## 3) Customer app
Path: `customer-app`

```powershell
cd f:\Projects\food-delivery-enterprise\customer-app
npm install
npx expo start
```

## 4) Driver app
Path: `driver-app`

```powershell
cd f:\Projects\food-delivery-enterprise\driver-app
npm install
npx expo start
```

## 5) Vendor app
Path: `vendor-app`

```powershell
cd f:\Projects\food-delivery-enterprise\vendor-app
npm install
npx expo start
```

## 6) Admin app
Path: `admin-app`

```powershell
cd f:\Projects\food-delivery-enterprise\admin-app
npm install
npx expo start
```

## 7) Member app
Path: `member-app`

```powershell
cd f:\Projects\food-delivery-enterprise\member-app
npm install
npx expo start
```

## 8) Integrated API endpoints already wired
### Customer backend role APIs
- `GET /api/v1/driver/:driverId/queue`
- `POST /api/v1/driver/assignments/:assignmentId/accept`
- `POST /api/v1/driver/assignments/:assignmentId/complete`
- `GET /api/v1/driver/:driverId/earnings`
- `GET /api/v1/vendor/:vendorId/orders`
- `PATCH /api/v1/vendor/orders/:orderId/status`
- `POST /api/v1/vendor/menu/add`
- `GET /api/v1/vendor/:vendorId/menu`
- `GET /api/v1/admin/dashboard`
- `GET /api/v1/admin/users`
- `GET /api/v1/admin/vendors`
- `GET /api/v1/admin/drivers`
- `GET /api/v1/admin/orders`
- `GET /api/v1/admin/reports`
- `GET /api/v1/member/:memberId/profile`
- `GET /api/v1/member/:memberId/benefits`
- `GET /api/v1/member/coming-soon`
- `GET /api/v1/support/faq`
- `POST /api/v1/support/contact`
- `GET /api/v1/media/config`
- `POST /api/v1/media/upload/sign`

## 9) CORS guidance
For local development:
- `CORS_ALLOWED_ORIGINS=*`

For production:
- Set exact domains, comma-separated, for example:
  - `CORS_ALLOWED_ORIGINS=https://app.yourdomain.com,https://admin.yourdomain.com`

## 10) Security action required before production
- Rotate exposed secrets immediately.
- Use separate keys:
  - `SUPABASE_ANON_KEY` for public client usage
  - `SUPABASE_SERVICE_ROLE_KEY` for backend-only server operations
- Keep Cloudinary API secret server-only.

## 11) Known local behavior
If you run quick `node -e` test scripts that force `process.exit()`, Windows may show a libuv assertion line after output. This does not indicate API failure. Use `npm run dev` for normal server operation.
