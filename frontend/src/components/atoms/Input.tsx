import React from 'react';
import { validateAndSanitizeInput } from '../../lib/security';

interface InputProps {
  type?: 'text' | 'email' | 'password' | 'number' | 'tel';
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  onValidation?: (isValid: boolean, error?: string) => void;
}

export const Input: React.FC<InputProps> = ({
  type = 'text',
  placeholder,
  value,
  onChange,
  className = '',
  onValidation
}) => {
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const inputValue = e.target.value;
  
  let validationType: 'text' | 'email' | 'phone' | 'address' | 'name' | 'zip' | 'discount' = 'text';
  
  if (type === 'email') validationType = 'email';
  else if (type === 'tel') validationType = 'phone';
  
  const validation = validateAndSanitizeInput(inputValue, validationType);
  
  if (onValidation) {
    onValidation(validation.isValid, validation.error);
  }
  
  const sanitizedEvent = {
    ...e,
    target: {
      ...e.target,
      value: validation.sanitized
    }
  };
  
  if (onChange) {
    onChange(sanitizedEvent);
  }
};

  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={handleChange}
      className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent ${className}`}
    />
  );
};
