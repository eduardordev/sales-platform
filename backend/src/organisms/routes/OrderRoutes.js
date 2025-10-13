const express = require('express');
const OrderController = require('../../molecules/controllers/OrderController');
const CartMiddleware = require('../../molecules/middleware/CartMiddleware');

/**
 * Order Routes - Organizes all order-related endpoints
 */
class OrderRoutes {
  constructor() {
    this.router = express.Router();
    this.orderController = new OrderController();
    this.cartMiddleware = new CartMiddleware();
    this.setupRoutes();
  }

  /**
   * Setup all order routes
   */
  setupRoutes() {
    // Get all orders
    this.router.get('/', this.orderController.getOrders.bind(this.orderController));
    
    // Create new order (with cart data injection and clearing)
    this.router.post('/', 
      this.cartMiddleware.injectCartData.bind(this.cartMiddleware),
      this.cartMiddleware.clearCartAfterOrder.bind(this.cartMiddleware),
      this.orderController.createOrder.bind(this.orderController)
    );
  }

  /**
   * Get the router instance
   * @returns {Object} - Express router
   */
  getRouter() {
    return this.router;
  }
}

module.exports = OrderRoutes;
