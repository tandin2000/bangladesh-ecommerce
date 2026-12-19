"use client";

import { useEffect, useState } from "react";

type Category = { id: string; name: string; slug: string; description: string | null; sortOrder: number; image: string | null; _count?: { products: number } };

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState({ name: "", slug: "", description: "", sortOrder: 0, image: "" });
  const [editing, setEditing] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = () => fetch("/api/admin/categories").then((r) => r.json()).then((d) => { setCategories(d); setLoading(false); });
  useEffect(() => { load(); }, []);

  const save = async () => {
    const method = editing ? "PUT" : "POST";
    const body = editing ? { ...form, id: editing } : form;
    await fetch("/api/admin/categories", { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    setForm({ name: "", slug: "", description: "", sortOrder: 0, image: "" });
    setEditing(null);
    load();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this category? Products in it will be removed from the storefront.")) return;
    await fetch("/api/admin/categories", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    load();
  };

  const startEdit = (c: Category) => {
    setEditing(c.id);
    setForm({ name: c.name, slug: c.slug, description: c.description || "", sortOrder: c.sortOrder, image: c.image || "" });
  };

  return (
    <div className="p-8 max-w-4xl">
      <h1 className="text-2xl font-bold mb-6">Categories</h1>
      <div className="bg-white rounded-xl border border-zinc-200 p-6 mb-8 space-y-4">
        <h2 className="font-semibold">{editing ? "Edit category" : "Add category"}</h2>
        <div className="grid grid-cols-2 gap-4">
          <input className="border rounded-lg px-3 py-2 text-sm" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value, slug: editing ? form.slug : e.target.value.toLowerCase().replace(/\s+/g, "-") || form.slug
          })} />
          <input className="border rounded-lg px-3 py-2 text-sm" placeholder="Slug" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value
          })} />
        </div>
        <input className="border rounded-lg px-3 py-2 text-sm w-full" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value
        })} />
        <div className="grid grid-cols-2 gap-4">
          <input className="border rounded-lg px-3 py-2 text-sm" type="number" placeholder="Sort order" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: +e.target.value
          })} />
          <input className="border rounded-lg px-3 py-2 text-sm" placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value
          })} />
        </div>
        <div className="flex gap-2">
          <button onClick={save} className="bg-green-600 text-white px-5 py-2 rounded-lg text-sm font-medium">{editing ? "Update" : "Add"} category</button>
          {editing && <button onClick={() => { setEditing(null); setForm({ name: "", slug: "", description: "", sortOrder: 0, image: "" }); }} className="px-4 py-2 text-sm text-zinc-500">Cancel</button>}
        </div>
      </div>
      {loading ? <p className="text-zinc-500">Loading…</p> : (
        <div className="space-y-3">
          {categories.map((c) => (
            <div key={c.id} className="bg-white rounded-xl border border-zinc-200 p-4 flex items-center justify-between">
              <div>
                <p className="font-semibold">{c.name} <span className="text-zinc-400 font-normal text-sm">/{c.slug}</span></p>
                <p className="text-sm text-zinc-500">{c._count?.products ?? 0} products · order {c.sortOrder}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => startEdit(c)} className="text-sm text-blue-600 hover:underline">Edit</button>
                <button onClick={() => remove(c.id)} className="text-sm text-red-600 hover:underline">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
