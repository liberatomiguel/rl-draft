/**
 * Cosmetics catalog (v2.0 · rc.20: the FINAL Season 1 set) — titles, badges
 * and profile banners.
 *
 * HAND-MAINTAINED, like achievements.json. Names and descriptions live in the
 * copy dictionaries (`COSMETICS.items[id]`, EN + PT) so this file stays
 * language-free. Reference for Miguel: `docs/COSMETICS-CATALOG.md` (generated)
 * and the source document `data-sources/badges/cosmeticos-atualizado.md`.
 *
 * `source` is both the "how to get it" line AND the derivation rule used by
 * `src/engine/cosmetics.ts` — ownership is computed from the profile, never
 * hand-written into a save. Ids are a compatibility surface (saved `equipped`
 * choices reference them): never rename once v2.0 ships, only add. (rc.20
 * replaced every provisional title / banner id — nothing outside staging ever
 * saved them.)
 *
 * BADGES are Miguel's "Gema & Moldura" art: one static SVG per badge in
 * `public/badges/<art>.svg`, exported from the design file in
 * `data-sources/badges/` by `npm run build:badges`. The approved catalog's id
 * IS its art key (and the SVG's file name). Rarity follows the design file's
 * six-step ladder (common → exclusive → legend). rc.20 follows the revised design file:
 * Season Elite covers #4–10 (4th / 5th place badges are gone), Crowned World
 * Champion is the FIRST Worlds title (the original World Champion art is
 * retired), Early Supporter joins the manual grants. rc.51 (Miguel's review of
 * 11/11): every badge re-exported from the revised file, On Target is 50
 * missions, Hypernova (120 stars) and Creator join, the Staff badge has its art
 * and the Staff TITLE is gone; Rocketeer moves to Grand Champion; 16 new titles
 * and banners (challenges, Classic feats, Road to Worlds).
 *
 * BANNERS (rc.21) are Miguel's art too: `public/banners/<art>.svg` from the
 * design file in `data-sources/banners/` (`npm run build:banners`), served in
 * production as WebP (build-images) — the SVGs carry filters that must never
 * run in the browser. The card adds the tier effects in CSS (holo sweep on
 * epic / legendary, a glow on the profile hero), transform only.
 *
 * TITLES (rc.20, the official list): CSS only, no assets. The tier
 * decides the treatment (DESIGN-DECISIONS #131): common = plain grey text /
 * a quiet dark banner; uncommon = a weak colour; rare = a strong colour with a
 * light glow; epic = gradients, glow and a holo sweep; legendary = white gold
 * with glow, holo and pointer tilt (titles) / layered colour with a sheen
 * (banners). Every loop is transform / opacity only.
 *
 * Counting rules (the source document, §"Regras gerais"):
 *  · Season 1 rewards count from the Season 1 reset on: the "since Season 1"
 *    sources subtract the pre-season snapshot. Badges keep their lifetime
 *    counters (their rules were approved before and do not change).
 *  · The rank track (`season-rank`) hands an item out the first time the rank
 *    is reached in the season, lower ranks included; kept forever once owned.
 *  · Pre-season board rewards are ONE band per player (non-cumulative); the
 *    pre-season PEAK-RANK rewards are cumulative (Gold peak = Bronze + Silver
 *    + Gold), as the design file's "pico ≥" rule says.
 *  · Manual grants carry a RESERVED colour each (cobalt, raspberry, emerald,
 *    baby blue) — no other title uses them.
 *
 * RARITY = HOW FEW PLAYERS HAVE IT (rc.27, DESIGN-DECISIONS #447), measured on
 * the accounts with 10+ runs (quiz items: on the accounts that play the quiz):
 * under 8 % epic, 8 to 20 % rare, 20 to 50 % uncommon. LEGENDARY is only for the
 * very hard (#448): about 2 % or fewer AND a feat of skill or of 1,000 wins, never
 * just turning up; plus the top rank and the podium.
 * Items that share a requirement share a rarity.
 *
 * `exclusive: true` items (pre-season legacy, manual grants) are hidden until
 * owned, independent of the Exclusive rarity reserved for manual grants.
 */

export type CosmeticKind = "title" | "badge" | "banner";
export type CosmeticTier = "common" | "uncommon" | "rare" | "epic" | "exclusive" | "legend";

