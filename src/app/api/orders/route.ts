import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { decrementStock } from "@/lib/products";

export async function POST(request: Request) {
  const body = await request.json();
  const { items, total, cityId, cityName } = body;

  if (!items || !Array.isArray(items) || items.length === 0) {
    return NextResponse.json({ error: "No items" }, { status: 400 });
  }

  for (const item of items) {
    const ok = await decrementStock(item.productId, item.quantity);
    if (!ok) {
      return NextResponse.json(
        { error: `Insufficient stock for ${item.name}` },
        { status: 400 }
      );
    }
  }

  const order = await prisma.order.create({
    data: {
      items,
      total: Number(total),
      cityId: cityId || null,
      cityName: cityName || null,
      status: "pending",
    },
  });

  return NextResponse.json(order);
}
