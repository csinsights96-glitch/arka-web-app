// Home Screen for Mobile
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { productService } from '../services/api';

const HomeScreen = ({ navigation }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories] = useState([
    'Electronics', 'Furniture', 'Books', 'Sports',
    'Home & Kitchen', 'Clothing', 'Beauty', 'Toys'
  ]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productService.getAllProducts({ limit: 10 });
      setProducts(response.data.products);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderCategoryItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.categoryItem}
      onPress={() => navigation.navigate('Search', { category: item })}
    >
      <Text style={styles.categoryIcon}>📦</Text>
      <Text style={styles.categoryLabel}>{item}</Text>
    </TouchableOpacity>
  );

  const renderProductItem = ({ item }) => (
    <TouchableOpacity
      style={styles.productCard}
      onPress={() => navigation.navigate('ProductDetail', { productId: item._id })}
    >
      {item.images && item.images[0] ? (
        <Image 
          source={{ uri: item.images[0] }}
          style={styles.productImage}
        />
      ) : (
        <View style={styles.noImage}>
          <Text>No Image</Text>
        </View>
      )}
      <View style={styles.productInfo}>
        <Text style={styles.productTitle} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.productPrice}>₹{item.price}</Text>
        <Text style={styles.productCondition}>{item.condition}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Arka Marketplace</Text>
        <Text style={styles.headerSubtitle}>Buy & Sell in Your Community</Text>
      </View>

      {/* Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <FlatList
          data={categories}
          renderItem={renderCategoryItem}
          keyExtractor={(item) => item}
          scrollEnabled={false}
          numColumns={4}
          columnWrapperStyle={styles.categoryRow}
        />
      </View>

      {/* Featured Products */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Products</Text>
        {loading ? (
          <ActivityIndicator size="large" color="#007bff" />
        ) : (
          <FlatList
            data={products}
            renderItem={renderProductItem}
            keyExtractor={(item) => item._id}
            scrollEnabled={false}
            numColumns={2}
            columnWrapperStyle={styles.productRow}
          />
        )}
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
    padding: 20,
    backgroundColor: '#007bff',
    marginBottom: 20
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#e0e0e0'
  },
  section: {
    paddingHorizontal: 15,
    marginBottom: 25
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333'
  },
  categoryRow: {
    justifyContent: 'space-between',
    marginBottom: 10
  },
  categoryItem: {
    width: '23%',
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center'
  },
  categoryIcon: {
    fontSize: 24,
    marginBottom: 5
  },
  categoryLabel: {
    fontSize: 11,
    textAlign: 'center',
    color: '#333'
  },
  productRow: {
    justifyContent: 'space-between',
    marginBottom: 15
  },
  productCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#f0f0f0'
  },
  productImage: {
    width: '100%',
    height: 150,
    backgroundColor: '#f0f0f0'
  },
  noImage: {
    width: '100%',
    height: 150,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center'
  },
  productInfo: {
    padding: 10
  },
  productTitle: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 5,
    color: '#333'
  },
  productPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: 3
  },
  productCondition: {
    fontSize: 12,
    color: '#6c757d'
  }
});

export default HomeScreen;
