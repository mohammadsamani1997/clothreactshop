import { ProductGridSkeleton } from "@/components/product/product-grid-skeleton";

export default function LoadingProductsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="space-y-2">
        <div className="h-8 w-40 animate-pulse rounded bg-zinc-200" />
        <div className="h-5 w-64 animate-pulse rounded bg-zinc-200" />
      </div>
      <ProductGridSkeleton count={8} />
    </main>
  );
}
