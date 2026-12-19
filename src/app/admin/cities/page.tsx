"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Region { id: string; name: string; }
interface City {
  id: string;
  name: string;
  nameBn: string;
  shippingCost: number;
  deliveryDays: string;
  regionId: string;
  region: Region;
}

export default function CitiesPage() {
  const [cities, setCities] = useState<City[]>([]);
  const [regions, setRegions] = useState<Region[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", nameBn: "", shippingCost: "50", deliveryDays: "2-3 days", regionId: "" });
  const [editing, setEditing] = useState<string | null>(null);
  const router = useRouter();

  const load = async () => {
    const [c, r] = await Promise.all([
      fetch("/api/admin/cities").then((res) => { if (res.status === 401) { router.push("/admin/login"); return []; } return res.json(); }),
      fetch("/api/admin/regions").then((res) => res.json()),
    ]);
    setCities(c);
    setRegions(r);
    if (r.length && !form.regionId) setForm((f) => ({ ...f, regionId: r[0].id }));
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editing ? "PUT" : "POST";
    const body = editing ? { id: editing, ...form } : form;
    await fetch("/api/admin/cities", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    setForm({ name: "", nameBn: "", shippingCost: "50", deliveryDays: "2-3 days", regionId: regions[0]?.id || "" });
    setEditing(null);
    load();
  };

  const handleEdit = (c: City) => {
    setEditing(c.id);
    setForm({ name: c.name, nameBn: c.nameBn, shippingCost: String(c.shippingCost), deliveryDays: c.deliveryDays, regionId: c.regionId });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this city?")) return;
    await fetch(`/api/admin/cities?id=${id}`, { method: "DELETE" });
    load();
  };

  if (loading) return <div className="p-8 text-zinc-500">Loading...</div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Cities</h1>

      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6 mb-6">
        <h2 className="font-semibold mb-4">{editing ? "Edit City" : "Add City"}</h2>
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 items-end">
          <div>
            <label className="block text-xs text-zinc-500 mb-1">Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700" required />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 mb-1">Local Name</label>
            <input value={form.nameBn} onChange={(e) => setForm({ ...form, nameBn: e.target.value })} className="w-full px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700" />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 mb-1">Region</label>
            <select value={form.regionId} onChange={(e) => setForm({ ...form, regionId: e.target.value })} className="w-full px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700">
              {regions.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-zinc-500 mb-1">Shipping (BDT)</label>
            <input type="number" value={form.shippingCost} onChange={(e) => setForm({ ...form, shippingCost: e.target.value })} className="w-full px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700" />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 mb-1">Delivery Days</label>
            <input value={form.deliveryDays} onChange={(e) => setForm({ ...form, deliveryDays: e.target.value })} className="w-full px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700" />
          </div>
          <div className="flex gap-2">
            <button type="submit" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded">{editing ? "Update" : "Add"}</button>
            {editing && <button type="button" onClick={() => { setEditing(null); setForm({ name: "", nameBn: "", shippingCost: "50", deliveryDays: "2-3 days", regionId: regions[0]?.id || "" }); }} className="px-4 py-2 border rounded">Cancel</button>}
          </div>
        </form>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-zinc-50 dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-700">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Name</th>
              <th className="text-left px-4 py-3 font-medium">Local Name</th>
              <th className="text-left px-4 py-3 font-medium">Region</th>
              <th className="text-left px-4 py-3 font-medium">Shipping</th>
              <th className="text-left px-4 py-3 font-medium">Delivery</th>
              <th className="text-right px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {cities.map((c) => (
              <tr key={c.id} className="border-b border-zinc-100 dark:border-zinc-800 last:border-0">
                <td className="px-4 py-3 font-medium">{c.name}</td>
                <td className="px-4 py-3">{c.nameBn}</td>
                <td className="px-4 py-3 text-zinc-500">{c.region?.name}</td>
                <td className="px-4 py-3">\u09f3{c.shippingCost}</td>
                <td className="px-4 py-3">{c.deliveryDays}</td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => handleEdit(c)} className="text-blue-600 text-sm mr-3">Edit</button>
                  <button onClick={() => handleDelete(c.id)} className="text-red-600 text-sm">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {cities.length === 0 && <p className="text-center py-8 text-zinc-500">No cities yet. Add a region first, then add cities.</p>}
      </div>
    </div>
  );
}
