// Product Routes
const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const productController = require('../controllers/productController');
const { auth } = require('../middleware/auth');
const { handleValidationErrors } = require('../middleware/validator');

// Get all products (public)
router.get('/', productController.getAllProducts);

// Get product by ID (public)
router.get('/:id', productController.getProductById);

// Create product (protected)
router.post(
  '/',
  auth,
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('category').notEmpty().withMessage('Category is required'),
    body('price').isFloat({ gt: 0 }).withMessage('Valid price is required'),
    body('condition').notEmpty().withMessage('Condition is required'),
    body('location').notEmpty().withMessage('Location is required')
  ],
  handleValidationErrors,
  productController.createProduct
);

// Update product (protected)
router.put('/:id', auth, productController.updateProduct);

// Delete product (protected)
router.delete('/:id', auth, productController.deleteProduct);

// Get user's products (protected)
router.get('/user/my-products', auth, productController.getUserProducts);

// Like/Unlike product (protected)
router.post('/:id/like', auth, productController.toggleProductLike);

module.exports = router;
