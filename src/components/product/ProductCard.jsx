import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './../context/CartContext';
import { formatPrice } from './../utils/formatPrice';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div className="product-card" onClick={handleCardClick}>
      <div className="product-image-wrapper">
        <img src={product.image} alt={product.name} className="product-image" />
        {product.originalPrice && (
          <span className="product-badge">SALE</span>
        )}
        {!product.inStock && (
          <div className="out-of-stock">Out of Stock</div>
        )}
      </div>
      
      <div className="product-info">
        <div className="product-brand">{product.brand}</div>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-price">
          {formatPrice(product.price)}
          {product.originalPrice && (
            <span style={{ 
              textDecoration: 'line-through', 
              color: 'var(--gray)', 
              fontSize: '0.9rem',
              marginLeft: '0.5rem'
            }}>
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
        
        <button 
          className="add-to-cart-btn"
          onClick={handleAddToCart}
          disabled={!product.inStock}
        >
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;