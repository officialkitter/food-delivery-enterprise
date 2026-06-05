const express = require('express');
const router = express.Router();
const socialController = require('../controllers/socialController');

// Review posting and automated rating configuration routes
router.post('/vendors/review/submit', socialController.submitVendorReview);

module.exports = router;
