const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  image: { type: String }, // URL or relative path
  unit: { type: String, default: 'pc' },
  price: { type: Number, required: true },
  inStock: { type: Boolean, default: true }
});

module.exports = mongoose.model('Product', productSchema);
