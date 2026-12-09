"use client";

import { useEffect } from "react";
import {
  isAnalyticsEventName,
  TRACK_ATTRIBUTE,
  TRACK_PARAMS_ATTRIBUTE,
  type AnalyticsParams,
} from "@/lib/analytics/events";
import { track } from "@/lib/analytics/track";

function parseParams(value: string | null): AnalyticsParams {
  if (!value) return {};
  try {
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === "object" ? (parsed as AnalyticsParams) : {};
  } catch {
    return {};
  }
}

/**
 * Listener único para os elementos marcados com `trackProps()`.
 * Um clique dispara o evento do elemento e dos ancestrais rastreados
 * (ex.: botão "Abrir projeto" + card do projeto).
 */
export default function ClickTracker() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      let element = event.target instanceof Element ? event.target.closest(`[${TRACK_ATTRIBUTE}]`) : null;

      while (element) {
        const name = element.getAttribute(TRACK_ATTRIBUTE);
        if (name && isAnalyticsEventName(name)) {
          track(name, parseParams(element.getAttribute(TRACK_PARAMS_ATTRIBUTE)));
        }
        element = element.parentElement?.closest(`[${TRACK_ATTRIBUTE}]`) ?? null;
      }
    }

    document.addEventListener("click", handleClick, { capture: true });
    return () => document.removeEventListener("click", handleClick, { capture: true });
  }, []);

  return null;
}
