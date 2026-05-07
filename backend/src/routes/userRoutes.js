// User Routes
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { auth } = require('../middleware/auth');

// Get user profile (public)
router.get('/:id', userController.getUserProfile);

// Get user's listings (public)
router.get('/:id/listings', userController.getUserListings);

// Update user profile (protected)
router.put('/me/profile', auth, userController.updateUserProfile);

// Get user's purchase history (protected)
router.get('/me/purchases', auth, userController.getUserPurchaseHistory);

// Get user's selling history (protected)
router.get('/me/sales', auth, userController.getUserSellingHistory);

module.exports = router;
