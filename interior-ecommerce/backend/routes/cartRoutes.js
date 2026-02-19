const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { protect } = require('../middleware/authMiddleware');

// @GET /api/cart
router.get('/', protect, asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product', 'name thumbnail price stock');
  if (!cart) return res.json({ items: [], totalPrice: 0, totalItems: 0 });
  res.json({
    _id: cart._id,
    items: cart.items,
    totalPrice: cart.items.reduce((t, i) => t + i.price * i.quantity, 0),
    totalItems: cart.items.reduce((c, i) => c + i.quantity, 0),
    coupon: cart.coupon,
  });
}));

// @POST /api/cart/add
router.post('/add', protect, asyncHandler(async (req, res) => {
  const { productId, quantity = 1, color } = req.body;
  const product = await Product.findById(productId);
  if (!product) { res.status(404); throw new Error('Product not found'); }
  if (product.stock < quantity) { res.status(400); throw new Error('Insufficient stock'); }

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) cart = new Cart({ user: req.user._id, items: [] });

  const existingIndex = cart.items.findIndex(i => i.product.toString() === productId && i.color === color);
  if (existingIndex >= 0) {
    cart.items[existingIndex].quantity += quantity;
  } else {
    cart.items.push({ product: productId, quantity, color, price: product.price });
  }
  await cart.save();
  const populated = await Cart.findById(cart._id).populate('items.product', 'name thumbnail price stock');
  res.json({ message: 'Item added to cart', cart: populated });
}));

// @PUT /api/cart/update/:itemId
router.put('/update/:itemId', protect, asyncHandler(async (req, res) => {
  const { quantity } = req.body;
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) { res.status(404); throw new Error('Cart not found'); }

  const item = cart.items.id(req.params.itemId);
  if (!item) { res.status(404); throw new Error('Item not found in cart'); }

  if (quantity <= 0) {
    cart.items.pull(req.params.itemId);
  } else {
    item.quantity = quantity;
  }
  await cart.save();
  res.json({ message: 'Cart updated' });
}));

// @DELETE /api/cart/remove/:itemId
router.delete('/remove/:itemId', protect, asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) { res.status(404); throw new Error('Cart not found'); }
  cart.items.pull(req.params.itemId);
  await cart.save();
  res.json({ message: 'Item removed from cart' });
}));

// @DELETE /api/cart/clear
router.delete('/clear', protect, asyncHandler(async (req, res) => {
  await Cart.findOneAndDelete({ user: req.user._id });
  res.json({ message: 'Cart cleared' });
}));

module.exports = router;
