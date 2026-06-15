import React from 'react';
import { useCart } from './../context/CartContext';

const CartIcon = () => {
  const { getCartCount, setIsCartOpen } = useCart();
  const count = getCartCount();

  return (
    <div className="cart-icon-wrapper" onClick={() => setIsCartOpen(true)}>
      🛒
      {count > 0 && <span className="cart-count">{count}</span>}
    </div>
  );
};

export default CartIcon;