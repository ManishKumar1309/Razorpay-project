const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_REGEX = /^[A-Za-z][A-Za-z\s.'-]*$/;
const AMOUNT_REGEX = /^\d+(\.\d{1,2})?$/;

/**
 * Validates the customer's full name.
 * @param {string} value
 * @returns {string} Error message or empty string if valid.
 */
export function validateFullName(value) {
  const trimmed = String(value ?? '').trim();
  if (!trimmed) {
    return 'Full name is required.';
  }
  if (trimmed.length < 2) {
    return 'Full name must be at least 2 characters.';
  }
  if (trimmed.length > 100) {
    return 'Full name must be 100 characters or fewer.';
  }
  if (!NAME_REGEX.test(trimmed)) {
    return 'Please enter a valid full name using letters only.';
  }
  return '';
}

/**
 * Validates an email address.
 * @param {string} value
 * @returns {string} Error message or empty string if valid.
 */
export function validateEmail(value) {
  const trimmed = String(value ?? '').trim();
  if (!trimmed) {
    return 'Email address is required.';
  }
  if (trimmed.includes('..') || !EMAIL_REGEX.test(trimmed)) {
    return 'Please enter a valid email address.';
  }
  return '';
}

/**
 * Validates a 10-digit Indian mobile number (without the +91 prefix).
 * @param {string} value
 * @returns {string} Error message or empty string if valid.
 */
export function validatePhone(value) {
  const cleaned = String(value ?? '').trim();
  if (!cleaned) {
    return 'Mobile number is required.';
  }
  if (!/^\d{10}$/.test(cleaned)) {
    return 'Enter a valid 10-digit Indian mobile number.';
  }
  if (!/^[6-9]\d{9}$/.test(cleaned)) {
    return 'Indian mobile numbers must start with 6, 7, 8, or 9.';
  }
  return '';
}

/**
 * Validates the payment amount in INR (minimum ₹1, up to 2 decimal places).
 * @param {string} value
 * @returns {string} Error message or empty string if valid.
 */
export function validateAmount(value) {
  const trimmed = String(value ?? '').trim();
  if (!trimmed) {
    return 'Payment amount is required.';
  }
  if (!AMOUNT_REGEX.test(trimmed)) {
    return 'Enter a valid amount with up to 2 decimal places.';
  }
  const numeric = Number(trimmed);
  if (!Number.isFinite(numeric) || numeric < 1) {
    return 'Minimum payment amount is ₹1.';
  }
  return '';
}

/**
 * Validates a single form field by name.
 * @param {string} fieldName
 * @param {string} value
 * @returns {string}
 */
export function validateField(fieldName, value) {
  switch (fieldName) {
    case 'fullName':
      return validateFullName(value);
    case 'email':
      return validateEmail(value);
    case 'phone':
      return validatePhone(value);
    case 'amount':
      return validateAmount(value);
    default:
      return '';
  }
}

/**
 * Validates all fields in the payment form.
 * @param {{ fullName: string, email: string, phone: string, amount: string }} values
 * @returns {{ isValid: boolean, errors: Record<string, string> }}
 */
export function validatePaymentForm(values) {
  const errors = {
    fullName: validateFullName(values.fullName),
    email: validateEmail(values.email),
    phone: validatePhone(values.phone),
    amount: validateAmount(values.amount),
  };

  const isValid = Object.values(errors).every((error) => !error);
  return { isValid, errors };
}

/**
 * Formats a numeric value or valid numeric string as INR currency.
 * @param {string | number} value
 * @returns {string}
 */
export function formatINR(value) {
  const num = Number(value);
  if (!Number.isFinite(num) || value === '' || value === null || value === undefined) {
    return '—';
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
}
