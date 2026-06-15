// src/components/CartNotification/CartNotification.jsx
import { useEffect } from 'react';

const CartNotification = ({ message, visible, onClose }) => {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [visible, onClose]);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-up">
      <div className="flex items-center gap-2">
        <span>{message || 'Item added to cart!'}</span>
      </div>
    </div>
  );
};

export default CartNotification;