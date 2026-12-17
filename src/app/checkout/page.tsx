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

  const shipping = selectedCity.shippingCost;
  const grandTotal = total + shipping;

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="max-w-lg mx-auto px-4 py-20 text-center">
          <div className="bg-white dark:bg-zinc-900 p-10 rounded-2xl border">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-green-600 mb-2">Order Confirmed</h1>
            <p className="text-lg">Thank you for shopping with us.</p>
            <p className="mt-4 text-zinc-500">Delivery to {selectedCity.name}, {selectedRegion.name}</p>
            <p className="text-sm text-zinc-500 mt-1">Estimated arrival: {selectedCity.deliveryDays}</p>
            <Link href="/" className="inline-block mt-8 text-green-600 hover:underline font-medium">
              Continue Shopping
            </Link>
          </div>
        </main>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="max-w-lg mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
          <Link href="/" className="text-green-600 hover:underline">Return to shop</Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-lg mx-auto px-4 sm:px-6 py-10">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border mb-6">
          <h2 className="font-semibold text-lg mb-4">Order Summary</h2>
          <div className="space-y-3 text-sm">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between">
                <span>{item.name} × {item.quantity}</span>
                <span>৳{(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between py-3 mt-4 text-zinc-600 border-t">
            <span>Shipping to {selectedCity.name}</span>
            <span>৳{shipping.toLocaleString()}</span>
          </div>
          <div className="flex justify-between pt-3 font-bold text-xl border-t">
            <span>Total</span>
            <span>৳{grandTotal.toLocaleString()}</span>
          </div>
          <p className="text-xs text-zinc-500 mt-3">Estimated delivery: {selectedCity.deliveryDays}</p>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border">
          <h2 className="font-semibold text-lg mb-4">Payment Method</h2>
          <div className="space-y-3">
            <label className="flex items-center gap-3 p-3 rounded-xl border cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800">
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === "cod"}
                onChange={() => setPaymentMethod("cod")}
                className="w-4 h-4 text-green-600"
              />
              <span>Cash on Delivery</span>
            </label>
            <label className="flex items-center gap-3 p-3 rounded-xl border cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800">
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === "bkash"}
                onChange={() => setPaymentMethod("bkash")}
                className="w-4 h-4 text-green-600"
              />
              <span>bKash</span>
            </label>
            <label className="flex items-center gap-3 p-3 rounded-xl border cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800">
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === "sslcommerz"}
                onChange={() => setPaymentMethod("sslcommerz")}
                className="w-4 h-4 text-green-600"
              />
              <span>Card / Nagad / Rocket</span>
            </label>
          </div>

          <button
            onClick={handlePlaceOrder}
            className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-medium text-lg transition-colors"
          >
            Place Order
          </button>
        </div>
      </main>
    </div>
  );
}
