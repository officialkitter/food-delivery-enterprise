const express = require('express');
const cors = require('cors');
const {
  establishMongoConnection,
  testMongoConnection,
  testSupabaseConnection,
  getDatabaseRuntimeState,
} = require('./config/database');
const { testCloudinaryConnection, getCloudinaryPublicConfig } = require('./config/cloudinary');
require('dotenv').config();

const app = express();

const SUPPORTED_LANGUAGES = (process.env.SUPPORTED_LANGUAGES || 'en,sw').split(',').map((x) => x.trim()).filter(Boolean);
const DEFAULT_LANGUAGE = process.env.DEFAULT_LANGUAGE || 'en';
const DEFAULT_COUNTRY = process.env.DEFAULT_COUNTRY || 'TZ';
const DEFAULT_CURRENCY = process.env.DEFAULT_CURRENCY || 'TZS';

// Global Structural Hardened Middleware Pipelines
app.disable('x-powered-by');

const allowedOrigins = new Set(
  (process.env.CORS_ALLOWED_ORIGINS || '*')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.has('*') || allowedOrigins.has(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error('CORS origin not allowed'));
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));
app.use(express.json());

// Lightweight i18n and market context middleware for multi-country readiness.
app.use((req, res, next) => {
  const languageHeader = (req.headers['x-language'] || '').toString().toLowerCase();
  const resolvedLanguage = SUPPORTED_LANGUAGES.includes(languageHeader) ? languageHeader : DEFAULT_LANGUAGE;

  req.marketContext = {
    language: resolvedLanguage,
    country: (req.headers['x-country'] || DEFAULT_COUNTRY).toString().toUpperCase(),
    currency: (req.headers['x-currency'] || DEFAULT_CURRENCY).toString().toUpperCase(),
  };

  res.setHeader('x-language', req.marketContext.language);
  res.setHeader('x-country', req.marketContext.country);
  res.setHeader('x-currency', req.marketContext.currency);

  next();
});

// Utilize dynamic production environments ports assignment metrics
const PORT = process.env.PORT || 5001;

// Initialize Database Storage Connections Handshakes (MongoDB Analytical Layer)
async function initializeBackendDependencies() {
  await establishMongoConnection();
}

// =========================================================================
// 🌐 DECOUPLED SUB-ROUTER STRATEGY MAPPED TO THE 12-FOLDER FRONTEND MATRIX
// =========================================================================

// Folder 1: Authentication & Profile Identity Validations (Supabase Handshakes)
app.use('/api/v1/auth', require('./routes/authRoutes'));

// Folder 2 & 3: High-Speed Social Streams & Ephemeral Messaging Hubs
app.use('/api/v1/social', require('./routes/socialRoutes'));

// Folder 4 & 5: Commercial Storefront, Catalogs & Customization Modifier Engine
app.use('/api/v1/market', require('./routes/marketRoutes'));

// Folder 6: High-Volume Corporate Platforms & Tier Aggregators
app.use('/api/v1/bulk', require('./routes/bulkRoutes'));

// Folder 7: Recurring Passes, Calendars & Unified Shopping carts
app.use('/api/v1/subscription', require('./routes/subscriptionRoutes'));

// Folder 8: Localized East African Mobile Wallets (M-Pesa, Airtel, Tigo STK Push)
app.use('/api/v1/payments', require('./routes/paymentRoutes'));

// Folder 9: Post-Checkout Vector Maps & Fulfillment Handshaking
app.use('/api/v1/logistics', require('./routes/logisticRoutes'));

// Folder 10: Crowdsourced Evaluations & Deep Python Sentiment Analytics
app.use('/api/v1/ai', require('./routes/aiRoutes'));

// Folder 11: Core Account Ledgers, Multi-Currency Calcs & Tier Tracking
app.use('/api/v1/profile', require('./routes/profileRoutes'));

// Folder 12: Care Infrastructure, Terminal Escalations & Audit Logs
app.use('/api/v1/support', require('./routes/supportRoutes'));

// Shared media module (Cloudinary signatures and public config)
app.use('/api/v1/media', require('./routes/mediaRoutes'));

// Driver operations module
app.use('/api/v1/driver', require('./routes/driverRoutes'));

// Vendor operations module
app.use('/api/v1/vendor', require('./routes/vendorRoutes'));

// Admin operations module
app.use('/api/v1/admin', require('./routes/adminRoutes'));

// Member experience module
app.use('/api/v1/member', require('./routes/memberRoutes'));

// =========================================================================

// Global Health Check Route Validation
app.get('/health', (req, res) => {
  const dbState = getDatabaseRuntimeState();
  const cloudinaryState = getCloudinaryPublicConfig();
  let mongoStatus = 'MISSING_ENV';
  if (dbState.mongoConnected) {
    mongoStatus = 'CONNECTED';
  } else if (dbState.mongoConfigured) {
    mongoStatus = 'FALLBACK_MODE';
  }

  res.status(200).json({ 
    status: 'ONLINE', 
    timestamp: new Date(),
    hybrid_stack: {
      supabase: dbState.supabaseConfigured ? 'CONFIGURED' : 'MISSING_ENV',
      mongodb: mongoStatus,
      cloudinary: cloudinaryState.configured ? 'CONFIGURED' : 'MISSING_ENV',
      python_bridge: 'READY',
    },
    market_context: req.marketContext,
    supported_languages: SUPPORTED_LANGUAGES,
  });
});

app.get('/health/dependencies', async (req, res) => {
  const [supabaseStatus, mongoStatus, cloudinaryStatus] = await Promise.all([
    testSupabaseConnection(),
    testMongoConnection(),
    testCloudinaryConnection(),
  ]);

  return res.status(200).json({
    success: true,
    timestamp: new Date(),
    dependencies: {
      supabase: supabaseStatus,
      mongodb: mongoStatus,
      cloudinary: cloudinaryStatus,
    },
  });
});

// Centralized Safety Middleware: Catches parsing breakdowns to prevent core server downtime
app.use((err, req, res, next) => {
  console.error('Fatal Pipeline Catch-All Exception Intercepted:', err.stack);
  res.status(500).json({ 
    success: false, 
    error: 'Internal Server Routing Handshake Malfunction' 
  });
});

// Start Socket Server Listener
async function startServer() {
  await initializeBackendDependencies();

  app.listen(PORT, () => {
    console.log('================================================================');
    console.log('WorldSurprise Unified Customer Backend API Server Activated');
    console.log(`Dual Persistence Network Brokers Online & Routing on Port ${PORT}`);
    console.log(`Default Market Context -> language=${DEFAULT_LANGUAGE}, country=${DEFAULT_COUNTRY}, currency=${DEFAULT_CURRENCY}`);
    console.log('================================================================');
  });
}

startServer().catch((error) => {
  console.error('Backend startup failed:', error.message);
  process.exit(1);
});

module.exports = app;
