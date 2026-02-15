"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";

import { ContactPopup } from "@/components/contact/contact-popup";

export function ContactFloatingButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="fixed end-6 bottom-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-zinc-900 text-white shadow-lg transition hover:bg-zinc-800"
        aria-expanded={open}
        aria-controls="contact-popup"
        aria-label="باز کردن راه‌های تماس"
      >
        <MessageCircle size={22} />
      </button>
      <ContactPopup isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}
