import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ImageGallery } from "@/components/product/image-gallery";
import { Price } from "@/components/product/price";
import { getAllProducts, getProductBySlug } from "@/lib/products";

type ProductDetailsPageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 300;

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "محصول پیدا نشد",
      description: "این محصول در دسترس نیست.",
    };
  }

  return {
    title: product.name,
    description: `مشاهده جزئیات ${product.name} و ثبت سفارش از طریق ارتباط مستقیم`,
  };
}

export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <ImageGallery images={product.images} title={product.name} />

        <section className="space-y-4">
          <h1 className="text-3xl font-bold text-zinc-900">{product.name}</h1>
          <Price price={product.price} discountPrice={product.discountPrice} />
          <p className="text-sm leading-7 text-zinc-600">
            برای ثبت سفارش یا دریافت مشاوره سایز، از طریق دکمه ارتباط پایین صفحه
            پیام ارسال کنید.
          </p>

          <button
            type="button"
            className="rounded-xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-800"
          >
            تماس برای سفارش
          </button>
        </section>
      </div>
    </main>
  );
}
