const Order = require('../models/OrderModel');
const Cart = require('../models/CartModel');

// @desc    Create new order from checkout
// @route   POST /api/orders/checkout
// @access  Private
const checkoutOrder = async (req, res) => {
  const { address, paymentType } = req.body;

  try {
    const cartItems = await Cart.find({ user: req.user._id }).populate('product');

    if (cartItems.length === 0) {
      return res.status(400).json({ message: 'Your cart is empty' });
    }

    const orderItems = cartItems.map(item => ({
      name: item.product.name,
      qty: item.quantity,
      image: item.product.image || '',
      price: item.product.price,
      product: item.product._id
    }));

    const totalPrice = orderItems.reduce((acc, item) => acc + item.price * item.qty, 0);

    const order = new Order({
      orderItems,
      user: req.user._id,
      shippingAddress: address,
      paymentMethod: paymentType,
      totalPrice,
    });

    const createdOrder = await order.save();
    
    // Clear the cart
    await Cart.deleteMany({ user: req.user._id });

    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { checkoutOrder, getMyOrders };
