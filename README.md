# Bangladesh Ecommerce Starter (Regional Launch)

Modern, production-ready e-commerce starter tailored for the Bangladesh market with **per-region product launch**.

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
| **Regions** | 8 Divisions with region-specific products & shipping | Launch products only where you have inventory/logistics |

## Features (Current)

- **Regional product launch**: Select division (Dhaka, Chittagong, Rajshahi, etc.) — only products available in that region are shown.
- Region-specific shipping costs and estimated delivery times.
- Product catalog with sample Bangladeshi products (some nationwide, some regional).
- Shopping cart (client-side).
- Checkout with payment method selection (COD / bKash / SSLCommerz) + shipping.
- Responsive design.
- Currency in Bangladeshi Taka.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use the region dropdown in the header to switch divisions and see different product availability.

## Next Steps for Production

1. **Database**
   ```bash
   npm install prisma @prisma/client
   npx prisma init
   ```
   Define Product, Order, User models. Store `availableIn` as array of region IDs.

2. **Payments**
   - Register for [SSLCommerz](https://sslcommerz.com) sandbox (store ID + password).
   - Integrate bKash Merchant API for tokenized checkout.
   - Always offer Cash on Delivery (most first orders in BD are COD).

3. **Auth & Orders**
   - Add user accounts so customers can track orders.
   - Store orders with selected region.

4. **Logistics**
   - Expand to full 64 districts + upazilas (use packages like `bangladesh-geojson`).
   - Integrate Pathao, Steadfast, or RedX courier APIs with zone-based rates.
   - Soft-launch per region before expanding nationwide.

5. **Deploy**
   - Connect to Vercel for instant deployment.
   - Add environment variables for payment keys.

## Bangladesh-Specific Tips

- Launch region-by-region to manage inventory, returns, and courier partnerships.
- Mobile-first design (majority of traffic is mobile).
- Support Bangla language (i18n) for higher conversion.
- Show "Cash on Delivery" prominently.
- Handle delivery zones carefully: Inside Dhaka is cheap/fast; remote areas cost more and take longer.

---

Built for the Bangladesh market with ❤️ using Next.js. Regional launch ready.
