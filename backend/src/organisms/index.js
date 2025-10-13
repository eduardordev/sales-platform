// Export all organisms for easy importing
const ProductRoutes = require('./routes/ProductRoutes');
const CartRoutes = require('./routes/CartRoutes');
const DiscountRoutes = require('./routes/DiscountRoutes');
const OrderRoutes = require('./routes/OrderRoutes');
const CategoryRoutes = require('./routes/CategoryRoutes');
const ApiModule = require('./modules/ApiModule');

module.exports = {
  // Routes
  ProductRoutes,
  CartRoutes,
  DiscountRoutes,
  OrderRoutes,
  CategoryRoutes,
  
  // Modules
  ApiModule
};
