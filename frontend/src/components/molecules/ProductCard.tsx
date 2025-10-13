import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../atoms/Card';
import { Button } from '../atoms/Button';
import { AddToCartModal } from './AddToCartModal';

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

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [showModal, setShowModal] = useState(false);

  const handleAddToCart = (product: Product, quantity: number) => {
    onAddToCart(product, quantity);
    setShowModal(false);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: product.id * 0.1 }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <Card className="overflow-hidden h-full">
        {/* Color indicator */}
        <div className="flex justify-end p-2">
          <div className="w-4 h-4 rounded-full bg-gray-300"></div>
        </div>
        
        {/* Product Image */}
        <motion.div 
          className="aspect-square bg-gray-50 flex items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors"
          onClick={() => setShowModal(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <motion.img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-contain p-4"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>
        
        {/* Product Info */}
        <div className="p-4 flex flex-col h-32">
          <h3 className="font-semibold text-black mb-1 text-sm flex-1" style={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            lineHeight: '1.2',
            maxHeight: '2.4em'
          }}>
            {product.title}
          </h3>
          <p className="text-sm text-gray-500 mb-2">
            {product.category}
          </p>
          <div className="flex items-center justify-between mt-auto">
            <span className="font-semibold text-black">
              ${product.price.toFixed(2)}
            </span>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={() => setShowModal(true)}
                size="sm"
              >
                Agregar
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Modal */}
        <AddToCartModal
          product={product}
          isOpen={showModal}
          onClose={handleCloseModal}
          onConfirm={handleAddToCart}
        />
      </Card>
    </motion.div>
  );
};