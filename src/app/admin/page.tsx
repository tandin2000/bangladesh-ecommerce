"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/data/products";

export default function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState({
    name: "",
    description: "",
    basePrice: "",
    image: "",
    category: "",
    stock: "",
    availableIn: "all",
    cityPrices: "{}",
  });
  const router = useRouter();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/admin/products");
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json();
      setProducts(data);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const resetForm = () => {
    setEditing(null);
    setForm({
      name: "",
      description: "",
      basePrice: "",
      image: "",
      category: "",
      stock: "",
      availableIn: "all",
      cityPrices: "{}",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let cityPrices = {};
    try {
      cityPrices = JSON.parse(form.cityPrices || "{}");
    } catch {
      alert("Invalid JSON for city prices");
      return;
    }

    const payload = {
      name: form.name,
      description: form.description,
      basePrice: Number(form.basePrice),
      image: form.image,
      category: form.category,
      stock: Number(form.stock),
      availableIn: form.availableIn.split(",").map((s) => s.trim()).filter(Boolean),
      cityPrices,
    };

    const method = editing ? "PUT" : "POST";
    const body = editing ? { ...payload, id: editing.id } : payload;

    const res = await fetch("/api/admin/products", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      resetForm();
      fetchProducts();
    } else {
      alert("Failed to save");
    }
  };

  const handleEdit = (product: Product) => {
    setEditing(product);
    setForm({
      name: product.name,
      description: product.description,
      basePrice: String(product.basePrice),
      image: product.image,
      category: product.category,
      stock: String(product.stock),
      availableIn: product.availableIn.join(", "),
      cityPrices: JSON.stringify(product.cityPrices || {}, null, 2),
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    const res = await fetch(`/api/admin/products?id=${id}`, { method: "DELETE" });
    if (res.ok) fetchProducts();
  };

  if (loading) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <header className="border-b bg-white dark:bg-zinc-900 px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Admin Dashboard</h1>
        <button onClick={handleLogout} className="text-sm text-red-600 hover:underline">
          Logout
        </button>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border">
            <h2 className="text-lg font-semibold mb-4">
              {editing ? "Edit Product" : "Add New Product"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700"
                required
              />
              <textarea
                placeholder="Description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700"
                rows={2}
              />
              <input
                type="number"
                placeholder="Base Price (BDT)"
                value={form.basePrice}
                onChange={(e) => setForm({ ...form, basePrice: e.target.value })}
                className="w-full px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700"
                required
              />
              <input
                placeholder="Image URL"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="w-full px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700"
              />
              <input
                placeholder="Category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700"
              />
              <input
                type="number"
                placeholder="Stock"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className="w-full px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700"
              />
              <input
                placeholder="Available in (comma separated: all, dhaka, dhaka-city, ...)"
                value={form.availableIn}
                onChange={(e) => setForm({ ...form, availableIn: e.target.value })}
                className="w-full px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700"
              />
              <textarea
                placeholder='City prices JSON e.g. {"dhaka-city": 4200}'
                value={form.cityPrices}
                onChange={(e) => setForm({ ...form, cityPrices: e.target.value })}
                className="w-full px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700 font-mono text-sm"
                rows={3}
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
                >
                  {editing ? "Update" : "Add Product"}
                </button>
                {editing && (
                  <button type="button" onClick={resetForm} className="px-4 py-2 border rounded">
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* List */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Products ({products.length})</h2>
            <div className="space-y-3 max-h-[70vh] overflow-y-auto">
              {products.map((p) => (
                <div key={p.id} className="bg-white dark:bg-zinc-900 p-4 rounded-lg border flex justify-between items-start">
                  <div>
                    <div className="font-medium">{p.name}</div>
                    <div className="text-sm text-zinc-500">৳{p.basePrice.toLocaleString()} · Stock: {p.stock}</div>
                    <div className="text-xs text-zinc-400 mt-1">{p.availableIn.join(", ")}</div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleEdit(p)} className="text-sm text-blue-600">Edit</button>
                    <button onClick={() => handleDelete(p.id)} className="text-sm text-red-600">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