/** Manual grant ids (the cloud `profile_grants.grant_id` column). */
export type GrantId = "early-supporter" | "supporter" | "contributor" | "pro" | "50-50-staff" | "creator" | "insomniac";

/**
 * v2.0.17: the Verified seal's grant id (`profile_grants.grant_id = 'verified'`).
 * It is NOT a cosmetic: nothing to equip, hide or earn. The seal is drawn by the
 * name wherever the account's grants carry it (profile hero, leaderboard rows,
 * the profile peek). The same string marks its unlock pop-up in the queue and in
 * `cosmetics.announced`, so the pop-up plays once per account.
 */
export const VERIFIED_GRANT = "verified";

export function isVerified(grants: readonly string[] | null | undefined): boolean {
  return !!grants && grants.includes(VERIFIED_GRANT);
}

export type CosmeticSource =
  | { type: "legacy-participation" }
  /** Peak pre-season rank ≥ `rankId` (cumulative). `exact`: only that rank. */
  | { type: "legacy-rank"; rankId: string; exact?: true }
  /** Final pre-season board place within [minPosition, maxPosition]. */
  | { type: "legacy-position"; minPosition: number; maxPosition: number }
  | { type: "grant"; grantId: GrantId }
  /** Peak rank ≥ `rankId` during season `seasonId` (lower ranks included). */
  | { type: "season-rank"; seasonId: number; rankId: string }
  | { type: "login-streak"; days: number }
  /** A dated gift (v2.3.16): a login counted on any UTC day from `from` to `to`
   *  (`YYYY-MM-DD`, inclusive). Kept forever once earned. */
  | { type: "login-window"; eventId: string; from: string; to: string }
  | { type: "challenge-stars"; stars: number }
  | { type: "quiz-solved"; count: number }
  | { type: "missions-completed"; count: number }
  /** rc.4: tournament runs WON (badges: every difficulty and mode, lifetime). */
  | { type: "runs-won"; count: number }
  /** rc.20: runs WON since the Season 1 reset (titles / banners). */
  | { type: "runs-won-since-s1"; count: number }
  /** rc.20: runs FINISHED (any result) since the Season 1 reset. */
  | { type: "runs-finished-since-s1"; count: number }
  /** rc.20: consecutive Legacy-difficulty runs won (best streak). */
  | { type: "legacy-streak"; count: number }
  /** rc.20: different special cards collected since the Season 1 reset. */
  | { type: "specials-owned"; count: number }
  /** rc.20: all three stars on one specific challenge. */
  | { type: "challenge-perfect"; challengeId: string }
  /** v2.0 (career R32): a permanent career achievement id. */
  | { type: "career-mark"; markId: string }
  /** rc.51: a permanent fact a finished Classic run left on the profile
   *  (`src/engine/runMarks.ts`; stored with the career marks, `run-` prefix).
   *  v2.2: the share kit's marks ride the same list (`share-` prefix). */
  | { type: "run-mark"; markId: string }
  /** rc.51: every one of these run marks (Trade Minister: the five region locks). */
  | { type: "run-marks-all"; markIds: string[] }
  /** rc.4: World Championships won on the Road to Worlds, across every save. */
  | { type: "career-worlds"; count: number }
  /**
   * rc.4 (Dynasty): within ONE season — peak rank ≥ `rankId`, `careerWorlds`
   * Worlds won on the Road to Worlds and `legacyTitles` Legacy runs won. Any
   * order; kept forever once earned.
   */
  | { type: "season-feat"; rankId: string; careerWorlds: number; legacyTitles: number };

export interface BadgeStyle {
  /** File name (no extension) in `public/badges/`. */
  art: string;
  /** User-supplied artwork is pending; render a text fallback until built. */
  pendingArt?: true;
}

/** One to three stops: the text colour (one colour = flat; more = gradient). */
export type Stops = [string] | [string, string] | [string, string, string];

export interface TitleStyle {
  colors: Stops;
  /** Glow colour (rare+); defaults to the first stop. */
  glow?: string;
  /** rc.52: an epic title drawn with a quieter rim and glow (the epics earned
   *  by playing sit below the Grand Champion red and the grants). */
  soft?: true;
  /** v2.3.16: a holiday chip: snow cap, holly sprig and snowflake. */
  festive?: true;
}

