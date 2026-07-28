const express = require('express');
const { authenticateRequest, requireRoles } = require('../middleware/authz');

const router = express.Router();

router.use(authenticateRequest, requireRoles('admin'));

const users = [
  { id: 'usr-1', name: 'Amina Joseph', role: 'customer', status: 'active' },
  { id: 'usr-2', name: 'Kassim M', role: 'customer', status: 'active' },
];

const vendors = [
  { id: 'ven-1', name: 'Mamboz BBQ Kitchen', status: 'active', city: 'Dar es Salaam' },
  { id: 'ven-2', name: 'Zanzibar Spice House', status: 'active', city: 'Dar es Salaam' },
];

const drivers = [
  { id: 'drv-1', name: 'Moses T', status: 'online' },
  { id: 'drv-2', name: 'Nuru A', status: 'offline' },
];

const orders = [
  { id: 'ord-2001', status: 'PREPARING', vendor: 'Mamboz BBQ Kitchen' },
  { id: 'ord-2002', status: 'ON_THE_WAY', vendor: 'Zanzibar Spice House' },
];

router.get('/dashboard', (req, res) => {
  return res.status(200).json({
    success: true,
    data: {
      activeCustomers: users.length,
      activeVendors: vendors.filter((x) => x.status === 'active').length,
      activeDrivers: drivers.filter((x) => x.status === 'online').length,
      openOrders: orders.filter((x) => x.status !== 'DELIVERED').length,
    },
  });
});

router.get('/users', (req, res) => res.status(200).json({ success: true, data: users }));
router.get('/vendors', (req, res) => res.status(200).json({ success: true, data: vendors }));
router.get('/drivers', (req, res) => res.status(200).json({ success: true, data: drivers }));
router.get('/orders', (req, res) => res.status(200).json({ success: true, data: orders }));

router.get('/reports', (req, res) => {
  return res.status(200).json({
    success: true,
    data: [
      { id: 'rpt-1', name: 'Daily Order Volume', value: 122 },
      { id: 'rpt-2', name: 'Payment Success Rate', value: '97.8%' },
      { id: 'rpt-3', name: 'On-time Delivery', value: '93.2%' },
    ],
  });
});

module.exports = router;
