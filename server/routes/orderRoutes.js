const express = require('express');
const router = express.Router();
const { checkoutOrder, getMyOrders } = require('../controllers/orderController');
const { protect } = require('../middleware/auth');

router.route('/checkout').post(protect, checkoutOrder);
router.route('/myorders').get(protect, getMyOrders);

module.exports = router;