export interface BannerStyle {
  /** File name (no extension) in `public/banners/` — Miguel's art, exported by
   *  `npm run build:banners`; production serves the WebP from build-images. */
  art: string;
  /** Glow colour (the profile hero, epic+): the design file's first frame colour. */
  glow: string;
  /** The design file's frame materials [a, b, highlight] — drawn as a CSS ring. */
  frame: [string, string, string];
}

interface Base {
  id: string;
  tier: CosmeticTier;
  /** Locker order within a kind (higher first). */
  priority: number;
  source: CosmeticSource;
  /** Cannot be earned any more — hidden from players who do not own it. */
  exclusive?: true;
}

export type CosmeticDef =
  | (Base & { kind: "title"; style: TitleStyle })
  | (Base & { kind: "badge"; style: BadgeStyle })
  | (Base & { kind: "banner"; style: BannerStyle });

/** Legendary titles: white pulled text with white-gold and light-pink details. */
export const WHITE_GOLD: Stops = ["#ffffff", "#fff4d6", "#ffe6f3"];

/** Gold titles (the pre-season podium, the Road to Worlds World Champion). */
const GOLD: Stops = ["#ffeb5c", "#fff3a0"];
const GOLD_GLOW = "#ffa300";

/** Reserved manual-grant colours; Staff's requested white is the exception. */
/** Insomniac (v2.0.13) has none: it is drawn as a Legendary title (white gold). */
export type ColouredGrantId = Exclude<GrantId, "insomniac">;
export const GRANT_COLORS: Record<ColouredGrantId, { colors: Stops; glow: string }> = {
  "early-supporter": { colors: ["#ff9ec0", "#ffd1e1"], glow: "#ff4d8d" }, // rose, a tone off the supporter's
  supporter: { colors: ["#e8356d", "#ff7aa2"], glow: "#e8356d" }, // raspberry
  contributor: { colors: ["#19d290", "#7ef0c0"], glow: "#00d1d1" }, // emerald / teal
  "50-50-staff": { colors: ["#ffffff"], glow: "#ffffff" },
  pro: { colors: ["#aef7ff", "#e0fbff"], glow: "#43afff" }, // ice / sky
  creator: { colors: ["#e23cff", "#f6b3ff"], glow: "#b312e6" }, // orchid magenta (rc.52: off the hot pink of rc.51, clear of the two supporter roses)
};

type BadgeDef = Extract<CosmeticDef, { kind: "badge" }>;
type TitleDef = Extract<CosmeticDef, { kind: "title" }>;
type BannerDef = Extract<CosmeticDef, { kind: "banner" }>;

/** A badge whose id is its art key (the approved catalog). */
const badge = (id: string, tier: CosmeticTier, priority: number, source: CosmeticSource, exclusive?: true): BadgeDef => ({
  id,
  kind: "badge",
  tier,
  priority,
  source,
  ...(exclusive ? { exclusive } : {}),
  style: { art: id },
});

/** v2.3.16: the same title dressed for the holidays (`TitleStyle.festive`). */
const festive = (t: TitleDef): TitleDef => ({ ...t, style: { ...t.style, festive: true } });

/** rc.52: the same title with the quieter epic treatment (`TitleStyle.soft`). */
const soft = (t: TitleDef): TitleDef => ({ ...t, style: { ...t.style, soft: true } });

const title = (id: string, tier: CosmeticTier, priority: number, source: CosmeticSource, colors: Stops, exclusive?: true, glow?: string): TitleDef => ({
  id,
  kind: "title",
  tier,
  priority,
  source,
  ...(exclusive ? { exclusive } : {}),
  style: glow ? { colors, glow } : { colors },
});

const banner = (
  id: string,
  tier: CosmeticTier,
  priority: number,
  source: CosmeticSource,
  style: BannerStyle,
  exclusive?: true,
): BannerDef => ({
  id,
  kind: "banner",
  tier,
  priority,
  source,
  ...(exclusive ? { exclusive } : {}),
  style,
});

const XMAS_2026: CosmeticSource = { type: "login-window", eventId: "xmas-2026", from: "2026-12-24", to: "2026-12-26" };

