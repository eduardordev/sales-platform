'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { PageLoader } from '../../components/atoms/Loader';

import { API_CONFIG } from '../../lib/api-config';

const API_BASE = API_CONFIG.BASE_URL;

interface Order {
  id: number;
  orderNumber: string;
  items: Array<{
    id: number;
    title: string;
    price: number;
    image: string;
    quantity: number;
  }>;
  customerInfo?: {
    name: string;
    email: string;
    phone: string;
    address?: string;
    city?: string;
    zipCode?: string;
  };
  discountCode?: string;
  total: number;
  status: string;
  createdAt: string;
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get(`${API_BASE}/orders`);
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <PageLoader text="Cargando pedidos..." />;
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
              <a href="/" className="text-gray-600 hover:text-black">Tienda</a>
              <a href="#" className="text-black font-medium border-b-2 border-black pb-1">Pedidos</a>
            </nav>
            
            <div className="flex items-center space-x-4">
              <a href="/" className="flex items-center space-x-2 text-gray-600 hover:text-black">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                </svg>
                <span>Carrito</span>
              </a>
              <a href="#" className="flex items-center space-x-2 text-black font-medium border-b-2 border-black pb-1">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>Mi cuenta</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Simple Header */}
      <section className="bg-white py-8 pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-black">Pedidos</h2>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {orders.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4 flex justify-center">
              <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <p className="text-xl text-gray-600 mb-4">No se encontraron pedidos</p>
            <a
              href="/"
              className="inline-block bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
            >
              Comenzar a comprar
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-xl font-semibold text-black mb-2">Pedido #{order.orderNumber}</h3>
                      <p className="text-gray-600 mb-1">
                        Fecha: {new Date(order.createdAt).toLocaleDateString('es-ES', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                      <p className="text-gray-600">
                        Cliente: {order.customerInfo?.name || 'N/A'}
                      </p>
                      {order.customerInfo?.address && (
                        <p className="text-gray-600 text-sm">
                          Dirección: {order.customerInfo.address}
                          {order.customerInfo.city && `, ${order.customerInfo.city}`}
                          {order.customerInfo.zipCode && ` ${order.customerInfo.zipCode}`}
                        </p>
                      )}
                      {order.customerInfo?.email && (
                        <p className="text-gray-600 text-sm">
                          Email: {order.customerInfo.email}
                        </p>
                      )}
                      {order.customerInfo?.phone && (
                        <p className="text-gray-600 text-sm">
                          Teléfono: {order.customerInfo.phone}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        order.status === 'pending' 
                          ? 'bg-yellow-100 text-yellow-800' 
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {order.status === 'pending' ? 'Pendiente' : 'Completado'}
                      </span>
                      <p className="text-2xl font-bold text-black mt-2">
                        ${order.total.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {order.discountCode && (
                    <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
                      <p className="text-green-800 font-medium">
                        Descuento Aplicado: {order.discountCode}
                      </p>
                    </div>
                  )}

                  <div className="border-t border-gray-200 pt-6">
                    <h4 className="font-semibold text-lg mb-4 text-black">Artículos Pedidos:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                          <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-full h-full object-contain p-1"
                            />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-black text-sm">{item.title}</p>
                            <p className="text-gray-600 text-xs">
                              Cant: {item.quantity} × ${item.price.toFixed(2)}
                            </p>
                          </div>
                          <p className="font-semibold text-black">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
