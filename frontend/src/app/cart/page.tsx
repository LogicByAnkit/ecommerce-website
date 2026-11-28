"use client";
import { useCart } from "@/context/CartContext";
import products from "@/data/products.json";
import Link from "next/link";

function formatPrice(paise: number) {
  return `₹${(paise / 100).toLocaleString('en-IN')}`;
}

export default function CartPage() {
  const { cart, cartCount, subtotalInPaise } = useCart();

  if (cartCount === 0) {
    return (
      <div className="p-20 text-center">
        Your cart is empty{" "}
        <Link href="/" className="text-blue-600 underline">
          Go shopping
        </Link>
      </div>
    );
  }

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Your Cart ({cartCount} items)</h1>
      
      {cart.map(item => {
        const prod = (products as any[]).find(p => p.id === item.productId);
        if (!prod) return null;
        return (
          <div key={item.productId} className="flex gap-4 border-b py-4 items-center">
            <img src={prod.imageUrl} alt={prod.name} className="w-20 h-20 object-cover rounded" />
            <div className="flex-1">
              <p className="font-semibold">{prod.name}</p>
              <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
            </div>
            <p className="font-bold">{formatPrice(prod.priceInPaise * item.quantity)}</p>
          </div>
        );
      })}
      
      <div className="mt-6 text-right text-xl font-bold">
        Subtotal: {formatPrice(subtotalInPaise)}
      </div>

      <Link href="/" className="mt-6 inline-block text-sm text-gray-600 underline">
        ← Continue shopping
      </Link>
    </main>
  );
}