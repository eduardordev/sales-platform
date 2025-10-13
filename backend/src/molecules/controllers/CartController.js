const CartService = require('../services/CartService');

/**
 * Cart Controller - Handles HTTP requests for cart operations
 */
class CartController {
  constructor() {
    this.cartService = new CartService();
  }

  /**
   * Get current cart
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  getCart(req, res) {
    const sessionId = req.headers['x-session-id'] || 'default';
    console.log('CartController.getCart - sessionId:', sessionId);
    const cart = this.cartService.getCart(sessionId);
    console.log('CartController.getCart - cart:', cart);
    res.json(cart);
  }

  /**
   * Add item to cart
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  addToCart(req, res) {
    try {
      const { product, quantity = 1 } = req.body;
      const sessionId = req.headers['x-session-id'] || 'default';
      console.log('CartController.addToCart - sessionId:', sessionId, 'product:', product);
      const result = this.cartService.addToCart(product, quantity, sessionId);
      console.log('CartController.addToCart - result:', result);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Update item quantity in cart
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  updateCartItem(req, res) {
    try {
      const { id } = req.params;
      const { quantity } = req.body;
      const sessionId = req.headers['x-session-id'] || 'default';
      const result = this.cartService.updateCartItem(id, quantity, sessionId);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Remove item from cart
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  removeFromCart(req, res) {
    try {
      const { id } = req.params;
      const sessionId = req.headers['x-session-id'] || 'default';
      const result = this.cartService.removeFromCart(id, sessionId);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Clear entire cart
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  clearCart(req, res) {
    try {
      const sessionId = req.headers['x-session-id'] || 'default';
      const result = this.cartService.clearCart(sessionId);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Get cart service instance (for use by other controllers)
   * @returns {CartService} - Cart service instance
   */
  getCartService() {
    return this.cartService;
  }
}

module.exports = CartController;
