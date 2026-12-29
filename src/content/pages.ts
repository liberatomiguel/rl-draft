/**
 * SEO content-page copy (server-only). These long-form pages (/about, /faq,
 * /ratings, /strategy, /special-cards, the regional pages, /rocket-league-simulator,
 * /rocket-league-manager, /rlcs-fantasy-draft and their /pt mirrors) are
 * rendered server-side per locale, so their copy lives HERE rather than in the
 * runtime `copy.{en,pt}.ts` dictionary — that dictionary is imported by the
 * client `useCopy()` layer and ships in the client bundle, so adding ~8k words
 * of page prose to it would bloat every page's JS. Keeping it in JSON imported
 * only by the server routes keeps it out of the client bundle while staying
 * fully translated and shape-checked. (Documented in DESIGN-DECISIONS.)
 *
 * Two things are resolved here, once, at build time:
 *  - `{specialCards}` in any string becomes the dataset's special-card count,
 *    so the prose can never drift from the collection again (it said 84 while
 *    the game had 111), and `{NA.lineups}`-style tokens become that region's
 *    numbers in the public database (`@/lib/database`);
 *  - a section or FAQ entry marked `"requires": "career"` is dropped from a
 *    build that does not ship Road to Worlds (`FEATURES.careerMode`).
 *
 * v2.2 (#318): `pages.fr.json` holds the one French page, the career landing.
 * It is written with plain spaces and gets French spacing here, through the
 * same `frenchTypography` the French dictionary uses (no-break space before
 * ":", narrow one before "; ! ? %"), so the JSON never carries them by hand.
 */
import type { ContentPageCopy } from "@/components/content/ContentArticle";
import { FEATURES } from "@/config/balance";
import { COUNTS } from "@/data/counts";
import { DB_TOTALS, regionFacts, regionHighlights } from "@/lib/database";
import { TAKEOVER_ORG_COUNT, TAKEOVER_REGION_COUNT } from "@/lib/takeoverOrgs";
import { frenchTypography } from "./i18n/fallback";
import { REGION_PAGES, type LandingLocale, type PageSlug } from "./pageRoutes";
import deJson from "./pages.de.json";
import enJson from "./pages.en.json";
import esJson from "./pages.es.json";
import frJson from "./pages.fr.json";
import ptJson from "./pages.pt.json";

// Re-export the (JSON-free) route map so route files keep a single import.
export {
  PAGE_ROUTES,
  FR_ROUTES,
  LANDING_ROUTES,
  LIVE_PAGE_SLUGS,
  REGION_PAGES,
  localePath,
  isPageLive,
  type PageSlug,
} from "./pageRoutes";

type Gated = { requires?: "career" | "player" };
type RawPage = Omit<ContentPageCopy, "sections" | "faqs"> & {
  sections: (ContentPageCopy["sections"][number] & Gated)[];
  faqs?: (NonNullable<ContentPageCopy["faqs"]>[number] & Gated)[];
};

// `{specialCards}`, the career landing's `{takeoverOrgs}` / `{takeoverRegions}` /
// `{dbPlayers}` (v2.1.2), and one set per regional page: `{NA.lineups}`, `{NA.orgs}`,
// `{NA.players}`, `{NA.seasons}`, `{NA.firstSeason}`, `{NA.lastSeason}`, `{NA.topOrgs}`.
const TOKENS: Record<string, string> = {
  specialCards: String(COUNTS.specialCards),
  takeoverOrgs: String(TAKEOVER_ORG_COUNT),
  takeoverRegions: String(TAKEOVER_REGION_COUNT),
  dbPlayers: String(DB_TOTALS.players),
};
for (const region of Object.values(REGION_PAGES)) {
  for (const [key, value] of Object.entries({ ...regionFacts(region), ...regionHighlights(region) })) {
    TOKENS[`${region}.${key}`] = value;
  }
}
const fill = (text: string): string =>
  text.replace(/\{([\w.]+)\}/g, (whole, key: string) => TOKENS[key] ?? whole);
const live = (item: Gated): boolean =>
  !item.requires || (FEATURES.careerMode && (item.requires !== "player" || FEATURES.playerCareer));
/** Every string inside a value, mapped (arrays and records keep their shape). */
function mapStrings<T>(value: T, fn: (text: string) => string): T {
  if (typeof value === "string") return fn(value) as T;
  if (Array.isArray(value)) return value.map((v) => mapStrings(v, fn)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, mapStrings(v, fn)])) as T;
  }
  return value;
}
/** Every string inside a landing block, filled. */
const fillDeep = <T>(value: T): T => mapStrings(value, fill);

function prepare(raw: RawPage): ContentPageCopy {
  return {
    metaTitle: fill(raw.metaTitle),
    metaDescription: fill(raw.metaDescription),
    kicker: fill(raw.kicker),
    title: fill(raw.title),
    intro: fill(raw.intro),
    sections: raw.sections.filter(live).map((s) => ({ heading: fill(s.heading), body: fill(s.body), ...(s.id ? { id: s.id } : {}), ...(s.steps ? { steps: s.steps.map(fill) } : {}) })),
    ...(raw.faqs ? { faqs: raw.faqs.filter(live).map((f) => ({ q: fill(f.q), a: fill(f.a) })) } : {}),
    ctaLabel: fill(raw.ctaLabel),
    ...(raw.ctaAltLabel ? { ctaAltLabel: fill(raw.ctaAltLabel) } : {}),
    ...(raw.badges ? { badges: raw.badges.map(fill) } : {}),
    ...(raw.guidesLabel ? { guidesLabel: fill(raw.guidesLabel) } : {}),
    ...(raw.landing ? { landing: fillDeep(raw.landing) } : {}),
    ...(raw.playerLanding ? { playerLanding: fillDeep(raw.playerLanding) } : {}),
  };
}

function prepareAll(json: unknown): Record<PageSlug, ContentPageCopy> {
  const raw = json as Record<PageSlug, RawPage>;
  return Object.fromEntries(
    (Object.keys(raw) as PageSlug[]).map((slug) => [slug, prepare(raw[slug])]),
  ) as Record<PageSlug, ContentPageCopy>;
}

export const PAGES_EN = prepareAll(enJson);
export const PAGES_PT = prepareAll(ptJson);
/** v2.4.10 (#454): the career landing in the two languages only it speaks, with its few labels. */
export const LANDINGS = Object.fromEntries(
  Object.entries({ es: esJson, de: deJson }).map(([l, j]) => [l, { ui: j.ui, page: prepare(j.manager as RawPage) }]),
) as Record<LandingLocale, { ui: typeof esJson.ui; page: ContentPageCopy }>;
/** v2.2 (#318): the French pages, only the career landing, with French spacing. */
export const PAGES_FR = prepareAll(mapStrings(frJson, frenchTypography)) as Pick<
  Record<PageSlug, ContentPageCopy>,
  keyof typeof frJson
>;
