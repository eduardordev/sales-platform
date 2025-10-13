const DiscountService = require('../services/DiscountService');

/**
 * Discount Controller - Handles HTTP requests for discount operations
 */
class DiscountController {
  constructor() {
    this.discountService = new DiscountService();
  }

  /**
   * Get all discount codes
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  async getDiscountCodes(req, res) {
    try {
      const discountCodes = await this.discountService.getDiscountCodes();
      res.json(discountCodes);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Apply discount code
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  async applyDiscount(req, res) {
    try {
      const { code, cartItems } = req.body;
      const result = await this.discountService.applyDiscount(code, cartItems);
      res.json(result);
    } catch (error) {
      if (error.message.includes('No') && error.message.includes('items in cart')) {
        res.status(400).json({ error: error.message });
      } else if (error.message === 'Invalid discount code') {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: error.message });
      }
    }
  }
}

module.exports = DiscountController;
