import Image from "next/image";
import Link from "next/link";

export type ProductCardProduct = {
  id: string;
  name: string;
  localName?: string | null;
  description: string;
  basePrice: number;
  cityPrices?: Record<string, number> | null;
  image: string;
  stock: number;
  category?: { name: string };
};

function priceFor(product: ProductCardProduct, cityId: string | null) {
  if (cityId && product.cityPrices && product.cityPrices[cityId] != null) return product.cityPrices[cityId];
  return product.basePrice;
}

export default function ProductCard({ product, cityId = null, compact = false, onAdd, adding = false } : {
  product: ProductCardProduct;
  cityId?: string | null;
  compact?: boolean;
  onAdd?: () => void;
  adding?: boolean;
}) {
  const price = priceFor(product, cityId);
  const out = product.stock <= 0;

  if (compact) {
    return (
      <Link href={"/product/" + product.id} className="group flex gap-4 p-3 rounded-xl hover:bg-white transition-colors">
        <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-zinc-100 shrink-0">
          <Image src={product.image} alt={product.name} fill className="object-cover" sizes="80px" />
        </div>
        <div className="min-w-0">
          <p className="font-medium text-sm truncate">{product.localName || product.name}</p>
          <p className="text-sm text-[var(--muted)]">৳{price.toLocaleString()}</p>
        </div>
      </Link>
    );
  }

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-[var(--line)] hover:shadow-lg transition-shadow duration-300">
      <Link href={"/product/" + product.id} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100">
          <Image src={product.image} alt={product.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, 33vw" />
          {out && <div className="absolute inset-0 bg-black/40 flex items-center justify-center"><span className="text-white text-sm font-medium">Out of stock</span></div>}
        </div>
        <div className="p-5">
          {product.category && <p className="text-xs uppercase tracking-wider text-[var(--muted)] mb-1">{product.category.name}</p>}
          <h3 className="font-semibold text-lg leading-tight">{product.localName || product.name}</h3>
          {product.localName && <p className="text-sm text-[var(--muted)]">({product.name})</p>}
          <p className="mt-2 font-medium text-lg">৳{price.toLocaleString()}</p>
        </div>
      </Link>
      {onAdd && (
        <div className="px-5 pb-5">
          <button onClick={onAdd} disabled={out || adding} className="w-full py-2.5 rounded-full bg-[var(--accent)] text-white text-sm font-medium disabled:opacity-40 hover:opacity-90 transition-opacity">
            {adding ? "Adding…" : out ? "Sold out" : "Add to cart"}
          </button>
        </div>
      )}
    </div>
  );
}
