/**
 * Player Career analytics (docs/ANALYTICS-EVENTS-2.0.md, "Player Career"). Read
 * off one store write, like the manager's (`careerAnalytics.ts`): the save
 * before the action and the save after it. Pure: no clock, no storage, no
 * sending. `playerStore.ts` sends what it returns.
 *
 * Few events, many totals. What happens many times a visit (trainings, games,
 * weeks, purchases) is counted on the device and goes out in one `player_visit`.
 * No names: ids, enums and numbers only.
 */

import { PC_RANKS, type DrillId, type GearId, type QueueId } from "@/config/playerCareer";
import { ageAt, weekNo } from "@/engine/player/calendar";
import { overallOf } from "@/engine/player/growth";
import { legacyOf, legacyTier } from "@/engine/player/legacy";
import { peakRank } from "@/engine/player/ranked";
import type { IdleReport, PlayerSave } from "@/engine/player/types";
import { deriveSeed } from "@/engine/career/seeds";
import type { GameEvents, OnboardingStep, TrackedEvent } from "@/lib/analytics";

export type Counts = Record<string, number>;

/** What the action was, when the totals or the event depend on it. */
export type PlayerAct =
  | { k: "train"; hand: boolean }
  | { k: "routine" }
  | { k: "skip" }
  | { k: "game" }
  | { k: "sim" }
  | { k: "finish" }
  | { k: "spend"; on: Spend }
  | { k: "deal" }
  | { k: "hire" }
  | { k: "accept"; id: string }
  | { k: "counter"; id: string }
  | { k: "decline" }
  /** Nothing of his: a page seen, the time away, a setting. */
  | { k: "quiet" };
export type Spend = "Setup" | "Home" | "Car" | "Travel" | "Business";

const DAY_MS = 86_400_000;
const one = (v: number) => Math.round(v * 10) / 10;
const ovr = (s: PlayerSave) => one(overallOf(s.me.attrs));
const teamKind = (s: PlayerSave) => s.team?.kind ?? "none";
const worlds = (s: PlayerSave) => s.titles.filter((t) => t.kind === "worlds").length;
const days = (s: PlayerSave, now: number) => Math.max(0, Math.floor((now - s.createdAt) / DAY_MS));

/** The career's anonymous id: a hash of its random seed, so careers from before it have one too. */
export const playerIdOf = (s: Pick<PlayerSave, "seed" | "createdAt">): string => `pl${(deriveSeed(s.seed, `analytics:${s.createdAt}`) >>> 0).toString(16).padStart(8, "0")}`;

const ids = (s: PlayerSave, kind: string, ref: string | number = "") => {
  const careerId = playerIdOf(s);
  return { careerId, actionId: `${careerId}:${s.clock.s}:${s.clock.w}:${kind}:${ref}` };
};
const where = (s: PlayerSave) => ({ seasonIndex: s.clock.s, week: s.clock.w });

// ---- the events ---------------------------------------------------------------

export function createdEvent(s: PlayerSave, slot: number): GameEvents["career_created"] {
  return {
    ...ids(s, "create"),
    region: s.me.region,
    difficulty: s.diff,
    rosterKey: s.me.archetype,
    startOverall: Math.round(s.startOvr),
    startBalance: s.me.money,
    slot,
    start: "player",
  };
}

const awayGames = (r: IdleReport) => (r.ranked ? (r.ranked.games ?? Math.max(0, r.ranked.line.length - 1)) : 0);

export function playedEvent(s: PlayerSave, now: number): GameEvents["player_played"] {
  const r = s.idle.report;
  return {
    ...ids(s, "played", now),
    ...where(s),
    chapter: s.path.ch,
    difficulty: s.diff,
    region: s.me.region,
    phase: s.phase,
    overall: ovr(s),
    peakRank: PC_RANKS[peakRank(s)].id,
    careerDays: days(s, now),
    idleOn: s.idle.on,
    idleMix: s.idle.mix,
    awayHours: r ? one(r.ms / 3_600_000) : null,
    awayGames: r ? awayGames(r) : null,
    awayTrainMin: r ? Math.round(r.train.reduce((a, t) => a + t.min, 0)) : null,
  };
}

