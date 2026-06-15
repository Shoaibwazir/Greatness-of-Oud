import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';
import CartItem from '../cart/CartItem';
import './CartPage.css';

const CartPage = () => {
  const { cartItems, getCartTotal, getCartCount, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-empty">
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any fragrances yet</p>
          <Link to="/shop" className="btn-primary">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="cart-title">Shopping Cart</h1>

        <div className="cart-layout">
          <div className="cart-items-list">
            {cartItems.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-rows">
              <div className="summary-row">
                <span>Subtotal ({getCartCount()} items)</span>
                <span>{formatPrice(getCartTotal())}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{getCartTotal() >= 100 ? 'Free' : '$10'}</span>
              </div>
              <hr />
              <div className="summary-row total">
                <span>Total</span>
                <span>{formatPrice(getCartTotal() + (getCartTotal() >= 100 ? 0 : 10))}</span>
              </div>
            </div>

            <Link to="/checkout" className="btn-primary checkout-link">
              Proceed to Checkout
            </Link>

            <button className="btn-secondary clear-btn" onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
