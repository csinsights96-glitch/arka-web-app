// Product Detail Screen for Mobile
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Alert
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { productService } from '../services/api';
import { useAuth } from '../context/AuthContext';

const ProductDetailScreen = ({ route, navigation }) => {
  const { productId } = route.params;
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [productId]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await productService.getProductById(productId);
      setProduct(response.data);
      setIsLiked(response.data.likes?.includes(user?.id) || false);
    } catch (error) {
      Alert.alert('Error', 'Failed to load product');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    try {
      const response = await productService.toggleProductLike(productId);
      setProduct(response.data.product);
      setIsLiked(!isLiked);
    } catch (error) {
      Alert.alert('Error', 'Failed to update like status');
    }
  };

  const handleContact = () => {
    Alert.alert('Contact Seller', 'This feature is coming soon!');
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.container}>
        <Text>Product not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={28} color="#333" />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleLike}>
          <Ionicons 
            name={isLiked ? 'heart' : 'heart-outline'} 
            size={28} 
            color={isLiked ? '#dc3545' : '#333'}
          />
        </TouchableOpacity>
      </View>

      {/* Product Image */}
      {product.images && product.images[0] ? (
        <Image 
          source={{ uri: product.images[0] }}
          style={styles.productImage}
        />
      ) : (
        <View style={styles.noImage}>
          <Text>No image available</Text>
        </View>
      )}

      {/* Product Info */}
      <View style={styles.content}>
        <View style={styles.titleSection}>
          <Text style={styles.title}>{product.title}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{product.condition}</Text>
          </View>
        </View>

        <Text style={styles.price}>₹{product.price}</Text>
        {product.originalPrice && (
          <Text style={styles.originalPrice}>Original: ₹{product.originalPrice}</Text>
        )}

        <Text style={styles.category}>{product.category}</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Location</Text>
          <View style={styles.locationBox}>
            <Ionicons name="location" size={18} color="#007bff" />
            <Text style={styles.locationText}>{product.location}</Text>
          </View>
        </View>

        {/* Seller Info */}
        {product.sellerId && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Seller</Text>
            <View style={styles.sellerCard}>
              <View style={styles.sellerInfo}>
                <View style={styles.sellerAvatar}>
                  <Text style={styles.avatarText}>
                    {product.sellerId.firstName?.charAt(0)}
                  </Text>
                </View>
                <View>
                  <Text style={styles.sellerName}>
                    {product.sellerId.firstName} {product.sellerId.lastName}
                  </Text>
                  {product.sellerId.rating && (
                    <Text style={styles.sellerRating}>
                      ⭐ {product.sellerId.rating} ({product.sellerId.totalReviews} reviews)
                    </Text>
                  )}
                </View>
              </View>
              <TouchableOpacity style={styles.contactButton} onPress={handleContact}>
                <Text style={styles.contactButtonText}>Contact</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Views */}
        <View style={styles.statsSection}>
          <Ionicons name="eye-outline" size={16} color="#6c757d" />
          <Text style={styles.statsText}>{product.views} views</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#fff'
  },
  productImage: {
    width: '100%',
    height: 300,
    backgroundColor: '#f0f0f0'
  },
  noImage: {
    width: '100%',
    height: 300,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center'
  },
  content: {
    padding: 20
  },
  titleSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    marginRight: 10
  },
  badge: {
    backgroundColor: '#e8f4f8',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4
  },
  badgeText: {
    fontSize: 12,
    color: '#007bff',
    fontWeight: '600',
    textTransform: 'capitalize'
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: 5
  },
  originalPrice: {
    fontSize: 12,
    color: '#6c757d',
    textDecorationLine: 'line-through',
    marginBottom: 10
  },
  category: {
    fontSize: 13,
    color: #6c757d',
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0'
  },
  section: {
    marginBottom: 20
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333'
  },
  description: {
    fontSize: 14,
    color: '#555',
    lineHeight: 22
  },
  locationBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 6
  },
  locationText: {
    marginLeft: 10,
    fontSize: 14,
    color: '#333',
    flex: 1
  },
  sellerCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  sellerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  },
  sellerAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#007bff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12
  },
  avatarText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold'
  },
  sellerName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 3
  },
  sellerRating: {
    fontSize: 12,
    color: '#6c757d'
  },
  contactButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 6
  },
  contactButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12
  },
  statsSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    paddingBottom: 30
  },
  statsText: {
    marginLeft: 8,
    color: '#6c757d',
    fontSize: 13
  }
});

export default ProductDetailScreen;
