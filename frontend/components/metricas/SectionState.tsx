"use client";

import type { LucideIcon } from "lucide-react";
import { AlertTriangle, Gauge, KeyRound, PlugZap, RefreshCw } from "lucide-react";
import type { ApiErrorStatus } from "@/lib/analytics/types";
import { focusRing } from "./theme";
import { useMessages } from "@/components/i18n/I18nProvider";

type StateKey = "not_configured" | "quota" | "permission" | "invalid" | "error";

const STATES: Record<StateKey, { icon: LucideIcon; tone: string }> = {
  not_configured: { icon: PlugZap, tone: "text-(--m-blue)" },
  quota: { icon: Gauge, tone: "text-(--m-gold)" },
  permission: { icon: KeyRound, tone: "text-(--m-gold)" },
  invalid: { icon: AlertTriangle, tone: "text-(--m-gold)" },
  error: { icon: AlertTriangle, tone: "text-(--m-red)" },
};

const isStateKey = (status: ApiErrorStatus): status is StateKey => status in STATES;

export function SectionError({
  status,
  message,
  onRetry,
}: {
  status: ApiErrorStatus;
  message: string;
  onRetry?: () => void;
}) {
  const t = useMessages().metricas.states;
  const key: StateKey = isStateKey(status) ? status : "error";
  const state = STATES[key];
  const Icon = state.icon;
  const help = key in t.help ? t.help[key as keyof typeof t.help] : null;

  return (
    <div className="rounded-xl border border-(--m-line) bg-(--m-surface) px-6 py-12 text-center">
      <Icon aria-hidden="true" className={`mx-auto size-7 ${state.tone}`} />
      <h2 className="mt-4 text-base font-semibold text-white">{t.titles[key]}</h2>
      <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-(--m-muted)">{message}</p>
      {help && <p className="mx-auto mt-2 max-w-lg text-xs leading-5 text-neutral-500">{help}</p>}
      {onRetry && status !== "not_configured" && (
        <button
          type="button"
          onClick={onRetry}
          className={`mt-6 inline-flex min-h-10 items-center gap-2 rounded-lg border border-(--m-line) px-4 text-sm font-medium text-white transition-colors hover:border-(--m-blue) ${focusRing}`}
        >
          <RefreshCw aria-hidden="true" className="size-4" />
          {t.retry}
        </button>
      )}
    </div>
  );
}

/** Esqueleto exibido durante o carregamento. */
export function SectionLoading() {
  const t = useMessages().metricas.states;
  return (
    <div aria-busy="true" aria-live="polite" className="space-y-4">
      <span className="sr-only">{t.loading}</span>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="h-28 animate-pulse rounded-xl border border-(--m-line) bg-(--m-surface)" />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="h-72 animate-pulse rounded-xl border border-(--m-line) bg-(--m-surface)" />
        <div className="h-72 animate-pulse rounded-xl border border-(--m-line) bg-(--m-surface)" />
      </div>
    </div>
  );
}