export function endedEvent(s: PlayerSave, reason: "retired" | "deleted", now: number): GameEvents["player_ended"] {
  return {
    ...ids(s, "ended", reason),
    ...where(s),
    reason,
    age: s.retired?.age ?? ageAt(s.clock.s),
    chapter: s.path.ch,
    overall: ovr(s),
    seasons: s.history.length,
    titles: s.titles.length,
    titlesWorlds: worlds(s),
    legacyTier: legacyTier(legacyOf(s)).tier,
    balance: Math.round(s.me.money),
    difficulty: s.diff,
    region: s.me.region,
    careerDays: days(s, now),
  };
}

function seasonEvent(s: PlayerSave, now: number): GameEvents["player_season_completed"] {
  const { line, delta, ambition } = s.review!;
  const vote = s.golden?.[0];
  const { home, center, ...setup } = s.gear;
  return {
    ...ids(s, "season"),
    seasonIndex: line.s,
    age: line.age,
    region: s.me.region,
    difficulty: s.diff,
    chapter: s.path.ch,
    overall: one(line.ovr),
    overallDelta: one(delta),
    queue: line.q ?? "3v3",
    mmr: Math.round(line.mmr),
    seriesWon: line.stats.seriesWon,
    seriesLost: line.stats.series - line.stats.seriesWon,
    games: line.stats.games,
    rating: one(line.rating),
    mvps: line.stats.mvps,
    awards: line.awards.length,
    titlesSeason: line.titles,
    titlesTotal: s.titles.length,
    titlesWorlds: worlds(s),
    bestKind: line.best?.kind ?? null,
    bestPlace: line.best?.place ?? null,
    teamKind: teamKind(s),
    role: s.team?.role ?? null,
    wage: s.team?.wage ?? null,
    balance: Math.round(s.me.money),
    earned: Math.round(line.stats.earned),
    fans: Math.round(s.me.fans),
    rep: Math.round(s.me.rep),
    setupLevels: Object.values(setup).reduce((a, v) => a + v, 0),
    homeLevel: home ?? 0,
    centerLevel: center ?? 0,
    luxuries: s.lux.length,
    carItems: s.garage.owned.length,
    staffCount: s.staff.length,
    businesses: Object.values(s.biz).filter((v) => (v ?? 0) > 0).length,
    ambition: ambition?.id ?? null,
    ambitionMet: ambition?.done ?? null,
    goldenPlace: vote?.s === line.s ? vote.at : null,
    careerDays: days(s, now),
  };
}

type TeamEvent = GameEvents["player_team"];
function teamEvent(b: PlayerSave, a: PlayerSave, act: PlayerAct | undefined): TeamEvent | null {
  const make = (kind: string, s: PlayerSave, more: Partial<TeamEvent> = {}): TeamEvent => ({
    ...ids(a, `team-${kind}`, `${a.clock.step}:${act && "id" in act ? act.id : ""}`),
    ...where(a),
    chapter: a.path.ch,
    kind,
    teamKind: teamKind(s),
    role: s.team?.role ?? null,
    wage: s.team?.wage ?? null,
    overall: ovr(a),
    ...more,
  });
  const offer = act && "id" in act ? b.offers.find((o) => o.id === act.id) : undefined;
  if (act?.k === "accept" && offer && a.offers.length === 0 && a.team) return make(offer.why === "renewal" ? "renewed" : "joined", a, { why: offer.why, offers: b.offers.length });
  if (act?.k === "counter" && offer && !offer.countered) {
    const now = a.offers.find((o) => o.id === offer.id)?.countered;
    return now ? make(now === "won" ? "counterWon" : "counterLost", a, { teamKind: offer.kind, role: offer.role, wage: offer.wage, why: offer.why, offers: b.offers.length }) : null;
  }
  if (act?.k === "decline") return b.offers.length ? make("declined", a, { offers: b.offers.length }) : null;
  // A new team is one with another first day or another name; what left is told as it was.
  const same = b.team && a.team && b.team.name === a.team.name && b.team.org === a.team.org;
  if (a.team && !same) return make("joined", a);
  if (b.team && !a.team && a.phase !== "retired") return make("left", b);
  return null;
}

/** The big ones: a cup is in the season's line. */
const BIG = ["regional", "major", "worlds"];

