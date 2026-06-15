import { useCart } from './context/CartContext';

export const useCartHook = () => {
  const cart = useCart();
  return cart;
};