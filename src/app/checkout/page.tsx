"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useRegion } from "@/context/RegionContext";
import Header from "@/components/Header";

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
      <div className="min-h-screen bg-zinc-50 dark:bg-black">
        <Header />
        <main className="max-w-2xl mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold text-green-600 mb-4">Order Placed!</h1>
          <p className="text-lg">Thank you for your order in {selectedCity.name}, {selectedRegion.name}.</p>
          <p className="mt-2 text-zinc-500">Payment method: {paymentMethod.toUpperCase()}</p>
          <p className="text-sm text-zinc-500 mt-1">Estimated delivery: {selectedCity.deliveryDays}</p>
        </main>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black">
        <Header />
        <main className="max-w-2xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold">Your cart is empty</h1>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <Header />
      <main className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Checkout</h1>
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg border mb-6">
          <h2 className="font-semibold mb-4">Order Summary — {selectedCity.name}</h2>
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between py-2">
              <span>{item.name} × {item.quantity}</span>
              <span>৳{(item.price * item.quantity).toLocaleString()}</span>
            </div>
          ))}
          <div className="flex justify-between py-2 text-zinc-600">
            <span>Shipping ({selectedCity.name})</span>
            <span>৳{shipping.toLocaleString()}</span>
          </div>
          <div className="border-t mt-4 pt-4 font-bold text-lg">
            Total: ৳{grandTotal.toLocaleString()}
          </div>
          <p className="text-xs text-zinc-500 mt-2">Delivery: {selectedCity.deliveryDays}</p>
          <p className="text-xs text-zinc-500 mt-1">Prices locked at time of adding to cart for your city.</p>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg border">
          <h2 className="font-semibold mb-4">Payment Method</h2>
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === "cod"}
                onChange={() => setPaymentMethod("cod")}
                className="w-4 h-4"
              />
              <span>Cash on Delivery (COD) — Most popular in Bangladesh</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === "bkash"}
                onChange={() => setPaymentMethod("bkash")}
                className="w-4 h-4"
              />
              <span>bKash</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === "sslcommerz"}
                onChange={() => setPaymentMethod("sslcommerz")}
                className="w-4 h-4"
              />
              <span>SSLCommerz (Cards, Nagad, Rocket, etc.)</span>
            </label>
          </div>

          <button
            onClick={handlePlaceOrder}
            className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-medium text-lg"
          >
            Place Order
          </button>
          <p className="text-xs text-zinc-500 mt-3 text-center">
            For live payments, integrate SSLCommerz or bKash merchant APIs. See README for details.
          </p>
        </div>
      </main>
    </div>
  );
}
