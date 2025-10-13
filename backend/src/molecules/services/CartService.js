class CartService {
  constructor() {
    // Usar un Map para almacenar carritos por sesión
    this.carts = new Map();
  }

  getCart(sessionId = 'default') {
    return this.carts.get(sessionId) || [];
  }

  addToCart(product, quantity = 1, sessionId = 'default') {
    const cart = this.getCart(sessionId);
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        category: product.category,
        quantity: quantity
      });
    }
    
    this.carts.set(sessionId, cart);
    return { success: true, cart: cart };
  }

  updateCartItem(id, quantity, sessionId = 'default') {
    const cart = this.getCart(sessionId);
    const item = cart.find(item => item.id === parseInt(id));
    if (item) {
      item.quantity = quantity;
    }
    
    this.carts.set(sessionId, cart);
    return { success: true, cart: cart };
  }

  removeFromCart(id, sessionId = 'default') {
    const cart = this.getCart(sessionId);
    const newCart = cart.filter(item => item.id !== parseInt(id));
    this.carts.set(sessionId, newCart);
    return { success: true, cart: newCart };
  }

  clearCart(sessionId = 'default') {
    this.carts.set(sessionId, []);
    return { success: true, cart: [] };
  }

  getCartTotal(sessionId = 'default') {
    const cart = this.getCart(sessionId);
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }
}

module.exports = CartService;
