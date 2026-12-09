import { Suspense } from "react";
import AnalyticsHeader from "@/components/metricas/AnalyticsHeader";
import AnalyticsSidebar from "@/components/metricas/AnalyticsSidebar";
import { SectionLoading } from "@/components/metricas/SectionState";
import { requireSession } from "@/lib/auth/session";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  await requireSession();

  return (
    <div className="lg:flex">
      <Suspense fallback={null}>
        <AnalyticsSidebar />
      </Suspense>
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <Suspense fallback={<SectionLoading />}>
            <AnalyticsHeader />
            {children}
          </Suspense>
        </div>
      </main>
    </div>
  );
}
