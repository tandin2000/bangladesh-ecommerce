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

export const regions: Region[] = [
  {
    id: "dhaka",
    name: "Dhaka",
    nameBn: "ঢাকা",
    cities: [
      { id: "dhaka-city", name: "Dhaka City", nameBn: "ঢাকা শহর", shippingCost: 50, deliveryDays: "1-2 days" },
      { id: "gazipur", name: "Gazipur", nameBn: "গাজীপুর", shippingCost: 70, deliveryDays: "1-2 days" },
      { id: "narayanganj", name: "Narayanganj", nameBn: "নারায়ণগঞ্জ", shippingCost: 70, deliveryDays: "1-2 days" },
      { id: "faridpur", name: "Faridpur", nameBn: "ফরিদপুর", shippingCost: 100, deliveryDays: "2-3 days" },
      { id: "tangail", name: "Tangail", nameBn: "টাঙ্গাইল", shippingCost: 90, deliveryDays: "2-3 days" },
    ],
  },
  {
    id: "chittagong",
    name: "Chittagong",
    nameBn: "চট্টগ্রাম",
    cities: [
      { id: "chittagong-city", name: "Chittagong City", nameBn: "চট্টগ্রাম শহর", shippingCost: 80, deliveryDays: "2-3 days" },
      { id: "cumilla", name: "Cumilla", nameBn: "কুমিল্লা", shippingCost: 110, deliveryDays: "2-4 days" },
      { id: "coxs-bazar", name: "Cox's Bazar", nameBn: "কক্সবাজার", shippingCost: 130, deliveryDays: "3-5 days" },
      { id: "feni", name: "Feni", nameBn: "ফেনী", shippingCost: 120, deliveryDays: "3-4 days" },
    ],
  },
  {
    id: "rajshahi",
    name: "Rajshahi",
    nameBn: "রাজশাহী",
    cities: [
      { id: "rajshahi-city", name: "Rajshahi City", nameBn: "রাজশাহী শহর", shippingCost: 120, deliveryDays: "3-4 days" },
      { id: "bogura", name: "Bogura", nameBn: "বগুড়া", shippingCost: 140, deliveryDays: "3-5 days" },
    ],
  },
  {
    id: "khulna",
    name: "Khulna",
    nameBn: "খুলনা",
    cities: [
      { id: "khulna-city", name: "Khulna City", nameBn: "খুলনা শহর", shippingCost: 110, deliveryDays: "2-4 days" },
      { id: "jessore", name: "Jessore", nameBn: "যশোর", shippingCost: 120, deliveryDays: "2-4 days" },
    ],
  },
  {
    id: "barisal",
    name: "Barisal",
    nameBn: "বরিশাল",
    cities: [
      { id: "barisal-city", name: "Barisal City", nameBn: "বরিশাল শহর", shippingCost: 130, deliveryDays: "3-5 days" },
    ],
  },
  {
    id: "sylhet",
    name: "Sylhet",
    nameBn: "সিলেট",
    cities: [
      { id: "sylhet-city", name: "Sylhet City", nameBn: "সিলেট শহর", shippingCost: 120, deliveryDays: "3-4 days" },
    ],
  },
  {
    id: "rangpur",
    name: "Rangpur",
    nameBn: "রংপুর",
    cities: [
      { id: "rangpur-city", name: "Rangpur City", nameBn: "রংপুর শহর", shippingCost: 140, deliveryDays: "4-5 days" },
    ],
  },
  {
    id: "mymensingh",
    name: "Mymensingh",
    nameBn: "ময়মনসিংহ",
    cities: [
      { id: "mymensingh-city", name: "Mymensingh City", nameBn: "ময়মনসিংহ শহর", shippingCost: 100, deliveryDays: "2-3 days" },
    ],
  },
];

export const getRegionById = (id: string) => regions.find((r) => r.id === id);
export const getCityById = (id: string) => {
  for (const region of regions) {
    const city = region.cities.find((c) => c.id === id);
    if (city) return { city, region };
  }
  return null;
};
