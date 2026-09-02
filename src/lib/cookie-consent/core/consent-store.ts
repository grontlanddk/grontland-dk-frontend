import { pushConsentUpdate } from "./consent-mode.ts";
import { readConsentCookie, writeConsentCookie } from "./consent-storage.ts";
import type { ConsentChoices, StoredConsent } from "../types.ts";

/**
 * External store backing useSyncExternalStore in ConsentProvider.
 *
 * Why a store and not useState + useEffect: the cookie is external state, so
 * reading it on mount means a synchronous setState inside an effect — a
 * cascading render that the React Compiler lint rules reject outright.
 *
 * `undefined` is the "not known yet" snapshot returned during SSR and
 * hydration, so no consent surface reaches the HTML and a visitor who has
 * already chosen never sees the banner flash past.
 */

/** `undefined` = not known yet (SSR/hydration); `null` = no valid choice stored. */
export type ConsentSnapshot = StoredConsent | null | undefined;

let hasRead = false;
let current: StoredConsent | null = null;
const listeners = new Set<() => void>();

export function subscribeConsent(onChange: () => void): () => void {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

/** Client snapshot — cached, so repeated calls stay referentially stable. */
export function getConsentSnapshot(): ConsentSnapshot {
  if (!hasRead) {
    current = readConsentCookie();
    hasRead = true;
  }
  return current;
}

export function getServerConsentSnapshot(): ConsentSnapshot {
  return undefined;
}

/** Persist the choice, push it to GTM, and notify subscribers. */
export function saveConsent(choices: ConsentChoices): void {
  current = writeConsentCookie(choices);
  hasRead = true;
  pushConsentUpdate(choices);
  for (const listener of listeners) listener();
}
