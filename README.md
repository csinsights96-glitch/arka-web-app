# Arka Marketplace - Complete Application

A full-stack application for corporate employees to buy and sell used or new products. Built with Node.js/Express backend, React web app, and React Native mobile app for iOS and Android.

## 🎯 Project Overview

**Arka Marketplace** enables corporate employees to:
- ✅ Register with corporate email and mobile number
- ✅ Post products for sale
- ✅ Browse and search for products
- ✅ Like/favorite products
- ✅ Contact sellers
- ✅ Manage their profile and listings
- ✅ Track purchase and selling history

## 📁 Project Structure

```
arka-marketplace/
├── backend/                 # Node.js/Express API Server
│   ├── src/
│   │   ├── config/         # Database & Configuration
│   │   ├── controllers/    # Business Logic
│   │   ├── models/         # MongoDB Schemas
│   │   ├── middleware/     # Auth & Validation
│   │   ├── routes/         # API Routes
│   │   └── server.js       # Main Server File
│   ├── package.json
│   └── .env.local         # Local Environment Variables
│
├── web/                     # React Web Application
│   ├── src/
│   │   ├── components/     # Reusable Components
│   │   ├── pages/          # Page Components
│   │   ├── services/       # API Client
│   │   ├── context/        # Auth Context
│   │   ├── styles/         # Global Styles
│   │   ├── App.js          # Main App Component
│   │   └── index.js        # Entry Point
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   └── .env.local
│
├── mobile/                  # React Native Mobile App
│   ├── src/
│   │   ├── screens/        # Mobile Screens
│   │   ├── components/     # Mobile Components
│   │   ├── services/       # API Client
│   │   ├── context/        # Auth Context
│   │   └── utils/          # Utilities
│   ├── App.js              # Main App Component
│   ├── app.json            # Expo Config
│   ├── package.json
│   └── .env.local
│
├── .github/
│   └── copilot-instructions.md  # Project Guidelines
├── .env.example            # Environment Variables Template
├── package.json            # Root Package (Monorepo)
└── README.md              # This File
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or Atlas)
- Expo CLI (for mobile development)

### Installation

1. **Clone or extract the project**
```bash
cd "Arka Marketplace"
```

2. **Install root dependencies**
```bash
npm install
```

3. **Install all workspace dependencies**
```bash
npm run bootstrap
```

### Configuration

1. **Copy environment variables**
```bash
cp .env.example .env.local
```

2. **Update configuration files**
   - Backend: `backend/.env.local`
   - Web: `web/.env.local`
   - Mobile: `mobile/.env.local`

3. **Setup MongoDB**
   - Install MongoDB locally or create Atlas cluster
   - Update `MONGODB_URI` in `backend/.env.local`

## 💻 Running the Application

### Backend API (Port 5000)
```bash
cd backend
npm install
npm run dev
```

The API will be available at: `http://localhost:5000`

### Web Application (Port 3000)
```bash
cd web
npm install
npm start
```

The web app will open at: `http://localhost:3000`

### Mobile Application

#### Using Expo (Recommended)
```bash
cd mobile
npm install
npm start
```

Then:
- Press `i` for iOS Simulator
- Press `a` for Android Emulator
- Scan QR code with Expo Go app on your phone

#### Android Build
```bash
expo build:android
```

#### iOS Build
```bash
expo build:ios
```

## 🔑 Key Features

### Authentication
- Corporate email validation (company.com domain)
- Phone number verification
- JWT-based authentication
- Secure password hashing with bcrypt

### Product Management
- Create/Read/Update/Delete products
- Product categorization
- Condition tracking (new, like-new, good, fair, used)
- Image uploads
- Product search and filtering

### User Profile
- Profile information management
- Bio and department tracking
- Rating and review system
- Purchase and selling history
- Product statistics

### Search & Discovery
- Full-text product search
- Filter by category, condition, price
- Product recommendations
- View count tracking

## 📱 Supported Platforms

### Web
- Desktop browsers (Chrome, Firefox, Safari, Edge)
- Tablet browsers

### Mobile
- **Android**: API 21+ (Android 5.0+)
- **iOS**: iOS 12.4+

## 🛠️ Tech Stack

