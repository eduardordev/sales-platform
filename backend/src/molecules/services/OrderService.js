const database = require('../../atoms/database/prisma');
const { ERROR_MESSAGES } = require('../../atoms/utils/constants');
const { transformOrder, validateCustomerInfo, calculateCartTotal } = require('../../atoms/utils/helpers');

/**
 * Order Service - Handles all order-related business logic
 */
class OrderService {
  constructor() {
    this.db = database.getClient();
  }

  /**
   * Get all orders
   * @returns {Promise<Array>} - Array of transformed orders
   */
  async getOrders() {
    try {
      const orders = await this.db.order.findMany({
        include: {
          items: true
        },
        orderBy: {
          createdAt: 'desc'
        }
      });
      
      return orders.map(order => transformOrder(order));
    } catch (error) {
      console.error('Error fetching orders:', error);
      throw new Error(ERROR_MESSAGES.ORDER_FETCH);
    }
  }

  /**
   * Create a new order
   * @param {Object} customerInfo - Customer information
   * @param {Array} cartItems - Cart items
   * @param {String} discountCode - Applied discount code
   * @returns {Promise<Object>} - Created order
   */
  async createOrder(customerInfo, cartItems, discountCode = null) {
    try {
      // Validate customer information
      if (!validateCustomerInfo(customerInfo)) {
        throw new Error('Invalid customer information');
      }

      // Calculate total from cart
      const cartTotal = calculateCartTotal(cartItems);
      
      // Apply discount if provided
      let finalTotal = cartTotal;
      let appliedDiscount = null;
      
      if (discountCode) {
        const discount = await this.db.discountCode.findUnique({
          where: { code: discountCode }
        });
        
        if (discount && discount.isActive) {
          appliedDiscount = discount;
          finalTotal = cartTotal - (cartTotal * appliedDiscount.value / 100);
        }
      }
      
      // Create order with items using Prisma transaction
      const order = await this.db.$transaction(async (tx) => {
        // Create order
        const newOrder = await tx.order.create({
          data: {
            customerName: customerInfo.name,
            customerEmail: customerInfo.email,
            customerPhone: customerInfo.phone,
            totalAmount: finalTotal,
            discountCode: discountCode || null,
            status: 'pending'
          }
        });
        
        // Create order items
        const orderItems = await Promise.all(
          cartItems.map(item =>
            tx.orderItem.create({
              data: {
                orderId: newOrder.id,
                productId: item.id,
                productTitle: item.title,
                price: item.price,
                quantity: item.quantity,
                imageUrl: item.image
              }
            })
          )
        );
        
        return { ...newOrder, items: orderItems };
      });
      
      return order;
    } catch (error) {
      console.error('Error creating order:', error);
      if (error.message === 'Invalid customer information') {
        throw error;
      }
      throw new Error(ERROR_MESSAGES.ORDER_CREATE);
    }
  }
}

module.exports = OrderService;
