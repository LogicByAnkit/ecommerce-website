"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

function formatPrice(paise: number) {
  return `₹${(paise / 100).toLocaleString('en-IN')}`;
}

export default function Navbar() {
  const { cartCount, subtotalInPaise } = useCart();
  return (
    <nav className="sticky top-0 z-10 bg-white border-b px-6 py-4 flex justify-between items-center shadow-sm">
      <Link href="/" className="text-xl font-bold">MyStore</Link>
      <div className="flex gap-4 items-center">
        <span className="text-sm text-gray-600">Subtotal: <b className="text-black">{formatPrice(subtotalInPaise)}</b></span>
        <Link href="/cart" className="bg-black text-white px-4 py-2 rounded-full text-sm font-semibold">
          Cart: {cartCount}
        </Link>
      </div>
    </nav>
  );
}