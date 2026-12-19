"use client";

import Image from "next/image";
import Link from "next/link";
import { Product, getPriceForCity, displayName } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useRegion } from "@/context/RegionContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { selectedCity } = useRegion();

  if (!selectedCity) return null;

  const price = getPriceForCity(product, selectedCity.id);
  const title = displayName(product);

  return (
    <div className="group bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden hover:shadow-xl transition-all duration-300">
      <Link href={`/product/${product.id}`}>
        <div className="relative aspect-[4/3] w-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-zinc-400">No image</div>
          )}
          {product.stock < 5 && product.stock > 0 && (
            <span className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-medium px-2 py-1 rounded">Low stock</span>
          )}
          {product.stock === 0 && (
            <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-medium px-2 py-1 rounded">Out of stock</span>
          )}
        </div>
      </Link>
      <div className="p-5">
        <span className="text-xs font-medium text-green-600 dark:text-green-400 uppercase tracking-wide">
          {product.category}
        </span>
        <Link href={`/product/${product.id}`}>
          <h3 className="text-base font-semibold mt-1.5 text-zinc-900 dark:text-white group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors line-clamp-2">
            {title}
          </h3>
        </Link>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800">
          <span className="text-xl font-bold text-zinc-900 dark:text-white">
            \u09f3{price.toLocaleString()}
          </span>
          <button
            onClick={() => addToCart(product, selectedCity.id)}
            disabled={product.stock === 0}
            className="bg-green-600 hover:bg-green-700 disabled:bg-zinc-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            {product.stock === 0 ? "Sold out" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}
