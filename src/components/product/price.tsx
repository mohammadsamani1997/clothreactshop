import { formatPriceToman } from "@/lib/format";

type PriceProps = {
  price: number;
  discountPrice?: number;
};

export function Price({ price, discountPrice }: PriceProps) {
  const hasDiscount =
    typeof discountPrice === "number" && discountPrice < price;

  if (!hasDiscount) {
    return (
      <p className="text-lg font-semibold text-zinc-900">
        {formatPriceToman(price)}
      </p>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <p className="text-lg font-semibold text-rose-600">
        {formatPriceToman(discountPrice)}
      </p>
      <p className="text-sm text-zinc-400 line-through">
        {formatPriceToman(price)}
      </p>
      <span className="rounded-full bg-rose-100 px-2 py-1 text-xs text-rose-700">
        تخفیف
      </span>
    </div>
  );
}
