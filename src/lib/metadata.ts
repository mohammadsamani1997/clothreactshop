import type { Metadata } from "next";

import { shopConfig } from "@/config/shop";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(shopConfig.siteUrl),
  title: {
    default: `${shopConfig.name} | فروشگاه پوشاک`,
    template: `%s | ${shopConfig.name}`,
  },
  description: shopConfig.description,
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: shopConfig.name,
    title: `${shopConfig.name} | فروشگاه پوشاک`,
    description: shopConfig.description,
  },
};
