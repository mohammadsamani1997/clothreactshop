import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";

import { ContactFloatingButton } from "@/components/contact/contact-floating-button";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { defaultMetadata } from "@/lib/metadata";
import "./globals.css";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic"],
  display: "swap",
});

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa-IR" dir="rtl">
      <body className={`${vazirmatn.variable} bg-zinc-50 antialiased`}>
        <Navbar />
        {children}
        <Footer />
        <ContactFloatingButton />
      </body>
    </html>
  );
}
