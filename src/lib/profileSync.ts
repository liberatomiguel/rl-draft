/**
 * Profile sync — pure merge logic (v1.4).
 *
 * The hard rule (DESIGN-DECISIONS #55.7): a guest with local progress who signs
 * in MUST NOT lose anything. `mergeProfiles` guarantees the result is >= BOTH
 * inputs in every dimension:
 *   - monotonic counters (xp, wins, lifetime totals, peak overalls) → MAX
 *   - collections (specials, achievements, challenges, national teams found)
 *     → UNION, earliest date
 *   - dailyResults → per-date best (higher xp)
 *   - runHistory → union by runId, newest first, capped
 *   - onboarding flags → OR (seen if either saw it)
 *   - setup memory → prefer `local` (the device the player is on)
 *
 * This module is PURE (no network, no React) so it's unit-tested in isolation.
 * The Supabase/auth wiring that calls it lives in `lib/supabase.ts` + UI.
 */

import { HISTORY_LIMIT } from "@/config/balance";
import { cosmeticFacts, EMPTY_COSMETICS, mergeCosmetics, refreshOwned } from "@/engine/cosmetics";
import { EMPTY_LOGIN, EMPTY_MISSIONS, mergeLogin, mergeMissions } from "@/engine/missions";
import { EMPTY_QUIZ, mergeQuiz } from "@/engine/quizState";
import { mergeFrontiers } from "@/engine/career/rewardFrontier";
import {
  mergeRating,
  mergeRegionTitles,
  mergeSeasonState,
  mergeSnapshots,
  normalizeToSeason,
} from "@/engine/season";
import { mergeGarage } from "@/engine/onlineGarage";
import type { DailyResult, ProfileState } from "@/store/profileStore";
import { mergeBooks } from "@/engine/sagas/book";

/** The durable, sync-worthy slice of the profile (no action methods). */
export type DurableProfile = Pick<
  ProfileState,
  | "xp"
  | "mmr"
  | "legacyUnlocked"
  | "runsCompleted"
  | "wins"
  | "playoffAppearances"
  | "podiums"
  | "swissWinsTotal"
  | "gamesWon"
  | "goalsScored"
  | "unlockedSpecials"
  | "nationalDiscovered"
  | "achievements"
  | "runHistory"
  | "dailyResults"
  | "challengesCompleted"
  | "challengeStars"
  | "careerMarks"
  | "careerWorldsWon"
  | "careerFrontier"
  | "careerBook"
  | "resetAt"
  | "regionTitles"
  | "tours"
  | "legacyStreak"
  | "records"
  | "settings"
  | "flags"
  | "season"
  | "lifetime"
  | "legacy"
  | "grants"
  | "cosmetics"
  | "garage"
  | "missions"
  | "login"
  | "events"
  | "quiz"
>;

const DURABLE_KEYS: (keyof DurableProfile)[] = [
  "xp",
  "mmr",
  "legacyUnlocked",
  "runsCompleted",
  "wins",
  "playoffAppearances",
  "podiums",
  "swissWinsTotal",
  "gamesWon",
  "goalsScored",
  "unlockedSpecials",
  "nationalDiscovered",
  "achievements",
  "runHistory",
  "dailyResults",
  "challengesCompleted",
  "challengeStars",
  "careerMarks",
  "careerWorldsWon",
  "careerFrontier",
  "careerBook",
  "resetAt",
  "regionTitles",
  "tours",
  "legacyStreak",
  "records",
  "settings",
  "flags",
  "season",
  "lifetime",
  "legacy",
  "grants",
  "cosmetics",
  "garage",
  "missions",
  "login",
  "events",
  "quiz",
];

/** Guided-tour markers (tour id -> season seen in): the latest season per tour. */
function mergeTours(
  a: Record<string, number> | undefined,
  b: Record<string, number> | undefined,
): Record<string, number> {
  const out: Record<string, number> = { ...(a ?? {}) };
  for (const [id, season] of Object.entries(b ?? {})) {
    if (typeof season === "number") out[id] = Math.max(out[id] ?? 0, season);
  }
  return out;
}

