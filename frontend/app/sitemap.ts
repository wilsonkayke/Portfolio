import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/barberflow/config";
import { solutionPaths } from "@/lib/solutions/paths";

/**
 * Somente páginas públicas e canônicas. /projetos/barberflow continua acessível,
 * mas aponta para /solucoes/barberflow como canônica. A área /metricas fica de
 * fora de propósito.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}${solutionPaths.hub}`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}${solutionPaths.barberflow}`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}${solutionPaths.lojaroupa}`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/privacidade`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
