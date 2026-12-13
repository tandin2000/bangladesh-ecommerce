"use client";

import { useRegion } from "@/context/RegionContext";
import { regions } from "@/data/regions";

export default function RegionSelector() {
  const { selectedRegion, setSelectedRegion } = useRegion();

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-zinc-500 hidden sm:inline">Region:</span>
      <select
        value={selectedRegion.id}
        onChange={(e) => {
          const region = regions.find((r) => r.id === e.target.value);
          if (region) setSelectedRegion(region);
        }}
        className="bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
      >
        {regions.map((region) => (
          <option key={region.id} value={region.id}>
            {region.name} ({region.nameBn})
          </option>
        ))}
      </select>
    </div>
  );
}
