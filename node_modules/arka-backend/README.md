# Backend API Documentation

## Overview
RESTful API for Arka Marketplace built with Express.js and MongoDB.

## Features
- User authentication with JWT
- Product CRUD operations
- User profile management
- Search and filtering
- Transaction tracking

## Quick Start

### Installation
```bash
cd backend
npm install
```

### Configuration
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

### Running
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

API will be available at `http://localhost:5000`

## Database Models

### User
```javascript
{
  firstName: String (required),
  lastName: String (required),
  email: String (required, unique, must match @company.com),
  phoneNumber: String (required, unique),
  password: String (required, hashed),
  profileImage: String,
  bio: String,
  department: String,
  role: String (user/admin),
  isVerified: Boolean,
  rating: Number (0-5),
  totalReviews: Number,
  productsPosted: Number,
  productsSold: Number,
  productsBought: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Product
```javascript
{
  title: String (required),
  description: String (required),
  category: String (required),
  price: Number (required),
  originalPrice: Number,
  images: [String],
  sellerId: ObjectId (User reference, required),
  status: String (available/sold/inactive),
  condition: String (new/like-new/good/fair/used),
  location: String (required),
  buyerId: ObjectId (User reference),
  soldAt: Date,
  views: Number,
  likes: [ObjectId] (User references),
  createdAt: Date,
  updatedAt: Date
}
```

### Transaction
```javascript
{
  buyerId: ObjectId (User reference, required),
  sellerId: ObjectId (User reference, required),
  productId: ObjectId (Product reference, required),
  amount: Number (required),
  status: String (pending/completed/cancelled),
  paymentMethod: String (cash/online),
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

## API Endpoints

### Authentication

#### Register
```
POST /api/auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@company.com",
  "phoneNumber": "+91-9876543210",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Response (201)**
```json
{
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@company.com",
    "phoneNumber": "+91-9876543210"
  }
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john.doe@company.com",
  "password": "password123"
}
```

**Response (200)**
```json
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@company.com",
    "profileImage": "image_url"
  }
}
```

#### Get Current User
```
GET /api/auth/me
Authorization: Bearer jwt_token_here
```

**Response (200)**
```json
{
  "_id": "user_id",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@company.com",
  "phoneNumber": "+91-9876543210",
  "bio": "About me",
  "department": "Engineering",
  "rating": 4.5,
  "totalReviews": 10,
  "productsPosted": 5,
  "productsSold": 3,
  "productsBought": 2
}
```

### Products

#### Get All Products
```
GET /api/products?limit=12&page=1&category=Electronics&search=phone&condition=good&minPrice=1000&maxPrice=50000
```

**Query Parameters**
- `limit` (number) - Items per page
- `page` (number) - Page number
- `category` (string) - Product category
- `search` (string) - Search term
- `condition` (string) - Product condition
- `minPrice` (number) - Minimum price
- `maxPrice` (number) - Maximum price

**Response (200)**
```json
{
  "products": [
    {
      "_id": "product_id",
      "title": "iPhone 13 Pro",
      "price": 45000,
      "category": "Electronics",
      "condition": "like-new",
      "images": ["image_url"],
      "sellerId": {
        "_id": "user_id",
        "firstName": "John",
        "lastName": "Doe",
        "rating": 4.5
      },
      "views": 150
    }
  ],
  "pagination": {
    "total": 100,
    "page": 1,
    "pages": 9
  }
}
```

#### Get Product by ID
```
GET /api/products/:id
```

**Response (200)**
```json
{
  "_id": "product_id",
  "title": "iPhone 13 Pro",
  "description": "Great condition...",
  "price": 45000,
  "originalPrice": 65000,
  "category": "Electronics",
  "condition": "like-new",
  "location": "Building A, Floor 5",
  "images": ["image_url"],
  "sellerId": {
    "_id": "user_id",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@company.com",
    "phoneNumber": "+91-9876543210",
    "rating": 4.5
  },
  "status": "available",
  "views": 151,
  "likes": ["user_id1", "user_id2"]
}
```

#### Create Product
```
POST /api/products
Authorization: Bearer jwt_token_here
Content-Type: application/json

