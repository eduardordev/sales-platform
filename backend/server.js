const express = require('express');
const cors = require('cors');
const axios = require('axios');
const { PrismaClient } = require('@prisma/client');
const { rateLimit, validateCustomerInfo } = require('./src/atoms/utils/security');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Prisma client
const prisma = new PrismaClient();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'");
  next();
});

// Rate limiting
app.use('/api', rateLimit(100, 60000)); // 100 requests per minute
app.use('/api/discount/apply', rateLimit(5, 60000)); // 5 discount applications per minute
app.use('/api/orders', rateLimit(10, 60000)); // 10 orders per minute

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// In-memory storage for cart (temporary)
let cart = [];

// Routes
app.get('/api/products', async (req, res) => {
  try {
    const response = await axios.get('https://fakestoreapi.com/products');
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Error fetching products' });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const response = await axios.get(`https://fakestoreapi.com/products/${req.params.id}`);
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Error fetching product' });
  }
});

// Cart routes (in-memory for now)
app.get('/api/cart', (req, res) => {
  res.json(cart);
});

app.post('/api/cart/add', (req, res) => {
  const { product, quantity = 1 } = req.body;
  
  const existingItem = cart.find(item => item.id === product.id);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: quantity
    });
  }
  
  res.json({ success: true, cart });
});

app.put('/api/cart/:id', (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;
  
  const item = cart.find(item => item.id === parseInt(id));
  if (item) {
    item.quantity = quantity;
  }
  
  res.json({ success: true, cart });
});

app.delete('/api/cart/:id', (req, res) => {
  const { id } = req.params;
  cart = cart.filter(item => item.id !== parseInt(id));
  res.json({ success: true, cart });
});

app.delete('/api/cart', (req, res) => {
  cart = [];
  res.json({ success: true, cart });
});

// Discount codes from database using Prisma
app.get('/api/discount-codes', async (req, res) => {
  try {
    const discountCodes = await prisma.discountCode.findMany({
      where: { isActive: true }
    });
    res.json(discountCodes);
  } catch (error) {
    console.error('Error fetching discount codes:', error);
    // Fallback to in-memory codes
    res.json([
      { code: 'PROD01', type: 'percentage', value: 10, description: '10% off all products' },
      { code: 'SERVI01', type: 'percentage', value: 15, description: '15% off electronics' }
    ]);
  }
});

app.post('/api/discount/apply', async (req, res) => {
  try {
    const { code, cartItems } = req.body;
    
    // Validate discount code
    if (!code || typeof code !== 'string') {
      return res.status(400).json({ error: 'Discount code is required' });
    }
    
    // Sanitize discount code
    const sanitizedCode = code.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (sanitizedCode.length < 3 || sanitizedCode.length > 20) {
      return res.status(400).json({ error: 'Invalid discount code format' });
    }
    
    // Validate cart items
    if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
      return res.status(400).json({ error: 'Cart items are required' });
    }
    
    // Try to get from database using Prisma
    const discountCode = await prisma.discountCode.findUnique({
      where: { code: sanitizedCode }
    });
    
    if (discountCode && discountCode.isActive) {
      // Calculate discount based on type
      let discountAmount = 0;
      let applicableItems = [];
      
      if (discountCode.type === 'all') {
        // Apply discount to all items
        discountAmount = cartItems.reduce((total, item) => {
          return total + (item.price * item.quantity * discountCode.value / 100);
        }, 0);
        applicableItems = cartItems.map(item => item.id);
      } else if (discountCode.type === 'category') {
        // Apply discount only to items in specific category
        const categoryItems = cartItems.filter(item => 
          item.category.toLowerCase() === discountCode.category.toLowerCase()
        );
        
        if (categoryItems.length === 0) {
          return res.status(400).json({ 
            error: `No ${discountCode.category} items in cart. This discount only applies to ${discountCode.category} products.` 
          });
        }
        
        discountAmount = categoryItems.reduce((total, item) => {
          return total + (item.price * item.quantity * discountCode.value / 100);
        }, 0);
        applicableItems = categoryItems.map(item => item.id);
      } else if (discountCode.type === 'product') {
        // Apply discount only to specific products
        const productIds = JSON.parse(discountCode.productIds || '[]');
        const specificItems = cartItems.filter(item => 
          productIds.includes(item.id)
        );
        discountAmount = specificItems.reduce((total, item) => {
          return total + (item.price * item.quantity * discountCode.value / 100);
        }, 0);
        applicableItems = specificItems.map(item => item.id);
      }
      
      res.json({
        ...discountCode,
        discountAmount: Math.round(discountAmount * 100) / 100,
        applicableItems
      });
    } else {
      // Fallback to in-memory codes
      const fallbackCodes = [
        { code: 'PROD01', type: 'all', value: 10, description: '10% off all products' },
        { code: 'SERVI01', type: 'category', value: 15, description: '15% off electronics', category: 'electronics' }
      ];
      
      const discount = fallbackCodes.find(dc => dc.code === code);
      if (discount) {
        let discountAmount = 0;
        let applicableItems = [];
        
        if (discount.type === 'all') {
          discountAmount = cartItems.reduce((total, item) => {
            return total + (item.price * item.quantity * discount.value / 100);
          }, 0);
          applicableItems = cartItems.map(item => item.id);
        } else if (discount.type === 'category') {
          const categoryItems = cartItems.filter(item => 
            item.category.toLowerCase() === discount.category.toLowerCase()
          );
          discountAmount = categoryItems.reduce((total, item) => {
            return total + (item.price * item.quantity * discount.value / 100);
          }, 0);
          applicableItems = categoryItems.map(item => item.id);
        }
        
        res.json({
          ...discount,
          discountAmount: Math.round(discountAmount * 100) / 100,
          applicableItems
        });
      } else {
        res.status(400).json({ error: 'Invalid discount code' });
      }
    }
  } catch (error) {
    console.error('Error applying discount:', error);
    res.status(500).json({ error: 'Error applying discount' });
  }
});

