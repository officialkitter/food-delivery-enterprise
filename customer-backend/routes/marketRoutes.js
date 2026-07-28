// routes/marketRoutes.js
const express = require('express');
const router = express.Router();
const marketController = require('../controllers/marketController');

// =========================================================================
// 🛒 FOLDER 4: COMMERCIAL STOREFRONT & DISCOVERY TRACKS
// =========================================================================

// Core marketplace feed discovery matching custom strips and seasonal banners
router.get('/home/feed', marketController.getHomeFeed);

// Unified search execution matching text filters and automated trending logs
router.get('/discovery/search', marketController.executeSearchDiscovery);

// Proximity-focused list layout tracking real-time kitchen delivery distances
router.get('/kitchens/nearby', marketController.getNearbyKitchens);

// Merchant catalog menu listing featuring categorized, sticky-scrolling sub-items
router.get('/kitchens/:vendorId/catalog', marketController.getMerchantCatalog);

// Deep product presentation rendering ingredient weights and base price tiers
router.get('/products/:productId/details', marketController.getProductDetails);

// =========================================================================
// 🎛️ FOLDER 5: CUSTOMIZATION MODIFIER MATRIX ENGINE
// =========================================================================

// Validates ingredients modifications and returns live calculation responses
router.post('/modifiers/calculate-price', marketController.computeLiveCustomizationCost);

module.exports = router;
