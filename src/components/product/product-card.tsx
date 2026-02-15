import Image from "next/image";
import Link from "next/link";

import { Price } from "@/components/product/price";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const image = product.images[0];
  const imageUrl = image?.url || "/placeholder-product.svg";

  return (
    <article className="group overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg">
      <Link href={`/products/${product.slug}`} className="block p-2">
        <div className="relative aspect-4/5 w-full overflow-hidden bg-zinc-100">
          <Image
            src={imageUrl}
            alt={image.alt ?? product.name}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </div>
        <div className="space-y-2 px-2 pb-3 pt-3">
          <h3 className="line-clamp-1 text-[15px] font-semibold text-zinc-900">
            {product.name}
          </h3>
          <Price price={product.price} discountPrice={product.discountPrice} />
        </div>
      </Link>
    </article>
  );
}
