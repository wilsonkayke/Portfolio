import { redirect } from "next/navigation";
import { BarChart3 } from "lucide-react";
import { DASHBOARD_PATH, isAuthConfigured } from "@/lib/auth/config";
import { getSession } from "@/lib/auth/session";
import LoginForm from "./LoginForm";

export default async function LoginPage() {
  if (await getSession()) redirect(DASHBOARD_PATH);

  return (
    <main className="grid min-h-screen place-items-center px-4 py-12">
      <div className="w-full max-w-sm rounded-2xl border border-(--m-line) bg-(--m-surface) p-6 sm:p-8">
        <span aria-hidden="true" className="grid size-10 place-items-center rounded-lg bg-(--m-blue)/15 text-(--m-blue)">
          <BarChart3 className="size-5" />
        </span>
        <h1 className="mt-5 text-xl font-semibold text-white">Portfolio Analytics</h1>
        <p className="mt-1 text-sm text-(--m-muted)">Acesso restrito ao administrador.</p>

        {!isAuthConfigured() && (
          <p className="mt-5 rounded-lg border border-(--m-gold)/30 bg-(--m-gold)/5 px-3 py-2 text-xs leading-5 text-neutral-300">
            Configure ADMIN_USERNAME, ADMIN_PASSWORD_HASH e AUTH_SECRET para habilitar o acesso.
          </p>
        )}

        <div className="mt-6">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
