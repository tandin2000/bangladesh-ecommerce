"use client";

import { useEffect, useState } from "react";
import { filterProductsForLocation, Product } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Header from "@/components/Header";
import { useRegion } from "@/context/RegionContext";

export default function Home() {
  const { selectedRegion, selectedCity, loading: locLoading } = useRegion();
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

  const locationProducts = selectedRegion && selectedCity
    ? filterProductsForLocation(products, selectedRegion.id, selectedCity.id)
    : [];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Header />

      <section className="bg-gradient-to-b from-green-800 to-green-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
          <p className="text-green-200 text-sm font-medium tracking-widest uppercase mb-4">Bangladesh</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Authentic Products, Delivered
          </h1>
          <p className="text-lg text-green-100 max-w-xl mx-auto leading-relaxed">
            Traditional crafts and modern essentials, priced for your city.
          </p>
          {selectedCity && selectedRegion && (
            <p className="mt-6 text-green-200 text-sm">
              Shipping to {selectedCity.name}, {selectedRegion.name} \u00b7 {selectedCity.deliveryDays} \u00b7 from \u09f3{selectedCity.shippingCost}
            </p>
          )}
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold">
              {selectedCity ? `Available in ${selectedCity.name}` : "Products"}
            </h2>
            <p className="text-zinc-500 mt-1 text-sm">Prices shown for your selected location</p>
          </div>
        </div>

        {loading || locLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden animate-pulse">
                <div className="aspect-[4/3] bg-zinc-200 dark:bg-zinc-800" />
                <div className="p-5 space-y-3">
                  <div className="h-3 bg-zinc-200 dark:bg-zinc-800 rounded w-1/4" />
                  <div className="h-5 bg-zinc-200 dark:bg-zinc-800 rounded w-3/4" />
                  <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : locationProducts.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800">
            <p className="text-lg text-zinc-500">No products available here yet.</p>
            <p className="text-zinc-400 mt-2 text-sm">Try selecting a different city.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {locationProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <span className="text-lg font-semibold text-green-700 dark:text-green-400">BD Shop</span>
              <p className="text-sm text-zinc-500 mt-0.5">Authentic products from Bangladesh</p>
            </div>
            <p className="text-sm text-zinc-500">\u00a9 2026 BD Shop</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
