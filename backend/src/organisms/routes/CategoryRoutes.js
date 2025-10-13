const express = require('express');
const ProductController = require('../../molecules/controllers/ProductController');

/**
 * Category Routes - Organizes category-related endpoints
 */
class CategoryRoutes {
  constructor() {
    this.router = express.Router();
    this.productController = new ProductController();
    this.setupRoutes();
  }

  /**
   * Setup all category routes
   */
  setupRoutes() {
    // Get all categories
    this.router.get('/', this.productController.getCategories.bind(this.productController));
  }

  /**
   * Get the router instance
   * @returns {Object} - Express router
   */
  getRouter() {
    return this.router;
  }

  /**
   * Get the base path for these routes
   * @returns {String} - Base path
   */
  getBasePath() {
    return '/categories';
  }
}

module.exports = CategoryRoutes;
