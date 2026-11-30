"use client";

/**
 * Career copy access layer (Road to Worlds).
 *
 * The CAREER dictionaries (`copy.career.en.ts` / `copy.career.pt.ts`) are NOT
 * part of the core EN/PT dictionaries in `copy.ts`: folding them in shipped
 * ~26 KB gzipped of career strings to every page of the draft game. Import
 * this module (and `copy.career.*`) ONLY from career code — `src/app/career/**`
 * and `src/components/career/**` — so the strings stay in the career chunks.
 * The home card's few career strings live in the core `HOME` group instead.
 *
 * Same contract as `copy.ts`:
 * - `useCareerCopy()` — reactive, MOUNTED-GATED: EN on the first render
 *   (matching the server), then the persisted language.
 * - `getCareerCopy()` — non-reactive access outside React (EN on the server;
 *   tracks the language on the client).
 */

import { useSyncExternalStore } from "react";
import type { CareerBeat } from "@/data/career/beats";
import type { SponsorBrand } from "@/data/career/sponsors";
import type { UiLocale } from "@/lib/locale";
import { useSettings } from "@/store/settingsStore";
import { useMounted } from "@/store/useMounted";
import { CAREER_EN, type CareerCopy } from "./copy.career.en";
import { CAREER_PT } from "./copy.career.pt";
import { lazyDictionaries } from "./i18n/lazyDictionaries";

export type { CareerCopy };

/** Career text that lives in the data files (news beats, sponsor flavour), per language. */
export interface CareerExtras {
  beats: Partial<Record<string, { title: string; body: string; preempted?: string }>>;
  sponsorFlavor: Partial<Record<string, string>>;
}

/** One language's career text: the dictionary, plus the data-file text for a lazy language. */
export interface CareerBundle {
  copy: CareerCopy;
  extras?: CareerExtras;
}

/** EN and PT are static; French loads on demand (v2.2, docs/FRENCH-PLAN.md §3.3). */
export const CAREER_DICTS = lazyDictionaries<CareerBundle>(
  { en: { copy: CAREER_EN }, pt: { copy: CAREER_PT } },
  { fr: () => import("./copy.career.fr").then((m) => ({ copy: m.CAREER_FR, extras: m.CAREER_FR_EXTRAS })) },
);

export function useCareerCopy(): CareerCopy {
  const lang = useSettings((s) => s.lang);
  const mounted = useMounted();
  // The dictionary is the external-store snapshot, so the screen renders again
  // when a lazy one (French) lands (see useCopy for why it is not a version).
  // v2.1.4: an unknown saved language (a newer build's, after a rollback), or
  // French before its chunk lands, reads as English.
  const read = () => CAREER_DICTS.get(mounted ? lang : "en")?.copy ?? CAREER_EN;
  return useSyncExternalStore(CAREER_DICTS.subscribe, read, read);
}

let active: CareerCopy = CAREER_EN;
if (typeof window !== "undefined") {
  const sync = () => {
    const lang = useSettings.getState().lang;
    void CAREER_DICTS.ensure(lang);
    active = CAREER_DICTS.get(lang)?.copy ?? CAREER_EN;
  };
  sync();
  useSettings.subscribe(sync);
  CAREER_DICTS.subscribe(sync);
}
export function getCareerCopy(): CareerCopy {
  return active;
}

/** A news beat's title and body in `lang` (French falls back to English per beat). */
export function beatText(beat: CareerBeat, lang: UiLocale): { title: string; body: string } {
  if (lang === "pt") return beat.pt;
  if (lang === "fr") {
    const fr = CAREER_DICTS.get("fr")?.extras?.beats[beat.id];
    if (fr) return { title: fr.title, body: fr.body };
  }
  return beat.en;
}

/** The line a beat shows when the player's own move preempted it, in `lang`. */
export function beatPreempted(beat: CareerBeat, lang: UiLocale): string | undefined {
  if (lang === "pt") return beat.preemptedPt;
  if (lang === "fr") return CAREER_DICTS.get("fr")?.extras?.beats[beat.id]?.preempted ?? beat.preemptedEn;
  return beat.preemptedEn;
}

/** A sponsor brand's one-line flavour in `lang`. */
export function sponsorFlavor(brand: SponsorBrand, lang: UiLocale): string {
  if (lang === "pt") return brand.flavorPt;
  if (lang === "fr") return CAREER_DICTS.get("fr")?.extras?.sponsorFlavor[brand.id] ?? brand.flavorEn;
  return brand.flavorEn;
}
