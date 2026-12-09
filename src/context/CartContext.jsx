import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  addLine,
  cartCount,
  cartLines,
  cartSubtotal,
  cartTotal,
  readStoredCart,
  removeLine,
  setLineQuantity,
  writeStoredCart,
} from '../utils/cart';
import { siteConfig } from '../data/siteConfig';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [lines, setLines] = useState(() => readStoredCart());
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState(null);

  useEffect(() => {
    writeStoredCart(lines);
  }, [lines]);

  const addItem = useCallback((id, quantity = 1) => {
    setLines((current) => addLine(current, id, quantity));
    setLastAdded({ id, at: Date.now() });
    setDrawerOpen(true);
  }, []);

  const updateQuantity = useCallback((id, quantity) => {
    setLines((current) => setLineQuantity(current, id, quantity));
  }, []);

  const increment = useCallback((id) => {
    setLines((current) =>
      current.map((line) =>
        line.id === id ? { ...line, quantity: Math.min(99, line.quantity + 1) } : line,
      ),
    );
  }, []);

  const decrement = useCallback((id) => {
    setLines((current) => setLineQuantity(current, id, current.find((l) => l.id === id)?.quantity - 1));
  }, []);

  const removeItem = useCallback((id) => {
    setLines((current) => removeLine(current, id));
  }, []);

  const clearCart = useCallback(() => {
    setLines([]);
  }, []);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const value = useMemo(() => {
    const detailed = cartLines(lines);
    return {
      lines,
      detailedLines: detailed,
      count: cartCount(lines),
      subtotal: cartSubtotal(detailed),
      deliveryFee: siteConfig.delivery.fee,
      total: cartTotal(detailed),
      addItem,
      updateQuantity,
      increment,
      decrement,
      removeItem,
      clearCart,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      lastAdded,
    };
  }, [
    lines,
    addItem,
    updateQuantity,
    increment,
    decrement,
    removeItem,
    clearCart,
    isDrawerOpen,
    openDrawer,
    closeDrawer,
    lastAdded,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside a CartProvider');
  return context;
}
