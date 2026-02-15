import { shopConfig } from "@/config/shop";

export function Footer() {
  return (
    <footer className="mt-12 border-t border-zinc-200 bg-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-zinc-600 sm:px-6 lg:px-8">
        <p className="text-base font-semibold text-zinc-900">
          {shopConfig.name}
        </p>
        <p>{shopConfig.address ?? "ارسال به سراسر ایران"}</p>
        <p>© {new Date().getFullYear()} تمامی حقوق محفوظ است.</p>
      </div>
    </footer>
  );
}
