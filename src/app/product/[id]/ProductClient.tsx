"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import { Product, getPriceForCity, displayName } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useRegion } from "@/context/RegionContext";

export default function ProductClient({ id }: { id: string }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { selectedCity, selectedRegion } = useRegion();

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data: Product[]) => {
        const found = data.find((p) => p.id === id);
        setProduct(found || null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-16 text-center text-zinc-500">Loading...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-semibold">Product not found</h1>
          <Link href="/" className="text-green-600 mt-4 inline-block text-sm">Back to shop</Link>
        </div>
      </div>
    );
  }

  if (!selectedCity || !selectedRegion) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-16 text-center text-zinc-500">Loading location...</div>
      </div>
    );
  }

  const price = getPriceForCity(product, selectedCity.id);
  const isAvailable =
    product.availableIn.includes("all") ||
    product.availableIn.includes(selectedRegion.id) ||
    product.availableIn.includes(selectedCity.id);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Header />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link href="/" className="text-sm text-green-600 hover:underline mb-6 inline-block">
          ← Back to shop
        </Link>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="relative aspect-square bg-zinc-100 dark:bg-zinc-800 rounded-xl overflow-hidden">
            {product.image ? (
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-zinc-400">No image</div>
            )}
          </div>

          <div>
            <span className="text-xs font-medium text-green-600 uppercase tracking-wide">
              {product.category?.name || ""}
            </span>
            <h1 className="text-3xl font-semibold mt-2">{displayName(product)}</h1>
            <p className="text-zinc-600 dark:text-zinc-400 mt-4 leading-relaxed">
              {product.description}
            </p>

            <div className="mt-8">
              <span className="text-3xl font-bold">৳{price.toLocaleString()}</span>
              <p className="text-sm text-zinc-500 mt-1">Price for {selectedCity.name}</p>
            </div>

            <div className="mt-6 text-sm text-zinc-500 space-y-1">
              <p>Stock: {product.stock > 0 ? `${product.stock} available` : "Out of stock"}</p>
              <p>Delivery to {selectedCity.name}: {selectedCity.deliveryDays}</p>
            </div>

            {isAvailable && product.stock > 0 ? (
              <button
                onClick={() => addToCart(product, selectedCity.id)}
                className="mt-8 w-full bg-green-600 hover:bg-green-700 text-white py-3.5 rounded-lg font-medium transition-colors"
              >
                Add to Cart
              </button>
            ) : (
              <p className="mt-8 text-red-500 font-medium">Not available in your selected location.</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
