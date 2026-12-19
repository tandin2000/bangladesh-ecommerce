"use client";

import { useRegion } from "@/context/RegionContext";

export default function RegionSelector() {
  const { regions, selectedRegion, selectedCity, setSelectedRegion, setSelectedCity, loading } = useRegion();

  if (loading || !selectedRegion || !selectedCity) {
    return <span className="text-sm text-zinc-500">Loading...</span>;
  }

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <div className="flex items-center gap-1">
        <span className="text-sm text-zinc-500 hidden sm:inline">Region:</span>
        <select
          value={selectedRegion.id}
          onChange={(e) => {
            const region = regions.find((r) => r.id === e.target.value);
            if (region) setSelectedRegion(region);
          }}
          className="bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          {regions.map((region) => (
            <option key={region.id} value={region.id}>
              {region.name}
            </option>
          ))}
        </select>
      </div>
      <div className="flex items-center gap-1">
        <span className="text-sm text-zinc-500 hidden sm:inline">City:</span>
        <select
          value={selectedCity.id}
          onChange={(e) => {
            const city = selectedRegion.cities.find((c) => c.id === e.target.value);
            if (city) setSelectedCity(city);
          }}
          className="bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          {selectedRegion.cities.map((city) => (
            <option key={city.id} value={city.id}>
              {city.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
