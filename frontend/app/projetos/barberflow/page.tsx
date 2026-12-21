import type { Metadata } from "next";
import Topbar from "@/components/barberflow/Topbar";
import Hero from "@/components/barberflow/Hero";
import Problems from "@/components/barberflow/Problems";
import Features from "@/components/barberflow/Features";
import HowItWorks from "@/components/barberflow/HowItWorks";
import Screenshots from "@/components/barberflow/Screenshots";
import Plans from "@/components/barberflow/Plans";
import Differentials from "@/components/barberflow/Differentials";
import FAQ from "@/components/barberflow/FAQ";
import Contact from "@/components/barberflow/Contact";
import Footer from "@/components/barberflow/Footer";
import { barberflowTheme } from "@/components/barberflow/theme";
import { pagePath, siteUrl } from "@/lib/barberflow/config";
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
    alternates: { canonical: pagePath },
    openGraph: {
      type: "website",
      locale: ogLocales[locale],
      url: pagePath,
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
        <Hero />
        <Problems />
        <Features />
        <HowItWorks />
        <Screenshots />
        <Plans />
        <Differentials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
