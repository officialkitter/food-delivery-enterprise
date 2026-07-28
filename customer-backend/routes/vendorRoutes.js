const express = require('express');
const { authenticateRequest, requireRoles, enforceIdentityParam } = require('../middleware/authz');

const router = express.Router();

router.use(authenticateRequest, requireRoles('vendor', 'admin'));
router.use('/:vendorId', enforceIdentityParam('vendorId'));

const orderState = [
  { id: 'ord-v-1', vendor_id: 'demo-vendor', status: 'NEW', total_tzs: 18000, created_at: new Date().toISOString() },
  { id: 'ord-v-2', vendor_id: 'demo-vendor', status: 'PREPARING', total_tzs: 24000, created_at: new Date().toISOString() },
];

const menuState = [
  { id: 'm-1', vendor_id: 'demo-vendor', name_en: 'Spicy Chicken Bowl', price_tzs: 15000, is_active: true },
];

router.get('/:vendorId/orders', (req, res) => {
  const data = orderState.filter((order) => order.vendor_id === req.params.vendorId);
  return res.status(200).json({ success: true, data });
});

router.patch('/orders/:orderId/status', (req, res) => {
  const { orderId } = req.params;
  const { nextStatus } = req.body || {};

  if (!nextStatus) {
    return res.status(400).json({ success: false, message: 'nextStatus is required.' });
  }

  const target = orderState.find((order) => order.id === orderId);
  if (!target) {
    return res.status(404).json({ success: false, message: 'Order not found.' });
  }

  target.status = nextStatus;
  return res.status(200).json({ success: true, data: target });
});

router.post('/menu/add', (req, res) => {
  const {
    vendorId,
    nameEn,
    nameSw,
    descEn,
    descSw,
    priceTzs,
    imageUrl,
  } = req.body || {};

  if (!vendorId || !nameEn || !priceTzs) {
    return res.status(400).json({ success: false, message: 'vendorId, nameEn, and priceTzs are required.' });
  }

  const newItem = {
    id: `m-${Date.now()}`,
    vendor_id: vendorId,
    name_en: nameEn,
    name_sw: nameSw || nameEn,
    desc_en: descEn || '',
    desc_sw: descSw || '',
    price_tzs: Number(priceTzs),
    image_url: imageUrl || null,
    is_active: true,
  };

  menuState.push(newItem);
  return res.status(201).json({ success: true, data: newItem });
});

router.get('/:vendorId/menu', (req, res) => {
  const data = menuState.filter((item) => item.vendor_id === req.params.vendorId);
  return res.status(200).json({ success: true, data });
});

module.exports = router;
