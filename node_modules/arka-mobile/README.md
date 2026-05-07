# Mobile Application Documentation

React Native mobile app for Arka Marketplace (iOS & Android).

## Quick Start

### Prerequisites
- Node.js (v16+)
- Expo CLI: `npm install -g expo-cli`
- Expo Go app on your phone (for testing)

### Installation
```bash
cd mobile
npm install
```

### Running

#### Development
```bash
npm start
```

Then:
- Press `i` to open iOS Simulator
- Press `a` to open Android Emulator
- Scan QR code with Expo Go app

#### Building

**Android APK**
```bash
expo build:android
```

**iOS**
```bash
expo build:ios
```

## Project Structure

```
src/
├── screens/
│   ├── HomeScreen.js           # Home/Products listing
│   ├── LoginScreen.js          # Login form
│   ├── RegisterScreen.js       # Registration form
│   ├── ProductDetailScreen.js  # Product details
│   ├── CreateProductScreen.js  # Create product (placeholder)
│   ├── MyProductsScreen.js     # User's products (placeholder)
│   ├── ProfileScreen.js        # User profile (placeholder)
│   ├── SearchScreen.js         # Search products (placeholder)
│   └── index.js                # Screen exports
├── components/                 # Reusable components
├── services/
│   └── api.js                  # API client
├── context/
│   └── AuthContext.js          # Authentication context
├── utils/                      # Utility functions
├── App.js                      # Main app component
└── app.json                    # Expo configuration
```

## Features

### Screens

#### Home Screen
- Featured products grid
- Category carousel
- Product cards with details
- Navigation to product details

#### Login Screen
- Email and password inputs
- Remember me option
- Link to registration
- Error handling

#### Register Screen
- Multi-field form
- Corporate email validation
- Password confirmation
- Phone number input
- Form validation

#### Product Detail Screen
- Full product image
- Product information
- Seller profile
- Contact seller button
- Like/Share buttons
- View count

#### Additional Screens (Placeholders)
- Create Product Screen
- My Products Screen
- Profile Screen
- Search Screen

## Navigation

### Tab Navigation (Authenticated Users)
- **Home**: Featured products
- **Search**: Search and filter products
- **Create Product**: Post new product
- **My Products**: Manage user's products
- **Profile**: User profile and settings

### Stack Navigation (Guests)
- **Login**: User login
- **Register**: New user registration

**Modal Navigation**
- Product Detail screen opens as modal

## Services

### API Service (services/api.js)

Axios instance with:
- AsyncStorage for token persistence
- Request interceptors (add auth token)
- Response interceptors (handle 401 errors)
- Organized endpoint methods

Same endpoints as web app.

## Context

### AuthContext
Manages authentication:
- `user`: Current user data
- `token`: JWT token
- `loading`: Loading state
- `register()`: Register new user
- `login()`: Login user
- `logout()`: Logout user
- Token persistence with AsyncStorage

**Usage:**
```jsx
import { useAuth } from '../context/AuthContext';

const MyScreen = () => {
  const { user, login, logout } = useAuth();
  // ...
};
```

## Styling

React Native native StyleSheet:
- No CSS, use StyleSheet API
- Colors defined in component styles
- Responsive layout with Flexbox
- Platform-specific styles with Platform module

**Example:**
```jsx
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  text: {
    fontSize: 16,
    color: '#333'
  }
});
```

## Environment Variables

```
REACT_NATIVE_API_URL=http://localhost:5000/api
REACT_NATIVE_APP_NAME=Arka Marketplace
```

**Note**: For device/emulator testing, use your machine's IP instead of localhost.

## Platform-Specific Considerations

### iOS
- Uses native navigation
- Supports iOS 12.4+
- Requires Apple Developer Account for App Store

### Android
- Uses native navigation
- Supports API 21+ (Android 5.0+)
- Requires Google Play Developer Account for Play Store

## Dependencies

### Navigation
- `@react-navigation/native`: Core navigation
- `@react-navigation/bottom-tabs`: Tab navigation
- `@react-navigation/stack`: Stack navigation
- `react-native-screens`: Navigation optimization
- `react-native-safe-area-context`: Safe area handling
- `react-native-gesture-handler`: Gesture handling

### Data & API
- `axios`: HTTP client
- `@react-native-async-storage/async-storage`: Local storage

### UI
- `expo-status-bar`: Status bar management
- `@expo/vector-icons`: Icon sets

## Common Tasks

### Adding New Screen
1. Create file in `src/screens/`
2. Add route in `App.js`
3. Add tab/stack screen configuration

### Making API Calls
```jsx
import { productService } from '../services/api';

const fetchProducts = async () => {
  try {
    const response = await productService.getAllProducts();
    setProducts(response.data.products);
  } catch (error) {
    Alert.alert('Error', 'Failed to fetch');
  }
};
```

### Handling Navigation
```jsx
const MyScreen = ({ navigation }) => {
  const goToDetail = (productId) => {
    navigation.navigate('ProductDetail', { productId });
  };
};
```

## Platform-Specific Assets

Place in root:
- `assets/icon.png` - App icon
- `assets/splash.png` - Splash screen

## Testing on Devices

### Real Device
1. Install Expo Go app
2. Run `npm start`
3. Scan QR code

### Simulator
- iOS Simulator (macOS only): Press `i`
- Android Emulator: Press `a`

## Building & Submitting

### Android

**Build APK**
```bash
expo build:android -t apk
```

**Submit to Google Play**
1. Create Google Play Developer account
2. Create app on Play Console
3. Upload APK/AAB
4. Complete app details and submit

### iOS

**Build for App Store**
```bash
expo build:ios
```

**Submit to App Store**
1. Create Apple Developer account
2. Create app on App Store Connect
3. Upload build using Transporter
4. Complete app details and submit

## Debugging

### Debug Mode
```bash
npm start -- --dev
```

### React Native Debugger
- Download from GitHub
- Connect your app
- Use Chrome DevTools

### Console Logs
```jsx
console.log('Debug:', variable);
console.warn('Warning:', message);
console.error('Error:', error);
```

## Performance Tips

- Use React.memo() for expensive components
- Implement FlatList for long lists
- Use pagination for large datasets
- Optimize images (convert to WebP)
- Remove unused dependencies
- Use lazy loading for images

## Common Issues

### Port Already in Use
```bash
expo start -c
```

### Token Not Persisting
- Check AsyncStorage implementation
- Verify token is being saved
- Check app permissions

### API Connection Issues
- Update API URL for device IP
- Check network connectivity
- Verify backend is running

### Build Failures
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear Expo cache: `expo start -c`
- Update Expo CLI: `expo upgrade`

## Libraries Used

- **react**: ^18.2.0
- **react-native**: 0.72.1
- **expo**: ^49.0.0
- **@react-navigation**: Navigation library
- **axios**: ^1.3.0 - HTTP client
- **react-native-toast-notifications**: Toast messages

## Code Style

- Use functional components with hooks
- Use arrow functions
- Use destructuring
- Use const/let
- Use meaningful naming

## Resources

- [React Native Docs](https://reactnative.dev)
- [Expo Docs](https://docs.expo.dev)
- [React Navigation Docs](https://reactnavigation.org)
- [Expo Build Docs](https://docs.expo.dev/build/setup/)
