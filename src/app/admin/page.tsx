"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/data/products";
import { regions, Region, City } from "@/data/regions";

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
  });
  const [availableIn, setAvailableIn] = useState<string[]>(["all"]);
  const [cityPrices, setCityPrices] = useState<{ cityId: string; price: string }[]>([]);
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
    });
    setAvailableIn(["all"]);
    setCityPrices([]);
  };

  const toggleAvailable = (id: string) => {
    setAvailableIn((prev) => {
      if (id === "all") {
        return prev.includes("all") ? [] : ["all"];
      }
      const withoutAll = prev.filter((x) => x !== "all");
      if (withoutAll.includes(id)) {
        return withoutAll.filter((x) => x !== id);
      }
      return [...withoutAll, id];
    });
  };

  const addCityPrice = () => {
    setCityPrices([...cityPrices, { cityId: "dhaka-city", price: "" }]);
  };

  const updateCityPrice = (index: number, field: "cityId" | "price", value: string) => {
    const updated = [...cityPrices];
    updated[index] = { ...updated[index], [field]: value };
    setCityPrices(updated);
  };

  const removeCityPrice = (index: number) => {
    setCityPrices(cityPrices.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const pricesObj: Record<string, number> = {};
    for (const cp of cityPrices) {
      if (cp.cityId && cp.price) {
        pricesObj[cp.cityId] = Number(cp.price);
      }
    }

    const payload = {
      name: form.name,
      description: form.description,
      basePrice: Number(form.basePrice),
      image: form.image,
      category: form.category,
      stock: Number(form.stock),
      availableIn: availableIn.length ? availableIn : ["all"],
      cityPrices: pricesObj,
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
    });
    setAvailableIn(product.availableIn || ["all"]);
    const prices = product.cityPrices || {};
    setCityPrices(
      Object.entries(prices).map(([cityId, price]) => ({
        cityId,
        price: String(price),
      }))
    );
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    const res = await fetch(`/api/admin/products?id=${id}`, { method: "DELETE" });
    if (res.ok) fetchProducts();
  };

  if (loading) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  const allCities: { city: City; region: Region }[] = [];
  regions.forEach((r) => r.cities.forEach((c) => allCities.push({ city: c, region: r })));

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
            <form onSubmit={handleSubmit} className="space-y-4">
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

              {/* Availability */}
              <div>
                <label className="block text-sm font-medium mb-2">Available in</label>
                <div className="space-y-2 max-h-48 overflow-y-auto border rounded p-3 dark:border-zinc-700">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={availableIn.includes("all")}
                      onChange={() => toggleAvailable("all")}
                    />
                    <span className="font-medium">All locations</span>
                  </label>
                  {regions.map((region) => (
                    <div key={region.id} className="ml-1">
                      <label className="flex items-center gap-2 font-medium">
                        <input
                          type="checkbox"
                          checked={availableIn.includes(region.id)}
                          onChange={() => toggleAvailable(region.id)}
                        />
                        {region.name} (whole region)
                      </label>
                      <div className="ml-6 space-y-1 mt-1">
                        {region.cities.map((city) => (
                          <label key={city.id} className="flex items-center gap-2 text-sm">
                            <input
                              type="checkbox"
                              checked={availableIn.includes(city.id)}
                              onChange={() => toggleAvailable(city.id)}
                            />
                            {city.name}
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-zinc-500 mt-1">
                  Select where this product is available. "All locations" overrides everything.
                </p>
              </div>

              {/* City-specific prices */}
              <div>
                <label className="block text-sm font-medium mb-2">City-specific prices (optional)</label>
                <p className="text-xs text-zinc-500 mb-2">
                  Override the base price for specific cities. Leave empty to use base price everywhere.
                </p>
                <div className="space-y-2">
                  {cityPrices.map((cp, i) => (
                    <div key={i} className="flex gap-2 items-center">
                      <select
                        value={cp.cityId}
                        onChange={(e) => updateCityPrice(i, "cityId", e.target.value)}
                        className="flex-1 px-2 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700 text-sm"
                      >
                        {allCities.map(({ city, region }) => (
                          <option key={city.id} value={city.id}>
                            {city.name} ({region.name})
                          </option>
                        ))}
                      </select>
                      <input
                        type="number"
                        placeholder="Price"
                        value={cp.price}
                        onChange={(e) => updateCityPrice(i, "price", e.target.value)}
                        className="w-28 px-2 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700"
                      />
                      <button
                        type="button"
                        onClick={() => removeCityPrice(i)}
                        className="text-red-600 text-sm px-2"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={addCityPrice}
                  className="mt-2 text-sm text-green-600 hover:underline"
                >
                  + Add city price
                </button>
              </div>

              <div className="flex gap-2 pt-2">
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
