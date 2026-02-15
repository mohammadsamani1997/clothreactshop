import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-3xl flex-col items-center justify-center px-4 text-center">
      <h1 className="text-3xl font-bold text-zinc-900">
        صفحه موردنظر پیدا نشد
      </h1>
      <p className="mt-2 text-zinc-600">
        ممکن است آدرس اشتباه باشد یا صفحه حذف شده باشد.
      </p>
      <Link
        href="/"
        className="mt-5 rounded-xl bg-zinc-900 px-4 py-2 text-white hover:bg-zinc-800"
      >
        بازگشت به خانه
      </Link>
    </main>
  );
}
