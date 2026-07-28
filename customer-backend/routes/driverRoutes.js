const express = require('express');
const { authenticateRequest, requireRoles, enforceIdentityParam } = require('../middleware/authz');

const router = express.Router();

router.use(authenticateRequest, requireRoles('driver', 'admin'));
router.use('/:driverId', enforceIdentityParam('driverId'));

const queueSeed = [
  {
    assignmentId: 'asg-1001',
    orderId: 'ord-2001',
    vendorName: 'Mamboz BBQ Kitchen',
    customerName: 'Amina J',
    distanceKm: 3.1,
    status: 'ORDER_READY',
  },
  {
    assignmentId: 'asg-1002',
    orderId: 'ord-2002',
    vendorName: 'Zanzibar Spice House',
    customerName: 'Brian K',
    distanceKm: 5.4,
    status: 'ORDER_READY',
  },
];

const assignmentState = new Map(queueSeed.map((item) => [item.assignmentId, { ...item }]));

router.get('/:driverId/queue', (req, res) => {
  const data = Array.from(assignmentState.values());
  return res.status(200).json({ success: true, driverId: req.params.driverId, data });
});

router.post('/assignments/:assignmentId/accept', (req, res) => {
  const { assignmentId } = req.params;
  const target = assignmentState.get(assignmentId);

  if (!target) {
    return res.status(404).json({ success: false, message: 'Assignment not found.' });
  }

  target.status = 'ACCEPTED_BY_DRIVER';
  assignmentState.set(assignmentId, target);
  return res.status(200).json({ success: true, data: target });
});

router.post('/assignments/:assignmentId/complete', (req, res) => {
  const { assignmentId } = req.params;
  const target = assignmentState.get(assignmentId);

  if (!target) {
    return res.status(404).json({ success: false, message: 'Assignment not found.' });
  }

  target.status = 'DELIVERED';
  assignmentState.set(assignmentId, target);
  return res.status(200).json({ success: true, data: target });
});

router.get('/:driverId/earnings', (req, res) => {
  const completedDeliveries = Array.from(assignmentState.values()).filter((item) => item.status === 'DELIVERED').length;
  const todayTotalTzs = completedDeliveries * 4500;
  const weekTotalTzs = Math.max(todayTotalTzs, 18000);

  return res.status(200).json({
    success: true,
    driverId: req.params.driverId,
    data: {
      completedDeliveries,
      todayTotalTzs,
      weekTotalTzs,
    },
  });
});

module.exports = router;
