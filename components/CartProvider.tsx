'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { OrderItem } from '@/lib/validation';

const CART_KEY = 'virello_request_cart';

type CartState = OrderItem[];

const CartContext = createContext<{
  cart: CartState;
  addItem: (item: Omit<OrderItem, 'qty'> & { qty?: number }) => void;
  removeItem: (sku: string) => void;
  updateQty: (sku: string, qty: number) => void;
  setComment: (sku: string, comment: string) => void;
  clearCart: () => void;
} | null>(null);

function loadCart(): CartState {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartState;
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart(cart: CartState) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartState>([]);

  useEffect(() => {
    setCart(loadCart());
  }, []);

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  const addItem = useCallback((item: Omit<OrderItem, 'qty'> & { qty?: number }) => {
    const qty = item.qty ?? 1;
    setCart((prev) => {
      const existing = prev.find((i) => i.sku === item.sku);
      if (existing) {
        return prev.map((i) => (i.sku === item.sku ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { ...item, qty }];
    });
  }, []);

  const removeItem = useCallback((sku: string) => {
    setCart((prev) => prev.filter((i) => i.sku !== sku));
  }, []);

  const updateQty = useCallback((sku: string, qty: number) => {
    if (qty < 1) {
      setCart((prev) => prev.filter((i) => i.sku !== sku));
      return;
    }
    setCart((prev) => prev.map((i) => (i.sku === sku ? { ...i, qty } : i)));
  }, []);

  const setComment = useCallback((sku: string, comment: string) => {
    setCart((prev) => prev.map((i) => (i.sku === sku ? { ...i, comment } : i)));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, updateQty, setComment, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
