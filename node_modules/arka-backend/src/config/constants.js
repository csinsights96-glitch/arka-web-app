// Application constants
module.exports = {
  JWT_EXPIRY: process.env.JWT_EXPIRY || '7d',
  EMAIL_DOMAIN: process.env.EMAIL_DOMAIN || '@company.com',
  ALLOWED_PRODUCT_CATEGORIES: [
    'Electronics',
    'Furniture',
    'Books',
    'Sports',
    'Home & Kitchen',
    'Clothing',
    'Beauty',
    'Toys',
    'Other'
  ],
  PRODUCT_STATUS: {
    AVAILABLE: 'available',
    SOLD: 'sold',
    INACTIVE: 'inactive'
  },
  USER_ROLES: {
    USER: 'user',
    ADMIN: 'admin'
  },
  TRANSACTION_STATUS: {
    PENDING: 'pending',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled'
  }
};
