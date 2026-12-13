"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import Header from "@/components/Header";

export default function CartPage() {
  const { cart, removeFromCart, clearCart, total } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black">
        <Header />
        <main className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
          <Link href="/" className="text-green-600 hover:underline">
            Continue Shopping
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-white dark:bg-zinc-900 p-4 rounded-lg border"
            >
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-zinc-500">
                  ৳{item.price.toLocaleString()} × {item.quantity}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-bold">
                  ৳{(item.price * item.quantity).toLocaleString()}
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
        <div className="mt-8 border-t pt-6 flex justify-between items-center">
          <span className="text-2xl font-bold">Total: ৳{total.toLocaleString()}</span>
          <div className="space-x-4">
            <button
              onClick={clearCart}
              className="px-4 py-2 border rounded-lg"
            >
              Clear Cart
            </button>
            <Link
              href="/checkout"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium inline-block"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
