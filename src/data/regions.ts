export interface Region {
  id: string;
  name: string;
  nameBn: string;
  shippingCost: number; // base shipping in BDT
  deliveryDays: string;
}

export const regions: Region[] = [
  {
    id: "dhaka",
    name: "Dhaka",
    nameBn: "ঢাকা",
    shippingCost: 60,
    deliveryDays: "1-2 days",
  },
  {
    id: "chittagong",
    name: "Chittagong",
    nameBn: "চট্টগ্রাম",
    shippingCost: 120,
    deliveryDays: "2-4 days",
  },
  {
    id: "rajshahi",
    name: "Rajshahi",
    nameBn: "রাজশাহী",
    shippingCost: 140,
    deliveryDays: "3-5 days",
  },
  {
    id: "khulna",
    name: "Khulna",
    nameBn: "খুলনা",
    shippingCost: 130,
    deliveryDays: "2-4 days",
  },
  {
    id: "barisal",
    name: "Barisal",
    nameBn: "বরিশাল",
    shippingCost: 150,
    deliveryDays: "3-5 days",
  },
  {
    id: "sylhet",
    name: "Sylhet",
    nameBn: "সিলেট",
    shippingCost: 140,
    deliveryDays: "3-5 days",
  },
  {
    id: "rangpur",
    name: "Rangpur",
    nameBn: "রংপুর",
    shippingCost: 160,
    deliveryDays: "4-6 days",
  },
  {
    id: "mymensingh",
    name: "Mymensingh",
    nameBn: "ময়মনসিংহ",
    shippingCost: 120,
    deliveryDays: "2-4 days",
  },
];

export const getRegionById = (id: string) => regions.find((r) => r.id === id);
