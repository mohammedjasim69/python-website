import { OrderStatus, PaymentStatus, FulfillmentStatus } from '@bd-ecom/shared-types';

/**
 * Format price in BDT (Bangladeshi Taka)
 */
export function formatPriceBDT(amount: number, showSymbol = true): string {
  const formatted = new Intl.NumberFormat('en-BD', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
  
  return showSymbol ? `৳${formatted}` : formatted;
}

/**
 * Format price in USD
 */
export function formatPriceUSD(amount: number, showSymbol = true): string {
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
  
  return showSymbol ? `$${formatted}` : formatted;
}

/**
 * Generate a unique order number
 */
export function generateOrderNumber(): string {
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  
  return `ORD-${year}${month}${day}-${random}`;
}

/**
 * Generate a unique SKU
 */
export function generateSKU(prefix: string, productId: string): string {
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${productId}-${random}`;
}

/**
 * Validate Bangladesh phone number
 */
export function isValidBangladeshPhone(phone: string): boolean {
  const pattern = /^(?:\+88|0088)?01[13-9]\d{8}$/;
  return pattern.test(phone.replace(/[\s\-]/g, ''));
}

/**
 * Validate Bangladesh email
 */
export function isValidEmail(email: string): boolean {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

/**
 * Get order status label with Bangla translation
 */
export function getOrderStatusLabel(status: OrderStatus, lang: 'en' | 'bn' = 'en'): string {
  const labels: Record<OrderStatus, { en: string; bn: string }> = {
    [OrderStatus.PENDING]: { en: 'Pending', bn: 'অমীমাংসিত' },
    [OrderStatus.CONFIRMED]: { en: 'Confirmed', bn: 'নিশ্চিত' },
    [OrderStatus.PROCESSING]: { en: 'Processing', bn: 'প্রক্রিয়াধীন' },
    [OrderStatus.SHIPPED]: { en: 'Shipped', bn: 'প্রেরিত' },
    [OrderStatus.DELIVERED]: { en: 'Delivered', bn: 'বিতরণ করা' },
    [OrderStatus.CANCELLED]: { en: 'Cancelled', bn: 'বাতিল' },
    [OrderStatus.REFUNDED]: { en: 'Refunded', bn: 'ফেরত' },
  };
  
  return labels[status][lang];
}

/**
 * Get payment status label with Bangla translation
 */
export function getPaymentStatusLabel(status: PaymentStatus, lang: 'en' | 'bn' = 'en'): string {
  const labels: Record<PaymentStatus, { en: string; bn: string }> = {
    [PaymentStatus.PENDING]: { en: 'Pending', bn: 'অমীমাংসিত' },
    [PaymentStatus.PAID]: { en: 'Paid', bn: 'পরিশোধিত' },
    [PaymentStatus.FAILED]: { en: 'Failed', bn: 'ব্যর্থ' },
    [PaymentStatus.REFUNDED]: { en: 'Refunded', bn: 'ফেরত' },
    [PaymentStatus.PARTIALLY_REFUNDED]: { en: 'Partially Refunded', bn: 'আংশিক ফেরত' },
  };
  
  return labels[status][lang];
}

/**
 * Get fulfillment status label with Bangla translation
 */
export function getFulfillmentStatusLabel(status: FulfillmentStatus, lang: 'en' | 'bn' = 'en'): string {
  const labels: Record<FulfillmentStatus, { en: string; bn: string }> = {
    [FulfillmentStatus.UNFULFILLED]: { en: 'Unfulfilled', bn: 'অপূর্ণ' },
    [FulfillmentStatus.PARTIAL]: { en: 'Partial', bn: 'আংশিক' },
    [FulfillmentStatus.FULFILLED]: { en: 'Fulfilled', bn: 'পূর্ণ' },
    [FulfillmentStatus.RETURNED]: { en: 'Returned', bn: 'ফেরত' },
  };
  
  return labels[status][lang];
}

/**
 * Calculate discount percentage
 */
export function calculateDiscountPercent(originalPrice: number, discountedPrice: number): number {
  if (originalPrice <= 0) return 0;
  return Math.round(((originalPrice - discountedPrice) / originalPrice) * 100);
}

/**
 * Calculate shipping cost based on division and weight
 */
export function calculateShippingCost(
  division: string,
  weightKg: number,
  isExpress = false
): number {
  const baseRates: Record<string, number> = {
    'Dhaka': 60,
    'Chittagong': 120,
    'Rajshahi': 150,
    'Khulna': 150,
    'Barisal': 150,
    'Sylhet': 150,
    'Rangpur': 150,
    'Mymensingh': 120,
  };
  
  const baseRate = baseRates[division] || 150;
  const weightMultiplier = Math.ceil(weightKg);
  const expressMultiplier = isExpress ? 1.5 : 1;
  
  return baseRate * weightMultiplier * expressMultiplier;
}

/**
 * Slugify text for URLs
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Parse JWT token payload (without verification)
 */
export function parseJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      Buffer.from(base64, 'base64').toString('utf-8')
        .split('').map(char => 
          '%' + ('00' + char.charCodeAt(0).toString(16)).slice(-2)
        ).join('')
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

/**
 * Debounce function
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Throttle function
 */
export function throttle<T extends (...args: unknown[]) => unknown>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle = false;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Deep clone an object
 */
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Check if object is empty
 */
export function isEmptyObject(obj: Record<string, unknown>): boolean {
  return Object.keys(obj).length === 0;
}

/**
 * Get nested property from object
 */
export function getNestedProperty<T>(obj: Record<string, unknown>, path: string): T | undefined {
  return path.split('.').reduce((current: unknown, key: string) => {
    if (current && typeof current === 'object') {
      return (current as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj) as T | undefined;
}

/**
 * Convert to title case
 */
export function toTitleCase(str: string): string {
  return str.replace(/\w\S*/g, txt => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
}

/**
 * Generate random string
 */
export function generateRandomString(length: number): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Hash password (simple hash for demo - use bcrypt in production)
 */
export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Sleep utility
 */
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