/** Pre-season peak rank → badge id + rarity (design file, "Pico de rank"). */
const PRESEASON_RANK_BADGES: [rankId: string, id: string, tier: CosmeticTier][] = [
  ["bronze", "pre-season-bronze", "common"],
  ["silver", "pre-season-silver", "common"],
  ["gold", "pre-season-gold", "uncommon"],
  ["platinum", "pre-season-platinum", "uncommon"],
  ["diamond", "pre-season-diamond", "rare"],
  ["champion", "pre-season-champion", "rare"],
  ["grand-champion", "pre-season-grand-champion", "epic"],
  ["supersonic-legend", "pre-season-supersonic", "legend"],
];

/** Pre-season peak rank → title colour (the source document: grey, grey, weak
 *  yellow, weak light blue, blue, purple, pure red, white gold). */
/** rc.38 (Miguel): Bronze through Champion grey; Grand Champion red (epic),
 *  SSL white gold. Title rarity and colour are independent. */
const PRESEASON_RANK_TITLES: [rankId: string, id: string, tier: CosmeticTier, colors: Stops][] = [
  ["bronze", "legacy-title-ps-bronze", "common", ["#a3adbd"]],
  ["silver", "legacy-title-ps-silver", "common", ["#a3adbd"]],
  ["gold", "legacy-title-ps-gold", "uncommon", ["#a3adbd"]],
  ["platinum", "legacy-title-ps-platinum", "uncommon", ["#a3adbd"]],
  ["diamond", "legacy-title-ps-diamond", "rare", ["#a3adbd"]],
  ["champion", "legacy-title-ps-champion", "rare", ["#a3adbd"]],
  ["grand-champion", "legacy-title-ps-grand-champion", "epic", ["#ff1f1f", "#ff6b6b"]],
  ["supersonic-legend", "legacy-title-ps-supersonic-legend", "legend", WHITE_GOLD],
];

/** Pre-season final board place → badge (non-cumulative bands, rc.20 bands). */
const PRESEASON_BOARD_BADGES: [id: string, tier: CosmeticTier, min: number, max: number][] = [
  ["season-champion-ps", "legend", 1, 1],
  ["season-runner-up-ps", "legend", 2, 2],
  ["season-third-place-ps", "legend", 3, 3],
  ["season-elite-ps", "epic", 4, 10],
  ["season-finalist-ps", "epic", 11, 50],
];

/** Pre-season final board place → title (same bands; solid / gradient / white gold). */
const PRESEASON_BOARD_TITLES: [id: string, tier: CosmeticTier, min: number, max: number, colors: Stops, glow?: string][] = [
  ["legacy-title-ps-board-champion", "legend", 1, 1, WHITE_GOLD],
  ["legacy-title-ps-board-2", "legend", 2, 2, GOLD, GOLD_GLOW],
  ["legacy-title-ps-board-3", "legend", 3, 3, GOLD, GOLD_GLOW],
  ["legacy-title-ps-board-elite", "epic", 4, 10, GOLD, GOLD_GLOW],
  ["legacy-title-ps-board-finalist", "epic", 11, 50, ["#20a93e", "#7be38f"], "#20a93e"],
];

