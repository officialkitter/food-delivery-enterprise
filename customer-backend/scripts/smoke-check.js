require('dotenv').config();

const BASE_URL = process.env.SMOKE_BASE_URL || 'http://localhost:5001';
const USE_DEV_AUTH_HEADERS = String(process.env.SMOKE_USE_DEV_AUTH_HEADERS || 'true').toLowerCase() === 'true';

const endpoints = [
  { path: '/health' },
  { path: '/health/dependencies' },
  {
    path: '/api/v1/driver/demo-driver/queue',
    headers: USE_DEV_AUTH_HEADERS ? { 'x-auth-role': 'driver', 'x-auth-user-id': 'demo-driver' } : {},
  },
  {
    path: '/api/v1/vendor/demo-vendor/orders',
    headers: USE_DEV_AUTH_HEADERS ? { 'x-auth-role': 'vendor', 'x-auth-user-id': 'demo-vendor' } : {},
  },
  {
    path: '/api/v1/admin/dashboard',
    headers: USE_DEV_AUTH_HEADERS ? { 'x-auth-role': 'admin', 'x-auth-user-id': 'demo-admin' } : {},
  },
  {
    path: '/api/v1/member/demo-member/profile',
    headers: USE_DEV_AUTH_HEADERS ? { 'x-auth-role': 'member', 'x-auth-user-id': 'demo-member' } : {},
  },
  { path: '/api/v1/support/faq' },
  { path: '/api/v1/media/config' },
];

async function run() {
  const failures = [];

  for (const endpoint of endpoints) {
    const url = `${BASE_URL}${endpoint.path}`;
    try {
      const response = await fetch(url, {
        headers: endpoint.headers || {},
      });
      const ok = response.ok;
      console.log(`${ok ? 'OK' : 'FAIL'} ${response.status} ${endpoint.path}`);
      if (!ok) {
        failures.push(`${endpoint.path} status=${response.status}`);
      }
    } catch (error) {
      console.log(`FAIL ERR ${endpoint.path} -> ${error.message}`);
      failures.push(`${endpoint.path} error=${error.message}`);
    }
  }

  if (failures.length > 0) {
    console.error('Smoke check failures:\n' + failures.join('\n'));
    process.exitCode = 1;
    return;
  }

  console.log('Smoke check passed.');
}

run();
