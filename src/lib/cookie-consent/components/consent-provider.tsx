"use client";

import {
  createContext,
  useCallback,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { ALL_DENIED, ALL_GRANTED } from "../config";
import {
  getConsentSnapshot,
  getServerConsentSnapshot,
  saveConsent,
  subscribeConsent,
} from "../core/consent-store";
import { consentCopyDa, type ConsentCopy } from "../locales/da/consent";
import type { ConsentCategory, ConsentChoices, StoredConsent } from "../types";
import { ConsentBanner } from "./consent-banner";
import { ConsentPreferences } from "./consent-preferences";

export type ConsentContextValue = {
  /** null = no valid stored consent (first visit, expired, or version bump). */
  consent: StoredConsent | null;
  /** True for "necessary" always; otherwise the stored choice (false when unset). */
  isGranted: (category: ConsentCategory) => boolean;
  openPreferences: () => void;
  copy: ConsentCopy;
};

export const ConsentContext = createContext<ConsentContextValue | null>(null);

export function ConsentProvider({ children }: { children: ReactNode }) {
  // undefined until the client has read the cookie — see core/consent-store.
  const snapshot = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getServerConsentSnapshot,
  );
  const consent = snapshot ?? null;
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  const decide = useCallback((choices: ConsentChoices) => {
    saveConsent(choices);
    setPreferencesOpen(false);
  }, []);

  const acceptAll = useCallback(() => decide(ALL_GRANTED), [decide]);
  const rejectAll = useCallback(() => decide(ALL_DENIED), [decide]);
  const openPreferences = useCallback(() => setPreferencesOpen(true), []);
  const closePreferences = useCallback(() => setPreferencesOpen(false), []);

  const isGranted = useCallback(
    (category: ConsentCategory) =>
      category === "necessary" ? true : (consent?.choices[category] ?? false),
    [consent],
  );

  const value = useMemo<ConsentContextValue>(
    () => ({ consent, isGranted, openPreferences, copy: consentCopyDa }),
    [consent, isGranted, openPreferences],
  );

  const showBanner = snapshot === null && !preferencesOpen;

  return (
    <ConsentContext.Provider value={value}>
      {children}
      {showBanner && (
        <ConsentBanner
          copy={consentCopyDa}
          onAcceptAll={acceptAll}
          onRejectAll={rejectAll}
          onCustomise={openPreferences}
        />
      )}
      <ConsentPreferences
        open={preferencesOpen}
        copy={consentCopyDa}
        initialChoices={consent?.choices ?? ALL_DENIED}
        onSave={decide}
        onAcceptAll={acceptAll}
        onRejectAll={rejectAll}
        onClose={closePreferences}
      />
    </ConsentContext.Provider>
  );
}
