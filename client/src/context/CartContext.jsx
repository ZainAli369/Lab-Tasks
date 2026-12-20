import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import * as cartApi from '../api/cart';

const EMPTY_CART = { items: [], count: 0, subtotal: 0 };
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(EMPTY_CART);
  const [error, setError] = useState('');

  // Runs any cart API call and stores the updated cart it returns
  const run = useCallback(async (request) => {
    try {
      setError('');
      const updated = await request();
      setCart(updated);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }, []);

  const refresh = useCallback(() => run(cartApi.getCart), [run]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const value = {
    cart,
    error,
    clearError: () => setError(''),
    refresh,
    addToCart: (productId, qty) => run(() => cartApi.addCartItem(productId, qty)),
    updateQuantity: (productId, qty) => run(() => cartApi.updateCartItem(productId, qty)),
    removeItem: (productId) => run(() => cartApi.removeCartItem(productId)),
    resetLocal: () => setCart(EMPTY_CART),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
