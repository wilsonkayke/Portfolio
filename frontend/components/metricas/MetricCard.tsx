"use client";

import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { computeDelta } from "@/lib/analytics/format";
import type { MetricValue } from "@/lib/analytics/types";
import { format as fmt } from "@/lib/i18n/messages";
import { useMessages } from "@/components/i18n/I18nProvider";
import { useFormatters } from "./useFormatters";

type MetricCardProps = {
  label: string;
  metric: MetricValue;
  format: (value: number) => string;
  icon?: LucideIcon;
  /** Azul para indicadores gerais, dourado para indicadores comerciais. */
  tone?: "blue" | "gold";
  hint?: string;
};

export function DeltaBadge({ value, previous }: { value: number; previous: number | null }) {
  const t = useMessages().metricas.common;
  const f = useFormatters();
  if (previous === null) return null;

  const delta = computeDelta(value, previous);
  if (delta === null) {
    return <span className="text-xs text-(--m-muted)">{value > 0 ? t.noPreviousBase : t.noChange}</span>;
  }

  const positive = delta > 0;
  const neutral = delta === 0;
  const Icon = neutral ? Minus : positive ? ArrowUpRight : ArrowDownRight;
  const color = neutral ? "text-(--m-muted)" : positive ? "text-(--m-green)" : "text-(--m-red)";

  return (
    <span className={`inline-flex items-center gap-0.5 text-xs font-medium ${color}`}>
      <Icon aria-hidden="true" className="size-3.5" />
      {positive ? "+" : ""}
      {f.percent(delta)}
      <span className="sr-only">{t.vsPrevious}</span>
    </span>
  );
}

export default function MetricCard({ label, metric, format, icon: Icon, tone = "blue", hint }: MetricCardProps) {
  const t = useMessages().metricas.common;
  return (
    <div className="flex min-w-0 flex-col rounded-xl border border-(--m-line) bg-(--m-surface) p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="truncate text-xs font-medium text-(--m-muted)">{label}</p>
        {Icon && (
          <Icon
            aria-hidden="true"
            className={`size-4 shrink-0 ${tone === "gold" ? "text-(--m-gold)" : "text-(--m-blue)"}`}
          />
        )}
      </div>
      <p className="mt-3 text-2xl font-semibold tracking-tight text-white tabular-nums">
        {format(metric.value)}
      </p>
      <div className="mt-1.5 flex min-h-5 flex-wrap items-center gap-x-2">
        <DeltaBadge value={metric.value} previous={metric.previous} />
        {metric.previous !== null && (
          <span className="text-xs text-neutral-500">{fmt(t.before, { value: format(metric.previous) })}</span>
        )}
      </div>
      {hint && <p className="mt-2 text-xs leading-5 text-neutral-500">{hint}</p>}
    </div>
  );
}
