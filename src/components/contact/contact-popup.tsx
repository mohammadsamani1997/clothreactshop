"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Copy,
  Check,
  Instagram,
  MessageCircleMore,
  Send,
  X,
} from "lucide-react";

import { shopConfig } from "@/config/shop";

type ContactPopupProps = {
  isOpen: boolean;
  onClose: () => void;
};

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function ContactPopup({ isOpen, onClose }: ContactPopupProps) {
  const popupRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    triggerRef.current = document.activeElement as HTMLElement;

    const popup = popupRef.current;
    const focusableElements =
      popup?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
    focusableElements?.[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const elements = popup?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      if (!elements || !elements.length) return;

      const first = elements[0];
      const last = elements[elements.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const handleOutsideClick = (event: MouseEvent) => {
      if (!popupRef.current?.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleOutsideClick);
      triggerRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const canShowWhatsapp =
    shopConfig.showWhatsApp && Boolean(shopConfig.whatsappUrl);

  async function handleCopy() {
    if (!shopConfig.phone) return;
    await navigator.clipboard.writeText(shopConfig.phone);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  }

  return (
    <div
      id="contact-popup"
      ref={popupRef}
      role="dialog"
      aria-modal="true"
      aria-label="راه‌های تماس"
      className="fixed end-6 bottom-20 z-50 w-72 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xl"
    >
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-900">
          راه‌های ارتباط با ما
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md p-1 text-zinc-500 hover:bg-zinc-100"
          aria-label="بستن"
        >
          <X size={16} />
        </button>
      </div>

      <div className="space-y-2">
        <Link
          href={shopConfig.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-sm hover:bg-zinc-50"
        >
          <Instagram size={16} />
          اینستاگرام
        </Link>

        <Link
          href={shopConfig.telegramUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-sm hover:bg-zinc-50"
        >
          <Send size={16} />
          تلگرام
        </Link>

        {canShowWhatsapp ? (
          <Link
            href={shopConfig.whatsappUrl as string}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-sm hover:bg-zinc-50"
          >
            <MessageCircleMore size={16} />
            واتساپ
          </Link>
        ) : null}

        {shopConfig.phone ? (
          <button
            type="button"
            onClick={handleCopy}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 px-3 py-2 text-sm text-white hover:bg-zinc-800"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "شماره کپی شد" : "کپی شماره تماس"}
          </button>
        ) : null}
      </div>
    </div>
  );
}