/** The approved badge catalog (design file rev. 2026-10-21: 36 entries). */
const BADGES: CosmeticDef[] = [
  // --- Login streak -------------------------------------------------------------
  badge("spark", "rare", 22, { type: "login-streak", days: 7 }),
  badge("wildfire", "epic", 52, { type: "login-streak", days: 30 }),
  // --- Challenge stars ----------------------------------------------------------
  badge("rising-star", "uncommon", 23, { type: "challenge-stars", stars: 25 }),
  badge("constellation", "rare", 43, { type: "challenge-stars", stars: 50 }),
  badge("supernova", "epic", 63, { type: "challenge-stars", stars: 90 }),
  badge("hypernova", "epic", 83, { type: "challenge-stars", stars: 120 }),
  // --- Runs won (lifetime) ------------------------------------------------------
  badge("veteran-drafter-1", "rare", 24, { type: "runs-won", count: 50 }),
  badge("veteran-drafter-2", "epic", 44, { type: "runs-won", count: 250 }),
  badge("veteran-drafter-3", "epic", 64, { type: "runs-won", count: 500 }),
  badge("veteran-drafter-4", "legend", 84, { type: "runs-won", count: 1000 }),
  // --- Daily quiz (days solved) -------------------------------------------------
  badge("scholar-1", "rare", 25, { type: "quiz-solved", count: 10 }),
  badge("scholar-2", "epic", 45, { type: "quiz-solved", count: 25 }),
  badge("scholar-3", "epic", 65, { type: "quiz-solved", count: 50 }),
  // --- Missions -----------------------------------------------------------------
  badge("on-target", "epic", 46, { type: "missions-completed", count: 50 }),
  // --- Pre-season participation -------------------------------------------------
  badge("first-chapter", "rare", 47, { type: "legacy-participation" }, true),
  // --- Pre-season board (final place) -------------------------------------------
  ...PRESEASON_BOARD_BADGES.map(([id, tier, min, max], i) =>
    badge(id, tier, 99 - i, { type: "legacy-position", minPosition: min, maxPosition: max }, true),
  ),
  // --- Pre-season peak rank (cumulative) ----------------------------------------
  ...PRESEASON_RANK_BADGES.map(([rankId, id, tier], i) => badge(id, tier, 30 + i * 4, { type: "legacy-rank", rankId }, true)),
  // --- Road to Worlds -----------------------------------------------------------
  badge("road-warrior", "rare", 48, { type: "career-mark", markId: "car-four-seasons" }),
  badge("world-champion-crowned", "epic", 69, { type: "career-worlds", count: 1 }),
  badge("dynasty", "legend", 100, { type: "season-feat", rankId: "supersonic-legend", careerWorlds: 3, legacyTitles: 25 }),
  // --- Manual grants ------------------------------------------------------------
  badge("creator", "exclusive", 75, { type: "grant", grantId: "creator" }, true),
  badge("50-50-staff", "exclusive", 74, { type: "grant", grantId: "50-50-staff" }, true),
  badge("early-supporter", "exclusive", 73, { type: "grant", grantId: "early-supporter" }, true),
  badge("supporter", "exclusive", 72, { type: "grant", grantId: "supporter" }, true),
  badge("contributor", "exclusive", 71, { type: "grant", grantId: "contributor" }, true),
  badge("verified-pro", "exclusive", 70, { type: "grant", grantId: "pro" }, true),
];

const GREY: Stops = ["#a3adbd"];

/** rc.51 (Trade Minister): one mark per playable region lock a Classic run was won on. */
export const TRADE_MINISTER_REGIONS = ["NA", "EU", "SAM", "MENA", "OCE"] as const;
export const runLockMark = (region: string): string => `run-lock-${region.toLowerCase()}`;
const TRADE_MINISTER_MARKS = TRADE_MINISTER_REGIONS.map(runLockMark);

/** Login calendar (30 days; the XP-only days live in `LOGIN_STREAK`). */
const LOGIN: CosmeticDef[] = [
  title("login-title-the-regular", "common", 10, { type: "login-streak", days: 3 }, GREY),
  banner("login-banner-kickoff", "uncommon", 10, { type: "login-streak", days: 5 }, { art: "kickoff", glow: "#5fd6c4", frame: ["#5fd6c4", "#5fd6c4", "#d9fff7"] }),
  title("login-title-locked-in", "rare", 11, { type: "login-streak", days: 10 }, ["#a3adbd"]),
  banner("login-banner-after-hours", "epic", 11, { type: "login-streak", days: 14 }, { art: "after-hours", glow: "#46c8e8", frame: ["#46c8e8", "#ffb454", "#d8f6ff"] }),
  banner("login-banner-solar-flare", "epic", 12, { type: "login-streak", days: 21 }, { art: "solar-flare", glow: "#ff5a2a", frame: ["#ff5a2a", "#ff2e7e", "#ffd9a8"] }),
  soft(title("login-title-on-fire", "epic", 12, { type: "login-streak", days: 21 }, ["#ff7a2f", "#ffb347", "#ffe3a0"])),
  soft(title("login-title-cant-stop", "epic", 13, { type: "login-streak", days: 25 }, ["#3ee0ff", "#5b9dff", "#c7dcff"])),
  banner("login-banner-wildfire", "epic", 14, { type: "login-streak", days: 30 }, { art: "wildfire", glow: "#ff3a1a", frame: ["#ff3a1a", "#ffb020", "#fff0c0"] }),
  soft(title("login-title-daily-driver", "epic", 14, { type: "login-streak", days: 30 }, ["#ff5f6d", "#ffc371", "#fff0a8"])),
  // Christmas 2026 (v2.3.16): a gift for logging in from 24 to 26 December.
  festive(title("xmas-title-north-pole-mvp", "epic", 15, XMAS_2026, ["#ff5263", "#fff3d0", "#3ee88a"], true, "#ff3347")),
  banner("xmas-banner-snow-day", "epic", 15, XMAS_2026, { art: "snow-day", glow: "#ff3347", frame: ["#ff3347", "#1fd172", "#fff3d0"] }, true),
];

