import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

async function isAuthenticated() {
  const cookieStore = await cookies();
  return cookieStore.get("admin_session")?.value === "authenticated";
}

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [products, orders, regions, cities] = await Promise.all([
    prisma.product.findMany({ select: { stock: true } }),
    prisma.order.findMany({ select: { total: true, status: true } }),
    prisma.region.count(),
    prisma.city.count(),
  ]);

  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const lowStock = products.filter((p) => p.stock < 5).length;
  const revenue = orders.reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter((o) => o.status === "pending").length;

  return NextResponse.json({
    totalProducts: products.length,
    totalStock,
    lowStock,
    totalOrders: orders.length,
    revenue,
    pendingOrders,
    regions,
    cities,
  });
}
