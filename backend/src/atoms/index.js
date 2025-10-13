const database = require('./atoms/database/prisma');
const { CONFIG, API_ENDPOINTS, ERROR_MESSAGES } = require('./atoms/utils/constants');
const { transformOrder, calculateDiscount, validateCustomerInfo, calculateCartTotal } = require('./atoms/utils/helpers');
const { CartItem, Order, DiscountCode } = require('./atoms/models/index');

module.exports = {
  database,
  CONFIG,
  API_ENDPOINTS,
  ERROR_MESSAGES,
  transformOrder,
  calculateDiscount,
  validateCustomerInfo,
  calculateCartTotal,
  CartItem,
  Order,
  DiscountCode
};
