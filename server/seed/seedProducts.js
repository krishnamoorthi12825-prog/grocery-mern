require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const connectDB = require('../config/db');

const products = [
  { name: 'Banana', image: '/images/banana.jpg', unit: 'kg', price: 40 },
  { name: 'Milk (1L)', image: '/images/milk.jpg', unit: 'pc', price: 35 },
  { name: 'Bread', image: '/images/bread.jpg', unit: 'pc', price: 25 }
];

const seed = async () => {
  try {
    await connectDB();
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Seeded products');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
