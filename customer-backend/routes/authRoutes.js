const express = require('express');
const router = express.Router();

function parseJwtPayload(token) {
  try {
    const parts = String(token || '').split('.');
    if (parts.length < 2) return null;
    const payload = parts[1]
      .replaceAll('-', '+')
      .replaceAll('_', '/');
    const decoded = Buffer.from(payload, 'base64').toString('utf8');
    return JSON.parse(decoded);
  } catch (error) {
    console.warn(`[Auth] Failed to parse JWT payload from provided token: ${error.message}`);
    return null;
  }
}

function isServiceRoleToken(token) {
  const payload = parseJwtPayload(token);
  return payload?.role === 'service_role';
}

// Publicly exposes only the configuration pieces safe for client runtimes
router.get('/config', (req, res) => {
  const publicAnonKey = process.env.SUPABASE_ANON_KEY;
  const unsafe = isServiceRoleToken(publicAnonKey);

  res.status(200).json({
    supabaseUrl: process.env.SUPABASE_URL,
    supabaseAnonKey: unsafe ? null : publicAnonKey,
    warning: unsafe
      ? 'SUPABASE_ANON_KEY appears to be a service-role key and is blocked from public response.'
      : null,
  });
});

module.exports = router;
