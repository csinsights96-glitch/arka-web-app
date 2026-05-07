// Product Model
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    category: {
      type: String,
      required: true,
      enum: [
        'Electronics',
        'Furniture',
        'Books',
        'Sports',
        'Home & Kitchen',
        'Clothing',
        'Beauty',
        'Toys',
        'Other'
      ]
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    originalPrice: {
      type: Number,
      default: null
    },
    images: {
      type: [String],
      default: []
    },
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    status: {
      type: String,
      enum: ['available', 'sold', 'inactive'],
      default: 'available'
    },
    condition: {
      type: String,
      enum: ['new', 'like-new', 'good', 'fair', 'used'],
      default: 'used'
    },
    location: {
      type: String,
      required: true
    },
    buyerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },
    soldAt: {
      type: Date,
      default: null
    },
    views: {
      type: Number,
      default: 0
    },
    likes: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: 'User',
      default: []
    }
  },
  { timestamps: true }
);

// Index for better search performance
productSchema.index({ title: 'text', description: 'text' });
productSchema.index({ sellerId: 1, status: 1 });
productSchema.index({ category: 1 });

module.exports = mongoose.model('Product', productSchema);
