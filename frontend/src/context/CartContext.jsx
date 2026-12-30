import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [wishlist, setWishlist] = useState({ products: [] });

  const fetchCartAndWishlist = async () => {
    if (!user) {
      setCart({ items: [] });
      setWishlist({ products: [] });
      return;
    }
    try {
      const [cartRes, wishRes] = await Promise.all([
        api.get('/cart'),
        api.get('/wishlist'),
      ]);
      setCart(cartRes.data.cart || { items: [] });
      setWishlist(wishRes.data.wishlist || { products: [] });
    } catch {
      // ignore if unauthenticated
    }
  };

  useEffect(() => {
    fetchCartAndWishlist();
  }, [user]);

  const addToCart = async (productId, quantity = 1, size = 'M', colour = 'Black') => {
    const { data } = await api.post('/cart', { productId, quantity, size, colour });
    setCart(data.cart);
  };

  const updateCartItem = async (itemId, quantity) => {
    const { data } = await api.put(`/cart/${itemId}`, { quantity });
    setCart(data.cart);
  };

  const removeCartItem = async (itemId) => {
    const { data } = await api.delete(`/cart/${itemId}`);
    setCart(data.cart);
  };

  const toggleWishlist = async (productId) => {
    const { data } = await api.post('/wishlist/toggle', { productId });
    setWishlist(data.wishlist);
    return data.action;
  };

  const cartCount = (cart.items || []).reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = (cart.items || []).reduce((sum, item) => {
    const price = item.product?.discountPrice || item.product?.price || 0;
    return sum + price * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        cartCount,
        cartSubtotal,
        fetchCartAndWishlist,
        addToCart,
        updateCartItem,
        removeCartItem,
        toggleWishlist,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
