// server/routes/adminProducts.js
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const adminAuth = require('../middleware/adminAuth');

// GET all products (admin)
router.get('/', adminAuth, async (req, res) => {
  try {
    const products = await Product.find({}).sort({ name: 1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create product
router.post('/', adminAuth, async (req, res) => {
  try {
    const { name, image, unit, price, inStock } = req.body;
    if (!name || price == null) {
      return res.status(400).json({ message: 'Name and price are required' });
    }
    const product = new Product({
      name,
      image: image || '/images/placeholder.png',
      unit: unit || 'pc',
      price,
      inStock: inStock === undefined ? true : !!inStock
    });
    const saved = await product.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT update product by id
router.put('/:id', adminAuth, async (req, res) => {
  try {
    const { name, image, unit, price, inStock } = req.body;
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    if (name !== undefined) product.name = name;
    if (image !== undefined) product.image = image;
    if (unit !== undefined) product.unit = unit;
    if (price !== undefined) product.price = price;
    if (inStock !== undefined) product.inStock = !!inStock;

    const updated = await product.save();
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE product by id
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted', id: deleted._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
