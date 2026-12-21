"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { DASHBOARD_PATH, isAuthConfigured, LOGIN_PATH } from "@/lib/auth/config";
import { verifyAdminCredentials } from "@/lib/auth/password";
import { clearAttempts, isRateLimited, registerFailedAttempt } from "@/lib/auth/rate-limit";
import { createSession, deleteSession } from "@/lib/auth/session";
import { getServerMessages } from "@/lib/i18n/server";

export type LoginState = { error: string | null };

const MAX_FIELD_LENGTH = 256;

export async function login(_previous: LoginState, formData: FormData): Promise<LoginState> {
  const t = (await getServerMessages()).metricas.login.errors;

  if (!isAuthConfigured()) {
    return { error: t.notConfigured };
  }

  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (isRateLimited(ip)) {
    return { error: t.rateLimited };
  }

  const username = String(formData.get("username") ?? "").slice(0, MAX_FIELD_LENGTH);
  const password = String(formData.get("password") ?? "").slice(0, MAX_FIELD_LENGTH);

  if (!username || !password || !verifyAdminCredentials(username, password)) {
    registerFailedAttempt(ip);
    return { error: t.invalid };
  }

  clearAttempts(ip);
  await createSession();
  redirect(DASHBOARD_PATH);
}

export async function logout(): Promise<void> {
  await deleteSession();
  redirect(LOGIN_PATH);
}
