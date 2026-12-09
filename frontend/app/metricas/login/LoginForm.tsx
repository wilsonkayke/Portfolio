"use client";

import { useActionState } from "react";
import { LoaderCircle, Lock } from "lucide-react";
import { focusRing } from "@/components/metricas/theme";
import { login, type LoginState } from "./actions";

const input = `mt-1.5 block min-h-11 w-full rounded-lg border border-(--m-line) bg-(--m-bg) px-3 text-sm text-white placeholder:text-neutral-600 ${focusRing}`;

export default function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, { error: null });

  return (
    <form action={action} className="space-y-4" noValidate>
      <label className="block text-sm text-neutral-300">
        Usuário
        <input name="username" type="text" autoComplete="username" required className={input} />
      </label>
      <label className="block text-sm text-neutral-300">
        Senha
        <input name="password" type="password" autoComplete="current-password" required className={input} />
      </label>

      {state.error && (
        <p role="alert" className="rounded-lg border border-(--m-red)/30 bg-(--m-red)/10 px-3 py-2 text-sm text-red-200">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-(--m-blue) px-4 text-sm font-semibold text-neutral-950 transition-colors hover:bg-blue-300 disabled:opacity-60 ${focusRing}`}
      >
        {pending ? <LoaderCircle aria-hidden="true" className="size-4 animate-spin" /> : <Lock aria-hidden="true" className="size-4" />}
        Entrar
      </button>
    </form>
  );
}
