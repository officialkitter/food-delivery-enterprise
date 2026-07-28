const jwt = require('jsonwebtoken');

function parseJwtPayload(token) {
  try {
    const parts = String(token || '').split('.');
    if (parts.length < 2) return null;
    const payload = parts[1].replaceAll('-', '+').replaceAll('_', '/');
    const decoded = Buffer.from(payload, 'base64').toString('utf8');
    return JSON.parse(decoded);
  } catch {
    return null;
  }
}

function extractRole(claims) {
  if (!claims || typeof claims !== 'object') return null;
  return (
    claims.role ||
    claims.user_role ||
    claims.app_metadata?.role ||
    claims.user_metadata?.role ||
    null
  );
}

function unauthorized(res, error, message) {
  return res.status(401).json({
    success: false,
    error,
    message,
  });
}

function getBypassMode() {
  const explicitBypass = String(process.env.AUTH_BYPASS || '').toLowerCase() === 'true';
  const allowDevHeaderAuth =
    String(process.env.AUTH_DEV_HEADER_ENABLED || 'true').toLowerCase() === 'true' &&
    String(process.env.NODE_ENV || 'development').toLowerCase() !== 'production';

  return {
    explicitBypass,
    bypassEnabled: explicitBypass || allowDevHeaderAuth,
  };
}

function applyHeaderAuthIfAvailable(req, explicitBypass) {
  const role = (req.headers['x-auth-role'] || '').toString().trim();
  const userId = (req.headers['x-auth-user-id'] || '').toString().trim();

  if (!role || !userId) {
    return false;
  }

  req.auth = {
    userId,
    role,
    claims: {
      sub: userId,
      role,
    },
    verified: false,
    mode: explicitBypass ? 'bypass' : 'dev-header',
  };

  return true;
}

function resolveClaimsFromToken(token, res) {
  const jwtSecret = process.env.SUPABASE_JWT_SECRET;
  const requireVerified = String(process.env.AUTH_REQUIRE_VERIFIED_JWT || 'true').toLowerCase() === 'true';

  if (jwtSecret) {
    try {
      const claims = jwt.verify(token, jwtSecret, { algorithms: ['HS256'] });
      return { claims, verified: true };
    } catch {
      return { errorResponse: unauthorized(res, 'INVALID_TOKEN', 'JWT verification failed.') };
    }
  }

  const claims = parseJwtPayload(token);
  if (!claims) {
    return { errorResponse: unauthorized(res, 'INVALID_TOKEN', 'Unable to parse JWT payload.') };
  }

  if (requireVerified) {
    return {
      errorResponse: unauthorized(
        res,
        'JWT_SECRET_MISSING',
        'SUPABASE_JWT_SECRET is required when AUTH_REQUIRE_VERIFIED_JWT=true.'
      ),
    };
  }

  return { claims, verified: false };
}

function assignAuthFromClaims(req, claims, verified) {
  const role = extractRole(claims);
  const userId = claims.sub || claims.user_id || claims.id;

  if (!role || !userId) {
    return false;
  }

  req.auth = {
    userId: String(userId),
    role: String(role),
    claims,
    verified,
    mode: verified ? 'verified' : 'decoded',
  };

  return true;
}

function authenticateRequest(req, res, next) {
  const { explicitBypass, bypassEnabled } = getBypassMode();

  if (bypassEnabled && applyHeaderAuthIfAvailable(req, explicitBypass)) {
    return next();
  }

  const authHeader = req.headers.authorization || '';
  const [scheme, token] = authHeader.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return unauthorized(res, 'UNAUTHORIZED', 'Missing Bearer token.');
  }

  const tokenResolution = resolveClaimsFromToken(token, res);
  if (tokenResolution.errorResponse) {
    return tokenResolution.errorResponse;
  }

  if (!assignAuthFromClaims(req, tokenResolution.claims, tokenResolution.verified)) {
    return unauthorized(res, 'INVALID_CLAIMS', 'Token is missing role or subject claims.');
  }

  return next();
}

function requireRoles(...roles) {
  const allowed = new Set(roles.map((role) => String(role).toLowerCase()));

  return (req, res, next) => {
    const actualRole = (req.auth?.role || '').toLowerCase();

    if (!actualRole) {
      return res.status(401).json({
        success: false,
        error: 'UNAUTHORIZED',
        message: 'Authenticated role is missing.',
      });
    }

    if (!allowed.has(actualRole)) {
      return res.status(403).json({
        success: false,
        error: 'FORBIDDEN',
        message: `Role ${req.auth.role} does not have access to this resource.`,
      });
    }

    return next();
  };
}

function enforceIdentityParam(paramName) {
  return (req, res, next) => {
    const currentRole = (req.auth?.role || '').toLowerCase();

    if (currentRole === 'admin') {
      return next();
    }

    const expected = String(req.auth?.userId || '');
    const actual = String(req.params?.[paramName] || '');

    if (!expected || !actual || expected !== actual) {
      return res.status(403).json({
        success: false,
        error: 'IDENTITY_MISMATCH',
        message: `Authenticated identity does not match route parameter ${paramName}.`,
      });
    }

    return next();
  };
}

module.exports = {
  authenticateRequest,
  requireRoles,
  enforceIdentityParam,
};
