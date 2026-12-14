# Bangladesh Ecommerce Starter (City + Region Launch)

Modern e-commerce starter tailored for the Bangladesh market with **per-city and per-region product launch**, **city-specific pricing**, and an **admin interface** backed by a real database.

## Tech Stack

| Layer | Technology | Why |
|-------|------------|-----|
| **Frontend** | Next.js 16 (App Router) + React 19 + TypeScript | Excellent SEO (SSR/SSG), great DX, easy deployment on Vercel |
| **Styling** | Tailwind CSS | Fast, responsive, mobile-first (important for BD traffic) |
| **Database** | Prisma + SQLite (local) / PostgreSQL (production) | Type-safe ORM, easy migrations, JSON support for city prices & availability |
| **Auth (Admin)** | Cookie-based session (env credentials) | Simple, no extra service needed |
| **Payments** | SSLCommerz + bKash + Cash on Delivery | Covers ~95% of Bangladeshi online shoppers |
| **Hosting** | Vercel (frontend) + Neon / Supabase / Railway (DB) | Zero-config deploy, free tiers available |
| **Currency** | BDT (৳) | Local pricing |
| **Locations** | 8 Divisions + major cities with city-specific products, prices & shipping | Launch products only where you have inventory/logistics |

## Features (Current)

- **City + Region product launch**: Select division, then city — only products available in that city or its region are shown.
- **Per-city pricing**: Base price + optional city-specific overrides. Price is locked in the cart for the selected city.
- City-specific shipping costs and estimated delivery times.
- **Admin dashboard** (`/admin`) with login to add, edit, and delete products.
- Shopping cart (client-side).
- Checkout with payment method selection (COD / bKash / SSLCommerz).
- Responsive design.
- Currency in Bangladeshi Taka.

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Copy environment file
cp .env.example .env

# 3. Edit .env and set your admin credentials
# ADMIN_USERNAME=admin
# ADMIN_PASSWORD=your-secure-password

# 4. Create the database and run migrations
npx prisma migrate dev --name init

# 5. Seed the database with sample products
npm run db:seed

# 6. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the store.  
Open [http://localhost:3000/admin/login](http://localhost:3000/admin/login) for the admin panel (use the credentials from `.env`).

### Useful commands

```bash
npm run db:studio   # Open Prisma Studio (visual DB editor)
npm run db:migrate  # Create new migrations after schema changes
```

## Admin Interface

- Login at `/admin/login` using `ADMIN_USERNAME` and `ADMIN_PASSWORD` from your `.env`.
- From the dashboard you can:
  - Add new products
  - Edit existing products (name, description, base price, city prices as JSON, stock, availability, image, category)
  - Delete products
- Changes are saved immediately to the database and appear on the storefront.

**Note:** The current admin auth is a simple cookie session. For production, consider NextAuth.js or a proper auth provider.

## Switching to PostgreSQL (Production)

1. Change `provider` in `prisma/schema.prisma` to `"postgresql"`.
2. Update `DATABASE_URL` in `.env` to your Postgres connection string (Neon, Supabase, Railway, etc.).
3. Run `npx prisma migrate dev` (or `prisma migrate deploy` in production).
4. Re-seed if needed.

## Next Steps for Production

1. **Payments**
   - Register for [SSLCommerz](https://sslcommerz.com) sandbox.
   - Integrate bKash Merchant API.
   - Always offer Cash on Delivery.

2. **Customer Auth & Orders**
   - Add user accounts so customers can track orders.
   - Store orders with selected city, region, and locked prices.

3. **Logistics**
   - Expand to full 64 districts + upazilas.
   - Integrate Pathao, Steadfast, or RedX courier APIs.

4. **Deploy**
   - Deploy frontend to Vercel.
   - Use Neon / Supabase for the database.
   - Add environment variables on the host.

## Bangladesh-Specific Tips

- Launch city-by-city or region-by-region to manage inventory and logistics.
- Use city-specific pricing for local demand or competition.
- Mobile-first design (majority of traffic is mobile).
- Support Bangla language (i18n) for higher conversion.
- Show "Cash on Delivery" prominently.

---

Built for the Bangladesh market with ❤️ using Next.js + Prisma. City & regional launch ready with per-city pricing and admin.
