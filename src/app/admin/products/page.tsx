"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Product, Category } from "@/data/products";

interface Region {
  id: string;
  name: string;
  cities: { id: string; name: string }[];
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [regions, setRegions] = useState<Region[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    localName: "",
    description: "",
    basePrice: "",
    image: "",
    categoryId: "",
    stock: "",
  });
  const [availableIn, setAvailableIn] = useState<string[]>(["all"]);
  const [cityPrices, setCityPrices] = useState<{ cityId: string; price: string }[]>([]);
  const router = useRouter();

  useEffect(() => {
    Promise.all([
      fetch("/api/admin/products").then((r) => {
        if (r.status === 401) {
          router.push("/admin/login");
          return [];
        }
        return r.json();
      }),
      fetch("/api/categories").then((r) => r.json()),
      fetch("/api/regions").then((r) => r.json()),
    ]).then(([prods, cats, regs]) => {
      setProducts(prods);
      setCategories(cats);
      setRegions(regs);
      if (cats.length && !form.categoryId) {
        setForm((f) => ({ ...f, categoryId: cats[0].id }));
      }
    }).finally(() => setLoading(false));
  }, [router]);

  const resetForm = () => {
    setEditing(null);
    setShowForm(false);
    setForm({
      name: "",
      localName: "",
      description: "",
      basePrice: "",
      image: "",
      categoryId: categories[0]?.id || "",
      stock: "",
    });
    setAvailableIn(["all"]);
    setCityPrices([]);
  };

  const toggleAvailable = (id: string) => {
    setAvailableIn((prev) => {
      if (id === "all") return prev.includes("all") ? [] : ["all"];
      const withoutAll = prev.filter((x) => x !== "all");
      return withoutAll.includes(id) ? withoutAll.filter((x) => x !== id) : [...withoutAll, id];
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const pricesObj: Record<string, number> = {};
    for (const cp of cityPrices) {
      if (cp.cityId && cp.price) pricesObj[cp.cityId] = Number(cp.price);
    }
    const payload = {
      name: form.name,
      localName: form.localName || null,
      description: form.description,
      basePrice: Number(form.basePrice),
      image: form.image,
      categoryId: form.categoryId,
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
      const data = await fetch("/api/admin/products").then((r) => r.json());
      setProducts(data);
    } else {
      alert("Failed to save");
    }
  };

  const handleEdit = (p: Product) => {
    setEditing(p);
    setShowForm(true);
    setForm({
      name: p.name,
      localName: p.localName || "",
      description: p.description,
      basePrice: String(p.basePrice),
      image: p.image,
      categoryId: p.categoryId,
      stock: String(p.stock),
    });
    setAvailableIn(p.availableIn || ["all"]);
    const prices = p.cityPrices || {};
    setCityPrices(Object.entries(prices).map(([cityId, price]) => ({ cityId, price: String(price) })));
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    await fetch(`/api/admin/products?id=${id}`, { method: "DELETE" });
    setProducts(products.filter((p) => p.id !== id));
  };

  if (loading) return <div className="p-8 text-zinc-500">Loading...</div>;

  const allCities = regions.flatMap((r) => r.cities.map((c) => ({ ...c, regionName: r.name })));

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Products</h1>
          <p className="text-zinc-500 text-sm">{products.length} products</p>
        </div>
        <button
          onClick={() => { resetForm(); setShowForm(true); }}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
        >
          + Add Product
        </button>
      </div>

      {showForm && (
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6 mb-6">
          <h2 className="font-semibold mb-4">{editing ? "Edit Product" : "New Product"}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input placeholder="Name (English)" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700" required />
              <input placeholder="Local Name (Bengali)" value={form.localName} onChange={(e) => setForm({ ...form, localName: e.target.value })} className="px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700" />
            </div>
            <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700" rows={2} />
            <div className="grid md:grid-cols-3 gap-4">
              <input type="number" placeholder="Base Price (BDT)" value={form.basePrice} onChange={(e) => setForm({ ...form, basePrice: e.target.value })} className="px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700" required />
              <input type="number" placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className="px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700" />
              <select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} className="px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700" required>
                <option value="">Select category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <input placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="w-full px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700" />

            <div>
              <label className="block text-sm font-medium mb-2">Available in</label>
              <div className="space-y-1 max-h-40 overflow-y-auto border rounded p-3 dark:border-zinc-700 text-sm">
                <label className="flex items-center gap-2 font-medium">
                  <input type="checkbox" checked={availableIn.includes("all")} onChange={() => toggleAvailable("all")} /> All locations
                </label>
                {regions.map((r) => (
                  <div key={r.id}>
                    <label className="flex items-center gap-2 font-medium">
                      <input type="checkbox" checked={availableIn.includes(r.id)} onChange={() => toggleAvailable(r.id)} /> {r.name}
                    </label>
                    <div className="ml-6">
                      {r.cities.map((c) => (
                        <label key={c.id} className="flex items-center gap-2 text-zinc-600">
                          <input type="checkbox" checked={availableIn.includes(c.id)} onChange={() => toggleAvailable(c.id)} /> {c.name}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">City-specific prices</label>
              {cityPrices.map((cp, i) => (
                <div key={i} className="flex gap-2 mb-2">
                  <select value={cp.cityId} onChange={(e) => { const u = [...cityPrices]; u[i].cityId = e.target.value; setCityPrices(u); }} className="flex-1 px-2 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700 text-sm">
                    {allCities.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.regionName})</option>)}
                  </select>
                  <input type="number" placeholder="Price" value={cp.price} onChange={(e) => { const u = [...cityPrices]; u[i].price = e.target.value; setCityPrices(u); }} className="w-28 px-2 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700" />
                  <button type="button" onClick={() => setCityPrices(cityPrices.filter((_, j) => j !== i))} className="text-red-600 text-sm">Remove</button>
                </div>
              ))}
              <button type="button" onClick={() => setCityPrices([...cityPrices, { cityId: allCities[0]?.id || "", price: "" }])} className="text-sm text-green-600 hover:underline">+ Add city price</button>
            </div>

            <div className="flex gap-2">
              <button type="submit" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded">{editing ? "Update" : "Create"}</button>
              <button type="button" onClick={resetForm} className="px-4 py-2 border rounded">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-zinc-50 dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-700">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Product</th>
              <th className="text-left px-4 py-3 font-medium">Category</th>
              <th className="text-left px-4 py-3 font-medium">Price</th>
              <th className="text-left px-4 py-3 font-medium">Stock</th>
              <th className="text-right px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-zinc-100 dark:border-zinc-800 last:border-0">
                <td className="px-4 py-3">
                  <div className="font-medium">{p.localName || p.name}</div>
                  {p.localName && <div className="text-xs text-zinc-500">({p.name})</div>}
                </td>
                <td className="px-4 py-3 text-zinc-500">{p.category?.name || "—"}</td>
                <td className="px-4 py-3">৳{p.basePrice.toLocaleString()}</td>
                <td className="px-4 py-3">
                  <span className={p.stock < 5 ? "text-amber-600 font-medium" : ""}>{p.stock}</span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => handleEdit(p)} className="text-blue-600 text-sm mr-3">Edit</button>
                  <button onClick={() => handleDelete(p.id)} className="text-red-600 text-sm">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 && <p className="text-center py-8 text-zinc-500">No products yet</p>}
      </div>
    </div>
  );
}
