const { CONFIG } = require('../../atoms/utils/constants');

class CommonMiddleware {
  static cors() {
    return (req, res, next) => {
      res.header('Access-Control-Allow-Origin', CONFIG.CORS_ORIGIN);
      res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
      res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, x-session-id');
      
      if (req.method === 'OPTIONS') {
        res.sendStatus(200);
      } else {
        next();
      }
    };
  }

  static requestLogger(req, res, next) {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.path} - ${req.ip}`);
    next();
  }

  static errorHandler(err, req, res, next) {
    console.error('Error:', err);
    
    if (res.headersSent) {
      return next(err);
    }
    
    res.status(500).json({
      error: 'Internal Server Error',
      message: CONFIG.NODE_ENV === 'development' ? err.message : 'Something went wrong'
    });
  }

  static notFound(req, res) {
    res.status(404).json({
      error: 'Not Found',
      message: `Route ${req.method} ${req.path} not found`
    });
  }
}

module.exports = CommonMiddleware;
