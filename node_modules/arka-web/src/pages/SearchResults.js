// Search Results Page
import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { productService } from '../services/api';
import { toast } from 'react-toastify';
import './Pages.css';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    search: searchParams.get('q') || '',
    condition: '',
    minPrice: '',
    maxPrice: ''
  });

  useEffect(() => {
    fetchProducts();
  }, [searchParams]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productService.getAllProducts({
        ...filters,
        limit: 20
      });
      setProducts(response.data.products);
    } catch (error) {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="search-results-page">
      <div className="container">
        <h1>
          {filters.search ? `Results for "${filters.search}"` : 'Browse Products'}
        </h1>

        <div className="search-layout">
          {/* Filters */}
          <aside className="search-filters">
            <h3>Filters</h3>

            <div className="filter-group">
              <label>Condition</label>
              <select name="condition" value={filters.condition} onChange={handleFilterChange}>
                <option value="">All Conditions</option>
                <option value="new">New</option>
                <option value="like-new">Like New</option>
                <option value="good">Good</option>
                <option value="fair">Fair</option>
                <option value="used">Used</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Price Range</label>
              <input
                type="number"
                name="minPrice"
                placeholder="Min Price"
                value={filters.minPrice}
                onChange={handleFilterChange}
              />
              <input
                type="number"
                name="maxPrice"
                placeholder="Max Price"
                value={filters.maxPrice}
                onChange={handleFilterChange}
              />
            </div>

            <button onClick={fetchProducts} className="btn btn-primary w-100">
              Apply Filters
            </button>
          </aside>

          {/* Results */}
          <div className="search-results">
            {loading ? (
              <p className="text-center">Loading products...</p>
            ) : products.length > 0 ? (
              <div className="products-grid">
                {products.map(product => (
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
                      <p className="location">{product.location}</p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-center">No products found</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
