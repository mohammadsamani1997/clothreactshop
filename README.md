# فروشگاه پوشاک فارسی (Next.js + Sanity)

وب‌سایت فروشگاهی فارسی با App Router، RTL کامل، فونت Vazirmatn، Tailwind CSS و CMS از نوع Sanity.

## اجرای پروژه

```bash
npm install
npm run dev
```

آدرس اجرا: `http://localhost:3000`

## متغیرهای محیطی

فایل `.env.example` را به `.env.local` کپی کنید و مقادیر را وارد کنید:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-01-01
SANITY_READ_TOKEN=
```

برای شبکه‌های اجتماعی/تماس:

```bash
NEXT_PUBLIC_INSTAGRAM_URL=
NEXT_PUBLIC_TELEGRAM_URL=
NEXT_PUBLIC_ENABLE_WHATSAPP=false
NEXT_PUBLIC_WHATSAPP_URL=
NEXT_PUBLIC_PHONE=
```

## ساختار CMS و لایه داده

- لایهٔ انتزاع داده: `src/lib/products.ts`
- کلاینت Sanity: `src/lib/sanity/client.ts`
- کوئری‌ها: `src/lib/sanity/queries.ts`
- اسکیماهای Sanity: `sanity/schemaTypes/*`

این ساختار باعث می‌شود در آینده بتوانید CMS را با تغییر پیاده‌سازی داخل `products.ts` عوض کنید.

## نمونه GROQ

همه محصولات (جدیدترین اول):

```groq
*[_type == "product"] | order(createdAt desc) {
	"id": _id,
	name,
	price,
	discountPrice,
	"slug": slug.current,
	createdAt,
	images[]{
		"url": asset->url,
		alt
	}
}
```

محصول تکی بر اساس اسلاگ:

```groq
*[_type == "product" && slug.current == $slug][0] {
	"id": _id,
	name,
	price,
	discountPrice,
	"slug": slug.current,
	createdAt,
	images[]{
		"url": asset->url,
		alt
	}
}
```

## راه‌اندازی Sanity Studio

دستورها و جزئیات در `sanity/README.md` قرار دارد.

## استقرار پیشنهادی

- فرانت‌اند: سرویس‌های مناسب دسترسی ایران (مانند Liara/ArvanCloud)
- دامنه: `.ir`
- CMS: Sanity با CDN عمومی برای تحویل سریع محتوا
