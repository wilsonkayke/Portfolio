import type { LucideIcon } from "lucide-react";
import { AlertTriangle, Gauge, KeyRound, PlugZap, RefreshCw } from "lucide-react";
import type { ApiErrorStatus } from "@/lib/analytics/types";
import { focusRing } from "./theme";

const STATES: Partial<Record<ApiErrorStatus, { icon: LucideIcon; title: string; tone: string }>> = {
  not_configured: {
    icon: PlugZap,
    title: "Integração não configurada",
    tone: "text-(--m-blue)",
  },
  quota: { icon: Gauge, title: "Limite de consultas atingido", tone: "text-(--m-gold)" },
  permission: { icon: KeyRound, title: "Sem acesso à propriedade GA4", tone: "text-(--m-gold)" },
  invalid: { icon: AlertTriangle, title: "Filtro inválido", tone: "text-(--m-gold)" },
  error: { icon: AlertTriangle, title: "Erro na consulta", tone: "text-(--m-red)" },
};

const HELP: Partial<Record<ApiErrorStatus, string>> = {
  not_configured:
    "Cadastre GA_PROPERTY_ID, GOOGLE_CLIENT_EMAIL e GOOGLE_PRIVATE_KEY nas variáveis de ambiente. Nenhum número é exibido até que dados reais estejam disponíveis.",
  quota:
    "A cota da Google Analytics Data API foi consumida. Os resultados em cache continuam válidos; tente novamente mais tarde.",
  permission:
    "Adicione o e-mail da conta de serviço como Leitor na propriedade GA4 (Administrador > Gerenciamento de acesso).",
};

export function SectionError({
  status,
  message,
  onRetry,
}: {
  status: ApiErrorStatus;
  message: string;
  onRetry?: () => void;
}) {
  const state = STATES[status] ?? STATES.error!;
  const Icon = state.icon;

  return (
    <div className="rounded-xl border border-(--m-line) bg-(--m-surface) px-6 py-12 text-center">
      <Icon aria-hidden="true" className={`mx-auto size-7 ${state.tone}`} />
      <h2 className="mt-4 text-base font-semibold text-white">{state.title}</h2>
      <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-(--m-muted)">{message}</p>
      {HELP[status] && <p className="mx-auto mt-2 max-w-lg text-xs leading-5 text-neutral-500">{HELP[status]}</p>}
      {onRetry && status !== "not_configured" && (
        <button
          type="button"
          onClick={onRetry}
          className={`mt-6 inline-flex min-h-10 items-center gap-2 rounded-lg border border-(--m-line) px-4 text-sm font-medium text-white transition-colors hover:border-(--m-blue) ${focusRing}`}
        >
          <RefreshCw aria-hidden="true" className="size-4" />
          Tentar novamente
        </button>
      )}
    </div>
  );
}

/** Esqueleto exibido durante o carregamento. */
export function SectionLoading() {
  return (
    <div aria-busy="true" aria-live="polite" className="space-y-4">
      <span className="sr-only">Carregando métricas…</span>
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
