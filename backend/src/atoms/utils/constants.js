const CONFIG = {
  PORT: process.env.PORT || 3001,
  NODE_ENV: process.env.NODE_ENV || 'development',
  FAKE_STORE_API: 'https://fakestoreapi.com',
  CORS_ORIGIN: process.env.CORS_ORIGIN || '*'
};

const API_ENDPOINTS = {
  PRODUCTS: '/api/products',
  PRODUCT_BY_ID: '/api/products/:id',
  PRODUCTS_BY_CATEGORY: '/api/products/category/:category',
  CATEGORIES: '/api/categories',
  CART: '/api/cart',
  CART_ADD: '/api/cart/add',
  CART_UPDATE: '/api/cart/:id',
  CART_DELETE: '/api/cart/:id',
  CART_CLEAR: '/api/cart',
  DISCOUNT_CODES: '/api/discount-codes',
  DISCOUNT_APPLY: '/api/discount/apply',
  ORDERS: '/api/orders'
};

const ERROR_MESSAGES = {
  PRODUCTS_FETCH: 'Error fetching products',
  PRODUCT_FETCH: 'Error fetching product',
  CATEGORIES_FETCH: 'Error fetching categories',
  DISCOUNT_APPLY: 'Error applying discount',
  DISCOUNT_CODES_FETCH: 'Error fetching discount codes',
  ORDER_CREATE: 'Error creating order',
  ORDER_FETCH: 'Error fetching orders',
  INVALID_DISCOUNT: 'Invalid discount code',
  NO_CATEGORY_ITEMS: 'No items in cart for this category'
};

module.exports = {
  CONFIG,
  API_ENDPOINTS,
  ERROR_MESSAGES
};
