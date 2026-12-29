/**
 * The URL's language (rc.32, DRAFT-11; DESIGN-DECISIONS #148).
 *
 * The site is a static export: every page's HTML is rendered once, at build
 * time, so the only thing that can choose the language of that HTML (its
 * `<html lang>` and the chrome's copy) is the page's URL. The PT landing page
 * and the PT content pages are Portuguese; every other URL is English. After
 * mount the UI follows the player's saved language instead (`useUiLocale`),
 * and the PT pages set that language to PT before the first paint
 * (`SyncLocale`), so a PT page never shows an English frame.
 *
 * Exact URLs, not a "/pt/" prefix: the 404 page is rendered once (in English)
 * and served for any missing URL, `/pt/<typo>` included; a prefix rule would
 * make its hydration disagree with its HTML. A new PT page joins the list
 * through `PAGE_ROUTES` (or `PT_PATHS` below); `scripts/postexport.mjs` fails
 * the build when an exported PT page does not carry the PT `lang`.
 *
 * v2.2 (#318): one French page, the career landing (`FR_ROUTES`), is French
 * the same way: `FR_PATHS` below, `lang="fr"`, French chrome. Its route
 * registers the lazy French dictionary itself (`RegisterFrench`).
 */

import { FR_ROUTES, LANDING_ROUTES, PAGE_ROUTES, type LandingLocale } from "@/content/pageRoutes";

/** The player's UI language (v2.2: French joins; docs/FRENCH-PLAN.md §3.1). */
export type UiLocale = "en" | "pt" | "fr";

/**
 * The language of a URL: a content page, its metadata, hreflang, the sitemap
 * and the links a player shares. v2.2 (#318): French has one page, the career
 * landing (`FR_ROUTES`); everywhere else a French player's links and shares
 * are the English ones (`pageLocaleOf`, `localePath`).
 */
export type PageLocale = "en" | "pt" | "fr";

/** The UI languages in the order the toggles show them. */
export const UI_LOCALES: readonly UiLocale[] = ["en", "fr", "pt"];

/** Each language by its own name (the toggles show them untranslated). */
export const LANGUAGE_NAMES: Record<UiLocale, string> = { en: "English", fr: "Français", pt: "Português" };

/** `<html lang>` per UI language (hreflang uses `pt-BR` too). */
export const HTML_LANG: Record<UiLocale, string> = { en: "en", pt: "pt-BR", fr: "fr" };

/** Intl locale per UI language (compact counts, share dates). Money keeps one format for every language. */
export const INTL_LOCALE: Record<UiLocale, string> = { en: "en-US", pt: "pt-BR", fr: "fr-FR" };

/** The page language for a UI language: French reads the English pages
 *  (the French career landing is reached through `localePath`). */
export function pageLocaleOf(locale: UiLocale): "en" | "pt" {
  return locale === "pt" ? "pt" : "en";
}

/** Every exported Portuguese URL: the `/pt` landing page and the PT content pages. */
export const PT_PATHS: ReadonlySet<string> = new Set([
  "/pt",
  ...Object.values(PAGE_ROUTES).map((r) => r.pt),
]);

/** Every exported French URL (v2.2, #318): the French career landing only. */
export const FR_PATHS: ReadonlySet<string> = new Set(Object.values(FR_ROUTES));

/** v2.4.10: the language of a landing the game itself does not speak (`LANDING_ROUTES`), else null.
 *  It is the document's `lang` for good: the page's text never follows the toggle. */
export function landingLangOf(pathname: string | null | undefined): LandingLocale | null {
  const path = pathname?.replace(/(.)\/$/, "$1");
  return (Object.keys(LANDING_ROUTES) as LandingLocale[]).find((l) => LANDING_ROUTES[l] === path) ?? null;
}

/** The language of a URL path (slash-less, as `usePathname` returns it). */
export function localeOfPath(pathname: string | null | undefined): PageLocale {
  if (!pathname) return "en";
  const path = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  return PT_PATHS.has(path) ? "pt" : FR_PATHS.has(path) ? "fr" : "en";
}
