"use client";

/**
 * Player settings (v1.0): sound, visual effects, animation speed, language.
 * Persisted to localStorage. Read by the SFX layer, the SettingsEffects
 * applier (CSS), the tournament playback default and (next pass) i18n.
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { FEATURES } from "@/config/balance";
import { setAnalyticsLocaleSource } from "@/lib/analytics";
import type { UiLocale } from "@/lib/locale";
import { quietWrites, reportingJSONStorage } from "./persistStorage";

export type AnimSpeedKey = "slow" | "normal" | "fast";

/** CSS duration multiplier per speed (smaller = faster animations). */
export const ANIM_SCALE: Record<AnimSpeedKey, number> = {
  slow: 1.45,
  normal: 1,
  fast: 0.6,
};

/** Default tournament auto-playback speed derived from the animation speed. */
export const ANIM_TOURNAMENT_SPEED: Record<AnimSpeedKey, 1 | 2 | 4> = {
  slow: 1,
  normal: 1,
  fast: 2,
};

/** The match viewer's camera in the manager career and the Friends League (R474). */
export type ViewerCamera = "director" | "3d" | "tactical";

/** The camera picked, or null: never picked, or a value this build does not know. */
export function viewerCameraOf(value: unknown): ViewerCamera | null {
  return value === "director" || value === "3d" || value === "tactical" ? value : null;
}

export interface SettingsState {
  soundEnabled: boolean;
  /** 0..1 */
  soundVolume: number;
  /** rc.4: "Reduce visual effects" (performance). Replaced "Reduce motion", whose
   *  manual override stopped the draft reel and stalled the draft. Sets
   *  `html.reduce-fx` (+ lite-fx); never stops an animation the game waits on. */
  reduceEffects: boolean;
  animSpeed: AnimSpeedKey;
  /** Show the career cycle summary automatically; history remains available. */
  careerTrainingReports: boolean;
  /** UI language. v2.2: "fr" joins (additive value; key and version unchanged, DESIGN-DECISIONS #314). */
  lang: UiLocale;
  /** v2.2 FRENCH: the one-time "disponible en français" line was answered or dismissed. */
  frenchOfferSeen: boolean;
  /** The match viewer's camera, kept on this device. Null: the default (the director). Read with `viewerCameraOf`. */
  viewerCamera: ViewerCamera | null;

  set: <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => void;
  resetSettings: () => void;
}

const DEFAULTS = {
  soundEnabled: true,
  soundVolume: 0.6,
  reduceEffects: false,
  animSpeed: "normal" as AnimSpeedKey,
  careerTrainingReports: true,
  lang: "en" as UiLocale,
  frenchOfferSeen: false,
  viewerCamera: null as ViewerCamera | null,
};

/**
 * The language a device starts in (v2.0.24): Portuguese when the browser asks for
 * it, English otherwise. Only the INITIAL value: a saved choice (the persisted
 * settings) always wins, and the /pt pages still set PT themselves (`SyncLocale`).
 * Before this, a visitor on the home page always got English: on 12-16/11 about
 * 140 new players with a Portuguese browser saw the English game (119 from Brazil),
 * and the ones who got Portuguese played far more often (77% against 46%).
 */
export function initialLang(languages?: readonly string[] | null, french: boolean = FEATURES.frenchLocale): UiLocale {
  const first = firstBrowserLanguage(languages);
  if (first.startsWith("pt")) return "pt";
  // v2.2 FRENCH: fr-FR, fr-CA, fr-BE, fr-CH... (behind FEATURES.frenchLocale).
  if (french && first.startsWith("fr")) return "fr";
  return "en";
}

/** The browser's first language, lower case ("" outside a browser). */
export function firstBrowserLanguage(languages?: readonly string[] | null): string {
  const list =
    languages ??
    (typeof navigator === "undefined" ? [] : navigator.languages?.length ? navigator.languages : [navigator.language]);
  return (list[0] ?? "").toLowerCase();
}

/** The UI languages this build has dictionaries for. */
const KNOWN_LANGS: readonly unknown[] = ["en", "pt", "fr"];
export function isKnownLang(value: unknown): value is SettingsState["lang"] {
  return KNOWN_LANGS.includes(value);
}

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      ...DEFAULTS,
      lang: initialLang(),
      set: (key, value) => set({ [key]: value } as Partial<SettingsState>),
      resetSettings: () => set({ ...DEFAULTS }),
    }),
    {
      name: "rocket-draft:settings:v1",
      storage: quietWrites("settings", reportingJSONStorage("settings")),
      // v2.1.4 (rollback guard): a saved language this build does not know (a
      // newer build's, after a rollback) reads as the device default instead of
      // reaching the dictionaries as `undefined`. Known values pass untouched.
      merge: (persisted, current) => {
        const merged = { ...current, ...((persisted ?? {}) as Partial<SettingsState>) };
        return isKnownLang(merged.lang) ? merged : { ...merged, lang: initialLang() };
      },
    },
  ),
);

// OBS-01: every analytics event carries the UI language as `locale`.
setAnalyticsLocaleSource(() => useSettings.getState().lang);
