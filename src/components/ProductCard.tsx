"use client";

import Image from "next/image";
import Link from "next/link";
import { Product, getPriceForCity } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useRegion } from "@/context/RegionContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { selectedCity } = useRegion();
  const price = getPriceForCity(product, selectedCity.id);

  return (
    <div className="group bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden hover:shadow-lg transition-all duration-200">
      <Link href={`/product/${product.id}`}>
        <div className="relative h-52 w-full bg-zinc-100 dark:bg-zinc-800">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </Link>
      <div className="p-5">
        <span className="text-xs font-medium text-green-600 dark:text-green-400 uppercase tracking-wider">
          {product.category}
        </span>
        <Link href={`/product/${product.id}`}>
          <h3 className="text-lg font-semibold mt-1 text-zinc-900 dark:text-white group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-5">
          <span className="text-2xl font-bold text-zinc-900 dark:text-white">
            ৳{price.toLocaleString()}
          </span>
          <button
            onClick={() => addToCart(product, selectedCity.id)}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
