'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { ProductGrid } from '../components/organisms/ProductGrid';
import { ShoppingCart } from '../components/organisms/ShoppingCart';
import { PageLoader, CardLoader } from '../components/atoms/Loader';

import { API_CONFIG } from '../lib/api-config';

const API_BASE = API_CONFIG.BASE_URL;

// Generar session ID único
const getSessionId = () => {
  let sessionId = localStorage.getItem('sessionId');
  if (!sessionId) {
    sessionId = 'session_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
    localStorage.setItem('sessionId', sessionId);
    console.log('Frontend - New session ID created:', sessionId);
  } else {
    console.log('Frontend - Using existing session ID:', sessionId);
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

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCart, setShowCart] = useState(false);
  
  // Filtros
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedColor, setSelectedColor] = useState('All Colors');
  const [selectedFeatures, setSelectedFeatures] = useState('All Features');
  const [priceRange, setPriceRange] = useState('From $0 - $1000');
  const [sortBy, setSortBy] = useState('New In');

  useEffect(() => {
    fetchProducts();
    fetchCart();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [products, searchTerm, selectedCategory, selectedColor, selectedFeatures, priceRange, sortBy]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API_BASE}/products`);
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCart = async () => {
    try {
      const sessionId = getSessionId();
      console.log('Frontend fetchCart - sessionId:', sessionId);
      const response = await axios.get(`${API_BASE}/cart`, {
        headers: { 'x-session-id': sessionId }
      });
      console.log('Frontend fetchCart - response:', response.data);
      setCart(response.data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const applyFilters = () => {
    let filtered = [...products];

    // Filtrar por búsqueda
    if (searchTerm) {
      filtered = filtered.filter(product => 
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtrar por categoría
    if (selectedCategory !== 'All Categories') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filtrar por precio
    if (priceRange === 'From $0 - $50') {
      filtered = filtered.filter(product => product.price <= 50);
    } else if (priceRange === 'From $50 - $100') {
      filtered = filtered.filter(product => product.price > 50 && product.price <= 100);
    } else if (priceRange === 'From $100 - $200') {
      filtered = filtered.filter(product => product.price > 100 && product.price <= 200);
    }

    // Ordenar
    if (sortBy === 'Price Low to High') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'Price High to Low') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'Rating') {
      filtered.sort((a, b) => b.rating.rate - a.rating.rate);
    }

    setFilteredProducts(filtered);
  };

  const addToCart = async (product: Product, quantity: number = 1) => {
    try {
      const sessionId = getSessionId();
      console.log('Frontend addToCart - sessionId:', sessionId, 'product:', product);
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

  // Obtener categorías únicas
  const categories = ['All Categories', ...new Set(products.map(p => p.category))];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-xl text-gray-600">Cargando productos...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white fixed top-0 left-0 right-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="text-2xl font-bold text-black">+</div>
              <h1 className="text-2xl font-bold text-black ml-2">
                promociones™
              </h1>
            </div>
            
            <nav className="hidden md:flex space-x-8">
                      <a href="#" className="text-black font-medium border-b-2 border-black pb-1">Tienda</a>
                      <a href="/orders" className="text-gray-600 hover:text-black">Pedidos</a>
            </nav>
            
            <div className="flex items-center space-x-6">
              <motion.button
                onClick={() => setShowCart(!showCart)}
                className="flex items-center space-x-2 text-gray-600 hover:text-black transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                </svg>
                        <span className="text-sm font-medium">
                          Carrito {cart.length}
                        </span>
              </motion.button>
              
              <motion.a 
                href="/orders" 
                className="flex items-center space-x-2 text-gray-600 hover:text-black transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                        <span className="text-sm font-medium">Mi cuenta</span>
              </motion.a>
            </div>
          </div>
        </div>
      </header>

      {/* Search Filters */}
      <motion.section 
        className="bg-white pt-24"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap gap-3">
            {/* Search Input */}
            <div className="flex-1 min-w-64">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-4 py-2 rounded-full bg-gray-100 text-gray-600 placeholder-gray-500 focus:outline-none focus:bg-gray-200 focus:text-black text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            {/* Category Filter */}
            <div className="flex gap-2">
              <span className="px-4 py-2 rounded-full bg-gray-100 text-gray-600 text-sm font-medium">Category:</span>
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 rounded-full bg-gray-100 text-gray-600 text-sm focus:outline-none focus:bg-gray-200 focus:text-black"
              >
                <option value="All Categories">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            
            {/* Price Filter */}
            <div className="flex gap-2">
              <span className="px-4 py-2 rounded-full bg-gray-100 text-gray-600 text-sm font-medium">Price:</span>
              <select 
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="px-4 py-2 rounded-full bg-gray-100 text-gray-600 text-sm focus:outline-none focus:bg-gray-200 focus:text-black"
              >
                <option value="From $0 - $1000">All Prices</option>
                <option value="From $0 - $50">$0 - $50</option>
                <option value="From $50 - $100">$50 - $100</option>
                <option value="From $100 - $200">$100 - $200</option>
              </select>
            </div>
            
            {/* Sort Filter */}
            <div className="flex gap-2">
              <span className="px-4 py-2 rounded-full bg-gray-100 text-gray-600 text-sm font-medium">Sort:</span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 rounded-full bg-gray-100 text-gray-600 text-sm focus:outline-none focus:bg-gray-200 focus:text-black"
              >
                <option value="New In">New In</option>
                <option value="Price Low to High">Price Low to High</option>
                <option value="Price High to Low">Price High to Low</option>
                <option value="Rating">Rating</option>
              </select>
            </div>
          </div>
        </div>
      </motion.section>

      <div className="bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {showCart ? (
            <ShoppingCart 
              cart={cart} 
              cartTotal={cartTotal}
              onRemove={removeFromCart}
              onUpdateQuantity={updateQuantity}
              onClearCart={clearCart}
              onClose={() => setShowCart(false)}
            />
          ) : loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, index) => (
                <CardLoader key={index} />
              ))}
            </div>
          ) : (
            <ProductGrid products={filteredProducts} onAddToCart={addToCart} />
          )}
        </div>
      </div>
    </div>
  );
}
