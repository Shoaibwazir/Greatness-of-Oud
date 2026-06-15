import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { 
  Truck, Shield, Undo2, Headphones, Star, ArrowRight, Heart, 
  ShoppingBag, Eye, Zap, Crown, Sparkles, Flower2, Waves, Moon, Gem 
} from 'lucide-react';
import CartNotification from "../CartNotification/CartNotification";
import { useCart } from '../context/CartContext';
import { getProducts } from '../../services/api';
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [notification, setNotification] = useState({ show: false, product: null });
  const [wishlist, setWishlist] = useState([]);
  const [imgError, setImgError] = useState({});
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts({ featured: 'bestseller', limit: '8' })
      .then(data => setProducts(data.products))
      .catch(() => setProducts([]));
  }, []);

  // Hero Slides - High Quality Images
  const slides = [
    {
      id: 1,
      title: "CHANEL",
      subtitle: "N°5",
      description: "The iconic fragrance that defines elegance. A timeless blend of jasmine, rose, and vanilla.",
      image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=1920&q=80",
      fallbackImage: "https://via.placeholder.com/1920x1080/1a1a2e/D4AF37?text=CHANEL+N°5",
      btnText: "Discover Collection",
      link: "/shop",
      badge: "Iconic Since 1921"
    },
    {
      id: 2,
      title: "DIOR",
      subtitle: "Sauvage",
      description: "Raw and noble, inspired by wide-open spaces under a blue sky.",
      image: "https://images.unsplash.com/photo-1588392382834-89a859ce8e83?w=1920&q=80",
      fallbackImage: "https://via.placeholder.com/1920x1080/1a1a2e/D4AF37?text=DIOR+Sauvage",
      btnText: "Explore Now",
      link: "/shop",
      badge: "Best Seller"
    },
    {
      id: 3,
      title: "TOM FORD",
      subtitle: "Oud Wood",
      description: "Exotic and sophisticated, a journey through rare woods and spices.",
      image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=1920&q=80",
      fallbackImage: "https://via.placeholder.com/1920x1080/1a1a2e/D4AF37?text=TOM+FORD+Oud+Wood",
      btnText: "Shop Limited Edition",
      link: "/shop",
      badge: "Limited Edition"
    }
  ];

  // Features Section
  const features = [
    { icon: <Truck size={24} />, title: "Free Shipping", desc: "On orders over $100" },
    { icon: <Shield size={24} />, title: "Secure Payment", desc: "100% secure transactions" },
    { icon: <Undo2 size={24} />, title: "Easy Returns", desc: "30-day return policy" },
    { icon: <Headphones size={24} />, title: "24/7 Support", desc: "Dedicated customer service" },
    { icon: <Gem size={24} />, title: "100% Authentic", desc: "Guaranteed genuine products" }
  ];

  // Fragrance Categories
  const categories = [
    { name: "Woody", icon: <Crown size={32} />, image: "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?w=600&q=80", link: "/shop?family=Woody", color: "#8B6914", count: 24 },
    { name: "Floral", icon: <Flower2 size={32} />, image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80", link: "/shop?family=Floral", color: "#E91E63", count: 32 },
    { name: "Fresh", icon: <Waves size={32} />, image: "https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=600&q=80", link: "/shop?family=Fresh", color: "#2196F3", count: 18 },
    { name: "Oriental", icon: <Moon size={32} />, image: "https://images.unsplash.com/photo-1598977127916-26f4f1b44b28?w=600&q=80", link: "/shop?family=Oriental", color: "#9C27B0", count: 20 }
  ];

  const handleImageError = (slideId) => {
    setImgError(prev => ({ ...prev, [slideId]: true }));
  };

  const closeNotification = () => {
    setNotification({ show: false, product: null });
  };

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setNotification({ show: true, product: product });
    setTimeout(() => {
      setNotification({ show: false, product: null });
    }, 3000);
  };

  const handleBuyNow = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    navigate('/checkout');
  };

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  const toggleWishlist = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star 
          key={i} 
          size={14} 
          fill={i <= Math.round(rating) ? '#D4AF37' : 'none'} 
          stroke="#D4AF37" 
          strokeWidth={1.5}
        />
      );
    }
    return stars;
  };

  return (
    <div className="homepage">
      {/* Cart Notification */}
      {notification.show && (
        <CartNotification product={notification.product} onClose={closeNotification} />
      )}

      {/* Hero Slider */}
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        effect="fade"
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        className="hero-slider"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div 
              className="hero-slide" 
              style={{ 
                backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.5)), url(${imgError[slide.id] ? slide.fallbackImage : slide.image})` 
              }}
            >
              <img 
                src={slide.image} 
                alt={slide.title} 
                style={{ display: 'none' }}
                onError={() => handleImageError(slide.id)}
              />
              <div className="hero-content">
                <span className="hero-badge">{slide.badge}</span>
                <div className="hero-brand">{slide.title}</div>
                <h1 className="hero-title">{slide.subtitle}</h1>
                <p className="hero-desc">{slide.description}</p>
                <Link to={slide.link} className="hero-btn">
                  {slide.btnText} <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Features Section */}
      {/* <section className="features-section">
        <div className="container">
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Categories Slider Section */}
      {/* <section className="categories-slider-section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Find Your Scent</span>
            <h2 className="section-title">Shop by Fragrance Family</h2>
            <div className="section-divider"></div>
            <p className="section-desc">Explore our curated collection of exquisite fragrances</p>
          </div>
        </div>

        <div className="categories-slider-wrapper">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 24,
              },
            }}
            className="categories-swiper"
          >
            {categories.map((category, index) => (
              <SwiperSlide key={index}>
                <Link to={category.link} className="category-slide-card">
                  <div className="category-slide-image">
                    <img src={category.image} alt={category.name} />
                    <div className="category-slide-overlay" style={{ background: `linear-gradient(135deg, ${category.color}dd, ${category.color}99)` }}>
                      <div className="category-slide-icon">
                        {category.icon}
                      </div>
                      <div className="category-slide-content">
                        <h3>{category.name}</h3>
                        <p>{category.count} Fragrances</p>
                        <span className="explore-btn">
                          Explore Now 
                          <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="category-slide-badge">
                    <Sparkles size={12} />
                    <span>Luxury Collection</span>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section> */}

      {/* Featured Products Section */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Curated For You</span>
            <h2 className="section-title">Featured Fragrances</h2>
            <div className="section-divider"></div>
            <p className="section-desc">Handpicked selection of our most exquisite scents</p>
          </div>
          <div className="products-grid">
            {products.map((product) => (
              <div 
                key={product.id} 
                className="product-card"
                onClick={() => handleProductClick(product.id)}
              >
                {/* Badges */}
                <div className="product-badges">
                  {product.isBestseller && <span className="badge bestseller">🔥 BESTSELLER</span>}
                  {product.isNew && <span className="badge new">✨ NEW</span>}
                  <span className="badge sale">-{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%</span>
                </div>

                {/* Wishlist Button */}
                <button 
                  className="wishlist-btn" 
                  onClick={(e) => toggleWishlist(e, product.id)}
                >
                  <Heart size={18} fill={wishlist.includes(product.id) ? '#D4AF37' : 'none'} />
                </button>

                {/* Product Image */}
                <div className="product-image-wrapper">
                  <img src={product.image} alt={product.name} className="product-img" />
                  <div className="product-actions-overlay">
                    <button className="action-btn" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                      <Eye size={14} /> Quick View
                    </button>
                    <button className="action-btn" onClick={(e) => handleAddToCart(e, product)}>
                      <ShoppingBag size={14} /> Add
                    </button>
                    <button className="action-btn buy-now" onClick={(e) => handleBuyNow(e, product)}>
                      <Zap size={14} /> Buy Now
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="product-info">
                  <div className="product-meta">
                    <span className="product-brand">{product.brand}</span>
                    <div className="product-rating">
                      {renderStars(product.rating)}
                      <span className="rating-count">({product.reviews})</span>
                    </div>
                  </div>
                  <h3 className="product-title">{product.name}</h3>
                  <p className="product-notes">{product.notes}</p>
                  <div className="product-price">
                    <span className="current-price">${product.price}</span>
                    <span className="old-price">${product.oldPrice}</span>
                  </div>
                  <div className="button-group">
                    <button className="add-to-cart" onClick={(e) => handleAddToCart(e, product)}>
                      <ShoppingBag size={14} /> Add to Cart
                    </button>
                    <button className="buy-now" onClick={(e) => handleBuyNow(e, product)}>
                      <Zap size={14} /> Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="view-all">
            <Link to="/shop" className="view-all-btn">
              View All Fragrances <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Banner Section */}
      {/* <section className="banner-section">
        <div className="banner-content">
          <div className="banner-text">
            <span className="banner-tag">Limited Time Offer</span>
            <h2>Up to 30% Off</h2>
            <p>On select luxury fragrances</p>
            <Link to="/shop" className="banner-btn">
              Shop Now <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section> */}

      {/* Newsletter Section */}
      {/* <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-card">
            <h3>Join the Inner Circle</h3>
            <p>Subscribe to receive 15% off your first order and exclusive offers</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email address" />
              <button type="submit">Subscribe</button>
            </form>
            <p className="newsletter-note">No spam. Unsubscribe anytime.</p>
          </div>
        </div>
      </section> */}
    </div>
  );
};

export default HomePage;