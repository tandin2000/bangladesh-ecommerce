"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import Header from "@/components/Header";

export default function CartPage() {
  const { cart, removeFromCart, clearCart, total } = useCart();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Header />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="text-2xl font-semibold mb-6">Your Cart</h1>

        {cart.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800">
            <p className="text-zinc-500 mb-4">Your cart is empty</p>
            <Link href="/" className="inline-block bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800"
                >
                  <div>
                    <h3 className="font-medium">{item.name}</h3>
                    <p className="text-zinc-500 text-sm mt-0.5">
                      \u09f3{item.price.toLocaleString()} \u00d7 {item.quantity}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-semibold">
                      \u09f3{(item.price * item.quantity).toLocaleString()}
                    </span>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-white dark:bg-zinc-900 p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row justify-between items-center gap-4">
              <span className="text-xl font-semibold">Total: \u09f3{total.toLocaleString()}</span>
              <div className="flex gap-3">
                <button
                  onClick={clearCart}
                  className="px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800"
                >
                  Clear
                </button>
                <Link
                  href="/checkout"
                  className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg text-sm font-medium"
                >
                  Checkout
                </Link>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
