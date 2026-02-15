import type { Metadata } from "next";
import { unstable_cache } from "next/cache";

import { ShopGridClient } from "@/components/product/shop-grid-client";
import { getAllProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "فروشگاه",
  description: "مشاهده همه محصولات پوشاک و مرتب‌سازی سریع",
};

export const revalidate = 300;

const getProductsCached = unstable_cache(
  async () => getAllProducts(),
  ["all-products-shop-page"],
  { revalidate },
);

export default async function ProductsPage() {
  const products = await getProductsCached();

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <header className="space-y-2 rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
        <h1 className="text-3xl font-bold text-zinc-900">فروشگاه</h1>
        <p className="text-zinc-600">
          محصولات را بر اساس قیمت یا جدیدترین مرتب کنید.
        </p>
      </header>

      <ShopGridClient initialProducts={products} />
    </main>
  );
}
