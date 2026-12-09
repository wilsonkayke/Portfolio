import type { MetadataRoute } from "next";
import { pagePath as barberflowPagePath, siteUrl } from "@/lib/barberflow/config";

/** Somente páginas públicas. A área /metricas fica de fora de propósito. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}${barberflowPagePath}`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/privacidade`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
