"use client";

import type { ReactNode } from "react";
import { Info } from "lucide-react";
import type { ApiMeta, DashboardSection, SectionDataMap } from "@/lib/analytics/types";
import { SectionError, SectionLoading } from "./SectionState";
import { useMetrics } from "./useMetrics";

type SectionShellProps<S extends DashboardSection> = {
  section: S;
  children: (data: SectionDataMap[S], meta: ApiMeta) => ReactNode;
};

/** Carrega uma seção e trata carregamento, erros, avisos e integração ausente. */
export default function SectionShell<S extends DashboardSection>({ section, children }: SectionShellProps<S>) {
  const { loading, response, reload } = useMetrics(section);

  if (loading || !response) return <SectionLoading />;
  if (response.status !== "ok") {
    return <SectionError status={response.status} message={response.message} onRetry={reload} />;
  }

  return (
    <div className="space-y-4">
      {response.meta.warnings.length > 0 && (
        <div role="note" className="flex gap-3 rounded-xl border border-(--m-gold)/30 bg-(--m-gold)/5 px-4 py-3">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-(--m-gold)" />
          <ul className="space-y-1 text-sm text-neutral-300">
            {response.meta.warnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
        </div>
      )}
      {children(response.data, response.meta)}
    </div>
  );
}
