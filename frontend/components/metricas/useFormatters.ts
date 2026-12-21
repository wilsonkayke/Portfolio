"use client";

import { useMemo } from "react";
import { useLocale } from "@/components/i18n/I18nProvider";
import { createFormatters } from "@/lib/analytics/format";

/** Formatadores de número, porcentagem e duração no idioma atual. */
export function useFormatters() {
  const locale = useLocale();
  return useMemo(() => createFormatters(locale), [locale]);
}
