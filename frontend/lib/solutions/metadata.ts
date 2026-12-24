import "server-only";
import type { Metadata } from "next";
import { siteUrl } from "@/lib/barberflow/config";
import { ogLocales } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getLocale } from "@/lib/i18n/server";
import { solutions } from "./config";
import { solutionPaths } from "./paths";

/** Metadados das páginas da central comercial, no idioma da requisição. */
export async function getSolutionMetadata(page: keyof typeof solutionPaths): Promise<Metadata> {
  const locale = await getLocale();
  const { meta } = getMessages(locale);
  const { title, description } = meta.solutions[page];
  const path = solutionPaths[page];
  // A central usa a captura do BarberFlow, única tela real disponível.
  const image = page === "lojaroupa" ? null : solutions[0].image;
  const images = image
    ? [{ url: image.src, width: image.width, height: image.height, alt: meta.barberflow.ogImageAlt }]
    : undefined;

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    authors: [{ name: "Kayke Wilson", url: siteUrl }],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: ogLocales[locale],
      url: path,
      siteName: "Kayke Wilson",
      title,
      description,
      images,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: image ? [image.src] : undefined,
    },
  };
}
