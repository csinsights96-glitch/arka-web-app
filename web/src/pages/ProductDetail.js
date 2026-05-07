// Product Detail Page
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiHeart, FiShare2, FiMapPin, FiUser } from 'react-icons/fi';
import { productService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import './Pages.css';

const ProductDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await productService.getProductById(id);
        setProduct(response.data);
        setIsLiked(response.data.likes?.includes(user?.id) || false);
      } catch (error) {
        toast.error('Failed to load product');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, navigate, user?.id]);

  const handleLike = async () => {
    if (!user) {
      toast.warning('Please login to like products');
      navigate('/login');
      return;
    }

    try {
      const response = await productService.toggleProductLike(id);
      setProduct(response.data.product);
      setIsLiked(!isLiked);
      toast.success(response.data.message);
    } catch (error) {
      toast.error('Failed to update like status');
    }
  };

  const handleContact = () => {
    if (!user) {
      toast.warning('Please login to contact seller');
      navigate('/login');
      return;
    }
    toast.info('Contact seller feature coming soon!');
  };

  if (loading) return <div className="container mt-4"><p>Loading product...</p></div>;
  if (!product) return <div className="container mt-4"><p>Product not found</p></div>;

  return (
    <div className="product-detail-page">
      <div className="container">
        <div className="product-detail-container">
          {/* Image Gallery */}
          <div className="product-images">
            {product.images && product.images[0] ? (
              <img src={product.images[0]} alt={product.title} className="main-image" />
            ) : (
              <div className="no-image">No image available</div>
            )}
            {product.images && product.images.length > 1 && (
              <div className="thumbnail-gallery">
                {product.images.map((img, idx) => (
                  <img key={idx} src={img} alt={`${product.title} ${idx}`} />
                ))}
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="product-details">
            <div className="product-header">
              <h1>{product.title}</h1>
              <div className="product-actions">
                <button onClick={handleLike} className={`icon-btn ${isLiked ? 'liked' : ''}`}>
                  <FiHeart fill={isLiked ? 'currentColor' : 'none'} />
                </button>
                <button onClick={() => toast.info('Share feature coming soon!')} className="icon-btn">
                  <FiShare2 />
                </button>
              </div>
            </div>

            <div className="product-meta">
              <span className={`badge ${product.condition}`}>{product.condition}</span>
              <span className="category">{product.category}</span>
            </div>

            <div className="product-price">
              <h2>₹{product.price}</h2>
              {product.originalPrice && (
                <p className="original-price">Original: ₹{product.originalPrice}</p>
              )}
            </div>

            <p className="product-description">{product.description}</p>

            {/* Location */}
            <div className="product-location">
              <FiMapPin />
              <span>{product.location}</span>
            </div>

            {/* Seller Info */}
            {product.sellerId && (
              <div className="seller-card">
                <div className="seller-info">
                  <FiUser />
                  <div>
                    <h4>{product.sellerId.firstName} {product.sellerId.lastName}</h4>
                    {product.sellerId.rating && (
                      <p className="rating">⭐ {product.sellerId.rating} ({product.sellerId.totalReviews} reviews)</p>
                    )}
                  </div>
                </div>
                <button onClick={handleContact} className="btn btn-primary">
                  Contact Seller
                </button>
              </div>
            )}

            {/* Status */}
            <div className="product-status">
              <strong>Status:</strong>
              <span className={`status ${product.status}`}>
                {product.status === 'available' ? '✓ Available' : product.status}
              </span>
            </div>

            {/* Views */}
            <div className="product-views">
              <small>👁️ {product.views} views</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
