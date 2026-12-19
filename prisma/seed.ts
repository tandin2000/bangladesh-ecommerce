import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const categories = [
  { name: "Handloom", slug: "handloom", description: "Handwoven textiles from master artisans", sortOrder: 1, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800" },
  { name: "Ceramics", slug: "ceramics", description: "Handmade pottery and terracotta", sortOrder: 2, image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800" },
  { name: "Food", slug: "food", description: "Authentic flavors of Bangladesh", sortOrder: 3, image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800" },
  { name: "Home", slug: "home", description: "Textiles and decor for your space", sortOrder: 4, image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=800" },
];

const products = [
  { id: "1", name: "Jamdani Saree", localName: "জামদানী সাড়ী", description: "Traditional Bangladeshi handwoven silk saree with intricate patterns.", basePrice: 4500, cityPrices: { "dhaka-city": 4200, gazipur: 4400, "chittagong-city": 4600, "sylhet-city": 4700 }, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400", categorySlug: "handloom", stock: 15, availableIn: ["all"] },
  { id: "2", name: "Nakshi Kantha", localName: "নকশী কথা", description: "Hand-embroidered quilt featuring folk motifs from rural Bangladesh.", basePrice: 2800, cityPrices: { "dhaka-city": 2600, "rajshahi-city": 2500, "khulna-city": 2700 }, image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400", categorySlug: "home", stock: 8, availableIn: ["dhaka", "rajshahi", "khulna"] },
  { id: "3", name: "Hilsa Fish Curry Kit", localName: "ইলিশ মাছ", description: "Premium ingredients kit for authentic Ilish maach curry. Best fresh in coastal cities.", basePrice: 1200, cityPrices: { "dhaka-city": 1350, "chittagong-city": 1100, "barisal-city": 1050 }, image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400", categorySlug: "food", stock: 25, availableIn: ["dhaka-city", "chittagong-city", "barisal-city"] },
  { id: "4", name: "Terracotta Tea Set", localName: "মਏটি চা", description: "Handmade pottery tea set from local artisans in Rajshahi.", basePrice: 1800, cityPrices: { "rajshahi-city": 1500, "dhaka-city": 1900 }, image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400", categorySlug: "ceramics", stock: 12, availableIn: ["rajshahi-city", "dhaka-city"] },
  { id: "5", name: "Cotton Panjabi", localName: "পাঞজাবি", description: "Comfortable cotton panjabi perfect for festivals and daily wear.", basePrice: 950, cityPrices: { "dhaka-city": 900, "chittagong-city": 980 }, image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400", categorySlug: "handloom", stock: 30, availableIn: ["all"] },
  { id: "6", name: "Jute Bag", localName: "পাটা ব্যাগ", description: "Eco-friendly jute shopping bag with traditional designs.", basePrice: 350, image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=400", categorySlug: "accessories", stock: 50, availableIn: ["all"] },
];

async function main() {
  console.log("Seeding categories...");
  const categoryMap: Record<string, string> = {};
  for (const cat of categories) {
    const c = await prisma.category.upsert({ where: { slug: cat.slug }, update: cat, create: cat });
    categoryMap[cat.slug] = c.id;
  }
  // accessories category if missing
  let acc = await prisma.category.findUnique({ where: { slug: "accessories" } });
  if (!acc) {
    acc = await prisma.category.create({ data: { name: "Accessories", slug: "accessories", description: "Everyday carry and gifts", sortOrder: 5, image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800" } });
  }
  categoryMap["accessories"] = acc.id;

  console.log("Seeding products...");
  for (const p of products) {
    const { categorySlug, ...rest } = p;
    await prisma.product.upsert({ where: { id: p.id }, update: { ...rest, categoryId: categoryMap[categorySlug] }, create: { ...rest, categoryId: categoryMap[categorySlug] } });
  }
  console.log("Seed complete.");
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(async () => { await prisma.$disconnect(); });
