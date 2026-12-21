import type { Metadata } from "next";
import { metricsTheme } from "@/components/metricas/theme";
import { getServerMessages } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getServerMessages();
  return {
    title: meta.metricas.title,
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: { index: false, follow: false, noimageindex: true },
    },
  };
}

export default function MetricsRootLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${metricsTheme} min-h-screen bg-(--m-bg) text-white`}>{children}</div>;
}
