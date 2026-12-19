import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "@/lib/products";

async function isAuthenticated() {
  const cookieStore = await cookies();
  return cookieStore.get("admin_session")?.value === "authenticated";
}

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const products = await getProducts();
  return NextResponse.json(products);
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();

  if (!body.categoryId) {
    return NextResponse.json({ error: "categoryId required" }, { status: 400 });
  }

  const newProduct = await createProduct({
    name: body.name || "New Product",
    localName: body.localName || null,
    description: body.description || "",
    basePrice: Number(body.basePrice) || 0,
    cityPrices: body.cityPrices || undefined,
    image: body.image || "",
    categoryId: body.categoryId,
    stock: Number(body.stock) || 0,
    availableIn: body.availableIn || ["all"],
  });

  return NextResponse.json(newProduct);
}

export async function PUT(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  if (!body.id) {
    return NextResponse.json({ error: "ID required" }, { status: 400 });
  }

  const updated = await updateProduct(body.id, {
    name: body.name,
    localName: body.localName,
    description: body.description,
    basePrice: body.basePrice !== undefined ? Number(body.basePrice) : undefined,
    cityPrices: body.cityPrices,
    image: body.image,
    categoryId: body.categoryId,
    stock: body.stock !== undefined ? Number(body.stock) : undefined,
    availableIn: body.availableIn,
  });

  if (!updated) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  return NextResponse.json(updated);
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

  const success = await deleteProduct(id);
  if (!success) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
