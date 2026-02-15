export type ProductImage = {
  url: string;
  alt?: string;
};

export type Product = {
  id: string;
  name: string;
  price: number;
  discountPrice?: number;
  images: ProductImage[];
  slug: string;
  createdAt: string;
};
