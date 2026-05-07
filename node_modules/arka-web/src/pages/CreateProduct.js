// Create Product Page
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { productService } from '../services/api';
import { toast } from 'react-toastify';
import './Pages.css';

const CreateProduct = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Electronics',
    price: '',
    originalPrice: '',
    condition: 'used',
    location: '',
    images: []
  });
  const [loading, setLoading] = useState(false);

  const categories = [
    'Electronics', 'Furniture', 'Books', 'Sports', 
    'Home & Kitchen', 'Clothing', 'Beauty', 'Toys', 'Other'
  ];

  const conditions = ['new', 'like-new', 'good', 'fair', 'used'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const files = e.target.files;
    // In production, convert images to base64 or upload to S3
    const imageArray = Array.from(files).map(file => URL.createObjectURL(file));
    setFormData(prev => ({ ...prev, images: imageArray }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await productService.createProduct(formData);
      toast.success('Product created successfully!');
      navigate('/my-products');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-product-page">
      <div className="container">
        <h1>Post a New Product</h1>

        <form onSubmit={handleSubmit} className="product-form">
          <div className="form-section">
            <h2>Product Details</h2>

            <div className="form-group">
              <label>Product Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="iPhone 13 Pro Max"
                maxLength={100}
                required
              />
              <small>{formData.title.length}/100 characters</small>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Category *</label>
                <select name="category" value={formData.category} onChange={handleChange}>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Condition *</label>
                <select name="condition" value={formData.condition} onChange={handleChange}>
                  {conditions.map(cond => (
                    <option key={cond} value={cond}>
                      {cond.charAt(0).toUpperCase() + cond.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your product in detail..."
                rows="5"
                maxLength={1000}
                required
              />
              <small>{formData.description.length}/1000 characters</small>
            </div>
          </div>

          <div className="form-section">
            <h2>Pricing & Location</h2>

            <div className="form-row">
              <div className="form-group">
                <label>Selling Price (₹) *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="5000"
                  min="0"
                  step="100"
                  required
                />
              </div>

              <div className="form-group">
                <label>Original Price (₹)</label>
                <input
                  type="number"
                  name="originalPrice"
                  value={formData.originalPrice}
                  onChange={handleChange}
                  placeholder="8000"
                  min="0"
                  step="100"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Location *</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Building A, Floor 5"
                required
              />
            </div>
          </div>

          <div className="form-section">
            <h2>Photos</h2>
            <div className="form-group">
              <label>Upload Product Images</label>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageChange}
              />
              <small>Upload up to 5 images (JPG, PNG)</small>
              {formData.images.length > 0 && (
                <div className="image-preview">
                  {formData.images.map((img, idx) => (
                    <img key={idx} src={img} alt={`Preview ${idx}`} />
                  ))}
                </div>
              )}
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-100 mt-4" disabled={loading}>
            {loading ? 'Posting Product...' : 'Post Product'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateProduct;
