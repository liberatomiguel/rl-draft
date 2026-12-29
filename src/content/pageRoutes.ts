/**
 * EN + localized-PT URL for each content page. Kept in its OWN module (no JSON
 * imports) so lightweight consumers — the home menu's locale-aware links, the
 * footer, the sitemap — can import the route map without pulling in the page
 * COPY (which would bloat their bundles). `pages.ts` re-exports these alongside
 * the copy.
 */
import { FEATURES } from "@/config/balance";

export type PageSlug =
  | "about"
  | "faq"
  | "ratings"
  | "strategy"
  | "special-cards"
  | "sam"
  | "na"
  | "eu"
  | "mena"
  | "oce"
  | "simulator"
  | "manager"
  | "career-guide"
  | "career-market"
  | "career-finances"
  | "career-training"
  | "player"
  | "player-guide"
  | "fantasy";

export const PAGE_ROUTES: Record<PageSlug, { en: string; pt: string }> = {
  about: { en: "/about", pt: "/pt/sobre" },
  faq: { en: "/faq", pt: "/pt/faq" },
  ratings: { en: "/ratings", pt: "/pt/overalls" },
  strategy: { en: "/strategy", pt: "/pt/estrategia" },
  "special-cards": { en: "/special-cards", pt: "/pt/cartas-especiais" },
  sam: { en: "/sam", pt: "/pt/sam" },
  // v2.0: one page per region that has a Region-Locked Draft (same shape as /sam).
  na: { en: "/na", pt: "/pt/na" },
  eu: { en: "/eu", pt: "/pt/eu" },
  mena: { en: "/mena", pt: "/pt/mena" },
  oce: { en: "/oce", pt: "/pt/oce" },
  // v2.0 (WEB-01): one page per search intent that had impressions and no page
  // of its own (Search Console, Aug–Nov 2026).
  simulator: { en: "/rocket-league-simulator", pt: "/pt/simulador-rocket-league" },
  // The Road to Worlds landing page. Its URL must not contain "/career":
  // scripts/postexport.mjs refuses a sitemap that lists the career app itself.
  // v2.2: it also has a French twin (FR_ROUTES below).
  manager: { en: "/rocket-league-manager", pt: "/pt/manager-rocket-league" },
  // v2.0.19: the Road to Worlds beginner's guide (same "/career" rule as above).
  "career-guide": { en: "/road-to-worlds-guide", pt: "/pt/guia-road-to-worlds" },
  // v2.0.20: one guide per career system (market, finances, training).
  "career-market": { en: "/rocket-league-manager-transfer-market", pt: "/pt/manager-rocket-league-mercado" },
  "career-finances": { en: "/rocket-league-manager-finances", pt: "/pt/manager-rocket-league-financas" },
  "career-training": { en: "/rocket-league-manager-training", pt: "/pt/manager-rocket-league-treino" },
  // v2.4 (#452): the Player Career's landing and its guide. The landing owns the
  // "player career" and "career simulator" searches; "career mode" stays with `manager`.
  player: { en: "/rocket-league-player-career", pt: "/pt/carreira-de-jogador-rocket-league" },
  "player-guide": { en: "/rocket-league-player-career-guide", pt: "/pt/guia-carreira-de-jogador" },
  fantasy: { en: "/rlcs-fantasy-draft", pt: "/pt/fantasy-rlcs" },
};

/**
 * v2.2 (DESIGN-DECISIONS #318): the French pages. Only the two career landings
 * have one (v2.4, #452: the Player Career's too): French is a UI language, and
 * these are the pages French search sends players to. `localePath(slug, "fr")` returns it, and the English page for
 * every other slug. A French page is a career page too (CAREER_ONLY_PAGES).
 */
export const FR_ROUTES = {
  manager: "/fr/mode-carriere-rocket-league",
  player: "/fr/carriere-joueur-rocket-league",
} as const satisfies Partial<Record<PageSlug, string>>;

/**
 * v2.4.10 (#454): the career landing in Spanish and German, for "modo carrera" and
 * "Karrieremodus" searches. Landings only: the game has no Spanish or German, so
 * the page says so, its chrome stays in the player's own language, and every link
 * on it goes to an English page. `PageLocale` stays the game's three languages.
 */
export type LandingLocale = "es" | "de";
export const LANDING_ROUTES: Record<LandingLocale, string> = {
  es: "/es/modo-carrera-rocket-league",
  de: "/de/rocket-league-karrieremodus",
};
/** The same, as hreflang alternates of the career landing (no other page has them). */
export function landingTwins(slug: PageSlug): Partial<Record<LandingLocale, string>> {
  return slug === "manager" ? LANDING_ROUTES : {};
}

/** A page's French URL, where it has one. */
export function frRoute(slug: PageSlug): string | undefined {
  return (FR_ROUTES as Partial<Record<PageSlug, string>>)[slug];
}

/**
 * Pages that describe Road to Worlds exist only in a build that ships it
 * (`FEATURES.careerMode`). With the flag off their routes call notFound(),
 * `scripts/postexport.mjs` deletes the exported files (keep its
 * CAREER_LANDING list in sync with this one), and nothing links to them.
 */
export const CAREER_ONLY_PAGES: readonly PageSlug[] = [
  "manager",
  "career-guide",
  "career-market",
  "career-finances",
  "career-training",
  "player",
  "player-guide",
];

/**
 * v2.4 (#452): of those, the pages about the Player Career, which also need
 * `FEATURES.playerCareer`. Keep PLAYER_LANDING in scripts/postexport.mjs in sync.
 */
export const PLAYER_ONLY_PAGES: readonly PageSlug[] = ["player", "player-guide"];

/** The regional pages and the dataset region each one describes. */
export const REGION_PAGES: Partial<Record<PageSlug, string>> = {
  sam: "SAM",
  na: "NA",
  eu: "EU",
  mena: "MENA",
  oce: "OCE",
};

/** Does this build export the page? */
export function isPageLive(slug: PageSlug): boolean {
  if (PLAYER_ONLY_PAGES.includes(slug) && !FEATURES.playerCareer) return false;
  return FEATURES.careerMode || !CAREER_ONLY_PAGES.includes(slug);
}

/** The content pages this build exports, in menu order. */
export const LIVE_PAGE_SLUGS: readonly PageSlug[] = (Object.keys(PAGE_ROUTES) as PageSlug[]).filter(isPageLive);

/**
 * The date of a page the ledger does not know yet (src/lib/pageDates.ts); the
 * build replaces it with the day the page first appears. No bump by hand.
 */
export const CONTENT_DATE = "2026-12-29"; // v2.4: the Player Career pages, and the pages that link them

/** Resolve a content page's URL for the active UI language. v2.2 (#318):
 *  French links to the French page where there is one (the career landing),
 *  to the English page elsewhere. */
export function localePath(slug: PageSlug, locale: "en" | "pt" | "fr"): string {
  if (locale === "fr") return frRoute(slug) ?? PAGE_ROUTES[slug].en;
  return PAGE_ROUTES[slug][locale === "pt" ? "pt" : "en"];
}
