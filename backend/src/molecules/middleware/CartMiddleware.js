const CartController = require('../controllers/CartController');

/**
 * Middleware to inject cart data into request
 * This allows other controllers to access cart items
 */
class CartMiddleware {
  constructor() {
    this.cartController = new CartController();
  }

  /**
   * Inject cart items into request object
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  injectCartData(req, res, next) {
    const cartService = this.cartController.getCartService();
    req.cartItems = cartService.getCart();
    next();
  }

  /**
   * Clear cart after successful order
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  clearCartAfterOrder(req, res, next) {
    // Store original json method
    const originalJson = res.json;
    const self = this; // Store reference to CartMiddleware instance
    
    // Override json method to clear cart after successful response
    res.json = function(data) {
      if (data.success && data.order) {
        const cartService = self.cartController.getCartService();
        cartService.clearCart();
      }
      return originalJson.call(this, data);
    };
    
    next();
  }
}

module.exports = CartMiddleware;