/** Extract the durable slice from a full ProfileState (drops the action fns). */
export function toDurable(p: ProfileState): DurableProfile {
  const out = {} as DurableProfile;
  for (const k of DURABLE_KEYS) (out as Record<string, unknown>)[k] = p[k];
  // v2.0.8: everything a device owns has had its unlock pop-up queued there
  // (live, by a sync's arrival pass, or by the 2.0.0 catch-up pass), so the
  // durable form says so. The list reaches the cloud with the next push, the
  // merge takes the union, and a new browser does not replay the pop-ups. A
  // grant added in the cloud is in no list yet, so it is still announced once.
  const c = out.cosmetics;
  if (c && p.flags?.unlocksCaughtUp) {
    out.cosmetics = { ...c, announced: [...new Set([...(c.announced ?? []), ...Object.keys(c.owned ?? {})])].sort() };
  }
  return out;
}

/** Union two `id → ISO date` maps, keeping the EARLIEST date (first unlock). */
function mergeDateMap(
  a: Record<string, string>,
  b: Record<string, string>,
): Record<string, string> {
  const out: Record<string, string> = { ...a };
  for (const [id, date] of Object.entries(b)) {
    out[id] = out[id] ? (out[id] < date ? out[id] : date) : date;
  }
  return out;
}

/** Challenge stars: bitwise OR per challenge (a star earned anywhere is earned). */
function mergeStarMasks(a: Record<string, number>, b: Record<string, number>): Record<string, number> {
  const out: Record<string, number> = { ...a };
  for (const [id, m] of Object.entries(b)) out[id] = (out[id] ?? 0) | (m ?? 0);
  return out;
}

/** Special Hunt counters: MAX per event card (monotonic). */
function mergeEventRuns(
  a: Record<string, { runs: number }>,
  b: Record<string, { runs: number }>,
): Record<string, { runs: number }> {
  const out: Record<string, { runs: number }> = { ...a };
  for (const [id, v] of Object.entries(b)) out[id] = { runs: Math.max(out[id]?.runs ?? 0, v?.runs ?? 0) };
  return out;
}

function maxRecord<K extends string>(
  a: Record<K, number>,
  b: Record<K, number>,
): Record<K, number> {
  const out = { ...a };
  for (const k of Object.keys(b) as K[]) out[k] = Math.max(out[k] ?? 0, b[k] ?? 0);
  return out;
}

/**
 * Merge two durable profiles. Commutative and idempotent. The result never
 * regresses below either input — so merging local into cloud (or vice-versa)
 * can only preserve or gain progress, never lose it.
 */
