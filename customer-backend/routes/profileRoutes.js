const express = require('express');

const router = express.Router();

router.get('/me', (req, res) => {
  return res.status(200).json({
    success: true,
    data: {
      id: 'demo-user',
      fullName: 'MVP User',
      preferredLanguage: req.headers['x-language'] || 'en',
      currency: req.headers['x-currency'] || 'TZS',
    },
  });
});

module.exports = router;
