"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LOGIN_PATH } from "@/lib/auth/config";
import type { ApiResponse, DashboardSection } from "@/lib/analytics/types";
import { useDashboardFilters } from "./useDashboardFilters";
import { useMessages } from "@/components/i18n/I18nProvider";

type Result<S extends DashboardSection> = { key: string; response: ApiResponse<S> };

/** Busca os dados de uma seção na API privada, conforme os filtros da URL. */
export function useMetrics<S extends DashboardSection>(section: S) {
  const router = useRouter();
  const { query } = useDashboardFilters();
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<Result<S> | null>(null);
  const { invalidResponse, connectionError } = useMessages().metricas.states;

  const key = `${section}?${query}#${attempt}`;

  useEffect(() => {
    const controller = new AbortController();

    fetch(`/api/metricas?section=${section}&${query}`, {
      signal: controller.signal,
      cache: "no-store",
      credentials: "same-origin",
    })
      .then(async (response) => {
        const body = (await response.json().catch(() => null)) as ApiResponse<S> | null;
        if (body?.status === "unauthorized" || response.status === 401) {
          router.replace(LOGIN_PATH);
          return;
        }
        setResult({
          key,
          response: body ?? { status: "error", message: invalidResponse },
        });
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setResult({
          key,
          response: { status: "error", message: connectionError },
        });
      });

    return () => controller.abort();
  }, [key, query, router, section, invalidResponse, connectionError]);

  const reload = useCallback(() => setAttempt((value) => value + 1), []);

  return {
    loading: result?.key !== key,
    response: result?.key === key ? result.response : null,
    reload,
  };
}
