import { jwtVerify, SignJWT } from "jose";
import {
  getSessionSecret,
  SESSION_AUDIENCE,
  SESSION_ISSUER,
  SESSION_TTL_SECONDS,
} from "./config";

/**
 * Tokens de sessão assinados (JWT HS256 com jose). Usado pelo proxy, pelas
 * páginas e pela API: a sessão é sempre validada no servidor.
 */
export type SessionPayload = { sub: "admin" };

export async function signSessionToken(): Promise<string> {
  const secret = getSessionSecret();
  if (!secret) throw new Error("AUTH_SECRET não configurado.");

  return new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject("admin")
    .setIssuer(SESSION_ISSUER)
    .setAudience(SESSION_AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(secret);
}

export async function verifySessionToken(token: string | undefined): Promise<SessionPayload | null> {
  const secret = getSessionSecret();
  if (!token || !secret) return null;

  try {
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ["HS256"],
      issuer: SESSION_ISSUER,
      audience: SESSION_AUDIENCE,
    });
    return payload.sub === "admin" ? { sub: "admin" } : null;
  } catch {
    return null;
  }
}
