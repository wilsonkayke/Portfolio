"use client";

import { ANALYTICS_DEBUG, GA_MEASUREMENT_ID, isExcludedPath } from "./config";
import { getConsent, isExcludedBrowser } from "./consent";
import type { AnalyticsEventName, AnalyticsParams } from "./events";

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    dataLayer?: unknown[];
    /** Registro local dos eventos em modo debug, usado em testes. */
    __kwAnalytics?: { name: string; params: Record<string, unknown> }[];
  }
}

/** Indica se o GA4 está carregado e autorizado a receber eventos nesta página. */
export function canSendToGoogle(): boolean {
  return (
    !!GA_MEASUREMENT_ID &&
    typeof window !== "undefined" &&
    typeof window.gtag === "function" &&
    getConsent() === "granted" &&
    !isExcludedBrowser() &&
    !isExcludedPath(location.pathname)
  );
}

/** Envia um evento personalizado tipado. Sem consentimento, o evento é descartado. */
export function track(name: AnalyticsEventName | "page_view", params: AnalyticsParams & Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;

  const payload = { page_path: location.pathname, ...params };

  if (ANALYTICS_DEBUG) {
    (window.__kwAnalytics ??= []).push({ name, params: payload });
    console.info("[analytics]", name, payload, `consent=${getConsent()}`);
    return;
  }

  if (!canSendToGoogle()) return;

  window.gtag!("event", name, payload);
}
