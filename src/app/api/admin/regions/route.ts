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
  const regions = await prisma.region.findMany({
    include: { cities: true },
    orderBy: { name: "asc" },
  });
  return NextResponse.json(regions);
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const region = await prisma.region.create({
    data: {
      name: body.name,
      nameBn: body.nameBn || body.name,
    },
  });
  return NextResponse.json(region);
}

export async function PUT(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const region = await prisma.region.update({
    where: { id: body.id },
    data: { name: body.name, nameBn: body.nameBn },
  });
  return NextResponse.json(region);
}

export async function DELETE(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });
  await prisma.region.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
