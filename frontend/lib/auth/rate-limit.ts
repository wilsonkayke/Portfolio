import "server-only";
import { LOGIN_MAX_ATTEMPTS, LOGIN_WINDOW_MS } from "./config";

/**
 * Limite simples de tentativas de login por IP. É mantido em memória, por
 * instância do servidor: reduz tentativas repetidas sem exigir infraestrutura.
 */
const attempts = new Map<string, { count: number; resetAt: number }>();

export function isRateLimited(key: string): boolean {
  const entry = attempts.get(key);
  if (!entry || entry.resetAt < Date.now()) return false;
  return entry.count >= LOGIN_MAX_ATTEMPTS;
}

export function registerFailedAttempt(key: string): void {
  const now = Date.now();
  const entry = attempts.get(key);
  if (!entry || entry.resetAt < now) {
    attempts.set(key, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
  } else {
    entry.count += 1;
  }
  if (attempts.size > 1000) {
    for (const [ip, value] of attempts) if (value.resetAt < now) attempts.delete(ip);
  }
}

export function clearAttempts(key: string): void {
  attempts.delete(key);
}
