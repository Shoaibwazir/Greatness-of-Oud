import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { 
  LayoutGrid, 
  List, 
  X, 
  Heart, 
  ShoppingCart, 
  Eye, 
  Star, 
  StarHalf, 
  Sparkles,
  Zap,
  Filter,
  Truck,
  Award,
  Crown,
  Flower2,
  Waves,
  Moon,
  Landmark,
  CheckCircle
} from 'lucide-react';
import CartNotification from '../CartNotification/CartNotification';
import { useCart } from '../context/CartContext';
import { getProducts } from '../../services/api';
import './ShopPage.css';

const ShopPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { addToCart } = useCart();
  
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [wishlist, setWishlist] = useState({});
  const [priceRange, setPriceRange] = useState(500);
  const [selectedFamily, setSelectedFamily] = useState(searchParams.get('family') || 'All');
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get('brand') || 'All');
  const [notification, setNotification] = useState({ show: false, product: null });
  const [addingToCart, setAddingToCart] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');

  useEffect(() => {
    const familyFromUrl = searchParams.get('family');
    const brandFromUrl = searchParams.get('brand');
    const searchFromUrl = searchParams.get('search');
    if (familyFromUrl) setSelectedFamily(familyFromUrl);
    if (brandFromUrl) setSelectedBrand(brandFromUrl);
    if (searchFromUrl) setSearchQuery(searchFromUrl);
  }, [searchParams]);

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      setFetchError(null);
      try {
        const data = await getProducts();
        setAllProducts(data.products);
        setPriceRange(Math.max(...data.products.map(p => p.price)));
      } catch {
        setFetchError('Failed to load products. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const mockProducts = allProducts;
  const brands = ['All', ...new Set(mockProducts.map(p => p.brand))];
  const productPrices = mockProducts.length ? mockProducts.map(p => p.price) : [0];
  const minPrice = mockProducts.length ? Math.min(...productPrices) : 0;
  const maxPrice = mockProducts.length ? Math.max(...productPrices) : 500;

  // Filter and sort products
  useEffect(() => {
    if (!mockProducts.length) return;
    setIsLoading(true);
    
    let products = [...mockProducts];

    // Filter by scent family
    if (selectedFamily !== 'All') {
      products = products.filter(p => p.scentFamily === selectedFamily);
    }
    
    // Filter by brand
    if (selectedBrand !== 'All') {
      products = products.filter(p => p.brand === selectedBrand);
    }
    
    // Filter by price
    products = products.filter(p => p.price <= priceRange);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      products = products.filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.scentFamily.toLowerCase().includes(q)
      );
    }

    // Sort products
    if (sortBy === 'price-low') {
      products.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      products.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      products.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'name-asc') {
      products.sort((a, b) => a.name.localeCompare(b.name));
    }

    setTimeout(() => {
      setFilteredProducts(products);
      setIsLoading(false);
    }, 200);
  }, [selectedFamily, selectedBrand, sortBy, priceRange, allProducts, searchQuery]);

  const getDiscount = (price, oldPrice) => {
    if (oldPrice > price) {
      return Math.round(((oldPrice - price) / oldPrice) * 100);
    }
    return 0;
  };

  const toggleWishlist = (e, productId) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlist(prev => ({ ...prev, [productId]: !prev[productId] }));
    // Simple alert instead of toast
    const message = wishlist[productId] ? 'Removed from wishlist' : 'Added to wishlist';
    showNotification(message);
  };

  const showNotification = (message) => {
    const tempNotification = { show: true, product: { name: message } };
    setNotification(tempNotification);
    setTimeout(() => {
      setNotification({ show: false, product: null });
    }, 2000);
  };

  const closeNotification = () => {
    setNotification({ show: false, product: null });
  };

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    
    setAddingToCart(prev => ({ ...prev, [product.id]: true }));
    addToCart(product, 1);
    setNotification({ show: true, product: product });
    
    setTimeout(() => {
      setAddingToCart(prev => ({ ...prev, [product.id]: false }));
      setTimeout(() => {
        setNotification({ show: false, product: null });
      }, 2000);
    }, 500);
  };

  const handleQuickView = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    showNotification(`Quick view: ${product.name}`);
  };

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  const handleBuyNow = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    navigate('/checkout');
  };

  const clearAllFilters = () => {
    setSelectedFamily('All');
    setSelectedBrand('All');
    setSortBy('featured');
    setPriceRange(maxPrice);
    showNotification('All filters cleared');
  };

  const hasActiveFilters = selectedFamily !== 'All' || selectedBrand !== 'All' || sortBy !== 'featured';

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating || 0);
    const hasHalfStar = (rating || 0) % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} size={14} fill="#D4AF37" stroke="#D4AF37" />);
    }
    if (hasHalfStar) {
      stars.push(<StarHalf key="half" size={14} fill="#D4AF37" stroke="#D4AF37" />);
    }
    for (let i = stars.length; i < 5; i++) {
      stars.push(<Star key={`empty-${i}`} size={14} stroke="#ccc" />);
    }
    return stars;
  };

  // Get scent families for display
  const scentCategories = [
    { id: 'All', name: 'All', icon: <Sparkles size={16} />, count: mockProducts.length },
    { id: 'Woody', name: 'Woody', icon: <Crown size={16} />, count: mockProducts.filter(p => p.scentFamily === 'Woody').length },
    { id: 'Floral', name: 'Floral', icon: <Flower2 size={16} />, count: mockProducts.filter(p => p.scentFamily === 'Floral').length },
    { id: 'Fresh', name: 'Fresh', icon: <Waves size={16} />, count: mockProducts.filter(p => p.scentFamily === 'Fresh').length },
    { id: 'Oriental', name: 'Oriental', icon: <Moon size={16} />, count: mockProducts.filter(p => p.scentFamily === 'Oriental').length }
  ];

  // Get brand icon
  const getBrandIcon = (brand) => {
    const icons = {
      'Royal Essence': <Crown size={48} />,
      'Fleur de Blanc': <Flower2 size={48} />,
      'Aqua di Sole': <Waves size={48} />,
      'Orient Luxe': <Landmark size={48} />,
      'Noir Perfumes': <Moon size={48} />,
      'Maison Noir': <Moon size={48} />,
      'Lux Flora': <Flower2 size={48} />
    };
    return icons[brand] || <Sparkles size={48} />;
  };

  return (
    <div className="shop-page">
      {notification.show && (
        <CartNotification 
          product={notification.product} 
          onClose={closeNotification} 
        />
      )}
      
      {/* Hero Banner */}
      <div className="shop-hero">
        <div className="shop-hero-bg"></div>
        <div className="shop-hero-content">
          <h1>Discover Your<br />Signature Scent</h1>
          <p>Each fragrance tells a unique story, crafted by master perfumers</p>
          <div className="hero-stats">
            <span><Sparkles size={16} /> {mockProducts.length}+ Luxury Scents</span>
            <span><Award size={16} /> Premium Brands</span>
            <span><Truck size={16} /> Free Shipping</span>
          </div>
        </div>
      </div>

      <div className="shop-main">
        {/* Category Tabs - Scent Families */}
        <div className="category-tabs">
          <div className="container">
            {scentCategories.map(cat => (
              <button
                key={cat.id}
                className={`cat-tab ${selectedFamily === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedFamily(cat.id)}
              >
                {cat.icon}
                {cat.name} <span className="count">{cat.count}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Featured Brands Section */}
        {/* <div className="brands-showcase">
          <div className="container">
            <div className="brands-header">
              <h3>Featured Brands</h3>
              <p>Discover our curated selection of world-renowned fragrance houses</p>
            </div>
            <div className="brands-grid">
              {brands.filter(b => b !== 'All').map((brand) => (
                <div 
                  key={brand} 
                  className={`brand-card ${selectedBrand === brand ? 'active' : ''}`}
                  onClick={() => setSelectedBrand(selectedBrand === brand ? 'All' : brand)}
                >
                  <div className="brand-icon">{getBrandIcon(brand)}</div>
                  <h4>{brand}</h4>
                  <p>{mockProducts.filter(p => p.brand === brand).length} Fragrances</p>
                  {selectedBrand === brand && <CheckCircle size={16} className="brand-check" />}
                </div>
              ))}
            </div>
          </div>
        </div> */}

        {/* Toolbar */}
        <div className="shop-toolbar">
          <div className="container">
            <div className="toolbar-left">
              <div className="results-info">
                <h3>Our Collection</h3>
                <p>Showing {filteredProducts.length} exquisite fragrances</p>
              </div>
            </div>

            <div className="toolbar-right">
              <button className="filter-toggle-btn" onClick={() => setShowFilters(!showFilters)}>
                <Filter size={16} /> Filters
              </button>

              <select className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="featured">⭐ Featured</option>
                <option value="rating">🌟 Highest Rated</option>
                <option value="price-low">💰 Price: Low to High</option>
                <option value="price-high">💰 Price: High to Low</option>
                <option value="name-asc">📝 Name: A to Z</option>
              </select>

              <div className="view-toggle">
                <button className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`} onClick={() => setViewMode('grid')}>
                  <LayoutGrid size={18} />
                </button>
                <button className={`view-btn ${viewMode === 'list' ? 'active' : ''}`} onClick={() => setViewMode('list')}>
                  <List size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Active Filters */}
        {hasActiveFilters && (
          <div className="active-filters-bar">
            <div className="container">
              <span>Active Filters:</span>
              {selectedFamily !== 'All' && (
                <button onClick={() => setSelectedFamily('All')}>
                  {selectedFamily} <X size={12} />
                </button>
              )}
              {selectedBrand !== 'All' && (
                <button onClick={() => setSelectedBrand('All')}>
                  {selectedBrand} <X size={12} />
                </button>
              )}
              {sortBy !== 'featured' && (
                <button onClick={() => setSortBy('featured')}>
                  Sort: {sortBy.replace('-', ' ')} <X size={12} />
                </button>
              )}
              <button className="clear-all" onClick={clearAllFilters}>
                Clear All
              </button>
            </div>
          </div>
        )}

        {/* Price Sidebar */}
        <div className="price-sidebar">
          <div className="price-card">
            <h4>Filter by Price</h4>
            <input 
              type="range" 
              min={minPrice} 
              max={maxPrice} 
              value={priceRange} 
              onChange={(e) => setPriceRange(Number(e.target.value))} 
            />
            <div className="price-values">
              <span>${minPrice}</span>
              <span>${priceRange}</span>
            </div>
            <button className="reset-btn" onClick={() => setPriceRange(maxPrice)}>Reset</button>
          </div>
        </div>

        {/* Products Section */}
        {isLoading ? (
          <div className="products-loading">
            <div className="spinner"></div>
            <p>Loading exquisite fragrances...</p>
          </div>
        ) : (
          <div className={`products-section ${viewMode === 'grid' ? 'grid-view' : 'list-view'}`}>
            <div className="products-container">
              {filteredProducts.length === 0 ? (
                <div className="no-products">
                  <span>🔍</span>
                  <h3>No products found</h3>
                  <p>Try adjusting your filters</p>
                  <button onClick={clearAllFilters}>Clear All Filters</button>
                </div>
              ) : (
                filteredProducts.map(product => (
                  <div 
                    key={product.id} 
                    className="product-card"
                    onClick={() => handleProductClick(product.id)}
                  >
                    {/* Badges */}
                    <div className="product-badges">
                      {getDiscount(product.price, product.oldPrice || product.originalPrice) > 0 && (
                        <span className="badge discount">-{getDiscount(product.price, product.oldPrice || product.originalPrice)}%</span>
                      )}
                      {product.isBestseller && <span className="badge bestseller">🔥 BESTSELLER</span>}
                      {product.isNew && <span className="badge new">✨ NEW</span>}
                    </div>

                    {/* Wishlist Button */}
                    <button className="wishlist-btn" onClick={(e) => toggleWishlist(e, product.id)}>
                      <Heart size={18} fill={wishlist[product.id] ? '#D4AF37' : 'none'} stroke={wishlist[product.id] ? '#D4AF37' : '#999'} />
                    </button>

                    {/* Product Image */}
                    <div className="product-image-container">
                      <img src={product.image} alt={product.name} className="product-img" />
                      <div className="quick-actions">
                        <button className="quick-action-btn" onClick={(e) => handleQuickView(e, product)}>
                          <Eye size={14} /> Quick View
                        </button>
                        <button 
                          className="quick-action-btn" 
                          onClick={(e) => handleAddToCart(e, product)}
                          disabled={addingToCart[product.id]}
                        >
                          <ShoppingCart size={14} /> {addingToCart[product.id] ? 'Adding...' : 'Add'}
                        </button>
                        <button className="quick-action-btn buy-now" onClick={(e) => handleBuyNow(e, product)}>
                          <Zap size={14} /> Buy Now
                        </button>
                      </div>
                    </div>

                    <div className="product-details">
                      <div className="product-meta">
                        <span className="product-brand">{product.brand}</span>
                        <div className="product-rating">
                          {renderStars(product.rating)}
                          <span className="reviews">({product.reviews})</span>
                        </div>
                      </div>

                      <h3 className="product-name">{product.name}</h3>
                      <p className="product-notes">{product.notes}</p>

                      <div className="product-pricing">
                        <span className="current-price">${product.price}</span>
                        {product.oldPrice > product.price && (
                          <>
                            <span className="old-price">${product.oldPrice || product.originalPrice}</span>
                            <span className="save-price">Save ${((product.oldPrice || product.originalPrice) - product.price).toFixed(0)}</span>
                          </>
                        )}
                      </div>

                      <div className="button-group">
                        <button 
                          className="add-to-cart" 
                          onClick={(e) => handleAddToCart(e, product)}
                          disabled={addingToCart[product.id]}
                        >
                          <ShoppingCart size={16} /> {addingToCart[product.id] ? 'Adding...' : 'Add to Cart'}
                        </button>
                        <button className="buy-now-btn" onClick={(e) => handleBuyNow(e, product)}>
                          <Zap size={16} /> Buy Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Filter Sidebar */}
      <div className={`filter-sidebar-mobile ${showFilters ? 'active' : ''}`}>
        <div className="filter-header">
          <h3>Filter Products</h3>
          <button onClick={() => setShowFilters(false)}><X size={18} /></button>
        </div>
        
        <div className="filter-group">
          <h4>Price Range</h4>
          <input 
            type="range" 
            min={minPrice} 
            max={maxPrice} 
            value={priceRange} 
            onChange={(e) => setPriceRange(Number(e.target.value))} 
          />
          <div className="price-values">${minPrice} - ${priceRange}</div>
        </div>
        
        <div className="filter-group">
          <h4>Scent Families</h4>
          {scentCategories.map(cat => (
            <label key={cat.id}>
              <input 
                type="radio" 
                name="family" 
                checked={selectedFamily === cat.id} 
                onChange={() => setSelectedFamily(cat.id)} 
              />
              {cat.icon} {cat.name} ({cat.count})
            </label>
          ))}
        </div>
        
        <div className="filter-group">
          <h4>Brands</h4>
          {brands.map(brand => (
            <label key={brand}>
              <input 
                type="radio" 
                name="brand" 
                checked={selectedBrand === brand} 
                onChange={() => setSelectedBrand(brand)} 
              />
              {brand} ({brand === 'All' ? mockProducts.length : mockProducts.filter(p => p.brand === brand).length})
            </label>
          ))}
        </div>
        
        <div className="filter-group">
          <h4>Sort By</h4>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="featured">⭐ Featured</option>
            <option value="rating">🌟 Highest Rated</option>
            <option value="price-low">💰 Price: Low to High</option>
            <option value="price-high">💰 Price: High to Low</option>
          </select>
        </div>
        
        <button className="apply-filters" onClick={() => setShowFilters(false)}>Apply Filters</button>
      </div>

      {showFilters && <div className="filter-overlay" onClick={() => setShowFilters(false)}></div>}
    </div>
  );
};

export default ShopPage;