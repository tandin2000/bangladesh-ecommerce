"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface City {
  id: string;
  name: string;
  nameBn: string;
  shippingCost: number;
  deliveryDays: string;
}

export interface Region {
  id: string;
  name: string;
  nameBn: string;
  cities: City[];
}

interface LocationContextType {
  regions: Region[];
  selectedRegion: Region | null;
  selectedCity: City | null;
  setSelectedRegion: (region: Region) => void;
  setSelectedCity: (city: City) => void;
  loading: boolean;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export function RegionProvider({ children }: { children: ReactNode }) {
  const [regions, setRegions] = useState<Region[]>([]);
  const [selectedRegion, setSelectedRegionState] = useState<Region | null>(null);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/regions")
      .then((r) => r.json())
      .then((data: Region[]) => {
        setRegions(data);
        if (data.length > 0) {
          setSelectedRegionState(data[0]);
          if (data[0].cities.length > 0) {
            setSelectedCity(data[0].cities[0]);
          }
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const setSelectedRegion = (region: Region) => {
    setSelectedRegionState(region);
    setSelectedCity(region.cities[0] || null);
  };

  return (
    <LocationContext.Provider
      value={{ regions, selectedRegion, selectedCity, setSelectedRegion, setSelectedCity, loading }}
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
