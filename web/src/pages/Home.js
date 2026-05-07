// Home Page
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { productService } from '../services/api';
import { toast } from 'react-toastify';
import './Pages.css';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories] = useState([
    'Electronics', 'Furniture', 'Books', 'Sports', 
    'Home & Kitchen', 'Clothing', 'Beauty', 'Toys'
  ]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await productService.getAllProducts({ limit: 12 });
        setProducts(response.data.products);
      } catch (error) {
        toast.error('Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Welcome to Arka Marketplace</h1>
          <p>Buy and sell quality products within your corporate community</p>
          <Link to="/register" className="btn btn-primary">Get Started</Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2>Shop by Category</h2>
          <div className="categories-grid">
            {categories.map((category) => (
              <Link 
                key={category} 
                to={`/search?category=${category}`}
                className="category-card"
              >
                <div className="category-icon">📦</div>
                <h3>{category}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <div className="container">
          <h2>Featured Products</h2>
          {loading ? (
            <p className="text-center">Loading products...</p>
          ) : (
            <div className="products-grid">
              {products.length > 0 ? (
                products.map((product) => (
                  <Link 
                    key={product._id}
                    to={`/product/${product._id}`}
                    className="product-card"
                  >
                    {product.images && product.images[0] && (
                      <img src={product.images[0]} alt={product.title} />
                    )}
                    <div className="product-info">
                      <h3>{product.title}</h3>
                      <p className="price">₹{product.price}</p>
                      <p className="condition">{product.condition}</p>
                      {product.sellerId && (
                        <p className="seller">by {product.sellerId.firstName}</p>
                      )}
                    </div>
                  </Link>
                ))
              ) : (
                <p className="text-center">No products available yet</p>
              )}
            </div>
          )}
          <div className="text-center mt-4">
            <Link to="/search" className="btn btn-secondary">
              View All Products <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Sell?</h2>
          <p>Post your products for free and reach thousands of employees</p>
          <Link to="/create-product" className="btn btn-primary">Start Selling</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
