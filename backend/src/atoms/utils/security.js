// Security utilities for backend

const rateLimitMap = new Map();

/**
 * Rate limiting middleware
 */
export const rateLimit = (maxRequests = 10, windowMs = 60000) => {
  return (req, res, next) => {
    const identifier = req.ip || req.connection.remoteAddress;
    const now = Date.now();
    
    if (!rateLimitMap.has(identifier)) {
      rateLimitMap.set(identifier, []);
    }
    
    const requests = rateLimitMap.get(identifier);
    const validRequests = requests.filter(time => now - time < windowMs);
    
    if (validRequests.length >= maxRequests) {
      return res.status(429).json({ 
        error: 'Too many requests. Please try again later.',
        retryAfter: Math.ceil(windowMs / 1000)
      });
    }
    
    validRequests.push(now);
    rateLimitMap.set(identifier, validRequests);
    next();
  };
};

/**
 * Sanitizes HTML input to prevent XSS attacks
 */
export const sanitizeHtml = (input) => {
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
export const sanitizeText = (input) => {
  if (typeof input !== 'string') return '';
  
  return input
    .replace(/[<>'"&]/g, '') // Remove dangerous characters
    .replace(/\s+/g, ' ') // Normalize whitespace
    .trim();
};

/**
 * Sanitizes name input (allows letters, spaces, hyphens, apostrophes)
 */
export const sanitizeName = (name) => {
  if (typeof name !== 'string') return '';
  
  return name
    .replace(/[<>"&]/g, '') // Remove dangerous characters but keep apostrophes
    .replace(/\s+/g, ' ') // Normalize whitespace
    .trim();
};

/**
 * Sanitizes email input
 */
export const sanitizeEmail = (email) => {
  if (typeof email !== 'string') return '';
  
  return email
    .toLowerCase()
    .replace(/[^a-z0-9@._-]/g, '') // Keep only valid email characters
    .trim();
};

/**
 * Sanitizes phone number input
 */
export const sanitizePhone = (phone) => {
  if (typeof phone !== 'string') return '';
  
  return phone
    .replace(/[^\d+\-\(\)\s]/g, '') // Keep only digits, +, -, (, ), spaces
    .replace(/\s+/g, ' ') // Normalize spaces
    .trim();
};

/**
 * Validates email format
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= 254;
};

/**
 * Validates phone number format
 */
export const isValidPhone = (phone) => {
  const phoneRegex = /^[\+]?[\d\s\-\(\)]{7,15}$/;
  return phoneRegex.test(phone);
};

/**
 * Validates name (letters, spaces, hyphens, apostrophes)
 */
export const isValidName = (name) => {
  const nameRegex = /^[a-zA-ZÀ-ÿ\s\-']{2,50}$/;
  return nameRegex.test(name) && name.trim().length >= 2;
};

/**
 * Validates address (letters, numbers, spaces, common punctuation)
 */
export const isValidAddress = (address) => {
  const addressRegex = /^[a-zA-Z0-9\s\-.,#/]{5,100}$/;
  return addressRegex.test(address) && address.trim().length >= 5;
};

/**
 * Validates ZIP code
 */
export const isValidZipCode = (zipCode) => {
  const zipRegex = /^[0-9]{4,10}$/;
  return zipRegex.test(zipCode);
};

/**
 * Validates discount code format
 */
export const isValidDiscountCode = (code) => {
  const codeRegex = /^[A-Z0-9]{3,20}$/;
  return codeRegex.test(code);
};

export const validateAndSanitizeInput = (input, type) => {
  if (typeof input !== 'string') {
    return { isValid: false, sanitized: '', error: 'Invalid input type' };
  }

  let sanitized;
  let isValid;
  let error;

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
      sanitized = sanitizeText(input);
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

export const validateCustomerInfo = (customerInfo) => {
  const errors = {};
  
  if (!customerInfo.name) {
    errors.name = 'Name is required';
  } else {
    const nameValidation = validateAndSanitizeInput(customerInfo.name, 'name');
    if (!nameValidation.isValid) {
      errors.name = nameValidation.error;
    }
  }
  
  if (!customerInfo.email) {
    errors.email = 'Email is required';
  } else {
    const emailValidation = validateAndSanitizeInput(customerInfo.email, 'email');
    if (!emailValidation.isValid) {
      errors.email = emailValidation.error;
    }
  }
  
  if (!customerInfo.phone) {
    errors.phone = 'Phone is required';
  } else {
    const phoneValidation = validateAndSanitizeInput(customerInfo.phone, 'phone');
    if (!phoneValidation.isValid) {
      errors.phone = phoneValidation.error;
    }
  }
  
  if (!customerInfo.address) {
    errors.address = 'Address is required';
  } else {
    const addressValidation = validateAndSanitizeInput(customerInfo.address, 'address');
    if (!addressValidation.isValid) {
      errors.address = addressValidation.error;
    }
  }
  
  if (!customerInfo.city) {
    errors.city = 'City is required';
  } else {
    const cityValidation = validateAndSanitizeInput(customerInfo.city, 'text');
    if (!cityValidation.isValid) {
      errors.city = cityValidation.error;
    }
  }
  
  if (!customerInfo.zipCode) {
    errors.zipCode = 'ZIP code is required';
  } else {
    const zipValidation = validateAndSanitizeInput(customerInfo.zipCode, 'zip');
    if (!zipValidation.isValid) {
      errors.zipCode = zipValidation.error;
    }
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      name: validateAndSanitizeInput(customerInfo.name || '', 'name').sanitized,
      email: validateAndSanitizeInput(customerInfo.email || '', 'email').sanitized,
      phone: validateAndSanitizeInput(customerInfo.phone || '', 'phone').sanitized,
      address: validateAndSanitizeInput(customerInfo.address || '', 'address').sanitized,
      city: validateAndSanitizeInput(customerInfo.city || '', 'text').sanitized,
      zipCode: validateAndSanitizeInput(customerInfo.zipCode || '', 'zip').sanitized
    }
  };
};
