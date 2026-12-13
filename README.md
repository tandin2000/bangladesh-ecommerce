# Bangladesh Ecommerce Starter

Modern, production-ready e-commerce starter tailored for the Bangladesh market.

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
| **Shipping** | District-based + COD | Inside/outside Dhaka rates, Pathao/Steadfast ready |

## Features (Current)

- Product catalog with sample Bangladeshi products (sarees, handicrafts, food, etc.)
- Shopping cart (client-side)
- Checkout with payment method selection (COD / bKash / SSLCommerz)
- Responsive design
- Currency in Bangladeshi Taka

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Next Steps for Production

1. **Database**
   ```bash
   npm install prisma @prisma/client
   npx prisma init
   ```
   Define Product, Order, User models.

2. **Payments**
   - Register for [SSLCommerz](https://sslcommerz.com) sandbox (store ID + password).
   - Integrate bKash Merchant API for tokenized checkout.
   - Always offer Cash on Delivery (most first orders in BD are COD).

3. **Auth & Orders**
   - Add user accounts so customers can track orders.
   - Store orders in the database.

4. **Logistics**
   - Add district/thana selection.
   - Integrate Pathao, Steadfast, or RedX courier APIs.

5. **Deploy**
   - Push to GitHub (already done).
   - Connect to Vercel for instant deployment.
   - Add environment variables for payment keys.

## Bangladesh-Specific Tips

- Mobile-first design (majority of traffic is mobile).
- Support Bangla language (i18n) for higher conversion.
- Show "Cash on Delivery" prominently.
- Use local product images and descriptions.
- Handle delivery zones: Inside Dhaka vs Outside Dhaka vs Remote areas.

---

Built for the Bangladesh market with ❤️ using Next.js.
