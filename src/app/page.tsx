"use client";

import { useEffect, useState } from "react";
import { filterProductsForLocation, Product } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Header from "@/components/Header";
import { useRegion } from "@/context/RegionContext";

export default function Home() {
  const { selectedRegion, selectedCity } = useRegion();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const locationProducts = filterProductsForLocation(
    products,
    selectedRegion.id,
    selectedCity.id
  );

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="bg-gradient-to-br from-green-700 to-green-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            Authentic Bangladeshi Products
          </h1>
          <p className="text-lg md:text-xl text-green-100 max-w-2xl mx-auto">
            Discover traditional crafts, clothing, and more. Delivered to {selectedCity.name}, {selectedRegion.name}.
          </p>
          <p className="mt-3 text-green-200 text-sm">
            Estimated delivery: {selectedCity.deliveryDays} · Shipping from ৳{selectedCity.shippingCost}
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold">Available in {selectedCity.name}</h2>
          <p className="text-zinc-500 mt-1">Prices shown for your selected location.</p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden animate-pulse">
                <div className="h-52 bg-zinc-200 dark:bg-zinc-800" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-1/3" />
                  <div className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded w-2/3" />
                  <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : locationProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-zinc-500">No products available in {selectedCity.name} right now.</p>
            <p className="text-zinc-400 mt-2">Try selecting a different city above.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {locationProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <span className="text-xl font-bold text-green-700 dark:text-green-400">BD Shop</span>
              <p className="text-sm text-zinc-500 mt-1">Authentic products from Bangladesh</p>
            </div>
            <div className="text-sm text-zinc-500 text-center md:text-right">
              <p>Cash on Delivery · bKash · Cards & more</p>
              <p className="mt-1">© {new Date().getFullYear()} BD Shop. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