/** Season 1 rank track (first time a rank is reached; lower ranks included). */
const S1 = 1;
const RANK_TRACK: CosmeticDef[] = [
  banner("rank-banner-circuit", "common", 20, { type: "season-rank", seasonId: S1, rankId: "bronze" }, { art: "circuit", glow: "#2f7f93", frame: ["#2f7f93", "#2f7f93", "#9fdbe6"] }),
  title("rank-title-challenger", "common", 20, { type: "season-rank", seasonId: S1, rankId: "silver" }, ["#a3adbd"]),
  banner("rank-banner-neon-grid", "uncommon", 21, { type: "season-rank", seasonId: S1, rankId: "gold" }, { art: "neon-grid", glow: "#dcae52", frame: ["#dcae52", "#7a5cf0", "#fff1cc"] }),
  title("rank-title-playmaker", "uncommon", 21, { type: "season-rank", seasonId: S1, rankId: "gold" }, ["#a3adbd"]),
  banner("rank-banner-slipstream", "rare", 22, { type: "season-rank", seasonId: S1, rankId: "platinum" }, { art: "slipstream", glow: "#2f7bff", frame: ["#2f7bff", "#36e3ff", "#e6f3ff"] }),
  title("rank-title-unstoppable", "rare", 22, { type: "season-rank", seasonId: S1, rankId: "diamond" }, ["#a3adbd"]),
  banner("rank-banner-singularity", "epic", 23, { type: "season-rank", seasonId: S1, rankId: "champion" }, { art: "singularity", glow: "#8a5cff", frame: ["#8a5cff", "#ff4fd8", "#9ff4ff"] }),
  banner("rank-banner-overdrive", "epic", 24, { type: "season-rank", seasonId: S1, rankId: "grand-champion" }, { art: "overdrive", glow: "#ff2a4a", frame: ["#ff2a4a", "#ff9a2a", "#ffe08a"] }),
  soft(title("rank-title-rocketeer", "epic", 24, { type: "season-rank", seasonId: S1, rankId: "grand-champion" }, ["#ff5f6d", "#ffc371", "#c9a8ff"])),
  banner("rank-banner-cosmic-ascension", "legend", 25, { type: "season-rank", seasonId: S1, rankId: "supersonic-legend" }, { art: "cosmic-ascension", glow: "#8fe9ff", frame: ["#8fe9ff", "#ffb3ec", "#fff3cf"] }),
  title("rank-title-rocket-demigod", "legend", 25, { type: "season-rank", seasonId: S1, rankId: "supersonic-legend" }, WHITE_GOLD),
];

