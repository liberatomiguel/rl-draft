"use client";

/**
 * Copy access layer (i18n, v1.0).
 *
 * - `useCopy()` — reactive dictionary for client components. MOUNTED-GATED:
 *   the first render (the static HTML, then hydration) uses the URL's language
 *   (`UrlLocaleContext`, set by the root layout's `LocaleRoot`: PT on the /pt
 *   pages, EN elsewhere — rc.32, DRAFT-11), then the persisted language, so
 *   there's no hydration mismatch and a /pt page never paints English chrome.
 * - `useUiLocale()` — the same choice as a language code ("en" | "pt" | "fr").
 * - v2.2 FRENCH: French is a lazy chunk (`copy.fr.ts`, loaded by
 *   `lazyDictionaries` when the player's language is French) merged over EN
 *   key by key; until it lands the readers show English.
 * - `getCopy()` — non-reactive access for helpers / outside React (EN on the
 *   server; tracks the language on the client).
 * - The EN named groups are re-exported for back-compat (server metadata reads
 *   them from `copy.en` directly; any client spot not yet migrated still works,
 *   just in EN).
 * - Career mode (Road to Worlds) copy is NOT in this dictionary — career code
 *   reads it via `useCareerCopy()` / `getCareerCopy()` in `careerCopy.ts`, so
 *   the draft-game pages don't ship it.
 */

import { createContext, useContext, useSyncExternalStore } from "react";
import type { UiLocale } from "@/lib/locale";
import { useSettings } from "@/store/settingsStore";
import { useMounted } from "@/store/useMounted";
import { EN, type Copy } from "./copy.en";
import { PT } from "./copy.pt";
import { lazyDictionaries } from "./i18n/lazyDictionaries";

/** EN and PT are static; French loads on demand (docs/FRENCH-PLAN.md §3.3). */
export const DICTS = lazyDictionaries<Copy>(
  { en: EN, pt: PT },
  { fr: () => import("./copy.fr").then((m) => m.FR) },
);


export type { Copy };

/** The URL's language (`localeOfPath`), provided once by the root layout.
 *  Outside a provider (tests, a detached render) it is EN, as before rc.32. */
export const UrlLocaleContext = createContext<UiLocale>("en");

/** The UI language: the URL's until the client has mounted, then the player's. */
export function useUiLocale(): UiLocale {
  const urlLocale = useContext(UrlLocaleContext);
  const lang = useSettings((s) => s.lang);
  const mounted = useMounted();
  return mounted ? lang : urlLocale;
}

export function useCopy(): Copy {
  const lang = useUiLocale();
  // The dictionary itself is the external-store snapshot, so the screen
  // renders again when a lazy one (French) lands. (Reading DICTS beside an
  // unused version snapshot let the React Compiler memoize the English
  // fallback on `lang` alone.) v2.1.4: a language this build does not know,
  // or French before its chunk lands, reads as English.
  const read = () => DICTS.get(lang) ?? EN;
  return useSyncExternalStore(DICTS.subscribe, read, read);
}

let active: Copy = EN;
if (typeof window !== "undefined") {
  const sync = () => {
    const lang = useSettings.getState().lang;
    void DICTS.ensure(lang);
    active = DICTS.get(lang) ?? EN;
  };
  sync();
  useSettings.subscribe(sync);
  DICTS.subscribe(sync);
}
export function getCopy(): Copy {
  return active;
}

export const {
  APP,
  NAV,
  HOME,
  NAV_UI,
  RUN_UI,
  SETUP,
  DIFFICULTY_LABELS,
  DRAFT_UI,
  ONBOARDING,
  REVIEW,
  TOURNAMENT_UI,
  RESULTS_UI,
  COLLECTION_UI,
  SETTINGS_UI,
  PROFILE_UI,
  ACH_UI,
  HOWTO,
  NARRATION,
  STAT_LABELS,
  SPECIAL_TYPE_LABELS,
  RARITY_LABELS,
  EFFECT_LABELS,
  CHEM_TIERS,
} = EN;
