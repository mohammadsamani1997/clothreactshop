import type { Metadata } from "next";
import { unstable_cache } from "next/cache";

import { ProductGrid } from "@/components/product/product-grid";
import { CategoryTeasers } from "@/components/sections/category-teasers";
import { HeroSection } from "@/components/sections/hero";
import { getAllProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "خانه",
  description: "جدیدترین محصولات پوشاک را ببینید و مستقیم سفارش دهید",
};

export const revalidate = 300;

const getProductsCached = unstable_cache(
  async () => getAllProducts(),
  ["all-products-home-page"],
  { revalidate },
);

export default async function HomePage() {
  const products = await getProductsCached();
  const newestProducts = products.slice(0, 8);

  return (
    <main className="mx-auto w-full max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <HeroSection />

      <section className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-zinc-900 sm:text-2xl">
            محصولات ویژه
          </h2>
        </div>
        <ProductGrid products={newestProducts} />
      </section>

      <CategoryTeasers />
    </main>
  );
}
