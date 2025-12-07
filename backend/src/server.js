const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const productsRoutes = require('./routes/products');
const enquiriesRoutes = require('./routes/enquiries');
const errorHandler = require('./middleware/errorHandler');
require('./config/db'); // just to initialize connection

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// (Optional) Serve static images from /public or /db-images etc.
// Example: app.use('/images', express.static(path.join(__dirname, '../public/images')));

// Routes
app.use('/api/products', productsRoutes);
app.use('/api/enquiries', enquiriesRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running' });
});

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
