"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, ShoppingBag, UserRound, X } from "lucide-react";

import { shopConfig } from "@/config/shop";

const navLinks = [
  { href: "/", label: "خانه" },
  { href: "/products", label: "فروشگاه" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس با ما" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-zinc-900">
          <span className="inline-block h-6 w-6 rounded-md bg-gradient-to-br from-zinc-700 to-zinc-950" />
          <span className="text-sm font-extrabold sm:text-base">
            {shopConfig.name}
          </span>
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`text-sm transition ${
                  isActive(link.href)
                    ? "font-semibold text-zinc-900"
                    : "text-zinc-500 hover:text-zinc-900"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="hidden rounded-full p-2 text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 md:inline-flex"
            aria-label="سبد خرید"
          >
            <ShoppingBag size={17} />
          </button>
          <button
            type="button"
            className="hidden rounded-full p-2 text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 md:inline-flex"
            aria-label="حساب کاربری"
          >
            <UserRound size={17} />
          </button>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex rounded-md border border-zinc-300 p-2 text-zinc-700 md:hidden"
            aria-label={open ? "بستن منو" : "باز کردن منو"}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-zinc-200 bg-white px-4 py-4 md:hidden">
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-zinc-700 hover:bg-zinc-100"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
