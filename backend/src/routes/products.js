const express = require('express');
const router = express.Router();
const productsController = require('../controllers/productsController');

// GET /api/products?search=&category=&page=&limit=
router.get('/', productsController.listProducts);

// GET /api/products/:id
router.get('/:id', productsController.getProduct);

module.exports = router;
