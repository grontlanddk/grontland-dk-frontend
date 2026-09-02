"use client";

import { useConsent } from "../hooks/use-consent";
import { settingsLinkClass } from "../styles/classes";

/** Trigger that reopens the preferences dialog (GDPR: consent must be as easy
 *  to withdraw as it was to give). Defaults to the footer's styling; pass
 *  `className` to restyle it for a light surface, e.g. the policy page. */
export function CookieSettingsLink({ className }: { className?: string }) {
  const { openPreferences, copy } = useConsent();
  return (
    <button
      type="button"
      className={className ?? settingsLinkClass}
      onClick={openPreferences}
    >
      {copy.settingsLink}
    </button>
  );
}
