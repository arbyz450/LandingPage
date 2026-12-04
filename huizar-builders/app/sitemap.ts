import type { MetadataRoute } from "next";
import { services } from "@/content/site";
import { siteUrl } from "@/lib/seo";

/**
 * Every indexable page. lastModified is a real content date (the `updated`
 * field on each service), never the build time; Google ignores priority and
 * changeFrequency, so they are left out.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const latest = services.map((s) => s.updated).sort().at(-1);
  return [
    { url: siteUrl, ...(latest ? { lastModified: latest } : {}) },
    { url: `${siteUrl}/services`, ...(latest ? { lastModified: latest } : {}) },
    ...services.map((s) => ({ url: `${siteUrl}/services/${s.slug}`, lastModified: s.updated })),
  ];
}
