const express = require('express');

const router = express.Router();

router.use((req, res) => {
  return res.status(200).json({
    success: true,
    feature: 'ai-recommendations',
    status: 'coming_soon',
    message: 'AI recommendations are planned and currently feature-flagged off for MVP.',
    flags: {
      visible: true,
      enabled: false,
    },
  });
});

module.exports = router;
