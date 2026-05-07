# Quick Setup Guide

## 🚀 Start Here

This is a complete **Arka Marketplace** application with Backend API, Web App, and Mobile App.

## ⚡ 5-Minute Setup

### Step 1: Install Dependencies
```bash
# From project root
npm install
npm run bootstrap
```

### Step 2: Setup Environment Files

Copy `.env.example` to each app:
```bash
cp .env.example backend/.env.local
cp web/.env.local.example web/.env.local (if exists)
cp mobile/.env.local.example mobile/.env.local (if exists)
```

### Step 3: Configure MongoDB
- Install MongoDB locally OR
- Create MongoDB Atlas account and cluster
- Update `MONGODB_URI` in `backend/.env.local`

### Step 4: Start Services (in separate terminals)

**Terminal 1 - Backend API**
```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

**Terminal 2 - Web App**
```bash
cd web
npm start
# App opens on http://localhost:3000
```

**Terminal 3 - Mobile App**
```bash
cd mobile
npm start
# Scan QR code with Expo Go app
```

## 📱 Test the Application

### Web App
1. Open http://localhost:3000
2. Click "Register"
3. Enter corporate email (e.g., name@company.com)
4. Fill in details and submit
5. Browse products or create new product

### Mobile App
1. Press `a` for Android or `i` for iOS in terminal
2. Or scan QR code with Expo Go app
3. Register and login
4. Browse products

## 🎯 Key Features to Test

1. **Authentication**
   - Register with corporate email
   - Login with credentials
   - View profile

2. **Products**
   - Browse all products
   - Search and filter
   - View product details
   - Like/unlike products

3. **Selling**
   - Post new product
   - Edit your products
   - Delete products
   - View your listings

4. **User Profile**
   - View profile info
   - Edit profile
   - See statistics

## 🔧 Customization

### Change Company Email Domain
1. Edit `backend/src/routes/authRoutes.js`
2. Change `.matches(/@company\.com$/)`
3. Update `EMAIL_DOMAIN` in `backend/.env.local`

### Change Product Categories
1. Edit `backend/src/config/constants.js`
2. Update `ALLOWED_PRODUCT_CATEGORIES` array
3. Update `web/src/pages/Home.js` categories state

### Change Styling
- **Web**: Edit `web/src/styles/global.css` and component CSS
- **Mobile**: Update color values in component StyleSheet objects

## 📚 Project Structure Overview

```
Arka Marketplace/
├── backend/          → Node.js/Express API
├── web/              → React Web App
├── mobile/           → React Native Mobile App
├── README.md         → Full documentation
├── package.json      → Root monorepo config
└── .env.example      → Environment template
```

## 🐛 Troubleshooting

### Backend not starting?
- Check MongoDB is running
- Verify MongoDB URI in `.env.local`
- Clear node_modules: `rm -rf node_modules && npm install`

### Web app not connecting?
- Check backend is running on port 5000
- Verify `REACT_APP_API_URL` in `web/.env.local`
- Clear browser cache and refresh

### Mobile app issues?
- Use your machine IP instead of localhost
- Example: `http://192.168.1.x:5000/api`
- Update `REACT_NATIVE_API_URL` in `mobile/.env.local`

## 📋 Next Steps

1. **Explore Code**
   - Backend: `backend/src/` folder
   - Web: `web/src/` folder
   - Mobile: `mobile/src/` folder

2. **Read Documentation**
   - Backend: `backend/README.md`
   - Web: `web/README.md`
   - Mobile: `mobile/README.md`

3. **Customize**
   - Change configurations
   - Add new features
   - Modify styling

4. **Deploy**
   - Backend: Heroku, AWS, DigitalOcean
   - Web: Vercel, Netlify, AWS S3
   - Mobile: App Store, Google Play

## 📖 Full Documentation

For comprehensive documentation, check:
- `README.md` - Complete project overview
- `backend/README.md` - API documentation
- `web/README.md` - Web app guide
- `mobile/README.md` - Mobile app guide

## 🎓 Learning Resources

- [Express.js Docs](https://expressjs.com)
- [React Docs](https://react.dev)
- [React Native Docs](https://reactnative.dev)
- [MongoDB Docs](https://docs.mongodb.com)
- [Expo Docs](https://docs.expo.dev)

## 💡 Pro Tips

1. **Hot Reload**: All apps support hot reload
2. **Database**: MongoDB is free with Atlas
3. **Deployment**: Use free tier services for testing
4. **Mobile Testing**: Use Expo Go app, no simulator needed
5. **API Testing**: Use Postman or curl to test endpoints

## ✅ Checklist

- [ ] Dependencies installed
- [ ] Environment files configured
- [ ] MongoDB setup complete
- [ ] Backend running (port 5000)
- [ ] Web app running (port 3000)
- [ ] Mobile app running
- [ ] Test registration and login
- [ ] Create a product
- [ ] Browse products
- [ ] Read full documentation

## 🆘 Still Stuck?

1. Check error messages in terminal
2. Verify all prerequisites installed
3. Clear cache and reinstall: `npm install -g npm@latest`
4. Check MongoDB connection string
5. Review detailed README files

---

**Everything is configured and ready to use. Just run the commands above and start building!** 🎉
