class CartService {
  constructor() {
    this.cart = [];
  }

  getCart() {
    return this.cart;
  }

  addToCart(product, quantity = 1) {
    const existingItem = this.cart.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        category: product.category,
        quantity: quantity
      });
    }
    
    return { success: true, cart: this.cart };
  }

  updateCartItem(id, quantity) {
    const item = this.cart.find(item => item.id === parseInt(id));
    if (item) {
      item.quantity = quantity;
    }
    
    return { success: true, cart: this.cart };
  }

  removeFromCart(id) {
    this.cart = this.cart.filter(item => item.id !== parseInt(id));
    return { success: true, cart: this.cart };
  }

  clearCart() {
    this.cart = [];
    return { success: true, cart: this.cart };
  }

  getCartTotal() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }
}

module.exports = CartService;
