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

const title = "BarberFlow | Sistema de agendamento e fila para barbearias";
const description =
  "Organize agendamentos, fila de espera e atendimentos da sua barbearia em um único sistema web. Conheça os módulos BarberFlow Plus e Premium e solicite uma demonstração.";
const ogImage = {
  url: "/assets/images/barberflow/BarberFlowAdmin.png",
  width: 1917,
  height: 908,
  alt: "Painel administrativo do BarberFlow",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "BarberFlow",
    "sistema para barbearia",
    "agendamento online barbearia",
    "fila de espera digital",
    "gestão de barbearia",
    "painel do barbeiro",
  ],
  authors: [{ name: "Kayke Wilson", url: siteUrl }],
  alternates: { canonical: pagePath },
  openGraph: {
    type: "website",
    locale: "pt_BR",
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
