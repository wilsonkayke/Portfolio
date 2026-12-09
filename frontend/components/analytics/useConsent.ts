"use client";

import { useSyncExternalStore } from "react";
import { getConsent, subscribeConsent, type ConsentState } from "@/lib/analytics/consent";

/** Preferência atual de consentimento. null durante a renderização no servidor. */
export function useConsent(): ConsentState | null {
  return useSyncExternalStore(subscribeConsent, getConsent, () => null);
}
