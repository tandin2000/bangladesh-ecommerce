"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useRegion } from "@/context/RegionContext";
import Header from "@/components/Header";
import Link from "next/link";

export default function CheckoutPage() {
  const { cart, total, clearCart } = useCart();
  const { selectedRegion, selectedCity } = useRegion();
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "bkash" | "sslcommerz">("cod");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!selectedCity || !selectedRegion) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="max-w-lg mx-auto px-4 py-20 text-center">
          <p className="text-zinc-500">Loading location...</p>
        </main>
      </div>
    );
  }

  const shipping = selectedCity.shippingCost;
  const grandTotal = total + shipping;

  const handlePlaceOrder = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((item) => ({
            productId: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
          })),
          total: grandTotal,
          cityId: selectedCity.id,
          cityName: selectedCity.name,
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Failed to place order");
        setLoading(false);
        return;
      }
      setOrderPlaced(true);
      clearCart();
    } catch {
      setError("Something went wrong");
    }
    setLoading(false);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
        <Header />
        <main className="max-w-lg mx-auto px-4 py-20 text-center">
          <div className="bg-white dark:bg-zinc-900 p-10 rounded-xl border border-zinc-200 dark:border-zinc-800">
            <div className="w-14 h-14 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-5">
              <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-2xl font-semibold text-green-600 mb-2">Order Confirmed</h1>
            <p className="text-zinc-600">Thank you for your order.</p>
            <p className="mt-3 text-sm text-zinc-500">Delivery to {selectedCity.name}, {selectedRegion.name}</p>
            <p className="text-sm text-zinc-500">Estimated: {selectedCity.deliveryDays}</p>
            <Link href="/" className="inline-block mt-6 text-green-600 hover:underline font-medium text-sm">
              Continue Shopping
            </Link>
          </div>
        </main>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
        <Header />
        <main className="max-w-lg mx-auto px-4 py-20 text-center">
          <h1 className="text-xl font-semibold mb-3">Your cart is empty</h1>
          <Link href="/" className="text-green-600 hover:underline text-sm">Return to shop</Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Header />
      <main className="max-w-lg mx-auto px-4 sm:px-6 py-10">
        <h1 className="text-2xl font-semibold mb-6">Checkout</h1>

        <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 mb-5">
          <h2 className="font-medium mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between">
                <span className="text-zinc-600">{item.name} \u00d7 {item.quantity}</span>
                <span>\u09f3{(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between py-3 mt-3 text-sm text-zinc-500 border-t border-zinc-100 dark:border-zinc-800">
            <span>Shipping to {selectedCity.name}</span>
            <span>\u09f3{shipping.toLocaleString()}</span>
          </div>
          <div className="flex justify-between pt-3 font-semibold text-lg border-t border-zinc-100 dark:border-zinc-800">
            <span>Total</span>
            <span>\u09f3{grandTotal.toLocaleString()}</span>
          </div>
          <p className="text-xs text-zinc-400 mt-2">Estimated delivery: {selectedCity.deliveryDays}</p>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800">
          <h2 className="font-medium mb-4">Payment</h2>
          <div className="space-y-2">
            {(["cod", "bkash", "sslcommerz"] as const).map((method) => (
              <label key={method} className="flex items-center gap-3 p-3 rounded-lg border border-zinc-200 dark:border-zinc-700 cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === method}
                  onChange={() => setPaymentMethod(method)}
                  className="w-4 h-4 text-green-600"
                />
                <span className="text-sm">
                  {method === "cod" ? "Cash on Delivery" : method === "bkash" ? "bKash" : "Card / Nagad / Rocket"}
                </span>
              </label>
            ))}
          </div>

          {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

          <button
            onClick={handlePlaceOrder}
            disabled={loading}
            className="w-full mt-5 bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white py-3 rounded-lg font-medium transition-colors"
          >
            {loading ? "Placing order..." : "Place Order"}
          </button>
        </div>
      </main>
    </div>
  );
}
