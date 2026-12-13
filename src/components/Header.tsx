"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import RegionSelector from "@/components/RegionSelector";

export default function Header() {
  const { cart } = useCart();
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-green-700 dark:text-green-400">
          BD Shop
        </Link>
        <div className="flex items-center gap-6">
          <RegionSelector />
          <nav className="flex items-center gap-6">
            <Link href="/" className="hover:text-green-600">Home</Link>
            <Link href="/cart" className="relative hover:text-green-600">
              Cart
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-green-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
