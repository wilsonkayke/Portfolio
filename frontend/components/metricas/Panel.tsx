"use client";

import type { ReactNode } from "react";
import { Inbox } from "lucide-react";
import { useMessages } from "@/components/i18n/I18nProvider";

type PanelProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
};

/** Superfície padrão dos blocos do dashboard. */
export default function Panel({ title, description, action, className = "", children }: PanelProps) {
  return (
    <section className={`flex min-w-0 flex-col rounded-xl border border-(--m-line) bg-(--m-surface) p-5 ${className}`}>
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-white">{title}</h3>
          {description && <p className="mt-1 text-xs leading-5 text-(--m-muted)">{description}</p>}
        </div>
        {action}
      </header>
      <div className="mt-4 min-w-0 flex-1">{children}</div>
    </section>
  );
}

export function EmptyData({ message }: { message?: string }) {
  const t = useMessages().metricas.common;
  return (
    <div className="flex h-full min-h-32 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-(--m-line) px-4 py-8 text-center">
      <Inbox aria-hidden="true" className="size-5 text-neutral-600" />
      <p className="text-sm text-(--m-muted)">{message ?? t.empty}</p>
    </div>
  );
}
