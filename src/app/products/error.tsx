"use client";

export default function ProductsError({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center">
        <h2 className="text-xl font-bold text-rose-700">
          خطا در بارگذاری محصولات
        </h2>
        <p className="mt-2 text-sm text-rose-600">لطفاً دوباره تلاش کنید.</p>
        <button
          type="button"
          onClick={reset}
          className="mt-4 rounded-lg bg-rose-600 px-4 py-2 text-white hover:bg-rose-700"
        >
          تلاش مجدد
        </button>
      </div>
    </main>
  );
}
