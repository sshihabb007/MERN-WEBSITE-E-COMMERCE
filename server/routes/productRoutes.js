const express = require('express');
const router = express.Router();
const { getProducts, getProductById, getBrands } = require('../controllers/productController');

router.route('/').get(getProducts);
router.route('/brands').get(getBrands);
router.route('/:id').get(getProductById);

module.exports = router;