/** Everything one write says, in order. */
export function playerEventsFor(b: PlayerSave, a: PlayerSave, act: PlayerAct | undefined, now: number): TrackedEvent[] {
  const out: TrackedEvent[] = [];
  const milestone = (kind: string, ref: string | number, more: Partial<GameEvents["player_milestone"]>) =>
    out.push({
      name: "player_milestone",
      props: { ...ids(a, `mark-${kind}`, ref), ...where(a), kind, difficulty: a.diff, region: a.me.region, overall: ovr(a), careerDays: days(a, now), ...more },
    });

  const team = teamEvent(b, a, act);
  if (team) out.push({ name: "player_team", props: team });
  // Retiring is `player_ended`, not its eighth chapter.
  if (a.phase !== "retired") for (let n = b.path.ch + 1; n <= a.path.ch; n++) milestone("chapter", n, { value: n });
  const key = (t: PlayerSave["titles"][number]) => `${t.kind}:${t.s}:${t.split}`;
  const had = new Set(b.titles.map(key));
  for (const t of a.titles) if (BIG.includes(t.kind) && !had.has(key(t))) milestone("title", key(t), { eventKind: t.kind });
  if (!b.review && a.review) out.push({ name: "player_season_completed", props: seasonEvent(a, now) });
  if (b.phase !== "retired" && a.phase === "retired") out.push({ name: "player_ended", props: endedEvent(a, "retired", now) });
  if (a.chair && a.chair.k !== b.chair?.k) milestone(a.chair.k === "manager" ? "manager" : "managerPassed", "", {});
  return out;
}

/** The first times this write reached. */
export function playerStepsFor(b: PlayerSave, a: PlayerSave): OnboardingStep[] {
  const steps: [OnboardingStep, (s: PlayerSave) => boolean][] = [
    ["player_first_game", (s) => Boolean(s.session?.games.length || s.done?.games?.length || s.series?.games.length || s.known.act.includes("ranked"))],
    ["player_first_training", (s) => s.known.act.includes("train")],
    ["player_first_ranked", (s) => s.known.act.includes("ranked")],
    ["player_first_week", (s) => weekNo(s.clock.s, s.clock.w) > 1],
    ["player_first_event", (s) => Object.keys(s.bests).length > 0],
    ["player_first_team", (s) => s.team !== null || s.path.ch > 1],
  ];
  // Never twice for one career: what is behind it stays behind it.
  const past = weekNo(b.clock.s, b.clock.w) > 1;
  return steps.filter(([step, at]) => at(a) && !at(b) && !(step === "player_first_game" && past)).map(([step]) => step);
}

// ---- the totals of a visit ------------------------------------------------------

const seriesGames = (s: PlayerSave) => s.series?.games.length ?? 0;

/** What one write adds to them. */
export function visitCounts(b: PlayerSave, a: PlayerSave, act: PlayerAct | undefined): Counts {
  const n: Counts = {};
  const add = (key: string, by: number) => {
    if (by > 0) n[key] = (n[key] ?? 0) + by;
  };
  const weeks = weekNo(a.clock.s, a.clock.w) - weekNo(b.clock.s, b.clock.w);
  add("weeks", weeks);
  if (act?.k === "train" && (a.tally.train ?? 0) > (b.tally.train ?? 0)) add(act.hand ? "trainHand" : "trainAuto", 1);
  if (act?.k === "routine") add("routines", 1);
  if (act?.k === "skip") {
    add("skips", 1);
    add("skipWeeks", weeks);
  }
  // A night that ended: its games, by queue.
  const x = b.session;
  if (x && !a.session && a.done?.games?.length) {
    if (x.kind === "ranked") {
      add("rankedNights", 1);
      for (const g of a.done.games) add(`ranked${(g.q ?? x.q) as QueueId}`, 1);
    } else if (x.kind === "scrim") add("scrims", 1);
    if (act?.k === "sim") add("gamesSimmed", a.done.games.length - x.games.length);
  }
  if (act?.k === "game") add("gamesPlayed", (a.session?.games.length ?? 0) - (b.session?.games.length ?? 0) + seriesGames(a) - seriesGames(b));
  if (act?.k === "sim" && b.series) add("gamesSimmed", seriesGames(a) - seriesGames(b));
  // The rest of an event: what its series added, less the games already counted one by one.
  if (act?.k === "finish") add("gamesSimmed", (a.tally.games ?? 0) - (b.tally.games ?? 0) - seriesGames(b));
  if (a.report?.played && a.report.key !== b.report?.key) add("events", 1);
  const known = new Set(b.offers.map((o) => o.id));
  add("offersIn", a.offers.filter((o) => !known.has(o.id)).length);
  if (act?.k === "deal") add("dealsSigned", a.deals.live.length - b.deals.live.length);
  if (act?.k === "hire") add("hired", a.staff.length - b.staff.length);
  if (act?.k === "spend") add(`spent${act.on}`, Math.round(b.me.money - a.me.money));
  return n;
}

