'use client';

import { motion } from 'framer-motion';
import { useCart } from '../providers/ClientCartProvider';
import Link from 'next/link';

export const CartButton = () => {
  const { cart } = useCart();

  return (
    <Link href="/cart">
      <motion.button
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
    </Link>
  );
};
