import React from 'react';
import { Input } from '../atoms/Input';
import { Button } from '../atoms/Button';

interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartItemCardProps {
  item: CartItem;
  onRemove: (id: number) => void;
  onUpdateQuantity: (id: number, quantity: number) => void;
}

export const CartItemCard: React.FC<CartItemCardProps> = ({ 
  item, 
  onRemove, 
  onUpdateQuantity 
}) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center gap-4">
        <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-contain p-2"
          />
        </div>
        
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-black mb-1">{item.title}</h3>
          <p className="text-gray-600 text-sm">${item.price.toFixed(2)} each</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center border border-gray-300 rounded-lg">
            <button
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              className="px-3 py-2 text-gray-600 hover:text-black"
            >
              -
            </button>
            <span className="px-3 py-2 border-x border-gray-300">{item.quantity}</span>
            <button
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              className="px-3 py-2 text-gray-600 hover:text-black"
            >
              +
            </button>
          </div>
          
          <div className="text-right">
            <p className="font-semibold text-lg">${(item.price * item.quantity).toFixed(2)}</p>
          </div>
          
          <button
            onClick={() => onRemove(item.id)}
            className="text-gray-400 hover:text-red-600 p-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};
