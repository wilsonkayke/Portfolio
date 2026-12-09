import { CONSENT_COOKIE, CONSENT_MAX_AGE_DAYS, EXCLUDE_COOKIE } from "./config";

/** Estado do consentimento de analytics no navegador. */
export type ConsentState = "granted" | "denied" | "unset";

const CHANGE_EVENT = "kw:consent-change";
const OPEN_EVENT = "kw:open-consent";

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : null;
}

export function getConsent(): ConsentState {
  const value = readCookie(CONSENT_COOKIE);
  return value === "granted" || value === "denied" ? value : "unset";
}

export function setConsent(value: Exclude<ConsentState, "unset">): void {
  const maxAge = CONSENT_MAX_AGE_DAYS * 24 * 60 * 60;
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${value}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`;

  if (value === "denied") removeGoogleAnalyticsCookies();

  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function subscribeConsent(callback: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, callback);
  return () => window.removeEventListener(CHANGE_EVENT, callback);
}

/** Reabre o aviso para o visitante alterar a preferência. */
export function openConsentPreferences(): void {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function subscribeOpenPreferences(callback: () => void): () => void {
  window.addEventListener(OPEN_EVENT, callback);
  return () => window.removeEventListener(OPEN_EVENT, callback);
}

/** Navegador do administrador marcado no login para não ser contabilizado. */
export function isExcludedBrowser(): boolean {
  return readCookie(EXCLUDE_COOKIE) === "1";
}

/** Remove os cookies _ga* no domínio atual e nos domínios pais. */
function removeGoogleAnalyticsCookies(): void {
  const names = document.cookie
    .split("; ")
    .map((entry) => entry.split("=")[0])
    .filter((name) => name === "_ga" || name.startsWith("_ga_") || name === "_gid");

  const parts = location.hostname.split(".");
  const domains = [""];
  for (let index = 0; index < parts.length - 1; index++) {
    domains.push(`; Domain=.${parts.slice(index).join(".")}`);
  }

  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; Path=/${domain}`;
    }
  }
}
