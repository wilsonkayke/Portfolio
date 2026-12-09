"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ANALYTICS_DEBUG, GA_MEASUREMENT_ID, isExcludedPath } from "@/lib/analytics/config";
import { setConsent, subscribeOpenPreferences } from "@/lib/analytics/consent";
import { useConsent } from "./useConsent";

const button =
  "inline-flex min-h-10 items-center justify-center rounded-lg px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/**
 * Aviso de consentimento para o Google Analytics. Aparece até o visitante
 * escolher e pode ser reaberto pelo link "Preferências de cookies".
 */
export default function ConsentBanner() {
  const pathname = usePathname();
  const consent = useConsent();
  const [reopened, setReopened] = useState(false);

  useEffect(() => subscribeOpenPreferences(() => setReopened(true)), []);

  const collectionEnabled = !!GA_MEASUREMENT_ID || ANALYTICS_DEBUG;
  const visible =
    collectionEnabled && consent !== null && !isExcludedPath(pathname) && (consent === "unset" || reopened);

  if (!visible) return null;

  const choose = (value: "granted" | "denied") => {
    setConsent(value);
    setReopened(false);
  };

  return (
    <section
      aria-label="Preferências de privacidade"
      className="fixed inset-x-3 bottom-3 z-[60] rounded-xl border border-neutral-800 bg-neutral-950/95 p-4 text-white shadow-2xl shadow-black/60 backdrop-blur-md sm:inset-x-auto sm:right-4 sm:bottom-4 sm:max-w-md sm:p-5"
    >
      <h2 className="text-sm font-semibold">Métricas de uso</h2>
      <p className="mt-2 text-sm leading-6 text-neutral-300">
        Com a sua autorização, usamos o Google Analytics para entender, de forma
        agregada, como o site é utilizado. Não coletamos nome, telefone, e-mail
        ou dados de formulários.{" "}
        <Link href="/privacidade" className="underline underline-offset-2 hover:text-white">
          Política de privacidade
        </Link>
        .
      </p>
      {consent !== "unset" && (
        <p className="mt-2 text-xs text-neutral-400">
          Preferência atual: {consent === "granted" ? "aceita" : "recusada"}.
        </p>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => choose("granted")} className={`${button} bg-white text-neutral-950 hover:bg-neutral-200`}>
          Aceitar
        </button>
        <button type="button" onClick={() => choose("denied")} className={`${button} border border-neutral-700 text-white hover:border-neutral-500`}>
          Recusar
        </button>
      </div>
    </section>
  );
}
