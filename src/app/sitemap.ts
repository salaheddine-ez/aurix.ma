import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = ["en", "ar"];
  const now = new Date();

  const routes = locales.flatMap((locale) => [
    { url: `/${locale}`, priority: 1 },
    { url: `/${locale}/privacy`, priority: 0.3 },
  ]);

  return routes.map((route) => ({
    url: `${SITE.url}${route.url}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: route.priority,
  }));
}