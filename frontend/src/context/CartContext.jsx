import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/client';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({
    id: null,
    items: [],
    total_items: 0,
    subtotal: 0,
  });
  const [coupon, setCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchCart = async () => {
    try {
      const res = await api.get('/cart/');
      setCart(res.data);
    } catch (err) {
      console.warn('Could not fetch cart:', err.message);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const addToCart = async (productId, quantity = 1, purity = '22K', size = 'Standard', customEngraving = '') => {
    setLoading(true);
    try {
      const res = await api.post('/cart/add/', {
        product_id: productId,
        quantity,
        selected_purity: purity,
        size,
        custom_engraving: customEngraving,
      });
      setCart(res.data);
      return { success: true };
    } catch (err) {
      return { success: false, error: err.response?.data?.error || 'Failed to add item to cart' };
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (itemId, quantity) => {
    try {
      const res = await api.patch(`/cart/items/${itemId}/`, { quantity });
      setCart(res.data);
    } catch (err) {
      console.error('Update item failed:', err);
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      const res = await api.delete(`/cart/items/${itemId}/remove/`);
      setCart(res.data);
    } catch (err) {
      console.error('Remove item failed:', err);
    }
  };

  const clearCart = async () => {
    try {
      const res = await api.post('/cart/clear/');
      setCart(res.data.cart || { id: null, items: [], total_items: 0, subtotal: 0 });
      setCoupon(null);
    } catch (err) {
      console.error('Clear cart failed:', err);
    }
  };

  const applyCoupon = async (code) => {
    setCouponError('');
    try {
      const res = await api.post('/coupons/validate/', {
        code,
        order_amount: cart.subtotal,
      });
      setCoupon(res.data);
      return { success: true, data: res.data };
    } catch (err) {
      const msg = err.response?.data?.error || 'Invalid coupon code';
      setCouponError(msg);
      return { success: false, error: msg };
    }
  };

  const removeCoupon = () => {
    setCoupon(null);
    setCouponError('');
  };

  // Financial calculations
  const rawSubtotal = cart.items?.reduce((acc, item) => acc + (item.total_price || 0), 0) || 0;
  // Subtotal in cart is already GST-inclusive from our backend model property unit_price
  const discountAmount = coupon ? coupon.discount_amount : 0;
  const finalTotal = Math.max(0, rawSubtotal - discountAmount);

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        coupon,
        couponError,
        applyCoupon,
        removeCoupon,
        subtotal: rawSubtotal,
        discountAmount,
        finalTotal,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
