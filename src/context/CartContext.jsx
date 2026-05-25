import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    if (user) fetchCart();
    else setCart(null);
  }, [user]);

  const fetchCart = async () => {
    try {
      const res = await api.get('/cart');
      setCart(res.data);
    } catch (e) {
      console.error(e);
    }
  };

const addToCart = async (productId, quantity = 1) => {
    // productId est maintenant un nombre (Long)
    const res = await api.post(`/cart/add?productId=${productId}&quantity=${quantity}`);
    setCart(res.data);
};

const updateQuantity = async (productId, quantity) => {
    const res = await api.put(`/cart/update?productId=${productId}&quantity=${quantity}`);
    setCart(res.data);
};

const removeFromCart = async (productId) => {
    const res = await api.delete(`/cart/remove/${productId}`);
    setCart(res.data);
};
  const clearCart = () => setCart(null);

  const cartCount = cart?.items?.reduce((acc, i) => acc + i.quantity, 0) || 0;

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeFromCart, clearCart, cartCount, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);