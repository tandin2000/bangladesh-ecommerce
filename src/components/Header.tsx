"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import RegionSelector from "./RegionSelector";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const router = useRouter();
  const { cart } = useCart();
  const count = cart.reduce((n: number, i: { quantity: number }) => n + i.quantity, 0);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[var(--background)]/80 border-b border-[var(--line)]">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight">BD Shop</Link>
        <div className="flex items-center gap-6">
          <RegionSelector />
          <Link href="/cart" className="relative text-sm font-medium link-hover">
            Cart
            {count > 0 && <span className="absolute -top-2 -right-3 bg-[var(--accent)] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{count}</span>}
          </Link>
        </div>
      </div>
    </header>
  );
}
