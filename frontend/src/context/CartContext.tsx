"use client";
import { createContext, useContext, useEffect, useState } from "react";
import products from "@/data/products.json";

type CartItem = { productId: string; quantity: number };

type CartContextType = {
  cart: CartItem[];
  addToCart: (id: string) => void;
  cartCount: number;
  subtotalInPaise: number;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  // Load on first time - fixes F5 checklist
  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) {
      try { setCart(JSON.parse(saved)); } catch {}
    }
  }, []);

  // Save every time cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (id: string) => {
    setCart(prev => {
      const found = prev.find(i => i.productId === id);
      if (found) {
        return prev.map(i => i.productId === id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { productId: id, quantity: 1 }];
    });
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const subtotalInPaise = cart.reduce((sum, item) => {
    const prod = (products as any[]).find(p => p.id === item.productId);
    return sum + (prod ? prod.priceInPaise * item.quantity : 0);
  }, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, cartCount, subtotalInPaise }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be inside CartProvider");
  return ctx;
};