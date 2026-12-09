import { productById } from '../data/products.js';
import { siteConfig } from '../data/siteConfig.js';

/**
 * Cart maths. All amounts are integers (whole Kenyan shillings).
 * A line is `{ id, quantity }`; product data is joined in at read time so a
 * catalogue change is reflected without rewriting stored state.
 */

export const CART_STORAGE_KEY = 'kitujaba.cart.v1';

export function readStoredCart() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((line) => line && typeof line.id === 'string' && productById[line.id])
      .map((line) => ({
        id: line.id,
        quantity: Math.min(99, Math.max(1, Math.floor(Number(line.quantity) || 1))),
      }));
  } catch {
    return [];
  }
}

export function writeStoredCart(lines) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
  } catch {
    /* storage unavailable — the cart still works for this session */
  }
}

export function cartLines(lines) {
  return lines
    .map((line) => {
      const product = productById[line.id];
      if (!product) return null;
      return {
        id: product.id,
        ref: product.ref,
        name: product.name,
        price: product.price,
        image: product.image,
        imageAlt: product.imageAlt,
        quantity: line.quantity,
        lineTotal: product.price * line.quantity,
      };
    })
    .filter(Boolean);
}

export function cartSubtotal(lines) {
  return lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
}

export function cartCount(lines) {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

export function cartTotal(lines, deliveryFee = siteConfig.delivery.fee) {
  const subtotal = cartSubtotal(lines);
  if (subtotal === 0) return 0;
  return subtotal + deliveryFee;
}

export function addLine(lines, id, quantity = 1) {
  const existing = lines.find((line) => line.id === id);
  if (existing) {
    return lines.map((line) =>
      line.id === id
        ? { ...line, quantity: Math.min(99, line.quantity + quantity) }
        : line,
    );
  }
  return [...lines, { id, quantity: Math.min(99, Math.max(1, quantity)) }];
}

export function setLineQuantity(lines, id, quantity) {
  const next = Math.min(99, Math.max(0, Math.floor(Number(quantity) || 0)));
  if (next === 0) return lines.filter((line) => line.id !== id);
  return lines.map((line) => (line.id === id ? { ...line, quantity: next } : line));
}

export function removeLine(lines, id) {
  return lines.filter((line) => line.id !== id);
}
