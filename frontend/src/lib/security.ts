// Security utilities for input sanitization and validation

/**
 * Sanitizes HTML input to prevent XSS attacks
 */
export const sanitizeHtml = (input: string): string => {
  if (typeof input !== 'string') return '';
  
  return input
    .replace(/[<>]/g, '') // Remove < and >
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .trim();
};

/**
 * Sanitizes text input by removing dangerous characters
 */
export const sanitizeText = (input: string): string => {
  if (typeof input !== 'string') return '';
  
  return input
    .replace(/[<>'"&]/g, '') // Remove dangerous characters
    .replace(/\s+/g, ' ') // Normalize whitespace
    .trim();
};

/**
 * Sanitizes email input
 */
export const sanitizeEmail = (email: string): string => {
  if (typeof email !== 'string') return '';
  
  return email
    .toLowerCase()
    .replace(/[^a-z0-9@._-]/g, '') // Keep only valid email characters
    .trim();
};

/**
 * Sanitizes phone number input
 */
export const sanitizePhone = (phone: string): string => {
  if (typeof phone !== 'string') return '';
  
  return phone
    .replace(/[^\d+\-\(\)\s]/g, '') // Keep only digits, +, -, (, ), spaces
    .replace(/\s+/g, ' ') // Normalize spaces
    .trim();
};

/**
 * Sanitizes name input (allows letters, spaces, hyphens, apostrophes)
 */
export const sanitizeName = (name: string): string => {
  if (typeof name !== 'string') return '';
  
  return name
    .replace(/[<>"&]/g, '') // Remove dangerous characters but keep apostrophes
    .replace(/\s+/g, ' ') // Normalize whitespace
    .trim();
};

/**
 * Sanitizes address input
 */
export const sanitizeAddress = (address: string): string => {
  if (typeof address !== 'string') return '';
  
  return address
    .replace(/[<>'"&]/g, '') // Remove dangerous characters
    .replace(/\s+/g, ' ') // Normalize whitespace
    .trim();
};

/**
 * Validates email format
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= 254;
};

/**
 * Validates phone number format
 */
export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^[\+]?[\d\s\-\(\)]{7,15}$/;
  return phoneRegex.test(phone);
};

/**
 * Validates name (letters, spaces, hyphens, apostrophes)
 */
export const isValidName = (name: string): boolean => {
  const nameRegex = /^[a-zA-ZÀ-ÿ\s\-']{2,50}$/;
  return nameRegex.test(name) && name.trim().length >= 2;
};

/**
 * Validates address (letters, numbers, spaces, common punctuation)
 */
export const isValidAddress = (address: string): boolean => {
  const addressRegex = /^[a-zA-Z0-9\s\-.,#/]{5,100}$/;
  return addressRegex.test(address) && address.trim().length >= 5;
};

/**
 * Validates ZIP code
 */
export const isValidZipCode = (zipCode: string): boolean => {
  const zipRegex = /^[0-9]{4,10}$/;
  return zipRegex.test(zipCode);
};

/**
 * Validates discount code format
 */
export const isValidDiscountCode = (code: string): boolean => {
  const codeRegex = /^[A-Z0-9]{3,20}$/;
  return codeRegex.test(code);
};

/**
 * Rate limiting helper
 */
export class RateLimiter {
  private requests: Map<string, number[]> = new Map();
  
  constructor(private maxRequests: number = 10, private windowMs: number = 60000) {}
  
  isAllowed(identifier: string): boolean {
    const now = Date.now();
    const requests = this.requests.get(identifier) || [];
    
    // Remove old requests outside the window
    const validRequests = requests.filter(time => now - time < this.windowMs);
    
    if (validRequests.length >= this.maxRequests) {
      return false;
    }
    
    validRequests.push(now);
    this.requests.set(identifier, validRequests);
    return true;
  }
}

export const validateAndSanitizeInput = (input: any, type: 'text' | 'email' | 'phone' | 'address' | 'name' | 'zip' | 'discount'): { isValid: boolean; sanitized: string; error?: string } => {
  if (typeof input !== 'string') {
    return { isValid: false, sanitized: '', error: 'Invalid input type' };
  }

  let sanitized: string;
  let isValid: boolean;
  let error: string | undefined;

  switch (type) {
    case 'email':
      sanitized = sanitizeEmail(input);
      isValid = isValidEmail(sanitized);
      error = isValid ? undefined : 'Invalid email format';
      break;
    case 'phone':
      sanitized = sanitizePhone(input);
      isValid = isValidPhone(sanitized);
      error = isValid ? undefined : 'Invalid phone format';
      break;
    case 'name':
      sanitized = sanitizeName(input);
      isValid = isValidName(sanitized);
      error = isValid ? undefined : 'Name must be 2-50 characters and contain only letters, spaces, hyphens, and apostrophes';
      break;
    case 'address':
      sanitized = sanitizeAddress(input);
      isValid = isValidAddress(sanitized);
      error = isValid ? undefined : 'Address must be 5-100 characters';
      break;
    case 'zip':
      sanitized = sanitizeText(input);
      isValid = isValidZipCode(sanitized);
      error = isValid ? undefined : 'ZIP code must be 4-10 digits';
      break;
    case 'discount':
      sanitized = sanitizeText(input).toUpperCase();
      isValid = isValidDiscountCode(sanitized);
      error = isValid ? undefined : 'Invalid discount code format';
      break;
    default:
      sanitized = sanitizeText(input);
      isValid = sanitized.length > 0 && sanitized.length <= 1000;
      error = isValid ? undefined : 'Text must be 1-1000 characters';
  }

  return { isValid, sanitized, error };
};
