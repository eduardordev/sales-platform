// Configuración de la API
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api',
  ENDPOINTS: {
    PRODUCTS: '/products',
    PRODUCT_BY_ID: '/products',
    PRODUCTS_BY_CATEGORY: '/products/category',
    CATEGORIES: '/categories',
    CART: '/cart',
    DISCOUNT_APPLY: '/discount/apply',
    ORDERS: '/orders'
  }
};

// Función helper para construir URLs completas
export const buildApiUrl = (endpoint: string, params?: Record<string, string | number>): string => {
  let url = `${API_CONFIG.BASE_URL}${endpoint}`;
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url = url.replace(`:${key}`, String(value));
    });
  }
  
  return url;
};
