import { redirect } from "next/navigation";
import { BarChart3 } from "lucide-react";
import { DASHBOARD_PATH, isAuthConfigured } from "@/lib/auth/config";
import { getSession } from "@/lib/auth/session";
import LoginForm from "./LoginForm";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { getServerMessages } from "@/lib/i18n/server";

export default async function LoginPage() {
  if (await getSession()) redirect(DASHBOARD_PATH);
  const t = (await getServerMessages()).metricas.login;

  return (
    <main className="grid min-h-screen place-items-center px-4 py-12">
      <div className="w-full max-w-sm rounded-2xl border border-(--m-line) bg-(--m-surface) p-6 sm:p-8">
        <div className="flex items-start justify-between gap-3">
          <span aria-hidden="true" className="grid size-10 place-items-center rounded-lg bg-(--m-blue)/15 text-(--m-blue)">
            <BarChart3 className="size-5" />
          </span>
          <LanguageSwitcher tone="metricas" />
        </div>
        <h1 className="mt-5 text-xl font-semibold text-white">Portfolio Analytics</h1>
        <p className="mt-1 text-sm text-(--m-muted)">{t.subtitle}</p>

        {!isAuthConfigured() && (
          <p className="mt-5 rounded-lg border border-(--m-gold)/30 bg-(--m-gold)/5 px-3 py-2 text-xs leading-5 text-neutral-300">
            {t.notConfigured}
          </p>
        )}

        <div className="mt-6">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