export function mergeProfiles(localIn: DurableProfile, cloudIn: DurableProfile): DurableProfile {
  // v2.2.5 (#372): a reset done by moderation on the server wins outright. The
  // side with the newer `resetAt` is the whole profile: what the other side held
  // from before the reset is dropped, never merged back in (it would undo it).
  const localReset = localIn.resetAt ?? "";
  const cloudReset = cloudIn.resetAt ?? "";
  if (localReset !== cloudReset) {
    return normalizeToSeason(localReset > cloudReset ? localIn : cloudIn);
  }

  // v2.0: both sides are brought into the CURRENT season first. A row written by an
  // older build (pre-season: no `season` block) or by a previous season is archived
  // into `legacy.preseason` and reset, exactly like the local persist migrate does,
  // so a stale cloud row can never re-inflate a Season 1 profile (#110).
  const local = normalizeToSeason(localIn);
  const cloud = normalizeToSeason(cloudIn);

  // runHistory: union by runId, newest first, capped.
  const byId = new Map<string, DurableProfile["runHistory"][number]>();
  for (const e of [...cloud.runHistory, ...local.runHistory]) {
    if (!byId.has(e.runId)) byId.set(e.runId, e);
  }
  const runHistory = [...byId.values()]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, HISTORY_LIMIT);

  // dailyResults: per-date best (higher xp wins).
  const dailyResults: Record<string, DailyResult> = { ...cloud.dailyResults };
  for (const [date, res] of Object.entries(local.dailyResults)) {
    const cur = dailyResults[date];
    if (!cur || res.xp > cur.xp) dailyResults[date] = res;
  }

  const season = mergeSeasonState(local.season!, cloud.season!);
  const legacy = { preseason: mergeSnapshots(local.legacy?.preseason, cloud.legacy?.preseason) };
  const grants = [...new Set([...(local.grants ?? []), ...(cloud.grants ?? [])])].sort();
  const missions = mergeMissions(local.missions ?? EMPTY_MISSIONS, cloud.missions ?? EMPTY_MISSIONS);
  const login = mergeLogin(local.login ?? EMPTY_LOGIN, cloud.login ?? EMPTY_LOGIN);
  const quiz = mergeQuiz(local.quiz ?? EMPTY_QUIZ, cloud.quiz ?? EMPTY_QUIZ);
  const cosmeticsMerged = mergeCosmetics(local.cosmetics ?? EMPTY_COSMETICS, cloud.cosmetics ?? EMPTY_COSMETICS);
  // Owned cosmetics are derived facts: refresh them from the MERGED facts so a reward
  // one side earned (a grant, a better pre-season position) exists on the result.
  const wins = maxRecord(local.wins, cloud.wins);
  const runsCompleted = Math.max(local.runsCompleted, cloud.runsCompleted);
  const unlockedSpecials = mergeDateMap(local.unlockedSpecials, cloud.unlockedSpecials);
  const challengeStars = mergeStarMasks(local.challengeStars ?? {}, cloud.challengeStars ?? {});
  const careerMarks = Array.from(new Set([...(local.careerMarks ?? []), ...(cloud.careerMarks ?? [])]));
  const careerWorldsWon = Math.max(local.careerWorldsWon ?? 0, cloud.careerWorldsWon ?? 0);
  // v2.2.5 (#370): per career, the furthest point already paid.
  const careerFrontier = mergeFrontiers(local.careerFrontier, cloud.careerFrontier);
  // rc.20: the live Legacy streak follows the copy that has played more runs
  // (a loss on another device ends it); the best is monotonic.
  const ls = (p: DurableProfile) => p.legacyStreak ?? { current: 0, best: 0 };
  const legacyStreak = {
    current: (local.runsCompleted >= cloud.runsCompleted ? ls(local) : ls(cloud)).current,
    best: Math.max(ls(local).best, ls(cloud).best, ls(local).current, ls(cloud).current),
  };
  // rc.20 fix: refresh from the COMPLETE merged facts. Reading only part of them
  // (the pre-rc.20 bug) dropped every runs-won / stars / career reward here and
  // re-dated it on the next store refresh — "NEW" markers (and now the unlock
  // pop-up) fired again after every sync.
  const cosmetics = {
    owned: refreshOwned(
      cosmeticsMerged.owned,
      cosmeticFacts({ legacy, grants, season, missions, login, quiz, wins, runsCompleted, unlockedSpecials, challengeStars, careerMarks, careerWorldsWon, legacyStreak }),
    ),
    equipped: cosmeticsMerged.equipped,
    seen: cosmeticsMerged.seen,
    ...(cosmeticsMerged.announced ? { announced: cosmeticsMerged.announced } : {}),
  };

  return {
    xp: Math.max(local.xp, cloud.xp),
    // Season Rating can go down, so the copy that has played more of the season
    // wins (a tie takes the MAX — never regress on a tie). See `mergeRating`.
    mmr: mergeRating(
      { mmr: local.mmr, runs: local.season!.runs },
      { mmr: cloud.mmr, runs: cloud.season!.runs },
    ),
    season,
    lifetime: { xp: Math.max(local.lifetime?.xp ?? 0, cloud.lifetime?.xp ?? 0) },
    legacy,
    grants,
    cosmetics,
    missions,
    login,
    events: mergeEventRuns(local.events ?? {}, cloud.events ?? {}),
    quiz,
    // Legacy gate: unlocked if EITHER side unlocked it (OR), so it propagates across
    // devices once earned and is never lost.
    legacyUnlocked: Boolean(local.legacyUnlocked) || Boolean(cloud.legacyUnlocked),
    runsCompleted,
    wins,
    playoffAppearances: Math.max(local.playoffAppearances, cloud.playoffAppearances),
    podiums: Math.max(local.podiums, cloud.podiums),
    swissWinsTotal: Math.max(local.swissWinsTotal, cloud.swissWinsTotal),
    gamesWon: Math.max(local.gamesWon, cloud.gamesWon),
    goalsScored: Math.max(local.goalsScored, cloud.goalsScored),
    unlockedSpecials,
    // rc.33: national teams found (album pages revealed) — a union, like the cards.
    nationalDiscovered: mergeDateMap(local.nationalDiscovered ?? {}, cloud.nationalDiscovered ?? {}),
    achievements: mergeDateMap(local.achievements, cloud.achievements),
    challengesCompleted: mergeDateMap(local.challengesCompleted, cloud.challengesCompleted),
    challengeStars,
    regionTitles: mergeRegionTitles(local.regionTitles, cloud.regionTitles),
    // rc.54: a tour seen on one device is seen on every device (latest season per tour).
    tours: mergeTours(local.tours, cloud.tours),
    careerMarks,
    garage: mergeGarage(local.garage, cloud.garage),
    careerWorldsWon,
    careerFrontier,
    ...(local.careerBook || cloud.careerBook ? { careerBook: mergeBooks(local.careerBook, cloud.careerBook) } : {}),
    // Same stamp on both sides here (a different one returned early, above). It
    // must ride on every push: the server refuses a write stamped before it.
    ...(localReset ? { resetAt: localReset } : {}),
    legacyStreak,
    dailyResults,
    runHistory,
    records: {
      bestOverall: maxRecord(local.records.bestOverall, cloud.records.bestOverall),
      bestOverallWorldwide: Math.max(
        local.records.bestOverallWorldwide,
        cloud.records.bestOverallWorldwide,
      ),
      bestOverallSam: Math.max(local.records.bestOverallSam, cloud.records.bestOverallSam),
    },
    // Onboarding flags: seen if EITHER saw it (OR). Setup memory: prefer local.
    flags: {
      seenHowToPlay: local.flags.seenHowToPlay || cloud.flags.seenHowToPlay,
      seenLegacyIntro: local.flags.seenLegacyIntro || cloud.flags.seenLegacyIntro,
      seenRegionalIntro: local.flags.seenRegionalIntro || cloud.flags.seenRegionalIntro,
      seenTutorial: local.flags.seenTutorial || cloud.flags.seenTutorial,
      seenSeasonRecap: Boolean(local.flags.seenSeasonRecap) || Boolean(cloud.flags.seenSeasonRecap),
      seenDraftTour: Boolean(local.flags.seenDraftTour) || Boolean(cloud.flags.seenDraftTour),
      seenLaunchNotice: Boolean(local.flags.seenLaunchNotice) || Boolean(cloud.flags.seenLaunchNotice),
      seenUpdate21: Boolean(local.flags.seenUpdate21) || Boolean(cloud.flags.seenUpdate21),
      seenUpdate22: Boolean(local.flags.seenUpdate22) || Boolean(cloud.flags.seenUpdate22),
      // Per device on purpose: the local value only (a second device has its own pass).
      unlocksCaughtUp: Boolean(local.flags.unlocksCaughtUp),
      // Per device too: each copy re-prices its own history once; the rating merge takes the result.
      ratingRetune1: Boolean(local.flags.ratingRetune1),
      ratingRetune2: Boolean(local.flags.ratingRetune2),
    },
    settings: local.settings,
  };
}