/** What he did by himself with the page open, between two writes of the run. */
export function aloneCounts(b: PlayerSave, a: PlayerSave): Counts {
  return {
    aloneGames: Math.max(0, (a.idle.live?.games ?? 0) - (b.idle.live?.games ?? 0)),
    aloneTrains: Math.max(0, (a.idle.live?.trains ?? 0) - (b.idle.live?.trains ?? 0)),
  };
}

export const spendOn = (id: GearId): Spend => (id === "home" || id === "center" ? "Home" : "Setup");

/** One training game: ended with a score, left before the end, or broke. */
export function drillCounts(id: DrillId, how: "ended" | "left" | "broke", perf = 0): Counts {
  if (how === "ended") return { [`d:${id}:n`]: 1, [`d:${id}:sum`]: Math.round(Math.min(1, Math.max(0, perf)) * 100) };
  return how === "left" ? { [`d:${id}:left`]: 1, drillQuits: 1 } : { [`d:${id}:broke`]: 1, drillFails: 1 };
}

/** `beat:3:72:1:0|dash:…`: ended, mean score, left, broke. */
function drillsOf(n: Readonly<Counts>): string {
  const seen = [...new Set(Object.keys(n).flatMap((k) => (k.startsWith("d:") ? [k.split(":")[1]] : [])))].sort();
  return seen.map((id) => {
    const at = (what: string) => n[`d:${id}:${what}`] ?? 0;
    return [id, at("n"), at("n") ? Math.round(at("sum") / at("n")) : 0, at("left"), at("broke")].join(":");
  }).join("|");
}

const AREA = /^[a-z]{1,12}$/;

export function visitEvent(s: PlayerSave, n: Readonly<Counts>, area: string, now: number): GameEvents["player_visit"] {
  const at = (key: string) => n[key] ?? 0;
  return {
    ...ids(s, "visit", now),
    ...where(s),
    chapter: s.path.ch,
    difficulty: s.diff,
    region: s.me.region,
    overall: ovr(s),
    balance: Math.round(s.me.money),
    teamKind: teamKind(s),
    phase: s.phase,
    area: AREA.test(area) ? area : "home",
    activeSec: Math.round(at("activeMs") / 1000),
    actions: at("actions"),
    weeks: at("weeks"),
    skips: at("skips"),
    skipWeeks: at("skipWeeks"),
    routines: at("routines"),
    trainHand: at("trainHand"),
    trainAuto: at("trainAuto"),
    drillQuits: at("drillQuits"),
    drillFails: at("drillFails"),
    drills: drillsOf(n),
    rankedNights: at("rankedNights"),
    ranked1v1: at("ranked1v1"),
    ranked2v2: at("ranked2v2"),
    ranked3v3: at("ranked3v3"),
    scrims: at("scrims"),
    events: at("events"),
    gamesPlayed: at("gamesPlayed"),
    gamesSimmed: at("gamesSimmed"),
    gamesWatched: at("gamesWatched"),
    gamesSkipped: at("gamesSkipped"),
    aloneGames: at("aloneGames"),
    aloneTrains: at("aloneTrains"),
    offersIn: at("offersIn"),
    dealsSigned: at("dealsSigned"),
    hired: at("hired"),
    spentSetup: at("spentSetup"),
    spentHome: at("spentHome"),
    spentCar: at("spentCar"),
    spentTravel: at("spentTravel"),
    spentBusiness: at("spentBusiness"),
  };
}
