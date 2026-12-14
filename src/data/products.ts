export interface Product {
  id: string;
  name: string;
  description: string;
  basePrice: number; // default price in BDT
  cityPrices?: Record<string, number>; // cityId -> price override
  image: string;
  category: string;
  stock: number;
  availableIn: string[]; // "all", region ids, or city ids
}

export const products: Product[] = [
  {
    id: "1",
    name: "Jamdani Saree",
    description: "Traditional Bangladeshi handwoven silk saree with intricate patterns.",
    basePrice: 4500,
    cityPrices: {
      "dhaka-city": 4200,
      "gazipur": 4400,
      "chittagong-city": 4600,
      "sylhet-city": 4700,
    },
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400",
    category: "Clothing",
    stock: 15,
    availableIn: ["all"],
  },
  {
    id: "2",
    name: "Nakshi Kantha",
    description: "Hand-embroidered quilt featuring folk motifs from rural Bangladesh.",
    basePrice: 2800,
    cityPrices: {
      "dhaka-city": 2600,
      "rajshahi-city": 2500,
      "khulna-city": 2700,
    },
    image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400",
    category: "Home",
    stock: 8,
    availableIn: ["dhaka", "rajshahi", "khulna"],
  },
  {
    id: "3",
    name: "Hilsa Fish Curry Kit",
    description: "Premium ingredients kit for authentic Ilish maach curry. Best fresh in coastal cities.",
    basePrice: 1200,
    cityPrices: {
      "dhaka-city": 1350,
      "chittagong-city": 1100,
      "barisal-city": 1050,
    },
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400",
    category: "Food",
    stock: 25,
    availableIn: ["dhaka-city", "chittagong-city", "barisal-city"],
  },
  {
    id: "4",
    name: "Terracotta Tea Set",
    description: "Handmade pottery tea set from local artisans in Rajshahi.",
    basePrice: 1800,
    cityPrices: {
      "rajshahi-city": 1500,
      "dhaka-city": 1900,
    },
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
    category: "Handicrafts",
    stock: 12,
    availableIn: ["rajshahi-city", "dhaka-city"],
  },
  {
    id: "5",
    name: "Cotton Panjabi",
    description: "Comfortable cotton panjabi perfect for festivals and daily wear.",
    basePrice: 950,
    cityPrices: {
      "dhaka-city": 900,
      "chittagong-city": 980,
    },
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400",
    category: "Clothing",
    stock: 30,
    availableIn: ["all"],
  },
  {
    id: "6",
    name: "Jute Bag",
    description: "Eco-friendly jute shopping bag with traditional designs.",
    basePrice: 350,
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=400",
    category: "Accessories",
    stock: 50,
    availableIn: ["all"],
  },
];

export function getPriceForCity(product: Product, cityId: string): number {
  return product.cityPrices?.[cityId] ?? product.basePrice;
}

export function getProductsForLocation(regionId: string, cityId: string) {
  return products.filter(
    (p) =>
      p.availableIn.includes("all") ||
      p.availableIn.includes(regionId) ||
      p.availableIn.includes(cityId)
  );
}
