import products from "@/data/products.json";
import Link from "next/link";

function formatPrice(paise: number) {
  return `₹${(paise / 100).toLocaleString('en-IN')}`;
}

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">My Ecommerce Store</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {products.map((p: any) => (
          <div key={p.id} className="bg-white rounded-xl shadow p-4 flex flex-col">
            <img src={p.imageUrl} alt={p.name} className="h-48 w-full object-cover rounded-lg mb-3" />
            <h2 className="font-semibold text-lg">{p.name}</h2>
            <p className="text-gray-600 text-sm">{p.category}</p>
            <p className="font-bold mt-2">{formatPrice(p.priceInPaise)}</p>
            <Link href={`/products/${p.id}`} className="mt-3 bg-black text-white text-center py-2 rounded-lg">
              View
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}