const express = require('express');
const router = express.Router();
const logisticController = require('../controllers/logisticController');

// Logistics Spatial Geofence Verification Handshake
router.post('/validate-bounds', logisticController.validateDeliveryBounds);

// Core Checkout Transactions and Order Lifecycles
router.post('/orders/create', logisticController.createOrder);
router.post('/orders/cancel-valuation', logisticController.calculateCancelValuation);

// Regional Mobile Money Payment Processing Rails
router.post('/payments/stk-push', logisticController.processStkPush);

module.exports = router;
