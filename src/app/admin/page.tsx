"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Stats {
  totalProducts: number;
  totalStock: number;
  lowStock: number;
  totalOrders: number;
  revenue: number;
  pendingOrders: number;
  regions: number;
  cities: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => {
        if (r.status === 401) {
          router.push("/admin/login");
          return null;
        }
        return r.json();
      })
      .then((data) => {
        if (data) setStats(data);
      })
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) {
    return <div className="p-8 text-zinc-500">Loading dashboard...</div>;
  }

  if (!stats) return null;

  const cards = [
    { label: "Total Products", value: stats.totalProducts, color: "text-blue-600" },
    { label: "Total Stock", value: stats.totalStock, color: "text-green-600" },
    { label: "Low Stock (<5)", value: stats.lowStock, color: "text-amber-600" },
    { label: "Total Orders", value: stats.totalOrders, color: "text-purple-600" },
    { label: "Pending Orders", value: stats.pendingOrders, color: "text-orange-600" },
    { label: "Revenue (BDT)", value: `\u09f3${stats.revenue.toLocaleString()}`, color: "text-emerald-600" },
    { label: "Regions", value: stats.regions, color: "text-cyan-600" },
    { label: "Cities", value: stats.cities, color: "text-indigo-600" },
  ];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-1">Dashboard</h1>
      <p className="text-zinc-500 mb-8">Overview of your store</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <div key={card.label} className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-5">
            <p className="text-sm text-zinc-500">{card.label}</p>
            <p className={`text-2xl font-bold mt-1 ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6">
          <h2 className="font-semibold mb-4">Quick Actions</h2>
          <div className="space-y-2">
            <a href="/admin/products" className="block text-green-600 hover:underline">→ Manage Products</a>
            <a href="/admin/regions" className="block text-green-600 hover:underline">→ Manage Regions</a>
            <a href="/admin/cities" className="block text-green-600 hover:underline">→ Manage Cities</a>
            <a href="/admin/orders" className="block text-green-600 hover:underline">→ View Orders</a>
          </div>
        </div>
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6">
          <h2 className="font-semibold mb-4">Inventory Alerts</h2>
          {stats.lowStock > 0 ? (
            <p className="text-amber-600">{stats.lowStock} product(s) have low stock. Check Products to restock.</p>
          ) : (
            <p className="text-green-600">All products have healthy stock levels.</p>
          )}
        </div>
      </div>
    </div>
  );
}
