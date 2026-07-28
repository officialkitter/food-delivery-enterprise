# Production Deployment Checklist

## 1) Secrets and Environment
- [ ] Rotate all previously exposed secrets.
- [ ] Separate `SUPABASE_ANON_KEY` (public) and `SUPABASE_SERVICE_ROLE_KEY` (backend-only).
- [ ] Set production `CORS_ALLOWED_ORIGINS` to exact domains (no wildcard).
- [ ] Configure Cloudinary production credentials.
- [ ] Configure MongoDB production database and network access restrictions.

## 2) Backend Readiness
- [ ] Run dependency checks: `npm run check:dependencies`
- [ ] Start backend: `npm start`
- [ ] Run smoke checks: `npm run check:smoke`
- [ ] Validate `/health` and `/health/dependencies` return OK modes.

## 3) Mobile/Web App Readiness
- [ ] Set app env vars from each `.env.example`.
- [ ] Validate app-to-backend API base URL values.
- [ ] Run each app locally and verify role-specific dashboard data loads.
- [ ] Ensure feature-flagged modules route to Coming Soon pages.

## 4) Security and Compliance
- [ ] Verify service-role keys are never returned via public endpoints.
- [ ] Ensure JWT/RBAC middleware is active for protected routes.
- [ ] Set `AUTH_BYPASS=false` in production.
- [ ] Set `AUTH_DEV_HEADER_ENABLED=false` in production.
- [ ] Set `AUTH_REQUIRE_VERIFIED_JWT=true` and provide `SUPABASE_JWT_SECRET`.
- [ ] Confirm rate-limiting policy is enabled for auth/payment endpoints.
- [ ] Verify logs do not leak sensitive values.

## 5) Data and Backups
- [ ] Apply DB schema migrations in production.
- [ ] Create backup schedule and restore test.
- [ ] Validate indexes for orders, payments, and assignments.

## 6) Monitoring and Operations
- [ ] Configure uptime checks.
- [ ] Configure error tracking and alert routing.
- [ ] Set dashboard for orders, payment success, SLA, support response.
- [ ] Prepare incident response and rollback runbooks.

## 7) Final Go-Live Gate
- [ ] No critical unresolved issues.
- [ ] Dependency checks pass.
- [ ] Smoke checks pass.
- [ ] Protected endpoints return 401/403 for unauthorized test calls.
- [ ] Team sign-off from Product, Engineering, and Operations.
