const axios = require('axios');
const { CONFIG, ERROR_MESSAGES } = require('../../atoms/utils/constants');

/**
 * Product Service - Handles all product-related business logic
 */
class ProductService {
  constructor() {
    this.apiBase = CONFIG.FAKE_STORE_API;
  }

  /**
   * Fetch all products from FakeStore API
   * @returns {Promise<Array>} - Array of products
   */
  async getAllProducts() {
    try {
      const response = await axios.get(`${this.apiBase}/products`);
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw new Error(ERROR_MESSAGES.PRODUCTS_FETCH);
    }
  }

  /**
   * Fetch product by ID from FakeStore API
   * @param {Number} id - Product ID
   * @returns {Promise<Object>} - Product data
   */
  async getProductById(id) {
    try {
      const response = await axios.get(`${this.apiBase}/products/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching product:', error);
      throw new Error(ERROR_MESSAGES.PRODUCT_FETCH);
    }
  }

  /**
   * Fetch products by category from FakeStore API
   * @param {String} category - Category name
   * @returns {Promise<Array>} - Array of products in category
   */
  async getProductsByCategory(category) {
    try {
      const response = await axios.get(`${this.apiBase}/products/category/${category}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching products by category:', error);
      throw new Error(ERROR_MESSAGES.PRODUCTS_FETCH);
    }
  }

  /**
   * Get all available categories from FakeStore API
   * @returns {Promise<Array>} - Array of unique categories
   */
  async getCategories() {
    try {
      const response = await axios.get(`${this.apiBase}/products`);
      const categories = [...new Set(response.data.map(product => product.category))];
      return categories;
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw new Error(ERROR_MESSAGES.CATEGORIES_FETCH);
    }
  }
}

module.exports = ProductService;
