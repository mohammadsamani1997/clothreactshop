import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-zinc-200">
      <div className="absolute inset-0">
        <Image
          src="/hero-fashion.svg"
          alt="تصویر اصلی فروشگاه پوشاک"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-l from-zinc-900/15 via-zinc-900/35 to-zinc-900/65" />

      <div className="relative z-10 min-h-[330px] px-6 py-10 sm:px-10 sm:py-14">
        <div className="max-w-xl space-y-4 text-white">
          <p className="text-sm text-zinc-100">کالکشن بهار ۱۴۰۵</p>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
            مدل‌های جدید رسید
          </h1>
          <p className="max-w-lg text-sm leading-7 text-zinc-100 sm:text-base">
            با ترکیب کیفیت پارچه، طراحی مینیمال و استایل روز، انتخاب بعدی شما
            همین جاست.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/products"
              className="inline-flex rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-100"
            >
              خرید کنید
            </Link>
            <Link
              href="/products"
              className="inline-flex rounded-md border border-white/70 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/20"
            >
              پیشنهادهای ویژه
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
