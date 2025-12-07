const productModel = require('../models/productModel');

async function listProducts(req, res, next) {
  try {
    const { search, category, page = 1, limit = 6 } = req.query;

    const result = await productModel.getProducts({
      search: search || '',
      category: category || '',
      page: Number(page) || 1,
      limit: Number(limit) || 6
    });

    res.json(result);
  } catch (err) {
    next(err);
  }
}

async function getProduct(req, res, next) {
  try {
    const { id } = req.params;
    const product = await productModel.getProductById(id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listProducts,
  getProduct
};
