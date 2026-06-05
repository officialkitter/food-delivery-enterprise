const express = require('express');
const router = express.Router();
const { getMongoInstance } = require('../config/database');
const marketController = require('../controllers/marketController');

// High-Density Vendor Matrix Indexer
router.get('/vendors', marketController.getVendors);

// Store Specific Catalog Item Aggregator
router.get('/vendors/:vendorId/menu', marketController.getVendorCatalog);

// Real-Time Algorithmic Personalization Feed Routing
router.get('/suggestions', marketController.getAlgorithmicSuggestions);

// Real-Time Community Forums Feed Routing
router.get('/forum/messages', async (req, res) => {
  try {
    const mongoDb = getMongoInstance();
    if (!mongoDb) {
      return res.status(530).json({ success: false, message: 'MongoDB cluster offline.' });
    }
    
    const messages = await mongoDb.collection('forum_messages')
      .find({})
      .sort({ createdAt: 1 })
      .toArray();
      
    return res.status(200).json({ success: true, data: messages });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// Add New Chat Message Routing
router.post('/forum/messages/post', async (req, res) => {
  try {
    const mongoDb = getMongoInstance();
    const { senderName, senderRole, messageText, tier } = req.body;
    
    if (!messageText || messageText.trim() === '') {
      return res.status(400).json({ success: false, message: 'Message text cannot be blank.' });
    }
    if (!mongoDb) {
      return res.status(530).json({ success: false, message: 'MongoDB offline.' });
    }

    const payload = {
      senderName: senderName || 'Anonymous User',
      senderRole: senderRole || 'customer',
      messageText: messageText.trim(),
      tier: tier || 'BASIC',
      createdAt: new Date()
    };

    const outcome = await mongoDb.collection('forum_messages').insertOne(payload);
    return res.status(201).json({ success: true, messageId: outcome.insertedId });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