{
  "title": "iPhone 13 Pro",
  "description": "Like new condition, with all accessories",
  "category": "Electronics",
  "price": 45000,
  "originalPrice": 65000,
  "condition": "like-new",
  "location": "Building A, Floor 5",
  "images": ["base64_image_or_url"]
}
```

**Response (201)**
```json
{
  "message": "Product created successfully",
  "product": {
    "_id": "product_id",
    "title": "iPhone 13 Pro",
    "price": 45000,
    "sellerId": "user_id",
    "status": "available",
    "createdAt": "2024-01-01T00:00:00Z"
  }
}
```

#### Update Product
```
PUT /api/products/:id
Authorization: Bearer jwt_token_here
Content-Type: application/json

{
  "title": "iPhone 13 Pro Max",
  "price": 50000,
  "status": "sold"
}
```

**Response (200)**
```json
{
  "message": "Product updated successfully",
  "product": { ... updated product }
}
```

#### Delete Product
```
DELETE /api/products/:id
Authorization: Bearer jwt_token_here
```

**Response (200)**
```json
{
  "message": "Product deleted successfully"
}
```

#### Get User's Products
```
GET /api/products/user/my-products?status=available
Authorization: Bearer jwt_token_here
```

**Response (200)**
```json
{
  "products": [ ... array of user's products ]
}
```

#### Like/Unlike Product
```
POST /api/products/:id/like
Authorization: Bearer jwt_token_here
```

**Response (200)**
```json
{
  "message": "Product liked",
  "product": { ... updated product }
}
```

### Users

#### Get User Profile
```
GET /api/users/:userId
```

**Response (200)**
```json
{
  "_id": "user_id",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@company.com",
  "profileImage": "image_url",
  "bio": "About me",
  "department": "Engineering",
  "rating": 4.5,
  "totalReviews": 10
}
```

#### Update Profile
```
PUT /api/users/me/profile
Authorization: Bearer jwt_token_here
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "bio": "Updated bio",
  "department": "Product Engineering"
}
```

**Response (200)**
```json
{
  "message": "Profile updated successfully",
  "user": { ... updated user }
}
```

#### Get User's Listings
```
GET /api/users/:userId/listings
```

**Response (200)**
```json
{
  "userId": "user_id",
  "totalListings": 5,
  "products": [ ... array of products ]
}
```

#### Get Purchase History
```
GET /api/users/me/purchases
Authorization: Bearer jwt_token_here
```

**Response (200)**
```json
{
  "totalPurchases": 3,
  "purchases": [ ... array of purchased products ]
}
```

#### Get Selling History
```
GET /api/users/me/sales
Authorization: Bearer jwt_token_here
```

**Response (200)**
```json
{
  "totalSold": 3,
  "sales": [ ... array of sold products ]
}
```

## Error Responses

### 400 Bad Request
```json
{
  "message": "Validation error message",
  "errors": [
    {
      "field": "email",
      "message": "Valid email is required"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid email or password"
}
```

### 403 Forbidden
```json
{
  "message": "Not authorized to perform this action"
}
```

### 404 Not Found
```json
{
  "message": "Product not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Internal server error",
  "error": "Error details (development only)"
}
```

## Authentication

All protected endpoints require a JWT token in the `Authorization` header:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Validation Rules

### User Registration
- First/Last Name: Required, non-empty
- Email: Required, valid email, must match @company.com domain
- Phone: Required, valid phone number
- Password: Required, minimum 6 characters
- Confirm Password: Must match password

### Product Creation
- Title: Required, max 100 characters
- Description: Required, max 1000 characters
- Category: Required, from predefined list
- Price: Required, must be greater than 0
- Condition: Required, from predefined list
- Location: Required, non-empty

## Best Practices

1. **Error Handling**: Always check response status and handle errors
2. **Rate Limiting**: Implement rate limiting in production
3. **CORS**: Configure CORS for your domain
4. **SSL/TLS**: Use HTTPS in production
5. **Token Refresh**: Implement token refresh mechanism
6. **Input Validation**: Validate all inputs on both client and server

## Support

For issues and questions, check:
- Environment configuration
- MongoDB connection
- JWT secret validity
- Email domain settings
