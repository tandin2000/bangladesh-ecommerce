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
  const cities = await prisma.city.findMany({
    include: { region: true },
    orderBy: { name: "asc" },
  });
  return NextResponse.json(cities);
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const city = await prisma.city.create({
    data: {
      name: body.name,
      nameBn: body.nameBn || body.name,
      shippingCost: Number(body.shippingCost) || 50,
      deliveryDays: body.deliveryDays || "2-3 days",
      regionId: body.regionId,
    },
  });
  return NextResponse.json(city);
}

export async function PUT(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const city = await prisma.city.update({
    where: { id: body.id },
    data: {
      name: body.name,
      nameBn: body.nameBn,
      shippingCost: Number(body.shippingCost),
      deliveryDays: body.deliveryDays,
      regionId: body.regionId,
    },
  });
  return NextResponse.json(city);
}

export async function DELETE(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });
  await prisma.city.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