/** Play milestones (counted from the Season 1 reset on). */
const PLAY: CosmeticDef[] = [
  title("runs-title-rookie", "common", 30, { type: "runs-won-since-s1", count: 1 }, GREY),
  banner("runs-banner-blueprint", "common", 30, { type: "runs-finished-since-s1", count: 10 }, { art: "blueprint", glow: "#7fd0ff", frame: ["#7fd0ff", "#7fd0ff", "#e6f8ff"] }),
  banner("runs-banner-victory-lane", "rare", 31, { type: "runs-won-since-s1", count: 25 }, { art: "victory-lane", glow: "#22e6a8", frame: ["#22e6a8", "#1aa7b8", "#eafff6"] }),
  soft(title("runs-title-draft-veteran", "epic", 32, { type: "runs-won-since-s1", count: 100 }, ["#d9a45b", "#f3d19a", "#fff1d6"])),
  title("streak-title-on-a-roll", "legend", 33, { type: "legacy-streak", count: 3 }, WHITE_GOLD),
  banner("streak-banner-heatwave", "legend", 34, { type: "legacy-streak", count: 5 }, { art: "heatwave", glow: "#ff4fa3", frame: ["#ff4fa3", "#ffc24a", "#fff1d0"] }),
  title("specials-title-card-hunter", "common", 35, { type: "specials-owned", count: 1 }, GREY),
  banner("specials-banner-the-vault", "rare", 36, { type: "specials-owned", count: 10 }, { art: "the-vault", glow: "#4f7fd6", frame: ["#4f7fd6", "#e0b050", "#eaf2ff"] }),
  banner("missions-banner-target-practice", "rare", 37, { type: "missions-completed", count: 25 }, { art: "target-practice", glow: "#c8d2de", frame: ["#3a3f4a", "#c8d2de", "#ffffff"] }),
  title("quiz-title-rl-nerd", "rare", 38, { type: "quiz-solved", count: 10 }, ["#a3adbd"]),
  banner("quiz-banner-playbook", "epic", 39, { type: "quiz-solved", count: 50 }, { art: "playbook", glow: "#4fd3ee", frame: ["#4fd3ee", "#2a6fb0", "#e6fbff"] }),
  title("career-title-rtw-champion", "epic", 40, { type: "career-worlds", count: 1 }, GOLD, undefined, GOLD_GLOW),
  // --- rc.51: Classic feats (run marks, `src/engine/runMarks.ts`) -----------------
  soft(title("run-title-technician", "epic", 41, { type: "run-mark", markId: "run-one-flag" }, ["#7ddc9a", "#c4f5b8", "#f2ffe0"])),
  banner("run-banner-clean-sweep", "rare", 42, { type: "run-mark", markId: "run-clean-sweep" }, { art: "clean-sweep", glow: "#bfe9ff", frame: ["#bfe9ff", "#6f8fb8", "#ffffff"] }),
  title("run-title-trade-minister", "rare", 43, { type: "run-marks-all", markIds: TRADE_MINISTER_MARKS }, GREY),
  // v2.2 share kit: the first post that leaves the game (`share-first`, lib/share/shareMarks).
  title("share-title-ambassador", "uncommon", 58, { type: "run-mark", markId: "share-first" }, ["#a3adbd"]),
];

/** rc.51: Road to Worlds milestones (permanent marks mirrored on the profile). */
const CAREER: CosmeticDef[] = [
  title("career-title-roster-architect", "common", 44, { type: "career-mark", markId: "car-first-qualifier" }, GREY),
  banner("career-banner-regional-laurels", "rare", 45, { type: "career-mark", markId: "car-first-regional" }, { art: "regional-laurels", glow: "#d8c25a", frame: ["#d8c25a", "#5fa86a", "#fbf6d0"] }),
  banner("career-banner-passport-stamped", "rare", 46, { type: "career-mark", markId: "car-major-berth" }, { art: "passport-stamped", glow: "#ff6f5e", frame: ["#ff6f5e", "#62bcff", "#fff0e0"] }),
  banner("career-banner-major-statement", "rare", 47, { type: "career-mark", markId: "car-first-major" }, { art: "major-statement", glow: "#ff4f9a", frame: ["#ff4f9a", "#7a5cff", "#ffe6f2"] }),
  soft(title("career-title-day-one", "epic", 48, { type: "career-mark", markId: "car-day-one" }, ["#8a5cff", "#c58bff", "#e9d5ff"])),
  banner("career-banner-regional-dynasty", "epic", 49, { type: "career-mark", markId: "car-regional-dynasty" }, { art: "regional-dynasty", glow: "#9a5cff", frame: ["#9a5cff", "#ffc24a", "#fff0c8"] }),
];

/** The fixed challenges with exclusive cosmetics (three stars each; rc.51 adds
 *  Topple the Titans, Perfect Storm, European Crown, Draft Masterclass and World Tour). */
