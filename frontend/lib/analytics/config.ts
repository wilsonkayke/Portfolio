/** Configuração pública (cliente e servidor) da coleta de métricas. */

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";

/** Em modo debug os eventos são exibidos no console e não são enviados ao GA. */
export const ANALYTICS_DEBUG = process.env.NEXT_PUBLIC_ANALYTICS_DEBUG === "true";

/** O GA4 só é carregado nestes domínios: desenvolvimento e previews ficam de fora. */
export const ANALYTICS_ALLOWED_HOSTNAMES = ["kaykewilson.com.br", "www.kaykewilson.com.br"];

/** Rotas que nunca são rastreadas. */
export const ANALYTICS_EXCLUDED_PATHS = ["/metricas", "/api"];

export const CONSENT_COOKIE = "kw_analytics_consent";
export const CONSENT_MAX_AGE_DAYS = 180;

/** Marca o navegador do administrador para não ser contabilizado. */
export const EXCLUDE_COOKIE = "kw_analytics_exclude";

export function isExcludedPath(pathname: string): boolean {
  return ANALYTICS_EXCLUDED_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
}
