import { defineArrayMember, defineField, defineType } from "sanity";

export const productType = defineType({
  name: "product",
  title: "محصول",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "نام محصول",
      type: "string",
      validation: (rule) => rule.required().min(2),
    }),
    defineField({
      name: "price",
      title: "قیمت",
      type: "number",
      validation: (rule) => rule.required().positive(),
    }),
    defineField({
      name: "discountPrice",
      title: "قیمت تخفیف‌خورده",
      type: "number",
      validation: (rule) =>
        rule.min(0).custom((value, context) => {
          const price = context.document?.price as number | undefined;
          if (value === undefined || price === undefined) return true;
          if (value >= price) return "قیمت تخفیف باید کمتر از قیمت اصلی باشد";
          return true;
        }),
    }),
    defineField({
      name: "images",
      title: "تصاویر",
      type: "array",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "متن جایگزین",
              type: "string",
            }),
          ],
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "slug",
      title: "اسلاگ",
      type: "slug",
      options: {
        source: "name",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "createdAt",
      title: "تاریخ ایجاد",
      type: "date",
      initialValue: () => new Date().toISOString().split("T")[0],
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      title: "name",
      media: "images.0",
      subtitle: "slug.current",
    },
  },
});
