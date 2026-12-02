import type { MetadataRoute } from "next";

import { pageSeo } from "@/constants/seo";
import { siteConfig } from "@/constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pageSeo)
    .filter((page) => page.indexable)
    .map((page) => ({
      url: new URL(page.path, siteConfig.url).href,
      ...("publishedAt" in page ? { lastModified: page.publishedAt.slice(0, 10) } : {}),
    }));
}
