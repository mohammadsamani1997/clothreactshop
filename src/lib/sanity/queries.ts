import groq from "groq";

export const allProductsQuery = groq`*[_type == "product"] | order(createdAt desc) {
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
}`;

export const productBySlugQuery = groq`*[_type == "product" && slug.current == $slug][0] {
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
}`;
