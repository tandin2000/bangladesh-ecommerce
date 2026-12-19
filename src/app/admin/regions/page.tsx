"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Region {
  id: string;
  name: string;
  nameBn: string;
  cities: { id: string; name: string }[];
}

export default function RegionsPage() {
  const [regions, setRegions] = useState<Region[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", nameBn: "" });
  const [editing, setEditing] = useState<string | null>(null);
  const router = useRouter();

  const load = () => {
    fetch("/api/admin/regions")
      .then((r) => {
        if (r.status === 401) { router.push("/admin/login"); return []; }
        return r.json();
      })
      .then(setRegions)
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editing ? "PUT" : "POST";
    const body = editing ? { id: editing, ...form } : form;
    await fetch("/api/admin/regions", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    setForm({ name: "", nameBn: "" });
    setEditing(null);
    load();
  };

  const handleEdit = (r: Region) => {
    setEditing(r.id);
    setForm({ name: r.name, nameBn: r.nameBn });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this region and all its cities?")) return;
    await fetch(`/api/admin/regions?id=${id}`, { method: "DELETE" });
    load();
  };

  if (loading) return <div className="p-8 text-zinc-500">Loading...</div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Regions</h1>

      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6 mb-6">
        <h2 className="font-semibold mb-4">{editing ? "Edit Region" : "Add Region"}</h2>
        <form onSubmit={handleSubmit} className="flex flex-wrap gap-3 items-end">
          <div>
            <label className="block text-xs text-zinc-500 mb-1">Name (English)</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700" required />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 mb-1">Local Name (Bengali)</label>
            <input value={form.nameBn} onChange={(e) => setForm({ ...form, nameBn: e.target.value })} className="px-3 py-2 border rounded dark:bg-zinc-800 dark:border-zinc-700" />
          </div>
          <button type="submit" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded">{editing ? "Update" : "Add"}</button>
          {editing && <button type="button" onClick={() => { setEditing(null); setForm({ name: "", nameBn: "" }); }} className="px-4 py-2 border rounded">Cancel</button>}
        </form>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-zinc-50 dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-700">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Name</th>
              <th className="text-left px-4 py-3 font-medium">Local Name</th>
              <th className="text-left px-4 py-3 font-medium">Cities</th>
              <th className="text-right px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {regions.map((r) => (
              <tr key={r.id} className="border-b border-zinc-100 dark:border-zinc-800 last:border-0">
                <td className="px-4 py-3 font-medium">{r.name}</td>
                <td className="px-4 py-3">{r.nameBn}</td>
                <td className="px-4 py-3 text-zinc-500">{r.cities.length}</td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => handleEdit(r)} className="text-blue-600 text-sm mr-3">Edit</button>
                  <button onClick={() => handleDelete(r.id)} className="text-red-600 text-sm">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {regions.length === 0 && <p className="text-center py-8 text-zinc-500">No regions yet. Add one above.</p>}
      </div>
    </div>
  );
}
