import { prisma } from "./prisma";
import { Product } from "@/data/products";

export async function getProducts(): Promise<Product[]> {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "asc" },
  });
  return products.map((p) => ({
    ...p,
    cityPrices: (p.cityPrices as Record<string, number> | null) ?? undefined,
    availableIn: p.availableIn as string[],
  }));
}

export async function getProductById(id: string): Promise<Product | null> {
  const p = await prisma.product.findUnique({ where: { id } });
  if (!p) return null;
  return {
    ...p,
    cityPrices: (p.cityPrices as Record<string, number> | null) ?? undefined,
    availableIn: p.availableIn as string[],
  };
}

export async function createProduct(data: Omit<Product, "id"> & { id?: string }): Promise<Product> {
  const p = await prisma.product.create({
    data: {
      id: data.id,
      name: data.name,
      description: data.description,
      basePrice: data.basePrice,
      cityPrices: data.cityPrices ?? undefined,
      image: data.image,
      category: data.category,
      stock: data.stock,
      availableIn: data.availableIn,
    },
  });
  return {
    ...p,
    cityPrices: (p.cityPrices as Record<string, number> | null) ?? undefined,
    availableIn: p.availableIn as string[],
  };
}

export async function updateProduct(id: string, data: Partial<Product>): Promise<Product | null> {
  try {
    const p = await prisma.product.update({
      where: { id },
      data: {
        name: data.name,
        description: data.description,
        basePrice: data.basePrice,
        cityPrices: data.cityPrices,
        image: data.image,
        category: data.category,
        stock: data.stock,
        availableIn: data.availableIn,
      },
    });
    return {
      ...p,
      cityPrices: (p.cityPrices as Record<string, number> | null) ?? undefined,
      availableIn: p.availableIn as string[],
    };
  } catch {
    return null;
  }
}

export async function deleteProduct(id: string): Promise<boolean> {
  try {
    await prisma.product.delete({ where: { id } });
    return true;
  } catch {
    return false;
  }
}
