/**
 * The organizations a Road to Worlds takeover offers, for the pages outside
 * the career (v2.1.2, DESIGN-DECISIONS #313): the career landing's org cards
 * and its count, and the "Take over" block on a team page.
 *
 * A copy on purpose: the pool is computed by the engine (`realOrgChoicesFor`
 * on the takeover world of RLCS 2027), which needs the dataset, and the content
 * pages must not reach `@/data` (#142, `src/data/sharedPath.test.ts`).
 * `takeoverOrgs.test.ts` rebuilds the pool with the engine and fails when this
 * list drifts (a roster change in `data-sources/teams.md`, a new season): copy
 * the list it prints into `TAKEOVER_ORGS`.
 *
 * Per region, in the pick's order (the region's best-rated first).
 */
export const TAKEOVER_ORGS = {
  EU: ["gentle-mates-alpine", "team-vitality", "ninjas-in-pyjamas", "all-gamers-global", "geekay-esports", "karmine-corp", "ikkaku", "team-heretics", "manchester-city-esports", "nto", "grr", "gmt", "radosin-corp", "hey-its-me-its-joshyv", "ogc-fc", "frites-esports-club", "rmh", "kaydop-corp", "blg-doran", "detect-esports", "rotation-station", "wlt-gaming", "cka", "joseadores", "oxalys-bunch", "no-balls-just-chase", "nokar-esport-eu", "kundalini", "phoenix-esports", "selecao"],
  NA: ["shopify-rebellion", "gen-g-mobil1-racing", "spacestation-gaming", "m80", "fut-esports-na", "nrg-esports", "next2nu-esports", "lsf", "tubby-troubles", "1", "wassup", "arancini", "legion-of-boom", "playhouse", "passion-fc", "rpc", "fortnite-flick", "gulp", "space-bound-cowboys", "northstar-esports", "blackout", "lsr", "melekiyms-burgers", "gentlemen"],
  SAM: ["furia", "faze-clan", "mibr", "pcs-stride", "bs-competition", "true-neutral", "t18-esports", "arrogantchi", "top-pombo-models", "dynasty", "parmiticos", "avid-esports", "atypical", "ex0dreams", "no-need-memory", "dreamstation-sam", "pobres-team", "totem", "bodysplash"],
  MENA: ["team-falcons", "twisted-minds", "not", "5head", "b3den-nsme", "team-x", "room-mate-london", "shmn8a-mr7", "1v1", "the-white-horse", "eon-esports", "vorpal-sword", "buried", "yarb-100-8drat-w-algnh", "nihil", "astrion-esport", "thefirst", "we-dont-know"],
  OCE: ["pwr", "wildcard", "take-flyte", "nokar-esport", "nerve"],
  APAC: ["wolves-esports", "ground-zero-gaming", "ballerrinas", "nimmt55", "god-speed"],
  SSA: ["pioneers-ssa", "fut-esports-ssa"],
} as const satisfies Record<string, readonly string[]>;

export type TakeoverRegion = keyof typeof TAKEOVER_ORGS;

const ALL: ReadonlySet<string> = new Set(Object.values(TAKEOVER_ORGS).flat());

/** The public database season the takeover starts in (/rlcs/2027): its page gets the takeover block. */
export const TAKEOVER_SEASON_SLUG = "2027";

/** How many organizations the takeover offers, and in how many regions (the landing's figures). */
export const TAKEOVER_ORG_COUNT = ALL.size;
export const TAKEOVER_REGION_COUNT = Object.keys(TAKEOVER_ORGS).length;

/** Can a career start by taking over this organization? */
export function isTakeoverOrg(orgId: string): boolean {
  return ALL.has(orgId);
}

/** The pick's standing words (`OrgStature` in the engine), as the landing's cards show them. */
export type ShowcaseStature = "elite" | "contender" | "mid";

/**
 * R481: the landing's three ways to start, under its doors: the pick's own
 * suggestions (`takeoverStartsOf`; the test checks it), one per region so the
 * page does not send everyone to the same club.
 */
export const LANDING_STARTS: readonly { id: string; region: TakeoverRegion; start: "favourite" | "rebuild" | "underdog" }[] = [
  { id: "furia", region: "SAM", start: "favourite" },
  { id: "karmine-corp", region: "EU", start: "rebuild" },
  { id: "arancini", region: "NA", start: "underdog" },
];

/**
 * The landing's org cards: well-known organizations from five regions, in the
 * order they are shown. The stature is the one the pick shows on a Normal save
 * (the test checks it).
 */
export const LANDING_SHOWCASE: readonly { id: string; region: TakeoverRegion; stature: ShowcaseStature }[] = [
  { id: "team-vitality", region: "EU", stature: "elite" },
  { id: "karmine-corp", region: "EU", stature: "mid" },
  { id: "gentle-mates-alpine", region: "EU", stature: "elite" },
  { id: "shopify-rebellion", region: "NA", stature: "elite" },
  { id: "nrg-esports", region: "NA", stature: "mid" },
  { id: "spacestation-gaming", region: "NA", stature: "contender" },
  { id: "team-falcons", region: "MENA", stature: "elite" },
  { id: "twisted-minds", region: "MENA", stature: "elite" },
  { id: "furia", region: "SAM", stature: "elite" },
  { id: "faze-clan", region: "SAM", stature: "elite" },
  { id: "ninjas-in-pyjamas", region: "EU", stature: "contender" },
  { id: "wildcard", region: "OCE", stature: "elite" },
];
