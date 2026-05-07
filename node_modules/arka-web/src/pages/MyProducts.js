// My Products Page
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiEdit2, FiTrash2, FiPlus } from 'react-icons/fi';
import { productService } from '../services/api';
import { toast } from 'react-toastify';
import './Pages.css';

const MyProducts = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('available');

  useEffect(() => {
    fetchProducts();
  }, [filter]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productService.getUserProducts({ status: filter });
      setProducts(response.data.products);
    } catch (error) {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productService.deleteProduct(productId);
        toast.success('Product deleted successfully');
        fetchProducts();
      } catch (error) {
        toast.error('Failed to delete product');
      }
    }
  };

  return (
    <div className="my-products-page">
      <div className="container">
        <div className="page-header">
          <h1>My Products</h1>
          <Link to="/create-product" className="btn btn-primary">
            <FiPlus /> Post New Product
          </Link>
        </div>

        <div className="filter-tabs">
          <button
            className={`tab ${filter === 'available' ? 'active' : ''}`}
            onClick={() => setFilter('available')}
          >
            Available
          </button>
          <button
            className={`tab ${filter === 'sold' ? 'active' : ''}`}
            onClick={() => setFilter('sold')}
          >
            Sold
          </button>
          <button
            className={`tab ${filter === 'inactive' ? 'active' : ''}`}
            onClick={() => setFilter('inactive')}
          >
            Inactive
          </button>
        </div>

        {loading ? (
          <p className="text-center">Loading products...</p>
        ) : products.length > 0 ? (
          <div className="products-list">
            {products.map(product => (
              <div key={product._id} className="product-list-item">
                {product.images && product.images[0] && (
                  <img src={product.images[0]} alt={product.title} />
                )}
                <div className="product-list-info">
                  <h3>{product.title}</h3>
                  <p className="category">{product.category}</p>
                  <p className="price">₹{product.price}</p>
                  <p className="status">{product.status}</p>
                </div>
                <div className="product-actions">
                  <Link to={`/product/${product._id}`} className="btn btn-secondary">
                    View
                  </Link>
                  <button onClick={() => navigate(`/edit-product/${product._id}`)} className="icon-btn">
                    <FiEdit2 />
                  </button>
                  <button onClick={() => handleDelete(product._id)} className="icon-btn delete-btn">
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No products posted yet</p>
            <Link to="/create-product" className="btn btn-primary">
              Post Your First Product
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyProducts;
