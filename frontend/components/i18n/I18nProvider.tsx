"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n/config";
import { getMessages, type Messages } from "@/lib/i18n/messages";

type I18nContextValue = { locale: Locale; messages: Messages };

const I18nContext = createContext<I18nContextValue | null>(null);

/**
 * Disponibiliza o idioma da requisição aos Client Components. O locale vem do
 * servidor (cookie), então o HTML inicial já sai no idioma certo e a hidratação
 * não troca o conteúdo.
 */
export default function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const value = useMemo(() => ({ locale, messages: getMessages(locale) }), [locale]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n precisa estar dentro de <I18nProvider>.");
  return context;
}

export function useMessages(): Messages {
  return useI18n().messages;
}

export function useLocale(): Locale {
  return useI18n().locale;
}
