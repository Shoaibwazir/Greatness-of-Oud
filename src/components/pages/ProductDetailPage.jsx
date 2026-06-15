import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Star, ShoppingCart, Zap, ArrowLeft, Truck, Shield, Package } from 'lucide-react';
import toast from 'react-hot-toast';
import { getProduct } from '../../services/api';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';
import './ProductDetailPage.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const data = await getProduct(id);
        setProduct(data.product);
      } catch {
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="product-detail-page">
        <div className="product-loading">
          <div className="spinner"></div>
          <p>Loading fragrance details...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-detail-page">
        <div className="product-not-found">
          <h2>Product not found</h2>
          <p>The fragrance you're looking for doesn't exist or has been removed.</p>
          <Link to="/shop" className="btn-primary">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const notes = product.notesDetail || product.notes;
  const oldPrice = product.originalPrice || product.oldPrice;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${product.name} added to cart`);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  return (
    <div className="product-detail-page">
      <div className="container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={18} /> Back
        </button>

        <div className="product-detail-grid">
          <div className="product-image-section">
            <div className="product-image-wrapper">
              {product.isBestseller && <span className="detail-badge bestseller">Bestseller</span>}
              {product.isNew && <span className="detail-badge new">New</span>}
              <img src={product.image} alt={product.name} />
            </div>
          </div>

          <div className="product-info-section">
            <span className="product-brand-label">{product.brand}</span>
            <h1>{product.name}</h1>

            <div className="product-rating-row">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < Math.round(product.rating) ? '#D4AF37' : 'none'}
                    stroke="#D4AF37"
                  />
                ))}
              </div>
              <span>{product.rating} ({product.reviews} reviews)</span>
              <span className="scent-family">{product.scentFamily}</span>
            </div>

            <div className="product-price-row">
              <span className="current-price">{formatPrice(product.price)}</span>
              {oldPrice > product.price && (
                <span className="old-price">{formatPrice(oldPrice)}</span>
              )}
            </div>

            <p className="product-description">{product.description}</p>

            {notes?.top && (
              <div className="fragrance-notes">
                <h3>Fragrance Notes</h3>
                <div className="notes-grid">
                  <div><strong>Top:</strong> {notes.top.join(', ')}</div>
                  <div><strong>Heart:</strong> {notes.heart.join(', ')}</div>
                  <div><strong>Base:</strong> {notes.base.join(', ')}</div>
                </div>
              </div>
            )}

            {typeof notes === 'string' && (
              <p className="notes-string">{notes}</p>
            )}

            <div className="product-meta-grid">
              <div><strong>Concentration:</strong> {product.concentration}</div>
              <div><strong>Volume:</strong> {product.volume}</div>
              <div><strong>Year:</strong> {product.year}</div>
              <div><strong>Availability:</strong> {product.inStock ? 'In Stock' : 'Out of Stock'}</div>
            </div>

            <div className="product-actions">
              <div className="quantity-controls">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>

              <button
                className="btn-primary add-cart-btn"
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                <ShoppingCart size={18} /> {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>

              <button className="btn-buy-now" onClick={handleBuyNow} disabled={!product.inStock}>
                <Zap size={18} /> Buy Now
              </button>
            </div>

            <div className="product-trust">
              <div><Truck size={18} /> Free shipping over $100</div>
              <div><Shield size={18} /> 100% Authentic</div>
              <div><Package size={18} /> 30-day returns</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
