"use client";

import { openConsentPreferences } from "@/lib/analytics/consent";
import { useMessages } from "@/components/i18n/I18nProvider";

type ConsentPreferencesButtonProps = {
  className?: string;
  children?: React.ReactNode;
};

/** Reabre o aviso de consentimento para alterar a preferência. */
export default function ConsentPreferencesButton({
  className,
  children,
}: ConsentPreferencesButtonProps) {
  const t = useMessages().consent;
  return (
    <button type="button" onClick={openConsentPreferences} className={className}>
      {children ?? t.preferences}
    </button>
  );
}
