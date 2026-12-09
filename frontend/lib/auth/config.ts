/** Configuração central da autenticação da área /metricas. */
export const SESSION_COOKIE = "kw_admin_session";
export const SESSION_TTL_SECONDS = 8 * 60 * 60;
export const SESSION_ISSUER = "kw-portfolio";
export const SESSION_AUDIENCE = "metricas";

export const LOGIN_PATH = "/metricas/login";
export const DASHBOARD_PATH = "/metricas";

/** Tentativas de login por IP dentro da janela (proteção básica, por instância). */
export const LOGIN_MAX_ATTEMPTS = 5;
export const LOGIN_WINDOW_MS = 15 * 60 * 1000;

const MIN_SECRET_LENGTH = 32;

/** Chave de assinatura da sessão. null quando AUTH_SECRET não está configurado corretamente. */
export function getSessionSecret(): Uint8Array | null {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < MIN_SECRET_LENGTH) return null;
  return new TextEncoder().encode(secret);
}

export function isAuthConfigured(): boolean {
  return (
    getSessionSecret() !== null &&
    !!process.env.ADMIN_USERNAME &&
    !!process.env.ADMIN_PASSWORD_HASH
  );
}
