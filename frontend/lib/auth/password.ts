import "server-only";
import { createHash, scryptSync, timingSafeEqual } from "node:crypto";

/**
 * Verificação das credenciais do administrador.
 * ADMIN_PASSWORD_HASH tem o formato "scrypt:<salt hex>:<hash hex>" e é
 * gerado por `npm run admin:hash-password`. A senha nunca fica em texto puro.
 */
const KEY_LENGTH = 64;

function safeEqual(a: Buffer, b: Buffer): boolean {
  return a.length === b.length && timingSafeEqual(a, b);
}

function verifyPassword(password: string, stored: string): boolean {
  const [scheme, saltHex, hashHex] = stored.split(":");
  if (scheme !== "scrypt" || !saltHex || !hashHex) return false;

  const expected = Buffer.from(hashHex, "hex");
  const actual = scryptSync(password, Buffer.from(saltHex, "hex"), KEY_LENGTH);
  return safeEqual(actual, expected);
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const expectedUser = process.env.ADMIN_USERNAME;
  const storedHash = process.env.ADMIN_PASSWORD_HASH;
  if (!expectedUser || !storedHash) return false;

  const digest = (value: string) => createHash("sha256").update(value).digest();
  const userMatches = safeEqual(digest(username), digest(expectedUser));
  // A senha é sempre verificada, mesmo com usuário incorreto, para manter tempo constante.
  const passwordMatches = verifyPassword(password, storedHash);
  return userMatches && passwordMatches;
}
