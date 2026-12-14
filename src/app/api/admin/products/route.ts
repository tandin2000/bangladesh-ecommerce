import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getProducts, saveProducts } from "@/lib/products";
import { Product } from "@/data/products";

async function isAuthenticated() {
  const cookieStore = await cookies();
  return cookieStore.get("admin_session")?.value === "authenticated";
}

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(getProducts());
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const products = getProducts();

  const newProduct: Product = {
    id: Date.now().toString(),
    name: body.name || "New Product",
    description: body.description || "",
    basePrice: Number(body.basePrice) || 0,
    cityPrices: body.cityPrices || {},
    image: body.image || "",
    category: body.category || "Other",
    stock: Number(body.stock) || 0,
    availableIn: body.availableIn || ["all"],
  };

  products.push(newProduct);
  saveProducts(products);

  return NextResponse.json(newProduct);
}

export async function PUT(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const products = getProducts();
  const index = products.findIndex((p) => p.id === body.id);

  if (index === -1) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  products[index] = { ...products[index], ...body, basePrice: Number(body.basePrice), stock: Number(body.stock) };
  saveProducts(products);

  return NextResponse.json(products[index]);
}

export async function DELETE(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "ID required" }, { status: 400 });
  }

  const products = getProducts().filter((p) => p.id !== id);
  saveProducts(products);

  return NextResponse.json({ success: true });
}
