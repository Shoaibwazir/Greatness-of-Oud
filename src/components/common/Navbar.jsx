// Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  User, 
  ShoppingBag, 
  Menu, 
  X, 
  Heart,
  Sparkles,
  ChevronDown,
  Gift,
  Star,
  Clock,
  Shield,
  Phone,
  Mail
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { getCartCount, getCartTotal } = useCart();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isBrandsDropdownOpen, setIsBrandsDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const [mobileBrandsDropdownOpen, setMobileBrandsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  
  const navigate = useNavigate();
  
  const cartCount = getCartCount();
  const cartTotal = getCartTotal();
  const userInfo = null;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1200 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [mobileMenuOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setSearchActive(false);
      setMobileMenuOpen(false);
    }
  };

  const toggleMobileDropdown = () => {
    setMobileDropdownOpen(!mobileDropdownOpen);
    if (mobileBrandsDropdownOpen) setMobileBrandsDropdownOpen(false);
  };

  const toggleMobileBrandsDropdown = () => {
    setMobileBrandsDropdownOpen(!mobileBrandsDropdownOpen);
    if (mobileDropdownOpen) setMobileDropdownOpen(false);
  };

  const fragranceFamilies = [
    { name: 'Woody', path: '/shop?family=Woody', icon: '🌲', description: 'Warm & Earthy Oud' },
    { name: 'Floral', path: '/shop?family=Floral', icon: '🌸', description: 'Delicate & Romantic' },
    { name: 'Fresh', path: '/shop?family=Fresh', icon: '🌊', description: 'Clean & Energetic' },
    { name: 'Oriental', path: '/shop?family=Oriental', icon: '🕌', description: 'Exotic & Sensual' },
    { name: 'Oud', path: '/shop?family=Oud', icon: '🪔', description: 'Premium Oud Collection' },
    { name: 'Gourmand', path: '/shop?family=Gourmand', icon: '🍫', description: 'Sweet & Luxurious' }
  ];

  const featuredBrands = [
    { name: 'Greatness Oud', path: '/brands/greatness-oud' },
    { name: 'Royal Oud', path: '/brands/royal-oud' },
    { name: 'Pure Oud', path: '/brands/pure-oud' },
    { name: 'Black Oud', path: '/brands/black-oud' }
  ];

  return (
    <header className={`luxury-navbar ${scrolled ? 'scrolled' : ''}`}>
      
      {/* Top Bar - Contact Info */}
      <div className="luxury-top-bar">
        <div className="luxury-top-container">
          <div className="marquee-content">
            <div className="marquee-item">
              <Sparkles size={12} />
              <span>FREE SHIPPING ON ORDERS OVER $100</span>
            </div>
            <div className="marquee-item">
              <Gift size={12} />
              <span>COMPLIMENTARY LUXURY GIFT WRAPPING</span>
            </div>
            <div className="marquee-item">
              <Phone size={12} />
              <span>07897530518</span>
            </div>
            <div className="marquee-item">
              <Mail size={12} />
              <span>Info@greatnessofoud.com</span>
            </div>
          </div>
          <div className="top-bar-right">
            <Link to="/track-order">📦 Track Order</Link>
            <span className="divider">|</span>
            <Link to="/help">❓ Help</Link>
            <span className="divider">|</span>
            <Phone size={12} />
            <span className="contact-phone">07897530518</span>
            <span className="divider">|</span>
            <Mail size={12} />
            <span className="contact-email">Info@greatnessofoud.com</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="luxury-main-nav">
        <div className="luxury-nav-container">
          
          {/* Logo */}
          <Link to="/" className="luxury-logo" onClick={() => setMobileMenuOpen(false)}>
            <img 
              src="/placeholder-images/greatness-of-oud-logo.jpeg" 
              alt="Greatness of Oud" 
              className="brand-logo-image"
              onError={(e) => {
                e.target.onerror = null;
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML += '<span class="logo-fallback">GO</span>';
              }}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <ul className="nav-menu">
              <li className="nav-item">
                <Link to="/" className="nav-link">HOME</Link>
              </li>
              
              <li className="nav-item">
                <Link to="/shop" className="nav-link">SHOP</Link>
              </li>
              
              <li 
                className="nav-item dropdown"
                onMouseEnter={() => setIsDropdownOpen(true)}
                onMouseLeave={() => setIsDropdownOpen(false)}
              >
                <button className="nav-link dropdown-trigger">
                  FRAGRANCES <ChevronDown size={14} />
                </button>
                {isDropdownOpen && (
                  <div className="dropdown-mega-menu">
                    <div className="mega-menu-content">
                      <div className="mega-menu-section">
                        <h4>By Scent Family</h4>
                        <ul>
                          {fragranceFamilies.map((family, idx) => (
                            <li key={idx}>
                              <Link to={family.path}>
                                <span className="family-icon">{family.icon}</span>
                                <div>
                                  <strong>{family.name}</strong>
                                  <p>{family.description}</p>
                                </div>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mega-menu-section featured">
                        <h4>Premium Collections</h4>
                        <div className="featured-items">
                          <Link to="/collections/best-sellers" className="featured-item">
                            <Star size={20} />
                            <span>Best Sellers</span>
                          </Link>
                          <Link to="/collections/new-arrivals" className="featured-item">
                            <Sparkles size={20} />
                            <span>New Arrivals</span>
                          </Link>
                          <Link to="/collections/limited-edition" className="featured-item">
                            <Clock size={20} />
                            <span>Limited Edition Oud</span>
                          </Link>
                          <Link to="/collections/signature-oud" className="featured-item">
                            <Shield size={20} />
                            <span>Signature Oud Collection</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </li>

              <li 
                className="nav-item dropdown"
                onMouseEnter={() => setIsBrandsDropdownOpen(true)}
                onMouseLeave={() => setIsBrandsDropdownOpen(false)}
              >
                <button className="nav-link dropdown-trigger">
                  BRANDS <ChevronDown size={14} />
                </button>
                {isBrandsDropdownOpen && (
                  <div className="dropdown-menu brands-menu">
                    {featuredBrands.map((brand, idx) => (
                      <Link key={idx} to={brand.path} className="brand-item">
                        <span className="brand-icon-small">🪔</span>
                        <span>{brand.name}</span>
                      </Link>
                    ))}
                    <Link to="/all-brands" className="view-all-link">View All Brands →</Link>
                  </div>
                )}
              </li>
              
              <li className="nav-item">
                <Link to="/about" className="nav-link">ABOUT</Link>
              </li>
              <li className="nav-item">
                <Link to="/blog" className="nav-link">BLOG</Link>
              </li>
              <li className="nav-item">
                <Link to="/contact" className="nav-link">CONTACT</Link>
              </li>
            </ul>
          </nav>

          {/* Right Actions */}
          <div className="nav-actions">
            <button 
              className="action-btn search-btn"
              onClick={() => setSearchActive(true)}
            >
              <Search size={20} />
            </button>

            <Link to="/wishlist" className="action-btn">
              <Heart size={20} />
              <span className="action-label">Wishlist</span>
            </Link>
            
            {userInfo ? (
              <div className="user-menu">
                <Link to="/profile" className="action-btn">
                  <User size={20} />
                  <span className="action-label">Account</span>
                </Link>
              </div>
            ) : (
              <Link to="/login" className="action-btn">
                <User size={20} />
                <span className="action-label">Sign In</span>
              </Link>
            )}
            
            <Link to="/cart" className="action-btn cart-btn">
              <ShoppingBag size={20} />
              <span className="cart-count">{cartCount}</span>
              <span className="action-label cart-price">${cartTotal.toFixed(2)}</span>
            </Link>
            
            <button 
              className="mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Search Overlay */}
      <div className={`search-overlay ${searchActive ? 'active' : ''}`}>
        <div className="search-overlay-content">
          <form onSubmit={handleSearch} className="search-form-large">
            <input 
              type="text" 
              placeholder="Search for Oud, fragrances, brands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            <button type="submit">
              <Search size={24} />
            </button>
          </form>
          <button 
            className="close-search"
            onClick={() => setSearchActive(false)}
          >
            <X size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
        <div className="mobile-menu-header">
          <div className="mobile-logo">
            <img 
              src="/placeholder-images/greatness-of-oud-logo.jpeg" 
              alt="Greatness of Oud" 
              className="mobile-brand-logo"
              onError={(e) => {
                e.target.onerror = null;
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML += '<span class="logo-fallback-mobile">GO</span>';
              }}
            />
          </div>
          <button onClick={() => setMobileMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>
        
        <div className="mobile-menu-content">
          <ul className="mobile-nav-links">
            <li><Link to="/" onClick={() => setMobileMenuOpen(false)}>HOME</Link></li>
            <li><Link to="/shop" onClick={() => setMobileMenuOpen(false)}>SHOP</Link></li>
            
            <li className="mobile-dropdown">
              <button onClick={toggleMobileDropdown} className="mobile-dropdown-trigger">
                FRAGRANCES
                <ChevronDown size={18} className={mobileDropdownOpen ? 'rotated' : ''} />
              </button>
              {mobileDropdownOpen && (
                <ul className="mobile-dropdown-menu">
                  {fragranceFamilies.map((family, idx) => (
                    <li key={idx}>
                      <Link to={family.path} onClick={() => setMobileMenuOpen(false)}>
                        <span>{family.icon}</span> {family.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            
            <li className="mobile-dropdown">
              <button onClick={toggleMobileBrandsDropdown} className="mobile-dropdown-trigger">
                BRANDS
                <ChevronDown size={18} className={mobileBrandsDropdownOpen ? 'rotated' : ''} />
              </button>
              {mobileBrandsDropdownOpen && (
                <ul className="mobile-dropdown-menu">
                  {featuredBrands.map((brand, idx) => (
                    <li key={idx}>
                      <Link to={brand.path} onClick={() => setMobileMenuOpen(false)}>
                        {brand.name}
                      </Link>
                    </li>
                  ))}
                  <li><Link to="/all-brands" onClick={() => setMobileMenuOpen(false)}>View All Brands</Link></li>
                </ul>
              )}
            </li>
            
            <li><Link to="/about" onClick={() => setMobileMenuOpen(false)}>ABOUT</Link></li>
            <li><Link to="/blog" onClick={() => setMobileMenuOpen(false)}>BLOG</Link></li>
            <li><Link to="/contact" onClick={() => setMobileMenuOpen(false)}>CONTACT</Link></li>
            <li><Link to="/sustainability" onClick={() => setMobileMenuOpen(false)}>SUSTAINABILITY</Link></li>
          </ul>
          
          <div className="mobile-menu-contact">
            <h4>Contact Us</h4>
            <a href="tel:07897530518">
              <Phone size={16} /> 07897530518
            </a>
            <a href="mailto:Info@greatnessofoud.com">
              <Mail size={16} /> Info@greatnessofoud.com
            </a>
          </div>
          
          <div className="mobile-menu-footer">
            <Link to="/wishlist" onClick={() => setMobileMenuOpen(false)}>
              <Heart size={18} /> Wishlist
            </Link>
            {userInfo ? (
              <Link to="/profile" onClick={() => setMobileMenuOpen(false)}>
                <User size={18} /> My Account
              </Link>
            ) : (
              <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                <User size={18} /> Sign In
              </Link>
            )}
            <Link to="/cart" onClick={() => setMobileMenuOpen(false)}>
              <ShoppingBag size={18} /> Cart ({cartCount})
            </Link>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-overlay" onClick={() => setMobileMenuOpen(false)}></div>
      )}
    </header>
  );
};

export default Navbar;