### Backend
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT
- **Validation**: express-validator
- **Password Hashing**: bcryptjs
- **Security**: Helmet, CORS

### Web Frontend
- **Library**: React 18
- **Router**: React Router v6
- **HTTP Client**: Axios
- **State Management**: React Context API
- **Notifications**: React Toastify
- **Icons**: React Icons
- **Styling**: CSS3

### Mobile Frontend
- **Framework**: React Native
- **Navigation**: React Navigation
- **HTTP Client**: Axios
- **Storage**: AsyncStorage
- **Icons**: Ionicons
- **UI**: React Native Built-ins

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Product Endpoints
- `GET /api/products` - Get all products (Public)
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (Protected)
- `PUT /api/products/:id` - Update product (Protected)
- `DELETE /api/products/:id` - Delete product (Protected)
- `GET /api/products/user/my-products` - Get user's products (Protected)
- `POST /api/products/:id/like` - Like/Unlike product (Protected)

### User Endpoints
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/me/profile` - Update profile (Protected)
- `GET /api/users/:id/listings` - Get user's listings
- `GET /api/users/me/purchases` - Get purchase history (Protected)
- `GET /api/users/me/sales` - Get selling history (Protected)

## 🔐 Environment Variables

### Backend (.env.local)
```
BACKEND_PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/arka-marketplace
JWT_SECRET=your-secret-key
JWT_EXPIRY=7d
EMAIL_DOMAIN=company.com
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_S3_BUCKET=
AWS_REGION=us-east-1
```

### Web (.env.local)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_APP_NAME=Arka Marketplace
```

### Mobile (.env.local)
```
REACT_NATIVE_API_URL=http://localhost:5000/api
REACT_NATIVE_APP_NAME=Arka Marketplace
```

## 🎨 Customization Guide

### Changing Company Email Domain
1. Update `EMAIL_DOMAIN` in backend `.env.local`
2. Update validation in `backend/src/routes/authRoutes.js`

### Customizing Categories
1. Edit `backend/src/config/constants.js` - `ALLOWED_PRODUCT_CATEGORIES`
2. Update web `web/src/pages/Home.js` - `categories` state

### Styling & Branding
- **Web**: Edit `web/src/styles/global.css` and component CSS files
- **Mobile**: Modify colors and styles in component StyleSheet objects
- Update app name and logo in respective `package.json` files

### Database Schema Changes
1. Modify models in `backend/src/models/`
2. Update controllers with new fields
3. Update API routes for new endpoints

## 📦 Deployment

### Backend Deployment
1. Deploy to Heroku, AWS, or DigitalOcean
2. Set production environment variables
3. Use MongoDB Atlas for database

### Web Deployment
1. Build: `npm run build`
2. Deploy to Vercel, Netlify, or AWS S3

### Mobile Deployment
1. Build and submit to App Store (iOS)
2. Build and submit to Google Play (Android)

## 🧪 Testing

### Backend
```bash
cd backend
npm test
```

### Web
```bash
cd web
npm test
```

### Mobile
```bash
cd mobile
npm test
```

## 📋 Database Models

### User Model
- firstName, lastName
- email (unique, corporate)
- phoneNumber (unique)
- password (hashed)
- profileImage, bio, department
- role (user/admin)
- rating, totalReviews
- productsPosted, productsSold, productsBought
- timestamps

### Product Model
- title, description
- category, price, originalPrice
- condition (new, like-new, good, fair, used)
- images array
- sellerId (reference to User)
- status (available, sold, inactive)
- location
- buyerId, soldAt
- views count, likes array
- timestamps

### Transaction Model
- buyerId, sellerId, productId
- amount, status
- paymentMethod
- notes
- timestamps

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📞 Support

For issues and questions:
1. Check the documentation
2. Review existing code examples
3. Check database connection
4. Verify environment variables

## 📝 License

MIT License - See LICENSE file for details

## 🎓 Learning Resources

- [Express.js Documentation](https://expressjs.com)
- [React Documentation](https://react.dev)
- [React Native Documentation](https://reactnative.dev)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Expo Documentation](https://docs.expo.dev)

---

**Built with ❤️ for corporate communities**
