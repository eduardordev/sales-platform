'use client';

import { useState, useEffect } from 'react';
import { ProductGrid } from '../organisms/ProductGrid';
import { Filters } from '../molecules/Filters';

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

interface ClientProductSectionProps {
  products: Product[];
}

export const ClientProductSection = ({ products }: ClientProductSectionProps) => {
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);

  useEffect(() => {
    setFilteredProducts(products);
  }, [products]);

  return (
    <>
      {/* Search Filters */}
      <section className="bg-white pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Filters 
            products={products} 
            onFilterChange={setFilteredProducts} 
          />
        </div>
      </section>

      <div className="bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <ProductGrid products={filteredProducts} />
        </div>
      </div>
    </>
  );
};
