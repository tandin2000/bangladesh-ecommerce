"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import Header from "@/components/Header";

export default function CartPage() {
  const { cart, removeFromCart, clearCart, total } = useCart();

  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

        {cart.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-zinc-900 rounded-2xl border">
            <p className="text-xl text-zinc-500 mb-4">Your cart is empty</p>
            <Link href="/" className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-medium">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between bg-white dark:bg-zinc-900 p-5 rounded-2xl border"
                >
                  <div>
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                    <p className="text-zinc-500 text-sm mt-1">
                      ৳{item.price.toLocaleString()} × {item.quantity}
                    </p>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="font-bold text-lg">
                      ৳{(item.price * item.quantity).toLocaleString()}
                    </span>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 text-sm font-medium"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-white dark:bg-zinc-900 p-6 rounded-2xl border flex flex-col sm:flex-row justify-between items-center gap-4">
              <span className="text-2xl font-bold">Total: ৳{total.toLocaleString()}</span>
              <div className="flex gap-3">
                <button
                  onClick={clearCart}
                  className="px-5 py-2.5 border rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800"
                >
                  Clear
                </button>
                <Link
                  href="/checkout"
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-xl font-medium"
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
