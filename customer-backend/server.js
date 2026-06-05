const express = require('express');
const cors = require('cors');
const { establishMongoConnection } = require('./config/database');
require('dotenv').config();

const app = express();

// Global Structural Hardened Middleware Pipelines
app.use(cors({
  origin: '*', 
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));
app.use(express.json());

// Utilize dynamic production environments ports assignment metrics
const PORT = process.env.PORT || 5001;

// Sub-Router Routing Manifest Imports
const marketRoutes = require('./routes/marketRoutes');
const logisticRoutes = require('./routes/logisticRoutes');
const socialRoutes = require('./routes/socialRoutes');

// Initialize Database Storage Connections Handshakes
establishMongoConnection();

// Mount Modular Application Routers API endpoints matching React Native queries exactly
app.use('/api/v1/market', marketRoutes);
app.use('/api/v1/logistics', logisticRoutes); 
app.use('/api/v1/social', socialRoutes);

// Global Health Check Route Validation
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ONLINE', timestamp: new Date() });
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
app.listen(PORT, () => {
  console.log('================================================================');
  console.log('WorldSurprise Unified Customer Backend API Server Activated');
  console.log(`Dual Persistence Network Brokers Online & Routing on Port ${PORT}`);
  console.log('================================================================');
});

module.exports = app;
