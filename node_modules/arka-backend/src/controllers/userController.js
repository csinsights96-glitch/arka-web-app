// User Controller
const User = require('../models/User');
const Product = require('../models/Product');

// Get user profile
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update user profile
const updateUserProfile = async (req, res) => {
  try {
    const { firstName, lastName, bio, department, profileImage } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { firstName, lastName, bio, department, profileImage },
      { new: true }
    ).select('-password');

    res.json({
      message: 'Profile updated successfully',
      user
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user's listings
const getUserListings = async (req, res) => {
  try {
    const userId = req.params.id;
    const products = await Product.find({ sellerId: userId, status: 'available' }).sort({ createdAt: -1 });

    res.json({
      userId,
      totalListings: products.length,
      products
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user's purchase history
const getUserPurchaseHistory = async (req, res) => {
  try {
    const products = await Product.find({ 
      buyerId: req.user.id,
      status: 'sold'
    }).populate('sellerId', 'firstName lastName profileImage').sort({ soldAt: -1 });

    res.json({
      totalPurchases: products.length,
      purchases: products
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user's selling history
const getUserSellingHistory = async (req, res) => {
  try {
    const products = await Product.find({
      sellerId: req.user.id,
      status: 'sold'
    }).populate('buyerId', 'firstName lastName profileImage').sort({ soldAt: -1 });

    res.json({
      totalSold: products.length,
      sales: products
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getUserProfile,
  updateUserProfile,
  getUserListings,
  getUserPurchaseHistory,
  getUserSellingHistory
};
