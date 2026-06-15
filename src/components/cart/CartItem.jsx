import React from 'react';
import { useCart } from './../context/CartContext';
import { formatPrice } from './../utils/formatPrice';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />
      
      <div className="cart-item-details">
        <div className="cart-item-name">{item.name}</div>
        <div className="cart-item-brand" style={{ fontSize: '0.8rem', color: 'var(--gray)' }}>
          {item.brand}
        </div>
        <div className="cart-item-price">{formatPrice(item.price)}</div>
        
        <div className="quantity-controls">
          <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
          <span>{item.quantity}</span>
          <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
        </div>
      </div>
      
      <button 
        className="remove-item"
        onClick={() => removeFromCart(item.id)}
      >
        🗑️
      </button>
    </div>
  );
};

export default CartItem;