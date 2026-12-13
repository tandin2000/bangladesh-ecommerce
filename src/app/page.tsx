import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Header from "@/components/Header";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <section className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
            Bangladesh Online Store
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Discover authentic Bangladeshi products — from traditional sarees and handicrafts to local delicacies. Shop with Cash on Delivery, bKash, or SSLCommerz.
          </p>
        </section>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8 text-center text-zinc-500">
        <p>© 2026 Bangladesh Ecommerce. Built with Next.js for the local market.</p>
        <p className="text-sm mt-2">Payments: Cash on Delivery · bKash · Nagad · SSLCommerz</p>
      </footer>
    </div>
  );
}
