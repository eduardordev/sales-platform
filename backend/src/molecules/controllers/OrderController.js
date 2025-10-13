const OrderService = require('../services/OrderService');

/**
 * Order Controller - Handles HTTP requests for order operations
 */
class OrderController {
  constructor() {
    this.orderService = new OrderService();
  }

  /**
   * Get all orders
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  async getOrders(req, res) {
    try {
      const orders = await this.orderService.getOrders();
      res.json(orders);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Create new order
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  async createOrder(req, res) {
    try {
      const { customerInfo, discountCode, cartItems } = req.body;
      
      // Usar cartItems del request si están disponibles, sino usar el middleware
      const items = cartItems || req.cartItems || [];
      
      
      const order = await this.orderService.createOrder(customerInfo, items, discountCode);
      res.json({ success: true, order });
    } catch (error) {
      if (error.message === 'Invalid customer information') {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: error.message });
      }
    }
  }
}

module.exports = OrderController;
