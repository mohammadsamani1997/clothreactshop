import "server-only";

import { allProductsQuery, productBySlugQuery } from "@/lib/sanity/queries";
import { isSanityConfigured, sanityClient } from "@/lib/sanity/client";
import type { Product } from "@/types/product";

type ProductsRepository = {
  getAllProducts: () => Promise<Product[]>;
  getProductBySlug: (slug: string) => Promise<Product | null>;
};

function sanitizeProduct(raw: Product): Product {
  return {
    ...raw,
    images: raw.images?.filter((img) => Boolean(img?.url)) ?? [],
  };
}

function createSanityRepository(): ProductsRepository {
  return {
    async getAllProducts() {
      if (!sanityClient || !isSanityConfigured) return [];

      const result = await sanityClient.fetch<Product[]>(allProductsQuery);
      return result.map(sanitizeProduct).filter((product) => product.images.length > 0);
    },

    async getProductBySlug(slug: string) {
      if (!sanityClient || !isSanityConfigured) return null;

      const result = await sanityClient.fetch<Product | null>(productBySlugQuery, { slug });
      if (!result) return null;

      const product = sanitizeProduct(result);
      return product.images.length ? product : null;
    },
  };
}

const repository = createSanityRepository();

export async function getAllProducts(): Promise<Product[]> {
  try {
    return await repository.getAllProducts();
  } catch {
    return [];
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    return await repository.getProductBySlug(slug);
  } catch {
    return null;
  }
}
