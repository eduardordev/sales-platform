import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { CartItemCard } from '../molecules/CartItemCard';
import { Input } from '../atoms/Input';
import { Button } from '../atoms/Button';
import { CheckoutModal } from '../molecules/CheckoutModal';
import { ButtonLoader } from '../atoms/Loader';
import { validateAndSanitizeInput } from '../../lib/security';
import { API_CONFIG } from '../../lib/api-config';

interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
  category?: string;
}

interface ShoppingCartProps {
  cart: CartItem[];
  cartTotal: number;
  onRemove: (id: number) => void;
  onUpdateQuantity: (id: number, quantity: number) => void;
  onClearCart: () => void;
  onClose: () => void;
}

const API_BASE = API_CONFIG.BASE_URL;

// Generar session ID único
const getSessionId = () => {
  let sessionId = localStorage.getItem('sessionId');
  if (!sessionId) {
    sessionId = 'session_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
    localStorage.setItem('sessionId', sessionId);
    console.log('ShoppingCart - New session ID created:', sessionId);
  } else {
    console.log('ShoppingCart - Using existing session ID:', sessionId);
  }
  return sessionId;
};

export const ShoppingCart: React.FC<ShoppingCartProps> = ({
  cart,
  cartTotal,
  onRemove,
  onUpdateQuantity,
  onClearCart,
  onClose
}) => {
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<any>(null);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [isApplyingDiscount, setIsApplyingDiscount] = useState(false);
  const [isCreatingOrder, setIsCreatingOrder] = useState(false);

  const applyDiscount = async () => {
    if (!discountCode.trim()) return;
    
    // Validate discount code
    const validation = validateAndSanitizeInput(discountCode, 'discount');
    if (!validation.isValid) {
      toast.error(validation.error || 'Código de descuento inválido');
      return;
    }
    
    setIsApplyingDiscount(true);
    try {
      const response = await axios.post(`${API_BASE}/discount/apply`, { 
        code: validation.sanitized, // Use sanitized code
        cartItems: cart.map(item => ({
          id: item.id,
          title: item.title,
          price: item.price,
          quantity: item.quantity,
          category: item.category || 'unknown'
        }))
      });
      setAppliedDiscount(response.data);
      toast.success('¡Descuento aplicado exitosamente!');
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'Código de descuento inválido';
      toast.error(errorMessage);
    } finally {
      setIsApplyingDiscount(false);
    }
  };

  const finalTotal = appliedDiscount 
    ? cartTotal - (appliedDiscount.discountAmount || 0)
    : cartTotal;

  const createOrder = async (customerInfo: any) => {
    setIsCreatingOrder(true);
    try {
      const sessionId = getSessionId();
      console.log('ShoppingCart createOrder - sessionId:', sessionId, 'cart:', cart);
      
      // Enviar los productos del carrito directamente en el request
      const orderData = {
        customerInfo,
        discountCode: appliedDiscount?.code,
        cartItems: cart.map(item => ({
          id: item.id,
          title: item.title,
          price: item.price,
          image: item.image,
          category: item.category || 'unknown',
          quantity: item.quantity
        }))
      };
      
      console.log('ShoppingCart createOrder - orderData:', orderData);
      
      const response = await axios.post(`${API_BASE}/orders`, orderData, {
        headers: { 'x-session-id': sessionId }
      });

      console.log('ShoppingCart createOrder - response:', response.data);
      toast.success('¡Pedido creado exitosamente!');
      setShowCheckoutModal(false);
      setAppliedDiscount(null); // Limpiar descuento aplicado
      setDiscountCode(''); // Limpiar código de descuento
      
      // Solo limpiar el carrito si la orden se creó exitosamente
      if (response.data.success && response.data.order) {
        onClearCart(); // Limpiar el carrito después de crear la orden
      }
      
      onClose();
    } catch (error: any) {
      console.error('Error creating order:', error);
      toast.error('Error al crear el pedido');
    } finally {
      setIsCreatingOrder(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-black">Carrito</h2>
        <button
          onClick={onClose}
          className="text-gray-600 hover:text-black"
        >
          ← Volver a productos
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4 flex justify-center">
            <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
            </svg>
          </div>
          <p className="text-xl text-gray-600 mb-4">Tu carrito está vacío</p>
          <Button
            onClick={onClose}
            size="lg"
          >
            Comenzar a comprar
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <CartItemCard
                key={item.id}
                item={item}
                onRemove={onRemove}
                onUpdateQuantity={onUpdateQuantity}
              />
            ))}
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            {/* Discount Code */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="font-semibold text-lg mb-4">Código de Descuento</h3>
              <div className="space-y-3">
                <Input
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                  placeholder="Ingresa código (PROD01, SERVI01)"
                />
                <Button
                  onClick={applyDiscount}
                  variant="secondary"
                  className="w-full"
                  disabled={isApplyingDiscount}
                >
                  {isApplyingDiscount ? (
                    <ButtonLoader size="sm" />
                  ) : (
                    'Aplicar Código'
                  )}
                </Button>
                {appliedDiscount && (
                  <div className="mt-2 p-3 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-green-800 font-medium text-sm">
                      {appliedDiscount.description}
                    </p>
                    {appliedDiscount.type === 'category' && (
                      <p className="text-green-600 text-xs mt-1">
                        Aplicado solo a artículos de {appliedDiscount.category}
                      </p>
                    )}
                    <p className="text-green-700 font-semibold text-sm mt-1">
                      Ahorro: ${appliedDiscount.discountAmount?.toFixed(2) || '0.00'}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Order Total */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="font-semibold text-lg mb-4">Resumen del Pedido</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                {appliedDiscount && (
                  <div className="flex justify-between text-green-600">
                    <span>Descuento ({appliedDiscount.value}%)</span>
                    <span>-${(cartTotal * appliedDiscount.value / 100).toFixed(2)}</span>
                  </div>
                )}
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span>${finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              
              <Button
                onClick={() => setShowCheckoutModal(true)}
                size="lg"
                className="w-full mt-6"
                disabled={isCreatingOrder}
              >
                {isCreatingOrder ? (
                  <ButtonLoader size="md" />
                ) : (
                  'Checkout'
                )}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={showCheckoutModal}
        onClose={() => setShowCheckoutModal(false)}
        onConfirm={createOrder}
        cart={cart}
        cartTotal={cartTotal}
        discountAmount={appliedDiscount ? appliedDiscount.discountAmount || 0 : 0}
        finalTotal={finalTotal}
        appliedDiscount={appliedDiscount}
      />
    </div>
  );
};
