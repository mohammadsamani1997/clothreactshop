export const shopConfig = {
  name: "پوشاک نوین",
  description: "فروشگاه آنلاین پوشاک با ارسال سریع و پشتیبانی مستقیم",
  address: "تهران، خیابان ولیعصر",
  instagramUrl:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://instagram.com/example",
  telegramUrl: process.env.NEXT_PUBLIC_TELEGRAM_URL ?? "https://t.me/example",
  whatsappUrl: process.env.NEXT_PUBLIC_WHATSAPP_URL,
  showWhatsApp: process.env.NEXT_PUBLIC_ENABLE_WHATSAPP === "true",
  phone: process.env.NEXT_PUBLIC_PHONE,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};
