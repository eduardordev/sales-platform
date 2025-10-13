const express = require('express');
const ProductRoutes = require('../routes/ProductRoutes');
const CartRoutes = require('../routes/CartRoutes');
const DiscountRoutes = require('../routes/DiscountRoutes');
const OrderRoutes = require('../routes/OrderRoutes');
const CategoryRoutes = require('../routes/CategoryRoutes');

/**
 * API Module - Organizes all API routes
 */
class ApiModule {
  constructor() {
    this.router = express.Router();
    this.setupRoutes();
  }

  /**
   * Setup all API routes
   */
  setupRoutes() {
    // Initialize route modules
    const productRoutes = new ProductRoutes();
    const cartRoutes = new CartRoutes();
    const discountRoutes = new DiscountRoutes();
    const orderRoutes = new OrderRoutes();
    const categoryRoutes = new CategoryRoutes();

    // Mount routes
    this.router.use('/products', productRoutes.getRouter());
    this.router.use('/cart', cartRoutes.getRouter());
    this.router.use('/discount', discountRoutes.getRouter());
    this.router.use('/orders', orderRoutes.getRouter());
    this.router.use('/categories', categoryRoutes.getRouter());
  }

  /**
   * Get the router instance
   * @returns {Object} - Express router
   */
  getRouter() {
    return this.router;
  }

  /**
   * Get the base path for this module
   * @returns {String} - Base path
   */
  getBasePath() {
    return '/api';
  }
}

module.exports = ApiModule;
