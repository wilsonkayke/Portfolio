import type { Metadata } from "next";
import { metricsTheme } from "@/components/metricas/theme";

export const metadata: Metadata = {
  title: "Métricas | Área administrativa",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default function MetricsRootLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${metricsTheme} min-h-screen bg-(--m-bg) text-white`}>{children}</div>;
}
