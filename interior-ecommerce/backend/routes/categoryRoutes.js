const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');

// @GET /api/categories - Get all categories with counts
router.get('/', asyncHandler(async (req, res) => {
  const categories = await Product.aggregate([
    { $group: { _id: '$category', count: { $sum: 1 }, subcategories: { $addToSet: '$subcategory' } } },
    { $sort: { count: -1 } },
  ]);
  res.json(categories);
}));

module.exports = router;
