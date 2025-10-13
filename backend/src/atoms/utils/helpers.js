function transformOrder(order) {
  return {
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
      phone: order.customerPhone || ''
    },
    discountCode: order.discountCode,
    total: parseFloat(order.totalAmount),
    status: order.status,
    createdAt: order.createdAt.toISOString()
  };
}

function calculateDiscount(discountCode, cartItems) {
  let discountAmount = 0;
  let applicableItems = [];
  
  if (discountCode.type === 'all' || discountCode.type === 'percentage') {
    discountAmount = cartItems.reduce((total, item) => {
      return total + (item.price * item.quantity * discountCode.value / 100);
    }, 0);
    applicableItems = cartItems.map(item => item.id);
  } else if (discountCode.type === 'category') {
    const categoryItems = cartItems.filter(item => 
      item.category.toLowerCase() === discountCode.category.toLowerCase()
    );
    
    if (categoryItems.length === 0) {
      throw new Error(`No ${discountCode.category} items in cart. This discount only applies to ${discountCode.category} products.`);
    }
    
    discountAmount = categoryItems.reduce((total, item) => {
      return total + (item.price * item.quantity * discountCode.value / 100);
    }, 0);
    applicableItems = categoryItems.map(item => item.id);
  } else if (discountCode.type === 'product') {
    const productIds = JSON.parse(discountCode.productIds || '[]');
    const specificItems = cartItems.filter(item => 
      productIds.includes(item.id)
    );
    discountAmount = specificItems.reduce((total, item) => {
      return total + (item.price * item.quantity * discountCode.value / 100);
    }, 0);
    applicableItems = specificItems.map(item => item.id);
  }
  
  return {
    discountAmount: Math.round(discountAmount * 100) / 100,
    applicableItems
  };
}

function validateCustomerInfo(customerInfo) {
  return customerInfo && 
         customerInfo.name && 
         customerInfo.email && 
         customerInfo.name.trim().length > 0 && 
         customerInfo.email.trim().length > 0;
}

function calculateCartTotal(cart) {
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

module.exports = {
  transformOrder,
  calculateDiscount,
  validateCustomerInfo,
  calculateCartTotal
};
