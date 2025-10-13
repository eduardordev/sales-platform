
class CartItem {
  constructor(product, quantity = 1) {
    this.id = product.id;
    this.title = product.title;
    this.price = product.price;
    this.image = product.image;
    this.category = product.category;
    this.quantity = quantity;
  }

  getTotal() {
    return this.price * this.quantity;
  }

  updateQuantity(quantity) {
    this.quantity = quantity;
  }
}


class Order {
  constructor(customerInfo, items, discountCode = null) {
    this.customerInfo = customerInfo;
    this.items = items;
    this.discountCode = discountCode;
    this.status = 'pending';
    this.createdAt = new Date();
  }

  getTotal() {
    return this.items.reduce((total, item) => total + item.getTotal(), 0);
  }

  applyDiscount(discountCode) {
    this.discountCode = discountCode;
  }
}


class DiscountCode {
  constructor(code, type, value, description, category = null, productIds = null) {
    this.code = code;
    this.type = type;
    this.value = value;
    this.description = description;
    this.category = category;
    this.productIds = productIds;
    this.isActive = true;
    this.createdAt = new Date();
  }

  isApplicableToItem(item) {
    if (this.type === 'all') return true;
    if (this.type === 'category') return item.category.toLowerCase() === this.category.toLowerCase();
    if (this.type === 'product') {
      const productIds = JSON.parse(this.productIds || '[]');
      return productIds.includes(item.id);
    }
    return false;
  }
}

module.exports = {
  CartItem,
  Order,
  DiscountCode
};
