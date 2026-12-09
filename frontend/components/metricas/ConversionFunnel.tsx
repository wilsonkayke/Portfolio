import { formatNumber, formatPercent } from "@/lib/analytics/format";
import type { FunnelStep } from "@/lib/analytics/types";
import { EmptyData } from "./Panel";

/** Funil comercial sequencial calculado pelo GA4 (funil aberto). */
export default function ConversionFunnel({ steps }: { steps: FunnelStep[] }) {
  const max = Math.max(0, ...steps.map((step) => step.users));
  if (max === 0) return <EmptyData message="Nenhum visitante percorreu as etapas no período." />;

  return (
    <ol className="space-y-3">
      {steps.map((step, index) => (
        <li key={step.name}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="text-neutral-200">
              <span className="mr-2 text-xs text-neutral-500 tabular-nums">{index + 1}.</span>
              {step.name}
            </span>
            <span className="shrink-0 tabular-nums">
              <span className="font-medium text-white">{formatNumber(step.users)}</span>
              {index < steps.length - 1 && step.completionRate !== null && (
                <span className="ml-2 text-xs text-(--m-muted)">
                  {formatPercent(step.completionRate)} seguem
                </span>
              )}
            </span>
          </div>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-(--m-surface-2)">
            <div
              className="h-full rounded-full bg-(--m-gold)"
              style={{ width: `${Math.max((step.users / max) * 100, step.users > 0 ? 2 : 0)}%` }}
            />
          </div>
        </li>
      ))}
    </ol>
  );
}
