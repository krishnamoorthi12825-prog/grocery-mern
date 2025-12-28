const express = require('express');
const jwt = require('jsonwebtoken');
const Order = require('../models/Order'); // your Order model
const router = express.Router();

// POST /api/admin/login
router.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ message: 'username and password required' });
  }

  // simple demo check using .env values
  if (username === process.env.ADMIN_USER && password === process.env.ADMIN_PASS) {
    const token = jwt.sign(
      { username },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    );
    return res.json({ token, expiresIn: process.env.JWT_EXPIRES_IN || '1h' });
  }
  return res.status(401).json({ message: 'Invalid credentials' });
});

const adminAuth = require('../middleware/adminAuth');

// GET /api/admin/orders  (protected)
router.get('/orders', adminAuth, async (req, res) => {
  try {
    const orders = await Order.find({}).sort({ createdAt: -1 }).lean();
    return res.json(orders);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// optional: GET specific order
router.get('/orders/:id', adminAuth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
