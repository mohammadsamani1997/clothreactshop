import type { Metadata } from "next";
import Link from "next/link";

import { shopConfig } from "@/config/shop";

export const metadata: Metadata = {
  title: "تماس با ما",
  description: "ارتباط با پشتیبانی فروشگاه از طریق شبکه‌های اجتماعی",
};

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-zinc-900">تماس با ما</h1>
      <p className="text-zinc-600">
        برای سفارش و پشتیبانی از راه‌های زیر با ما در ارتباط باشید.
      </p>

      <div className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-6">
        <Link
          href={shopConfig.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="block text-zinc-800 hover:text-zinc-900"
        >
          اینستاگرام
        </Link>
        <Link
          href={shopConfig.telegramUrl}
          target="_blank"
          rel="noreferrer"
          className="block text-zinc-800 hover:text-zinc-900"
        >
          تلگرام
        </Link>
        {shopConfig.showWhatsApp && shopConfig.whatsappUrl ? (
          <Link
            href={shopConfig.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="block text-zinc-800 hover:text-zinc-900"
          >
            واتساپ
          </Link>
        ) : null}
        {shopConfig.phone ? (
          <p className="text-zinc-700">شماره تماس: {shopConfig.phone}</p>
        ) : null}
      </div>
    </main>
  );
}