// Orders - save to database using Prisma
app.get('/api/orders', async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: {
        items: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
    
    // Transform orders to match frontend expectations
    const transformedOrders = orders.map(order => ({
      id: order.id,
      orderNumber: `ORD-${order.id.toString().padStart(4, '0')}`,
      items: order.items.map(item => ({
        id: item.id,
        title: item.productTitle,
        price: parseFloat(item.price),
        image: item.imageUrl || '',
        quantity: item.quantity
      })),
      customerInfo: {
        name: order.customerName,
        email: order.customerEmail,
        phone: order.customerPhone || '',
        address: order.customerAddress || '',
        city: order.customerCity || '',
        zipCode: order.customerZipCode || ''
      },
      discountCode: order.discountCode,
      total: parseFloat(order.totalAmount),
      status: order.status,
      createdAt: order.createdAt.toISOString()
    }));
    
    res.json(transformedOrders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Error fetching orders' });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const { customerInfo, discountCode } = req.body;
    
    // Validate and sanitize customer info
    if (!customerInfo) {
      return res.status(400).json({ error: 'Customer information is required' });
    }
    
    const validation = validateCustomerInfo(customerInfo);
    if (!validation.isValid) {
      return res.status(400).json({ 
        error: 'Invalid customer information', 
        details: validation.errors 
      });
    }
    
    // Use sanitized customer info
    const sanitizedCustomerInfo = validation.sanitized;
    
    // Calculate total from cart
    const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    
    // Apply discount if provided
    let finalTotal = cartTotal;
    let appliedDiscount = null;
    
    if (discountCode) {
      const discount = await prisma.discountCode.findUnique({
        where: { code: discountCode }
      });
      
      if (discount && discount.isActive) {
        appliedDiscount = discount;
        finalTotal = cartTotal - (cartTotal * appliedDiscount.value / 100);
      }
    }
    
    // Create order with items using Prisma transaction
    const order = await prisma.$transaction(async (tx) => {
      // Create order
      const newOrder = await tx.order.create({
        data: {
          customerName: sanitizedCustomerInfo.name,
          customerEmail: sanitizedCustomerInfo.email,
          customerPhone: sanitizedCustomerInfo.phone,
          customerAddress: sanitizedCustomerInfo.address,
          customerCity: sanitizedCustomerInfo.city,
          customerZipCode: sanitizedCustomerInfo.zipCode,
          totalAmount: finalTotal,
          discountCode: discountCode || null,
          status: 'pending'
        }
      });
      
      // Create order items
      const orderItems = await Promise.all(
        cart.map(item =>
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
    
    // Clear cart after successful order
    cart = [];
    
    res.json({ success: true, order });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Error creating order' });
  }
});

// Get available categories from products
app.get('/api/categories', async (req, res) => {
  try {
    const response = await axios.get('https://fakestoreapi.com/products');
    const categories = [...new Set(response.data.map(product => product.category))];
    res.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Error fetching categories' });
  }
});

// Get products by category
app.get('/api/products/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const response = await axios.get(`https://fakestoreapi.com/products/category/${category}`);
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching products by category:', error);
    res.status(500).json({ error: 'Error fetching products by category' });
  }
});

// Graceful shutdown
process.on('beforeExit', async () => {
  await prisma.$disconnect();
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api`);
  console.log(`Database: PostgreSQL with Prisma`);
});
