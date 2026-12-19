import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

async function ensureTables() {
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "Region" (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      "nameBn" TEXT NOT NULL,
      "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
      "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "City" (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      "nameBn" TEXT NOT NULL,
      "shippingCost" DOUBLE PRECISION NOT NULL DEFAULT 50,
      "deliveryDays" TEXT NOT NULL DEFAULT '2-3 days',
      "regionId" TEXT NOT NULL REFERENCES "Region"(id) ON DELETE CASCADE,
      "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
      "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "Category" (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      description TEXT,
      "sortOrder" INTEGER NOT NULL DEFAULT 0,
      image TEXT,
      "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
      "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "Product" (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      "localName" TEXT,
      description TEXT NOT NULL,
      "basePrice" DOUBLE PRECISION NOT NULL,
      "cityPrices" JSONB,
      image TEXT NOT NULL,
      "categoryId" TEXT,
      stock INTEGER NOT NULL DEFAULT 0,
      "availableIn" JSONB NOT NULL,
      "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
      "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "Order" (
      id TEXT PRIMARY KEY,
      items JSONB NOT NULL,
      total DOUBLE PRECISION NOT NULL,
      "cityId" TEXT,
      "cityName" TEXT,
      status TEXT NOT NULL DEFAULT 'pending',
      "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
      "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);

  await prisma.$executeRawUnsafe(`ALTER TABLE "Product" ADD COLUMN IF NOT EXISTS "localName" TEXT;`);
  await prisma.$executeRawUnsafe(`ALTER TABLE "Product" ADD COLUMN IF NOT EXISTS "categoryId" TEXT;`);
}

const seedRegions = [
  {
    name: "Dhaka",
    nameBn: "\u09a2\u09be\u0995\u09be",
    cities: [
      { name: "Dhaka City", nameBn: "\u09a2\u09be\u0995\u09be \u09b6\u09b9\u09b0", shippingCost: 50, deliveryDays: "1-2 days" },
      { name: "Gazipur", nameBn: "\u0997\u09be\u099c\u09c0\u09aa\u09c1\u09b0", shippingCost: 70, deliveryDays: "1-2 days" },
      { name: "Narayanganj", nameBn: "\u09a8\u09be\u09b0\u09be\u09af\u09bc\u09a3\u0997\u099e\u09cd\u099c", shippingCost: 70, deliveryDays: "1-2 days" },
    ],
  },
  {
    name: "Chittagong",
    nameBn: "\u099a\u099f\u09cd\u099f\u0997\u09cd\u09b0\u09be\u09ae",
    cities: [
      { name: "Chittagong City", nameBn: "\u099a\u099f\u09cd\u099f\u0997\u09cd\u09b0\u09be\u09ae \u09b6\u09b9\u09b0", shippingCost: 80, deliveryDays: "2-3 days" },
      { name: "Cumilla", nameBn: "\u0995\u09c1\u09ae\u09bf\u09b2\u09cd\u09b2\u09be", shippingCost: 110, deliveryDays: "2-4 days" },
    ],
  },
  {
    name: "Sylhet",
    nameBn: "\u09b8\u09bf\u09b2\u09c7\u099f",
    cities: [
      { name: "Sylhet City", nameBn: "\u09b8\u09bf\u09b2\u09c7\u099f \u09b6\u09b9\u09b0", shippingCost: 120, deliveryDays: "3-4 days" },
    ],
  },
  {
    name: "Rajshahi",
    nameBn: "\u09b0\u09be\u099c\u09b6\u09be\u09b9\u09c0",
    cities: [
      { name: "Rajshahi City", nameBn: "\u09b0\u09be\u099c\u09b6\u09be\u09b9\u09c0 \u09b6\u09b9\u09b0", shippingCost: 120, deliveryDays: "3-4 days" },
    ],
  },
];

const seedCategories = [
  { name: "Handloom", slug: "handloom", description: "Traditional woven textiles", sortOrder: 1 },
  { name: "Food", slug: "food", description: "Authentic Bangladeshi tastes", sortOrder: 2 },
  { name: "Crafts", slug: "crafts", description: "Handmade pottery and more", sortOrder: 3 },
  { name: "Home", slug: "home", description: "Textiles for your home", sortOrder: 4 },
];

const seedProducts = [
  { name: "Jamdani Saree", localName: "\u099c\u09be\u09ae\u09a6\u09be\u09a8\u09bf \u09b6\u09be\u09a1\u09bc\u09bf", description: "Handwoven traditional Jamdani saree from Dhaka. Lightweight cotton with intricate floral motifs.", basePrice: 4500, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800", categorySlug: "handloom", stock: 25, availableIn: ["all"] },
  { name: "Nakshi Kantha", localName: "\u09a8\u0995\u09b6\u09bf \u0995\u09be\u09a8\u09cd\u09a5\u09be", description: "Embroidered quilt with traditional rural motifs. Perfect as a throw or wall hanging.", basePrice: 2800, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800", categorySlug: "home", stock: 18, availableIn: ["all"] },
  { name: "Hilsa Fish (Ilish)", localName: "\u0987\u09b2\u09bf\u09b6", description: "Fresh Padma river Hilsa, cleaned and packed. Seasonal availability.", basePrice: 1200, image: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?w=800", categorySlug: "food", stock: 40, availableIn: ["all"] },
  { name: "Terracotta Pottery", localName: "\u09ae\u09be\u099f\u09bf\u09b0 \u09aa\u09be\u09a4\u09cd\u09b0", description: "Handmade terracotta vase from traditional potters of Rajshahi.", basePrice: 850, image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800", categorySlug: "crafts", stock: 32, availableIn: ["all"] },
  { name: "Khadi Cotton Kurta", localName: "\u0996\u09be\u09a6\u09bf \u0995\u09c1\u09b0\u09cd\u09a4\u09be", description: "Soft handspun khadi cotton kurta. Comfortable for everyday wear.", basePrice: 1650, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800", categorySlug: "handloom", stock: 50, availableIn: ["all"] },
  { name: "Date Palm Jaggery", localName: "\u0996\u09c7\u099c\u09c1\u09b0 \u0997\u09c1\u09a1\u09bc", description: "Pure date palm jaggery from Faridpur. Natural sweetener with rich caramel notes.", basePrice: 350, image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800", categorySlug: "food", stock: 100, availableIn: ["all"] },
];

export async function POST() {
  const results: string[] = [];

  await ensureTables();
  results.push("Tables ensured");

  const regionCount = await prisma.region.count();
  if (regionCount === 0) {
    for (const r of seedRegions) {
      await prisma.region.create({
        data: {
          name: r.name,
          nameBn: r.nameBn,
          cities: { create: r.cities },
        },
      });
    }
    results.push(`Created ${seedRegions.length} regions`);
  } else {
    results.push(`Regions exist (${regionCount})`);
  }

  const categoryMap: Record<string, string> = {};
  const catCount = await prisma.category.count();
  if (catCount === 0) {
    for (const c of seedCategories) {
      const created = await prisma.category.create({ data: c });
      categoryMap[c.slug] = created.id;
    }
    results.push(`Created ${seedCategories.length} categories`);
  } else {
    const existing = await prisma.category.findMany();
    for (const c of existing) categoryMap[c.slug] = c.id;
    results.push(`Categories exist (${catCount})`);
  }

  const productCount = await prisma.product.count();
  if (productCount === 0) {
    for (const p of seedProducts) {
      const categoryId = categoryMap[p.categorySlug];
      if (!categoryId) continue;
      await prisma.product.create({
        data: {
          name: p.name,
          localName: p.localName,
          description: p.description,
          basePrice: p.basePrice,
          image: p.image,
          categoryId,
          stock: p.stock,
          availableIn: p.availableIn,
        },
      });
    }
    results.push(`Created ${seedProducts.length} products`);
  } else {
    results.push(`Products exist (${productCount})`);
  }

  return NextResponse.json({ message: "Seed complete", details: results });
}
