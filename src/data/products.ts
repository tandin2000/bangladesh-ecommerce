export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  sortOrder: number;
  image?: string | null;
}

export interface Product {
  id: string;
  name: string;
  localName?: string | null;
  description: string;
  basePrice: number;
  cityPrices?: Record<string, number>;
  image: string;
  categoryId: string;
  category?: Category | null;
  stock: number;
  availableIn: string[];
}

export function getPriceForCity(product: Product, cityId: string): number {
  return product.cityPrices?.[cityId] ?? product.basePrice;
}

export function filterProductsForLocation(
  products: Product[],
  regionId: string,
  cityId: string
) {
  return products.filter(
    (p) =>
      p.availableIn.includes("all") ||
      p.availableIn.includes(regionId) ||
      p.availableIn.includes(cityId)
  );
}

export function displayName(product: Product): string {
  if (product.localName) {
    return `${product.localName} (${product.name})`;
  }
  return product.name;
}
