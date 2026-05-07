// Placeholder screens for other mobile screens
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const CreateProductScreen = () => (
  <View style={styles.container}>
    <Text style={styles.text}>Create Product Screen - Coming Soon</Text>
  </View>
);

const MyProductsScreen = () => (
  <View style={styles.container}>
    <Text style={styles.text}>My Products Screen - Coming Soon</Text>
  </View>
);

const ProfileScreen = () => (
  <View style={styles.container}>
    <Text style={styles.text}>Profile Screen - Coming Soon</Text>
  </View>
);

const SearchScreen = () => (
  <View style={styles.container}>
    <Text style={styles.text}>Search Screen - Coming Soon</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff'
  },
  text: {
    fontSize: 16,
    color: '#6c757d'
  }
});

export { CreateProductScreen, MyProductsScreen, ProfileScreen, SearchScreen };
