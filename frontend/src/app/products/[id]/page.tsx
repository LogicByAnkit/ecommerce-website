"use client";
import { useParams } from "next/navigation";
import products from "@/data/products.json";
import { useCart } from "@/context/CartContext";



function formatPrice(paise: number) {
  return `₹${(paise / 100).toLocaleString('en-IN')}`;
}

export default function ProductDetail() {
  const params = useParams();
  const id = params.id as string;
  const product = (products as any[]).find((p) => p.id === id);
  const { addToCart } = useCart();

  if (!product) return <div className="p-10">Product not found</div>;

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-6 grid md:grid-cols-2 gap-6">
        <img src={product.imageUrl} alt={product.name} className="w-full h-96 object-cover rounded-lg" />
        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-gray-500 mt-2">{product.category} • Stock: {product.stock}</p>
          <p className="text-2xl font-bold mt-4">{formatPrice(product.priceInPaise)}</p>
          <p className="mt-4 text-gray-700">{product.description}</p>
          <button onClick={() => addToCart(product.id)} className="mt-6 w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800">
            Add to Cart
          </button>
        </div>
      </div>
    </main>
  );
}