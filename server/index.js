require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

// API routes
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Serve production build if you later build the React app
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const adminRoutes = require('./routes/admin');

app.use('/api/admin', adminRoutes);

const adminProductsRoutes = require('./routes/adminProducts');
// ...after other app.use
app.use('/api/admin/products', adminProductsRoutes);

