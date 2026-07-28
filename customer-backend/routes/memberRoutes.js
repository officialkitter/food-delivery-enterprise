const express = require('express');
const { authenticateRequest, requireRoles, enforceIdentityParam } = require('../middleware/authz');

const router = express.Router();

router.use(authenticateRequest, requireRoles('member', 'admin'));
router.use('/:memberId', enforceIdentityParam('memberId'));

router.get('/:memberId/profile', (req, res) => {
  return res.status(200).json({
    success: true,
    data: {
      id: req.params.memberId,
      name: 'MVP Member',
      tier: 'BASIC',
      language: req.headers['x-language'] || 'en',
      market: req.headers['x-country'] || 'TZ',
    },
  });
});

router.get('/:memberId/benefits', (req, res) => {
  return res.status(200).json({
    success: true,
    data: [
      { id: 'ben-1', title: 'Priority Support', description: 'Direct support queue for account issues.' },
      { id: 'ben-2', title: 'Member Campaign Access', description: 'Early access to campaigns and promos.' },
      { id: 'ben-3', title: 'Scheduled Delivery Access', description: 'Plan orders in advance with time slots.' },
    ],
  });
});

router.get('/coming-soon', (req, res) => {
  return res.status(200).json({
    success: true,
    data: [
      { id: 'cs-1', group: 'wallet', title: 'Member Wallet', status: 'coming_soon', description: 'Stored value and quick checkout.' },
      { id: 'cs-2', group: 'subscriptions', title: 'Subscription Plans', status: 'coming_soon', description: 'Weekly and monthly recurring meal programs.' },
    ],
  });
});

module.exports = router;
