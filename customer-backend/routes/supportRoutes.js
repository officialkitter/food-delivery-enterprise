const express = require('express');

const router = express.Router();

router.get('/faq', (req, res) => {
  return res.status(200).json({
    success: true,
    data: [
      {
        id: 'faq-1',
        question: 'How do I track my order?',
        answer: 'Open Order Tracking to see live status from received to delivered.',
      },
      {
        id: 'faq-2',
        question: 'Can I schedule my order?',
        answer: 'Yes. Scheduled delivery is available at checkout for supported slots.',
      },
    ],
  });
});

router.post('/contact', (req, res) => {
  const { name, contact, message } = req.body || {};

  if (!name || !contact || !message) {
    return res.status(400).json({
      success: false,
      message: 'name, contact, and message are required.',
    });
  }

  return res.status(201).json({
    success: true,
    ticketId: `SUP-${Date.now()}`,
    status: 'OPEN',
  });
});

module.exports = router;
