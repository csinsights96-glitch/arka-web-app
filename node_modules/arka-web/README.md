# Web Application Documentation

React-based web application for Arka Marketplace.

## Quick Start

### Installation
```bash
cd web
npm install
```

### Development
```bash
npm start
```

Opens at `http://localhost:3000`

### Production Build
```bash
npm run build
npm run serve
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.js         # Navigation bar
│   ├── Navbar.css
│   ├── Footer.js         # Footer component
│   └── Footer.css
├── pages/
│   ├── Home.js           # Home/Landing page
│   ├── Login.js          # Login form
│   ├── Register.js       # Registration form
│   ├── ProductDetail.js  # Product details page
│   ├── CreateProduct.js  # Create/Post product form
│   ├── MyProducts.js     # User's products listing
│   ├── MyProfile.js      # User profile page
│   ├── SearchResults.js  # Search results page
│   └── Pages.css         # All pages styles
├── services/
│   └── api.js            # API client and endpoints
├── context/
│   └── AuthContext.js    # Authentication context
├── styles/
│   └── global.css        # Global styles
├── App.js                # Main app component
└── index.js              # Entry point
```

## Features

### Pages

#### Home Page
- Featured products carousel
- Product categories
- Call-to-action buttons
- Product grid display

#### Authentication
- **Login**: Email and password-based login
- **Register**: Multi-step registration with corporate email validation

#### Product Management
- **Product Detail**: Full product information, seller details, contact button
- **Create Product**: Form to post new products with images
- **My Products**: List of user's products with edit/delete options
- **Search Results**: Filtered product listings with faceted search

#### User Profile
- Profile information display and editing
- Statistics (products posted, sold, bought)
- Bio and department information

## Components

### Navbar
Sticky navigation with:
- Search functionality
- User menu
- Create product button
- Login/Register/Profile links
- Mobile responsive menu

### Footer
- Company info
- Quick links
- Support section
- Legal links
- Copyright notice

## Services

### API Service (services/api.js)

Axios instance with:
- Base URL configuration
- Request interceptors (add auth token)
- Response interceptors (handle 401 errors)
- Organized endpoint methods

**Available Services:**
- `authService.register()`
- `authService.login()`
- `authService.getCurrentUser()`
- `productService.getAllProducts()`
- `productService.getProductById()`
- `productService.createProduct()`
- `productService.updateProduct()`
- `productService.deleteProduct()`
- `productService.getUserProducts()`
- `productService.toggleProductLike()`
- `userService.getUserProfile()`
- `userService.updateProfile()`
- `userService.getUserListings()`
- `userService.getPurchaseHistory()`
- `userService.getSellingHistory()`

## Context

### AuthContext
Manages authentication state:
- `user`: Current user data
- `token`: JWT token
- `loading`: Loading state
- `register()`: Register new user
- `login()`: Login user
- `logout()`: Logout user

**Usage:**
```jsx
import { useAuth } from './context/AuthContext';

const MyComponent = () => {
  const { user, login, logout } = useAuth();
  // ...
};
```

## Styling

### Global Styles (styles/global.css)
- CSS variables for colors and fonts
- Responsive grid system
- Card component styles
- Button variations
- Form element styles

### Component Styles
Each component has its own CSS file for scoped styling.

## Environment Variables

```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_APP_NAME=Arka Marketplace
```

## Responsive Design

- **Desktop**: Full layout with sidebar filters
- **Tablet**: Adjusted grid and spacing
- **Mobile**: Single column, collapsible menu

## Protected Routes

Routes requiring authentication:
- `/create-product` - Create new product
- `/my-products` - View user's products
- `/profile` - User profile page

**Route Guard:**
```jsx
<ProtectedRoute>
  <CreateProduct />
</ProtectedRoute>
```

## Common Tasks

### Adding New Page
1. Create component in `pages/`
2. Add route in `App.js`
3. Add navigation link in `Navbar.js`

### Adding New API Endpoint
1. Add method in `services/api.js`
2. Use in component via API service

### Styling Components
1. Create component
2. Create corresponding `.css` file
3. Import and use CSS classes

## Performance Tips

- Use React.memo() for expensive components
- Implement lazy loading for images
- Debounce search inputs
- Use pagination for large lists
- Cache API responses when possible

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

## Deployment

### Vercel
```bash
npm run build
# Push to GitHub and connect to Vercel
```

### Netlify
```bash
npm run build
# Upload build folder to Netlify
```

### AWS S3
```bash
npm run build
# Upload build folder to S3 bucket
# Configure CloudFront distribution
```

## Troubleshooting

### CORS Errors
- Check backend CORS configuration
- Verify API URL in .env.local

### 401 Unauthorized
- Check token in localStorage
- Verify JWT token validity
- Check token expiration

### API Connection Issues
- Verify backend is running
- Check API_URL in services/api.js
- Check network in browser DevTools

## Libraries Used

- **react**: ^18.2.0 - React library
- **react-dom**: ^18.2.0 - React DOM
- **react-router-dom**: ^6.8.0 - Client-side routing
- **axios**: ^1.3.0 - HTTP client
- **react-icons**: ^4.7.1 - Icon library
- **react-toastify**: ^9.1.1 - Toast notifications
- **react-infinite-scroll-component**: ^6.1.0 - Infinite scroll

## Code Style

- Use functional components with hooks
- Use arrow functions
- Use destructuring
- Use const/let (no var)
- Use meaningful variable names

## Testing

```bash
npm test
```

Run tests in watch mode with coverage reporting.
