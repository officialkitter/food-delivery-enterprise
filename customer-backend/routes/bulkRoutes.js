const express = require('express');

const router = express.Router();

router.use((req, res) => {
  return res.status(200).json({
    success: true,
    feature: 'bulk-ordering',
    status: 'coming_soon',
    message: 'Bulk ordering and enterprise catering workflows are planned and currently disabled for MVP launch.',
    flags: {
      visible: true,
      enabled: false,
    },
  });
});

module.exports = router;
