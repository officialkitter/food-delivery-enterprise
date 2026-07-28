const express = require('express');

const router = express.Router();

router.use((req, res) => {
  return res.status(200).json({
    success: true,
    feature: 'subscription-plans',
    status: 'coming_soon',
    message: 'Subscription plans are visible in the ecosystem but disabled for this launch phase.',
    flags: {
      visible: true,
      enabled: false,
    },
  });
});

module.exports = router;
