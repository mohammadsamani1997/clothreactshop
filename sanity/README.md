## راه‌اندازی Sanity Studio در پوشه sanity

### 1) ساخت Studio

```bash
npm create sanity@latest -- --output-path sanity --typescript --dataset production --template clean
```

### 2) نصب وابستگی‌ها

```bash
cd sanity
npm install
```

### 3) جایگزینی فایل‌های اسکیما

فایل‌های زیر را با همین نسخه‌هایی که در این پروژه قرار داده شده‌اند نگه دارید:

- `sanity/sanity.config.ts`
- `sanity/sanity.cli.ts`
- `sanity/schemaTypes/productType.ts`
- `sanity/schemaTypes/index.ts`

### 4) تنظیم متغیرها

در فایل `.env` داخل پوشه `sanity`:

```bash
SANITY_STUDIO_PROJECT_ID=your_project_id
SANITY_STUDIO_DATASET=production
```

### 5) اجرای Studio

```bash
npm run dev
```
