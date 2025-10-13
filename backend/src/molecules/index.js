// Export all services for easy importing
const ProductService = require('./services/ProductService');
const CartService = require('./services/CartService');
const DiscountService = require('./services/DiscountService');
const OrderService = require('./services/OrderService');

// Export all controllers
const ProductController = require('./controllers/ProductController');
const CartController = require('./controllers/CartController');
const DiscountController = require('./controllers/DiscountController');
const OrderController = require('./controllers/OrderController');

// Export all middleware
const CartMiddleware = require('./middleware/CartMiddleware');
const CommonMiddleware = require('./middleware/CommonMiddleware');

// Export all routes
const ProductRoutes = require('../organisms/routes/ProductRoutes');
const CartRoutes = require('../organisms/routes/CartRoutes');
const DiscountRoutes = require('../organisms/routes/DiscountRoutes');
const OrderRoutes = require('../organisms/routes/OrderRoutes');
const CategoryRoutes = require('../organisms/routes/CategoryRoutes');

// Export all modules
const ApiModule = require('../organisms/modules/ApiModule');

module.exports = {
  // Services
  ProductService,
  CartService,
  DiscountService,
  OrderService,
  
  // Controllers
  ProductController,
  CartController,
  DiscountController,
  OrderController,
  
  // Middleware
  CartMiddleware,
  CommonMiddleware,
  
  // Routes
  ProductRoutes,
  CartRoutes,
  DiscountRoutes,
  OrderRoutes,
  CategoryRoutes,
  
  // Modules
  ApiModule
};
