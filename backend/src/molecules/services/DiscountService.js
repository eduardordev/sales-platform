const database = require('../../atoms/database/prisma');
const { ERROR_MESSAGES } = require('../../atoms/utils/constants');
const { calculateDiscount } = require('../../atoms/utils/helpers');

/**
 * Discount Service - Handles all discount-related business logic
 */
class DiscountService {
  constructor() {
    this.db = database.getClient();
  }

  /**
   * Get all active discount codes
   * @returns {Promise<Array>} - Array of discount codes
   */
  async getDiscountCodes() {
    try {
      const discountCodes = await this.db.discountCode.findMany({
        where: { isActive: true }
      });
      return discountCodes;
    } catch (error) {
      console.error('Error fetching discount codes:', error);
      // Fallback to in-memory codes
      return [
        { code: 'PROD01', type: 'percentage', value: 10, description: '10% off all products' },
        { code: 'SERVI01', type: 'percentage', value: 15, description: '15% off electronics' }
      ];
    }
  }

  /**
   * Apply discount code to cart items
   * @param {String} code - Discount code
   * @param {Array} cartItems - Cart items
   * @returns {Promise<Object>} - Discount result
   */
  async applyDiscount(code, cartItems) {
    try {
      // Try to get from database
      const discountCode = await this.db.discountCode.findUnique({
        where: { code: code }
      });
      
      if (discountCode && discountCode.isActive) {
        const discountResult = calculateDiscount(discountCode, cartItems);
        
        return {
          ...discountCode,
          discountAmount: discountResult.discountAmount,
          applicableItems: discountResult.applicableItems
        };
      } else {
        // Fallback to in-memory codes
        const fallbackCodes = [
          { code: 'PROD01', type: 'all', value: 10, description: '10% off all products' },
          { code: 'SERVI01', type: 'category', value: 15, description: '15% off electronics', category: 'electronics' }
        ];
        
        const discount = fallbackCodes.find(dc => dc.code === code);
        if (discount) {
          const discountResult = calculateDiscount(discount, cartItems);
          
          return {
            ...discount,
            discountAmount: discountResult.discountAmount,
            applicableItems: discountResult.applicableItems
          };
        } else {
          throw new Error(ERROR_MESSAGES.INVALID_DISCOUNT);
        }
      }
    } catch (error) {
      console.error('Error applying discount:', error);
      if (error.message === ERROR_MESSAGES.INVALID_DISCOUNT) {
        throw error;
      }
      throw new Error(ERROR_MESSAGES.DISCOUNT_APPLY);
    }
  }
}

module.exports = DiscountService;
