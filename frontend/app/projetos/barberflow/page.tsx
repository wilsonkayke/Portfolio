import type { Metadata } from "next";
import Topbar from "@/components/barberflow/Topbar";
import LandingSections from "@/components/barberflow/LandingSections";
import Footer from "@/components/barberflow/Footer";
import { barberflowTheme } from "@/components/barberflow/theme";
import { canonicalPath, siteUrl } from "@/lib/barberflow/config";
import { ogLocales } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { title, description, keywords, ogImageAlt } = getMessages(locale).meta.barberflow;
  const ogImage = {
    url: "/assets/images/barberflow/BarberFlowAdmin.png",
    width: 1917,
    height: 908,
    alt: ogImageAlt,
  };

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords,
    authors: [{ name: "Kayke Wilson", url: siteUrl }],
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: "website",
      locale: ogLocales[locale],
      url: canonicalPath,
      siteName: "BarberFlow",
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}

export default function BarberFlowPage() {
  return (
    <div className={`${barberflowTheme} min-h-screen bg-(--bf-black) text-white`}>
      <Topbar />
      <main>
        <LandingSections />
      </main>
      <Footer />
    </div>
  );
}
