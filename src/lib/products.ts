import { prisma } from "./prisma";
import { Product } from "@/data/products";

export async function getProducts(): Promise<Product[]> {
  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });
  return products.map((p) => ({
    ...p,
    cityPrices: (p.cityPrices as Record<string, number> | null) ?? undefined,
    availableIn: p.availableIn as string[],
  }));
}

export async function getProductById(id: string): Promise<Product | null> {
  const p = await prisma.product.findUnique({
    where: { id },
    include: { category: true },
  });
  if (!p) return null;
  return {
    ...p,
    cityPrices: (p.cityPrices as Record<string, number> | null) ?? undefined,
    availableIn: p.availableIn as string[],
  };
}

export async function createProduct(data: Omit<Product, "id" | "category"> & { id?: string }): Promise<Product> {
  const p = await prisma.product.create({
    data: {
      id: data.id,
      name: data.name,
      localName: data.localName ?? null,
      description: data.description,
      basePrice: data.basePrice,
      cityPrices: data.cityPrices ?? undefined,
      image: data.image,
      categoryId: data.categoryId,
      stock: data.stock,
      availableIn: data.availableIn,
    },
    include: { category: true },
  });
  return {
    ...p,
    cityPrices: (p.cityPrices as Record<string, number> | null) ?? undefined,
    availableIn: p.availableIn as string[],
  };
}

export async function updateProduct(id: string, data: Partial<Omit<Product, "category">>): Promise<Product | null> {
  try {
    const p = await prisma.product.update({
      where: { id },
      data: {
        name: data.name,
        localName: data.localName,
        description: data.description,
        basePrice: data.basePrice,
        cityPrices: data.cityPrices,
        image: data.image,
        categoryId: data.categoryId,
        stock: data.stock,
        availableIn: data.availableIn,
      },
      include: { category: true },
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

export async function decrementStock(productId: string, quantity: number): Promise<boolean> {
  try {
    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product || product.stock < quantity) return false;
    await prisma.product.update({
      where: { id: productId },
      data: { stock: product.stock - quantity },
    });
    return true;
  } catch {
    return false;
  }
}
