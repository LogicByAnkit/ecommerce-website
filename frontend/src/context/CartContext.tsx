"use client";
import { createContext, useContext, useEffect, useState } from "react";

type CartItem = { productId: string; quantity: number; };
type CartContextType = {
  items: CartItem[];
  addToCart: (productId: string) => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) setItems(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items]);

  const addToCart = (productId: string) => {
    setItems(prev => {
      const exists = prev.find(i => i.productId === productId);
      if (exists) return prev.map(i => i.productId === productId ? {...i, quantity: i.quantity + 1} : i);
      return [...prev, { productId, quantity: 1 }];
    });
    alert("Added to cart!");
  };

  return <CartContext.Provider value={{ items, addToCart }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be inside CartProvider");
  return ctx;
}