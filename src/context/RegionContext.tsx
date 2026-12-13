"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { regions, Region, City } from "@/data/regions";

interface LocationContextType {
  selectedRegion: Region;
  selectedCity: City;
  setSelectedRegion: (region: Region) => void;
  setSelectedCity: (city: City) => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export function RegionProvider({ children }: { children: ReactNode }) {
  const [selectedRegion, setSelectedRegionState] = useState<Region>(regions[0]);
  const [selectedCity, setSelectedCity] = useState<City>(regions[0].cities[0]);

  const setSelectedRegion = (region: Region) => {
    setSelectedRegionState(region);
    setSelectedCity(region.cities[0]); // Reset to first city in new region
  };

  return (
    <LocationContext.Provider
      value={{ selectedRegion, selectedCity, setSelectedRegion, setSelectedCity }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useRegion() {
  const context = useContext(LocationContext);
  if (!context) throw new Error("useRegion must be used within RegionProvider");
  return context;
}
