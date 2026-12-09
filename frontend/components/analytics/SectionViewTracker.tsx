"use client";

import { useEffect } from "react";
import type { AnalyticsEventName, AnalyticsParams } from "@/lib/analytics/events";
import { track } from "@/lib/analytics/track";

type SectionViewTrackerProps = {
  targetId: string;
  event: AnalyticsEventName;
  params?: AnalyticsParams;
};

/**
 * Registra a visualização de uma seção quando ela realmente aparece na tela:
 * 25% da seção visível ou ocupando ao menos 40% da altura da janela (seções
 * altas no celular). Dispara uma única vez por visita à página.
 */
export default function SectionViewTracker({ targetId, event, params }: SectionViewTrackerProps) {
  const serializedParams = JSON.stringify(params ?? {});

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target || !("IntersectionObserver" in window)) return;

    let sent = false;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const visibleEnough =
            entry.intersectionRatio >= 0.25 ||
            entry.intersectionRect.height >= window.innerHeight * 0.4;
          if (!sent && entry.isIntersecting && visibleEnough) {
            sent = true;
            track(event, JSON.parse(serializedParams) as AnalyticsParams);
            observer.disconnect();
          }
        }
      },
      { threshold: [0, 0.1, 0.25, 0.5] },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [targetId, event, serializedParams]);

  return null;
}
