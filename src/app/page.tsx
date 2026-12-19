"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import { useRegion } from "@/context/RegionContext";

type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  products: Product[];
};

type Product = {
  id: string;
  name: string;
  localName: string | null;
  description: string;
  basePrice: number;
  cityPrices: Record<string, number> | null;
  image: string;
  stock: number;
  availableIn: string[];
  category: { id: string; name: string; slug: string };
};

function priceFor(product: Product, cityId: string | null) {
  if (cityId && product.cityPrices && product.cityPrices[cityId] != null) {
    return product.cityPrices[cityId];
  }
  return product.basePrice;
}

export default function Home() {
  const { selectedRegion, selectedCity, loading: locLoading } = useRegion();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((data) => { setCategories(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [selectedCity]);

  const cityId = selectedCity?.id ?? null;

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />

      {/* Hero — Apple style */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 pt-24 pb-20 md:pt-32 md:pb-28 text-center">
          <p className="text-[var(--muted)] text-sm font-medium tracking-[0.3em] uppercase mb-6 fade-up">Bangladesh</p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] fade-up fade-up-delay-1">
            Crafted with care.<br />Delivered to you.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-[var(--muted)] max-w-2xl mx-auto fade-up fade-up-delay-2">
            Handwoven textiles, handmade ceramics, and authentic flavors — priced for your city.
          </p>
          {selectedCity && selectedRegion && (
            <p className="mt-8 text-sm text-[var(--muted)] fade-up fade-up-delay-3">
              Shipping to {selectedCity.name} · {selectedCity.deliveryDays} · from ৳{selectedCity.shippingCost}
            </p>
          )}
        </div>
      </section>

      {loading || locLoading ? (
        <div className="max-w-7xl mx-auto px-6 py-20 space-y-16">
          {[1, 2].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-8 bg-[var(--line)] rounded w-1/4 mb-4" />
              <div className="h-4 bg-[var(--line)] rounded w-1/3 mb-8" />
              <div className="flex gap-5">{[1, 2, 3].map((j) => <div key={j} className="w-72 h-80 bg-[var(--line)] rounded-2xl" />)}</div>
            </div>
          ))}
        </div>
      ) : categories.length === 0 ? (
        <div className="text-center py-32">
          <p className="text-lg text-[var(--muted)]">No products available in your area yet.</p>
          <p className="text-sm text-[var(--muted)] mt-2">Try selecting a different city.</p>
        </div>
      ) : (
        <main>
          {categories.map((cat, idx) => {
            const products = cat.products.filter((p) => {
              if (!selectedRegion || !selectedCity) return true;
              const avail = p.availableIn;
              return avail.includes("all") || avail.includes(selectedRegion.id) || avail.includes(selectedCity.id);
            });
            if (products.length === 0) return null;
            return (
              <section key={cat.id} className="py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-6">
                  <div className="flex items-end justify-between mb-10">
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{cat.name}</h2>
                      {cat.description && <p className="text-[var(--muted)] mt-2 max-w-xl">{cat.description}</p>}
                    </div>
                    <Link href={"/category/" + cat.slug} className="text-sm font-medium link-hover hidden sm:block">
                      Shop all →
                    </Link>
                  </div>
                  <div className="product-row">
                    {products.map((product) => (
                      <Link
                        key={product.id}
                        href={"/product/" + product.id}
                        className="group w-72"
                      >
                        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-white">
                          <Image src={product.image} alt={product.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="288px" />
                          {product.stock <= 0 && (
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                              <span className="text-white text-sm font-medium">Out of stock</span>
                            </div>
                          )}
                          {product.stock > 0 && product.stock <= 5 && (
                            <div className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-medium px-2 py-1 rounded-full">
                              Only {product.stock} left
                            </div>
                          )}
                        </div>
                        <div className="mt-4 px-1">
                          <h3 className="font-semibold text-lg leading-tight">{product.localName || product.name}</h3>
                          {product.localName && <p className="text-sm text-[var(--muted)]">({product.name})</p>}
                          <p className="mt-1 font-medium">৳{priceFor(product, cityId).toLocaleString()}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </main>
      )}

      <footer className="border-t border-[var(--line)] mt-8">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <span className="text-lg font-bold">BD Shop</span>
            <p className="text-sm text-[var(--muted)] mt-1">Authentic products from Bangladesh</p>
          </div>
          <p className="text-sm text-[var(--muted)]">© 2026 BD Shop</p>
        </div>
      </footer>
    </div>
  );
}
