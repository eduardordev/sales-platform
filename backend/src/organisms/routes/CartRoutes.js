const express = require('express');
const CartController = require('../../molecules/controllers/CartController');

/**
 * Cart Routes - Organizes all cart-related endpoints
 */
class CartRoutes {
  constructor() {
    this.router = express.Router();
    this.cartController = new CartController();
    this.setupRoutes();
  }

  /**
   * Setup all cart routes
   */
  setupRoutes() {
    // Get current cart
    this.router.get('/', this.cartController.getCart.bind(this.cartController));
    
    // Add item to cart
    this.router.post('/add', this.cartController.addToCart.bind(this.cartController));
    
    // Update item quantity
    this.router.put('/:id', this.cartController.updateCartItem.bind(this.cartController));
    
    // Remove item from cart
    this.router.delete('/:id', this.cartController.removeFromCart.bind(this.cartController));
    
    // Clear entire cart
    this.router.delete('/', this.cartController.clearCart.bind(this.cartController));
  }

  /**
   * Get the router instance
   * @returns {Object} - Express router
   */
  getRouter() {
    return this.router;
  }
}

module.exports = CartRoutes;
