"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface OrderItem { productId: string; name: string; price: number; quantity: number; }
interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  cityName: string | null;
  status: string;
  createdAt: string;
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/admin/orders")
      .then((r) => {
        if (r.status === 401) { router.push("/admin/login"); return []; }
        return r.json();
      })
      .then(setOrders)
      .finally(() => setLoading(false));
  }, [router]);

  const updateStatus = async (id: string, status: string) => {
    await fetch("/api/admin/orders", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    setOrders(orders.map((o) => o.id === id ? { ...o, status } : o));
  };

  if (loading) return <div className="p-8 text-zinc-500">Loading...</div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Orders</h1>

      <div className="space-y-4">
        {orders.map((o) => (
          <div key={o.id} className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-5">
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="text-xs text-zinc-500">{new Date(o.createdAt).toLocaleString()}</span>
                {o.cityName && <span className="text-xs text-zinc-500 ml-3">\u2192 {o.cityName}</span>}
              </div>
              <select
                value={o.status}
                onChange={(e) => updateStatus(o.id, e.target.value)}
                className="text-sm px-2 py-1 border rounded dark:bg-zinc-800 dark:border-zinc-700"
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div className="space-y-1 text-sm">
              {o.items.map((item, i) => (
                <div key={i} className="flex justify-between">
                  <span>{item.name} \u00d7 {item.quantity}</span>
                  <span>\u09f3{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex justify-between font-semibold">
              <span>Total</span>
              <span>\u09f3{o.total.toLocaleString()}</span>
            </div>
          </div>
        ))}
        {orders.length === 0 && <p className="text-center py-12 text-zinc-500">No orders yet</p>}
      </div>
    </div>
  );
}
