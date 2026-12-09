"use client";

import { openConsentPreferences } from "@/lib/analytics/consent";

type ConsentPreferencesButtonProps = {
  className?: string;
  children?: React.ReactNode;
};

/** Reabre o aviso de consentimento para alterar a preferência. */
export default function ConsentPreferencesButton({
  className,
  children = "Preferências de cookies",
}: ConsentPreferencesButtonProps) {
  return (
    <button type="button" onClick={openConsentPreferences} className={className}>
      {children}
    </button>
  );
}
