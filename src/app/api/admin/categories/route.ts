import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";

async function isAdmin() {
  const c = await cookies();
  return c.get("admin_session")?.value === "authenticated";
}

export async function GET() {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const categories = await prisma.category.findMany({ orderBy: { sortOrder: "asc" }, include: { _count: { select: { products: true } } } });
  return NextResponse.json(categories);
}

export async function POST(req: Request) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const cat = await prisma.category.create({ data: { name: body.name, slug: body.slug, description: body.description || null, sortOrder: body.sortOrder ?? 0, image: body.image || null } });
  return NextResponse.json(cat, { status: 201 });
}

export async function PUT(req: Request) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const cat = await prisma.category.update({ where: { id: body.id }, data: { name: body.name, slug: body.slug, description: body.description || null, sortOrder: body.sortOrder ?? 0, image: body.image || null } });
  return NextResponse.json(cat);
}

export async function DELETE(req: Request) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await req.json();
  await prisma.category.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
