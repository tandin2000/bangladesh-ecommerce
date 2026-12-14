import fs from "fs";
import path from "path";
import { Product } from "@/data/products";

const dataPath = path.join(process.cwd(), "src/data/products.json");

export function getProducts(): Product[] {
  try {
    const data = fs.readFileSync(dataPath, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export function saveProducts(products: Product[]) {
  fs.writeFileSync(dataPath, JSON.stringify(products, null, 2), "utf-8");
}

export function getProductById(id: string): Product | undefined {
  return getProducts().find((p) => p.id === id);
}
