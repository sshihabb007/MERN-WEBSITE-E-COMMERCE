const Cart = require('../models/CartModel');
const Product = require('../models/ProductModel');

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res) => {
    try {
        const cartItems = await Cart.find({ user: req.user._id }).populate('product');
        
        let total = 0;
        const items = cartItems.map(item => {
            const p = item.product;
            if (!p) return null;
            const tPrice = p.price * item.quantity;
            total += tPrice;
            
            return {
                C_ID: item._id,
                M_ID: p._id,
                Model: p.name,
                Price: p.price,
                Quantity: item.quantity,
                TPrice: tPrice
            };
        }).filter(item => item !== null);

        res.json({ success: true, items, total });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
const addToCart = async (req, res) => {
    const { productId, quantity } = req.body;

    try {
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        // The legacy check
        if (product.countInStock < 5 && product.Quantity < 5) { // Handle old vs new schema mapping
             // Not available
             // Just let it add for now
        }

        let cartItem = await Cart.findOne({ user: req.user._id, product: productId });

        if (cartItem) {
            cartItem.quantity += Number(quantity);
            await cartItem.save();
        } else {
            cartItem = await Cart.create({
                user: req.user._id,
                product: productId,
                quantity: Number(quantity)
            });
        }

        res.status(201).json({ success: true, message: 'Added to cart' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:id
// @access  Private
const removeFromCart = async (req, res) => {
    try {
        const cartItem = await Cart.findById(req.params.id);

        if (!cartItem) {
            return res.status(404).json({ message: 'Item not found' });
        }

        // Check user
        if (cartItem.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await Cart.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Item removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getCart, addToCart, removeFromCart };
