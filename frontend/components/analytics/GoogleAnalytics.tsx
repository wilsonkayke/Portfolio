"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  ANALYTICS_ALLOWED_HOSTNAMES,
  ANALYTICS_DEBUG,
  GA_MEASUREMENT_ID,
  isExcludedPath,
} from "@/lib/analytics/config";
import { isExcludedBrowser } from "@/lib/analytics/consent";
import { canSendToGoogle, track } from "@/lib/analytics/track";
import { useConsent } from "./useConsent";

const SCRIPT_ID = "kw-gtag";

function setDisabled(disabled: boolean) {
  (window as unknown as Record<string, boolean>)[`ga-disable-${GA_MEASUREMENT_ID}`] = disabled;
}

/**
 * Carrega o GA4 somente após o consentimento, no domínio de produção, fora
 * das rotas administrativas e fora do navegador do administrador.
 *
 * Page views são enviados manualmente a cada mudança de rota do App Router
 * (send_page_view: false). Desative no GA4 a opção "Mudanças de página com
 * base em eventos do histórico do navegador" para evitar duplicidade.
 */
export default function GoogleAnalytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams.toString();
  const consent = useConsent();
  const lastPageView = useRef<string | null>(null);

  // Inicialização do gtag.
  useEffect(() => {
    if (!GA_MEASUREMENT_ID || ANALYTICS_DEBUG || consent === null) return;

    const enabled =
      consent === "granted" &&
      ANALYTICS_ALLOWED_HOSTNAMES.includes(location.hostname) &&
      !isExcludedBrowser();

    setDisabled(!enabled || isExcludedPath(pathname));
    if (!enabled || isExcludedPath(pathname) || window.gtag) return;

    window.dataLayer = window.dataLayer ?? [];
    window.gtag = function gtag() {
      // O gtag.js espera o objeto arguments original.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA_MEASUREMENT_ID, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });

    if (!document.getElementById(SCRIPT_ID)) {
      const script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
      document.head.appendChild(script);
    }
  }, [consent, pathname]);

  // Page view a cada navegação (mudanças apenas de âncora #secao não contam).
  useEffect(() => {
    if (consent === null || isExcludedPath(pathname)) return;

    const key = `${pathname}?${search}`;
    if (lastPageView.current === key) return;
    if (!ANALYTICS_DEBUG && !canSendToGoogle()) return;

    // Aguarda o App Router atualizar o <title> da nova página. A chave só é
    // registrada no envio, para que a limpeza do efeito não descarte o evento.
    const timer = window.setTimeout(() => {
      if (lastPageView.current === key) return;
      lastPageView.current = key;
      track("page_view", {
        page_location: `${location.origin}${pathname}${search ? `?${search}` : ""}`,
        page_title: document.title,
      });
    }, 0);
    return () => window.clearTimeout(timer);
  }, [consent, pathname, search]);

  return null;
}
