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
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <section className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
            Bangladesh Online Store
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Shopping in <strong>{selectedCity.name}</strong>, {selectedRegion.name}. 
            Delivery: {selectedCity.deliveryDays} · Shipping ৳{selectedCity.shippingCost}
          </p>
          <p className="text-sm text-zinc-500 mt-2">
            Prices and availability are tailored to your selected city. Change location above to see different prices.
          </p>
        </section>

        {loading ? (
          <div className="text-center py-12 text-zinc-500">Loading products...</div>
        ) : locationProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-zinc-500">No products currently available in {selectedCity.name}. Try another city.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {locationProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8 text-center text-zinc-500">
        <p>© 2026 Bangladesh Ecommerce. Built with Next.js for the local market.</p>
        <p className="text-sm mt-2">Payments: Cash on Delivery · bKash · Nagad · SSLCommerz</p>
        <p className="text-sm mt-1">City-specific pricing, availability & shipping.</p>
      </footer>
    </div>
  );
}
