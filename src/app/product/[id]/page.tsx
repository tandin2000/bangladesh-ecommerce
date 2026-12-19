import { Suspense } from "react";
import ProductClient from "./ProductClient";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-zinc-500">
          Loading product...
        </div>
      }
    >
      <ProductClient id={id} />
    </Suspense>
  );
}
