/**
 * French dictionary, draft game (v2.2 FRENCH; docs/FRENCH-PLAN.md).
 *
 * Loaded on demand by `copy.ts` (never a static import on the shared path).
 * The French lives in `src/content/fr/` as fragments that each own whole
 * top-level groups; anything they do not hold reads in English. Rules and
 * glossary: `src/content/fr/GLOSSARY.md`.
 */

import { EN, type Copy } from "./copy.en";
import { frenchValue, withFallback, type DeepPartial } from "./i18n/fallback";
import { FR_CORE_SHELL } from "./fr/core.shell";
import { FR_CORE_META } from "./fr/core.meta";
import { FR_CORE_CHALLENGES } from "./fr/core.challenges";
import { FR_CORE_COSMETICS } from "./fr/core.cosmetics";
import { FR_CORE_PAGES } from "./fr/core.pages";

/** Every fragment; they never share a top-level key (i18n.fr.test.ts). */
export const FR_CORE_FRAGMENTS: Readonly<Record<string, DeepPartial<Copy>>> = {
  "core.shell": FR_CORE_SHELL,
  "core.meta": FR_CORE_META,
  "core.challenges": FR_CORE_CHALLENGES,
  "core.cosmetics": FR_CORE_COSMETICS,
  "core.pages": FR_CORE_PAGES,
};

export const FR_PARTIAL: DeepPartial<Copy> = Object.assign({}, ...Object.values(FR_CORE_FRAGMENTS));

/**
 * The complete French dictionary: French where translated, English elsewhere.
 * PAGE_TITLES is an open record (tab titles by path; English has none, the
 * route metadata is the English title), so French keeps its own entries.
 */
export const FR: Copy = {
  ...withFallback(EN, FR_PARTIAL, frenchValue),
  PAGE_TITLES: frenchValue({ ...EN.PAGE_TITLES, ...FR_PARTIAL.PAGE_TITLES }) as Copy["PAGE_TITLES"],
};
