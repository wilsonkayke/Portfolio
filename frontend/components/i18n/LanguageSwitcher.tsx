"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n/config";
import { persistLocale } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";
import { useI18n } from "./I18nProvider";

type Tone = "portfolio" | "portfolioDark" | "barberflow" | "metricas";

const tones: Record<Tone, { group: string; active: string; idle: string; focus: string }> = {
  portfolio: {
    group: "border-neutral-200 dark:border-neutral-800",
    active: "bg-green-400 text-neutral-950",
    idle: "text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white",
    focus: "focus-visible:outline-green-500",
  },
  portfolioDark: {
    group: "border-neutral-800",
    active: "bg-green-400 text-neutral-950",
    idle: "text-neutral-400 hover:text-white",
    focus: "focus-visible:outline-green-400",
  },
  barberflow: {
    group: "border-(--bf-line)",
    active: "bg-(--bf-gold) text-(--bf-black)",
    idle: "text-(--bf-muted) hover:text-white",
    focus: "focus-visible:outline-(--bf-gold)",
  },
  metricas: {
    group: "border-(--m-line)",
    active: "bg-(--m-blue)/15 text-(--m-blue)",
    idle: "text-(--m-muted) hover:text-white",
    focus: "focus-visible:outline-(--m-blue)",
  },
};

/** Alterna o idioma salvando a preferência em cookie e re-renderizando a rota no servidor. */
export default function LanguageSwitcher({ tone = "portfolio", className }: { tone?: Tone; className?: string }) {
  const router = useRouter();
  const { locale, messages } = useI18n();
  const [pending, startTransition] = useTransition();
  const style = tones[tone];

  const select = (next: Locale) => {
    if (next === locale) return;
    persistLocale(next);
    startTransition(() => router.refresh());
  };

  return (
    <div
      role="group"
      aria-label={messages.languageSwitcher.label}
      aria-busy={pending || undefined}
      className={cn("inline-flex shrink-0 items-center gap-0.5 rounded-lg border p-0.5", style.group, className)}
    >
      {locales.map((option) => {
        const active = option === locale;
        return (
          <button
            key={option}
            type="button"
            lang={option}
            aria-pressed={active}
            aria-label={messages.languageSwitcher.names[option]}
            title={messages.languageSwitcher.names[option]}
            onClick={() => select(option)}
            disabled={pending}
            className={cn(
              "min-h-8 min-w-9 rounded-md px-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-wait",
              style.focus,
              active ? style.active : style.idle,
            )}
          >
            {messages.languageSwitcher.short[option]}
          </button>
        );
      })}
    </div>
  );
}
