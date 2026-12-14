"use client";

import Image from "next/image";
import { Product, getPriceForCity } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useRegion } from "@/context/RegionContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { selectedCity } = useRegion();
  const price = getPriceForCity(product, selectedCity.id);

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative h-48 w-full">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <span className="text-xs font-medium text-green-600 dark:text-green-400 uppercase tracking-wide">
          {product.category}
        </span>
        <h3 className="text-lg font-semibold mt-1 text-zinc-900 dark:text-white">
          {product.name}
        </h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-zinc-900 dark:text-white">
            ৳{price.toLocaleString()}
          </span>
          <button
            onClick={() => addToCart(product, selectedCity.id)}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
