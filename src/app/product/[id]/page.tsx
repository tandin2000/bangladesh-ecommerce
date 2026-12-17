"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import { Product, getPriceForCity } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useRegion } from "@/context/RegionContext";

export default function ProductPage() {
  const params = useParams();
  const id = params.id as string;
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
      <div className="min-h-screen">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-16 text-center text-zinc-500">Loading...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold">Product not found</h1>
          <Link href="/" className="text-green-600 mt-4 inline-block">Back to shop</Link>
        </div>
      </div>
    );
  }

  const price = getPriceForCity(product, selectedCity.id);
  const isAvailable =
    product.availableIn.includes("all") ||
    product.availableIn.includes(selectedRegion.id) ||
    product.availableIn.includes(selectedCity.id);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link href="/" className="text-sm text-green-600 hover:underline mb-6 inline-block">
          ← Back to shop
        </Link>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="relative aspect-square bg-zinc-100 dark:bg-zinc-800 rounded-2xl overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div>
            <span className="text-sm font-medium text-green-600 uppercase tracking-wider">
              {product.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold mt-2">{product.name}</h1>
            <p className="text-zinc-600 dark:text-zinc-400 mt-4 leading-relaxed">
              {product.description}
            </p>

            <div className="mt-8">
              <span className="text-4xl font-bold">৳{price.toLocaleString()}</span>
              <p className="text-sm text-zinc-500 mt-1">Price for {selectedCity.name}</p>
            </div>

            <div className="mt-6 text-sm text-zinc-500">
              <p>Stock: {product.stock > 0 ? `${product.stock} available` : "Out of stock"}</p>
              <p className="mt-1">Delivery to {selectedCity.name}: {selectedCity.deliveryDays}</p>
            </div>

            {isAvailable && product.stock > 0 ? (
              <button
                onClick={() => addToCart(product, selectedCity.id)}
                className="mt-8 w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl text-lg font-medium transition-colors"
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