const CHALLENGES: CosmeticDef[] = [
  title("challenge-title-homegrown", "rare", 50, { type: "challenge-perfect", challengeId: "ch-homegrown" }, ["#a3adbd"]),
  banner("challenge-banner-golden-era", "rare", 50, { type: "challenge-perfect", challengeId: "ch-time-capsule" }, { art: "golden-era", glow: "#e8b25a", frame: ["#e8b25a", "#9a5a1e", "#fff0cc"] }),
  banner("challenge-banner-back-to-basics", "rare", 51, { type: "challenge-perfect", challengeId: "ch-pure-talent" }, { art: "back-to-basics", glow: "#2f7bff", frame: ["#2f7bff", "#ff8a2a", "#fff1e0"] }),
  title("challenge-title-pure-talent", "rare", 51, { type: "challenge-perfect", challengeId: "ch-pure-talent" }, ["#a3adbd"]),
  title("challenge-title-crown-taker", "rare", 52, { type: "challenge-perfect", challengeId: "ch-gauntlet-eu-crown" }, ["#a3adbd", "#a3adbd", "#6cb8ff"]),
  soft(title("challenge-title-titanbreaker", "epic", 53, { type: "challenge-perfect", challengeId: "ch-topple-the-titans" }, ["#c8ff3a", "#1fd8c0", "#f6ffd6"])),
  banner("challenge-banner-against-all-odds", "epic", 53, { type: "challenge-perfect", challengeId: "ch-topple-the-titans" }, { art: "against-all-odds", glow: "#c8ff3a", frame: ["#c8ff3a", "#1fd8c0", "#f6ffd6"] }),
  banner("challenge-banner-eye-of-the-storm", "epic", 54, { type: "challenge-perfect", challengeId: "ch-perfect-storm" }, { art: "eye-of-the-storm", glow: "#7fa8e0", frame: ["#7fa8e0", "#b48cff", "#ffe2b0"] }),
  banner("challenge-banner-masterclass", "epic", 55, { type: "challenge-perfect", challengeId: "ch-lab-masterclass" }, { art: "masterclass", glow: "#f0a878", frame: ["#f0a878", "#3fb8c8", "#fff2e4"] }),
  soft(title("challenge-title-globetrotter", "epic", 56, { type: "challenge-perfect", challengeId: "ch-gauntlet-world-tour" }, ["#5fd6ff", "#8fe9ff", "#ffb3ec"])),
  banner("challenge-banner-world-class", "epic", 57, { type: "challenge-perfect", challengeId: "ch-gauntlet-world-tour" }, { art: "world-class", glow: "#8fe9ff", frame: ["#8fe9ff", "#ffb3ec", "#fff3cf"] }),
];

/** Pre-season rewards (handed out at the Season 1 turnover; exclusive). */
const LEGACY: CosmeticDef[] = [
  title("legacy-title-first-chapter", "rare", 60, { type: "legacy-participation" }, ["#a3adbd"], true),
  ...PRESEASON_BOARD_TITLES.map(([id, tier, min, max, colors, glow], i) =>
    title(id, tier, 99 - i, { type: "legacy-position", minPosition: min, maxPosition: max }, colors, true, glow),
  ),
  ...PRESEASON_RANK_TITLES.map(([rankId, id, tier, colors], i) => title(id, tier, 70 + i, { type: "legacy-rank", rankId }, colors, true)),
];

/** Manual grants (reserved colours). */
const grantTitle = (id: string, priority: number, grantId: ColouredGrantId): TitleDef =>
  title(id, "exclusive", priority, { type: "grant", grantId }, GRANT_COLORS[grantId].colors, true, GRANT_COLORS[grantId].glow);
const GRANTS: CosmeticDef[] = [
  grantTitle("grant-title-creator", 85, "creator"),
  grantTitle("grant-title-early-supporter", 83, "early-supporter"),
  grantTitle("grant-title-supporter", 82, "supporter"),
  grantTitle("grant-title-contributor", 81, "contributor"),
  grantTitle("grant-title-pro", 80, "pro"),
  // v2.0.13 (Miguel): a one-of-a-kind LEGENDARY title for the first player to reach
  // Supersonic Legend in Season 1 (Arc, 14/11/2026). Granted by hand, hidden until
  // owned, drawn like the other Legendary titles; it outranks every other grant.
  title("grant-title-insomniac", "legend", 86, { type: "grant", grantId: "insomniac" }, WHITE_GOLD, true),
];

export const COSMETICS: CosmeticDef[] = [...BADGES, ...LOGIN, ...RANK_TRACK, ...PLAY, ...CAREER, ...CHALLENGES, ...LEGACY, ...GRANTS];

export const cosmeticById: ReadonlyMap<string, CosmeticDef> = new Map(COSMETICS.map((c) => [c.id, c]));

/** Pre-season leaderboard tiers by final position (highest first) — the recap's
 *  wording for a place, independent of which reward the band grants. */
export const LEGACY_POSITION_TIERS = [
  { id: "champion", maxPosition: 1 },
  { id: "runner-up", maxPosition: 2 },
  { id: "third", maxPosition: 3 },
  { id: "elite", maxPosition: 10 },
  { id: "finalist", maxPosition: 50 },
] as const;
