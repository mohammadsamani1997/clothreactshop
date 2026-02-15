"use client";

import { useMemo, useState } from "react";

import { ProductGrid } from "@/components/product/product-grid";
import type { Product } from "@/types/product";

type SortOption = "newest" | "price-asc" | "price-desc" | "discount";

type ShopGridClientProps = {
  initialProducts: Product[];
};

export function ShopGridClient({ initialProducts }: ShopGridClientProps) {
  const [sort, setSort] = useState<SortOption>("newest");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const products = useMemo(() => {
    const list = [...initialProducts];

    switch (sort) {
      case "price-asc":
        return list.sort(
          (a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price),
        );
      case "price-desc":
        return list.sort(
          (a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price),
        );
      case "discount":
        return list.sort(
          (a, b) =>
            Number(Boolean(b.discountPrice)) - Number(Boolean(a.discountPrice)),
        );
      case "newest":
      default:
        return list.sort(
          (a, b) => +new Date(b.createdAt) - +new Date(a.createdAt),
        );
    }
  }, [initialProducts, sort]);

  return (
    <section className="space-y-6">
      <div className="grid gap-4 rounded-2xl border border-zinc-200 bg-white p-5 sm:grid-cols-3 sm:p-6">
        <label className="space-y-1 text-sm text-zinc-700">
          <span className="font-medium">مرتب‌سازی</span>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as SortOption)}
            className="w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2.5 outline-none transition focus:border-zinc-500"
          >
            <option value="newest">جدیدترین</option>
            <option value="price-asc">ارزان‌ترین</option>
            <option value="price-desc">گران‌ترین</option>
            <option value="discount">دارای تخفیف</option>
          </select>
        </label>

        <label className="space-y-1 text-sm text-zinc-700">
          <span className="font-medium">حداقل قیمت</span>
          <input
            type="number"
            inputMode="numeric"
            value={minPrice}
            onChange={(event) => setMinPrice(event.target.value)}
            className="w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2.5 outline-none transition focus:border-zinc-500"
            placeholder="برای مثال ۵۰۰۰۰۰"
          />
        </label>

        <label className="space-y-1 text-sm text-zinc-700">
          <span className="font-medium">حداکثر قیمت</span>
          <input
            type="number"
            inputMode="numeric"
            value={maxPrice}
            onChange={(event) => setMaxPrice(event.target.value)}
            className="w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2.5 outline-none transition focus:border-zinc-500"
            placeholder="برای مثال ۲۰۰۰۰۰۰"
          />
        </label>
      </div>

      <ProductGrid products={products} />
    </section>
  );
}
