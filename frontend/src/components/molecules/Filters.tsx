'use client';

import { useState, useEffect } from 'react';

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

interface FiltersProps {
  products: Product[];
  onFilterChange: (filteredProducts: Product[]) => void;
}

export const Filters = ({ products, onFilterChange }: FiltersProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [priceRange, setPriceRange] = useState('From $0 - $1000');
  const [sortBy, setSortBy] = useState('New In');

  // Obtener categorías únicas
  const categories = ['All Categories', ...new Set(products.map(p => p.category))];

  useEffect(() => {
    applyFilters();
  }, [products, searchTerm, selectedCategory, priceRange, sortBy]);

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

    onFilterChange(filtered);
  };

  return (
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
  );
};
