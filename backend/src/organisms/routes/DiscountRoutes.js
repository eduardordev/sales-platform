const express = require('express');
const DiscountController = require('../../molecules/controllers/DiscountController');

/**
 * Discount Routes - Organizes all discount-related endpoints
 */
class DiscountRoutes {
  constructor() {
    this.router = express.Router();
    this.discountController = new DiscountController();
    this.setupRoutes();
  }

  /**
   * Setup all discount routes
   */
  setupRoutes() {
    // Get all discount codes
    this.router.get('/codes', this.discountController.getDiscountCodes.bind(this.discountController));
    
    // Apply discount code
    this.router.post('/apply', this.discountController.applyDiscount.bind(this.discountController));
  }

  /**
   * Get the router instance
   * @returns {Object} - Express router
   */
  getRouter() {
    return this.router;
  }
}

module.exports = DiscountRoutes;
