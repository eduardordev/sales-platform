'use client';

import { useState, useEffect, createContext, useContext } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { ShoppingCart } from '../organisms/ShoppingCart';
import { API_CONFIG } from '../../lib/api-config';

const API_BASE = API_CONFIG.BASE_URL;

// Generar session ID único
const getSessionId = () => {
  let sessionId = localStorage.getItem('sessionId');
  if (!sessionId) {
    sessionId = 'session_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
    localStorage.setItem('sessionId', sessionId);
  }
  return sessionId;
};

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => Promise<void>;
  removeFromCart: (productId: number) => Promise<void>;
  updateQuantity: (productId: number, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  cartTotal: number;
  showCart: boolean;
  setShowCart: (show: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within ClientCartProvider');
  }
  return context;
};

interface ClientCartProviderProps {
  children: React.ReactNode;
}

export const ClientCartProvider: React.FC<ClientCartProviderProps> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const sessionId = getSessionId();
      const response = await axios.get(`${API_BASE}/cart`, {
        headers: { 'x-session-id': sessionId }
      });
      setCart(response.data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const addToCart = async (product: Product, quantity: number = 1) => {
    try {
      const sessionId = getSessionId();
      await axios.post(`${API_BASE}/cart/add`, { product, quantity }, {
        headers: { 'x-session-id': sessionId }
      });
      fetchCart();
      toast.success(`${quantity} ${quantity === 1 ? 'item' : 'items'} added to cart!`);
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast.error('Failed to add item to cart');
    }
  };

  const removeFromCart = async (productId: number) => {
    try {
      const sessionId = getSessionId();
      await axios.delete(`${API_BASE}/cart/${productId}`, {
        headers: { 'x-session-id': sessionId }
      });
      fetchCart();
    } catch (error) {
      console.error('Error removing from cart:', error);
    }
  };

  const clearCart = async () => {
    try {
      const sessionId = getSessionId();
      await axios.delete(`${API_BASE}/cart`, {
        headers: { 'x-session-id': sessionId }
      });
      fetchCart();
    } catch (error) {
      console.error('Error clearing cart:', error);
    }
  };

  const updateQuantity = async (productId: number, quantity: number) => {
    try {
      const sessionId = getSessionId();
      await axios.put(`${API_BASE}/cart/${productId}`, { quantity }, {
        headers: { 'x-session-id': sessionId }
      });
      fetchCart();
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const contextValue: CartContextType = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    showCart,
    setShowCart
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
      
      {/* Shopping Cart Modal */}
      {showCart && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setShowCart(false)}
          />
          
          {/* Modal */}
          <div className="relative flex items-center justify-center min-h-screen p-4">
            <div className="relative bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
              <ShoppingCart 
                cart={cart} 
                cartTotal={cartTotal}
                onRemove={removeFromCart}
                onUpdateQuantity={updateQuantity}
                onClearCart={clearCart}
                onClose={() => setShowCart(false)}
              />
            </div>
          </div>
        </div>
      )}
    </CartContext.Provider>
  );
};