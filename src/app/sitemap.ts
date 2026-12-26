import type { MetadataRoute } from "next";
import { guides, guidesUpdated, rolePath } from "@/content/site";
import { SITE_URL } from "@/lib/analytics";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/` },
    ...Object.values(rolePath).map((p) => ({ url: `${SITE_URL}${p}` })),
    { url: `${SITE_URL}/rehber` },
    ...guides.map((g) => ({ url: `${SITE_URL}/rehber/${g.slug}`, lastModified: guidesUpdated })),
  ];
}
