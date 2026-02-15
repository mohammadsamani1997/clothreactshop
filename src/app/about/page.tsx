import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "درباره ما",
  description: "با داستان برند پوشاک ما و مسیر کیفیت تا تحویل آشنا شوید",
};

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-zinc-900">درباره ما</h1>
      <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 leading-8 text-zinc-700">
        <p>
          ما یک فروشگاه پوشاک آنلاین هستیم که تمرکزمان روی کیفیت پارچه، دوخت
          تمیز و تجربه خرید ساده است.
        </p>
        <p>
          هر محصول قبل از قرار گرفتن در سایت بررسی می‌شود تا از نظر کیفیت و
          کاربرد روزانه استاندارد باشد.
        </p>
        <p>
          هدف ما این است که انتخاب لباس برای شما سریع، مطمئن و بدون دردسر انجام
          شود.
        </p>
      </div>
    </main>
  );
}
