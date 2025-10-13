const express = require('express');
const ProductController = require('../../molecules/controllers/ProductController');

/**
 * Product Routes - Organizes all product-related endpoints
 */
class ProductRoutes {
  constructor() {
    this.router = express.Router();
    this.productController = new ProductController();
    this.setupRoutes();
  }

  /**
   * Setup all product routes
   */
  setupRoutes() {
    // Get all products
    this.router.get('/', this.productController.getAllProducts.bind(this.productController));
    
    // Get product by ID
    this.router.get('/:id', this.productController.getProductById.bind(this.productController));
    
    // Get products by category
    this.router.get('/category/:category', this.productController.getProductsByCategory.bind(this.productController));
  }

  /**
   * Get the router instance
   * @returns {Object} - Express router
   */
  getRouter() {
    return this.router;
  }
}

module.exports = ProductRoutes;
