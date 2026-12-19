import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const seedData = [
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
];

export async function POST() {
  const existing = await prisma.region.count();
  if (existing > 0) {
    return NextResponse.json({ message: "Already seeded", count: existing });
  }

  for (const r of seedData) {
    await prisma.region.create({
      data: {
        name: r.name,
        nameBn: r.nameBn,
        cities: {
          create: r.cities.map((c) => ({
            name: c.name,
            nameBn: c.nameBn,
            shippingCost: c.shippingCost,
            deliveryDays: c.deliveryDays,
          })),
        },
      },
    });
  }

  return NextResponse.json({ message: "Seeded successfully" });
}
