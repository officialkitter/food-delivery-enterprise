const express = require('express');

const router = express.Router();

router.get('/methods', (req, res) => {
  return res.status(200).json({
    success: true,
    methods: ['CASH_ON_DELIVERY', 'MOBILE_MONEY'],
    roadmap: ['CARD_TOKENIZATION', 'WALLET'],
  });
});

router.post('/mobile-money/initiate', (req, res) => {
  const { phoneNumber, amount, provider } = req.body || {};

  if (!phoneNumber || !amount || !provider) {
    return res.status(400).json({
      success: false,
      message: 'phoneNumber, amount, and provider are required.',
    });
  }

  return res.status(200).json({
    success: true,
    status: 'PENDING_PROVIDER_CONFIRMATION',
    provider,
    reference: `MM-${Date.now()}`,
  });
});

module.exports = router;
