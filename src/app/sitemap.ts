import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((l) => ({ url: `${siteConfig.url}/${l}`, changeFrequency: "monthly", priority: l === "kk" ? 1 : 0.8 }));
}
