// Product Controller
const Product = require('../models/Product');
const User = require('../models/User');
const { validationResult } = require('express-validator');

// Create Product
const createProduct = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, category, price, originalPrice, condition, location } = req.body;
    const images = req.body.images || [];

    const product = new Product({
      title,
      description,
      category,
      price,
      originalPrice,
      condition,
      location,
      images,
      sellerId: req.user.id
    });

    await product.save();
    await User.findByIdAndUpdate(req.user.id, { $inc: { productsPosted: 1 } });

    res.status(201).json({
      message: 'Product created successfully',
      product
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all products
const getAllProducts = async (req, res) => {
  try {
    const { category, search, condition, minPrice, maxPrice, page = 1, limit = 12 } = req.query;
    const skip = (page - 1) * limit;

    let query = { status: 'available' };

    if (category) query.category = category;
    if (condition) query.condition = condition;
    if (search) {
      query.$text = { $search: search };
    }
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }

    const products = await Product.find(query)
      .populate('sellerId', 'firstName lastName profileImage rating')
      .limit(limit)
      .skip(skip)
      .sort({ createdAt: -1 });

    const total = await Product.countDocuments(query);

    res.json({
      products,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get product by ID
const getProductById = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    ).populate('sellerId', 'firstName lastName profileImage rating email phoneNumber');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update product
const updateProduct = async (req, res) => {
  try {
    const { title, description, category, price, originalPrice, condition, location, status } = req.body;

    let product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.sellerId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this product' });
    }

    product = await Product.findByIdAndUpdate(
      req.params.id,
      { title, description, category, price, originalPrice, condition, location, status },
      { new: true }
    );

    res.json({
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete product
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.sellerId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this product' });
    }

    await Product.findByIdAndDelete(req.params.id);
    await User.findByIdAndUpdate(req.user.id, { $inc: { productsPosted: -1 } });

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user's products
const getUserProducts = async (req, res) => {
  try {
    const { status = 'available' } = req.query;
    let query = { sellerId: req.user.id };
    
    if (status) query.status = status;

    const products = await Product.find(query).sort({ createdAt: -1 });

    res.json({ products });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Like/Unlike product
const toggleProductLike = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const isLiked = product.likes.includes(req.user.id);

    if (isLiked) {
      product.likes = product.likes.filter(id => id.toString() !== req.user.id);
    } else {
      product.likes.push(req.user.id);
    }

    await product.save();

    res.json({ 
      message: isLiked ? 'Product unliked' : 'Product liked',
      product 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getUserProducts,
  toggleProductLike
};
