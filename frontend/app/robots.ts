import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/barberflow/config";

/**
 * A área administrativa não é listada aqui para não divulgar o caminho:
 * ela é protegida por login e marcada com noindex/nofollow.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
