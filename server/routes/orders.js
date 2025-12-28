const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// POST /api/orders
router.post('/', async (req, res) => {
  try {
    const { customer, items, total } = req.body;
    if (!customer || !items || items.length === 0) {
      return res.status(400).json({ message: 'Invalid order data' });
    }
    const order = new Order({ customer, items, total });
    const saved = await order.save();
    // Optionally: notify store via webhook/email/etc
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
