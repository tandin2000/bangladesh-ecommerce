# Bangladesh Ecommerce Starter (City + Region Launch)

Modern, production-ready e-commerce starter tailored for the Bangladesh market with **per-city and per-region product launch**, including **city-specific pricing**.

## Tech Stack

| Layer | Technology | Why |
|-------|------------|-----|
| **Frontend** | Next.js 16 (App Router) + React 19 + TypeScript | Excellent SEO (SSR/SSG), great DX, easy deployment on Vercel |
| **Styling** | Tailwind CSS | Fast, responsive, mobile-first (important for BD traffic) |
| **Database** | PostgreSQL + Prisma (recommended next step) | Reliable, full-text search for products, JSON support |
| **Auth** | NextAuth.js / Clerk (to add) | Easy social + email login |
| **Payments** | SSLCommerz + bKash + Cash on Delivery | Covers ~95% of Bangladeshi online shoppers |
| **Hosting** | Vercel (frontend) + Railway / Supabase / Neon (DB) | Zero-config deploy, free tiers available |
| **Currency** | BDT (৳) | Local pricing |
| **Locations** | 8 Divisions + major cities with city-specific products, prices & shipping | Launch products only where you have inventory/logistics |

## Features (Current)

- **City + Region product launch**: Select division, then city (Dhaka City, Gazipur, Chittagong City, etc.) — only products available in that city or its region are shown.
- **Per-city pricing**: Each product has a base price plus optional city-specific overrides. The displayed and cart price updates with the selected city.
- City-specific shipping costs and estimated delivery times.
- Product catalog with sample Bangladeshi products (some nationwide, some regional, some city-only).
- Shopping cart (client-side) that locks the price at the time of adding (for the selected city).
- Checkout with payment method selection (COD / bKash / SSLCommerz) + city-based shipping.
- Responsive design.
- Currency in Bangladeshi Taka.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use the Region and City dropdowns in the header to switch locations and see different product availability **and prices**.

## Next Steps for Production

1. **Database**
   ```bash
   npm install prisma @prisma/client
   npx prisma init
   ```
   Define Product, Order, User models. Store `availableIn` and `cityPrices` accordingly.

2. **Payments**
   - Register for [SSLCommerz](https://sslcommerz.com) sandbox (store ID + password).
   - Integrate bKash Merchant API for tokenized checkout.
   - Always offer Cash on Delivery (most first orders in BD are COD).

3. **Auth & Orders**
   - Add user accounts so customers can track orders.
   - Store orders with selected city, region, and the locked prices.

4. **Logistics**
   - Expand to full 64 districts + upazilas (use packages like `bangladesh-geojson`).
   - Integrate Pathao, Steadfast, or RedX courier APIs with zone-based rates.
   - Soft-launch per city or region before expanding nationwide.

5. **Deploy**
   - Connect to Vercel for instant deployment.
   - Add environment variables for payment keys.

## Bangladesh-Specific Tips

- Launch city-by-city or region-by-region to manage inventory, returns, and courier partnerships.
- Use city-specific pricing for local demand, competition, or logistics costs.
- Mobile-first design (majority of traffic is mobile).
- Support Bangla language (i18n) for higher conversion.
- Show "Cash on Delivery" prominently.
- Handle delivery zones carefully: Inside major cities is cheap/fast; remote areas cost more and take longer.

---

Built for the Bangladesh market with ❤️ using Next.js. City & regional launch ready with per-city pricing.
