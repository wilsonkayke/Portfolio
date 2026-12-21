/**
 * Configuração central de idiomas.
 *
 * Para adicionar um idioma: crie messages/<locale>.json com a mesma estrutura
 * de messages/pt-BR.json, inclua o locale em `locales` e registre o arquivo em
 * lib/i18n/messages.ts. As rotas não mudam: o idioma vem do cookie LOCALE_COOKIE.
 */
export const locales = ["pt-BR", "es"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt-BR";

/** Cookie que guarda a preferência de idioma (1 ano). */
export const LOCALE_COOKIE = "kw_locale";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/** Locale usado no Open Graph. */
export const ogLocales: Record<Locale, string> = {
  "pt-BR": "pt_BR",
  es: "es_419",
};

/** Locale usado pelo Intl (datas, números e porcentagens). */
export const intlLocales: Record<Locale, string> = {
  "pt-BR": "pt-BR",
  es: "es-419",
};

export function isLocale(value: string | null | undefined): value is Locale {
  return locales.includes(value as Locale);
}

export function resolveLocale(value: string | null | undefined): Locale {
  return isLocale(value) ? value : defaultLocale;
}
