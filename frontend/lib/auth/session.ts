import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { EXCLUDE_COOKIE } from "@/lib/analytics/config";
import { LOGIN_PATH, SESSION_COOKIE, SESSION_TTL_SECONDS } from "./config";
import { signSessionToken, verifySessionToken, type SessionPayload } from "./token";

const isProduction = process.env.NODE_ENV === "production";

export async function createSession(): Promise<void> {
  const token = await signSessionToken();
  const store = await cookies();

  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });

  // Marca este navegador para que o próprio administrador não seja contabilizado no GA4.
  store.set(EXCLUDE_COOKIE, "1", {
    httpOnly: false,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: 365 * 24 * 60 * 60,
  });
}

export async function getSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}

/** Usado em páginas protegidas: redireciona para o login sem sessão válida. */
export async function requireSession(): Promise<SessionPayload> {
  const session = await getSession();
  if (!session) redirect(LOGIN_PATH);
  return session;
}

export async function deleteSession(): Promise<void> {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}
