const express = require('express');
const cors = require('cors');
require('dotenv').config();

const database = require('./atoms/database/prisma');
const { CONFIG } = require('./atoms/utils/constants');
const CommonMiddleware = require('./molecules/middleware/CommonMiddleware');
const ApiModule = require('./organisms/modules/ApiModule');

class Server {
  constructor() {
    this.app = express();
    this.port = CONFIG.PORT;
    this.setupMiddleware();
    this.setupRoutes();
    this.setupErrorHandling();
  }

  setupMiddleware() {
    this.app.use(CommonMiddleware.cors());
    this.app.use(express.json());
    this.app.use(CommonMiddleware.requestLogger);
  }

  setupRoutes() {
    const apiModule = new ApiModule();
    this.app.use(apiModule.getBasePath(), apiModule.getRouter());
    
    this.app.get('/health', (req, res) => {
      res.status(200).json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        environment: CONFIG.NODE_ENV,
        port: CONFIG.PORT,
        uptime: process.uptime()
      });
    });
    
    this.app.get('/', (req, res) => {
      res.json({ 
        message: 'Sales Platform API',
        version: '1.0.0',
        architecture: 'Molecular',
        endpoints: {
          products: '/api/products',
          cart: '/api/cart',
          orders: '/api/orders',
          discounts: '/api/discount',
          categories: '/api/categories'
        }
      });
    });
  }

  setupErrorHandling() {
    this.app.use(CommonMiddleware.notFound);
    this.app.use(CommonMiddleware.errorHandler);
  }

  async start() {
    try {
      // Try to connect to database, but don't fail if it's not available
      try {
        await database.connect();
        console.log('Database connected successfully');
      } catch (dbError) {
        console.warn('Database connection failed, but continuing without DB:', dbError.message);
      }
      
      this.app.listen(this.port, () => {
        console.log('Server running on port', this.port);
        console.log('API available at http://localhost:' + this.port + '/api');
        console.log('Architecture: Molecular');
        console.log('Health check: http://localhost:' + this.port + '/health');
      });
    } catch (error) {
      console.error('Failed to start server:', error);
      process.exit(1);
    }
  }

  async shutdown() {
    try {
      console.log('Shutting down server...');
      await database.disconnect();
      console.log('Server shutdown complete');
      process.exit(0);
    } catch (error) {
      console.error('Error during shutdown:', error);
      process.exit(1);
    }
  }
}

const server = new Server();

process.on('SIGTERM', () => server.shutdown());
process.on('SIGINT', () => server.shutdown());
process.on('beforeExit', () => server.shutdown());

server.start();
