/**
 * v2.3.0-rc.3 club era — preparation and deeper match decisions
 * (docs/club-era/SPEC-PYRAMID.md §3, docs/club-era/PREP-REPORT.md, R335–R349).
 *
 * Pure and seeded: every "chance" is a hash of the career seed and a fixed
 * key, so nothing here moves an RNG cursor. The store (store/clubPrepFlow.ts)
 * reads the save, calls these, and hands the series the result as
 * `TournamentTeam.prep` on BOTH sides of the user's official series in a club
 * season; match.ts / matchday.ts / traits.ts read that field and nothing else.
 *
 *  - the week's focus (train / study / sharpen / rest / bootcamp) and the coach's pick;
 *  - the dossier (basic / full) and the coach planning against what it shows;
 *  - the big-game weight 1–3 and the zone-line test for league rounds;
 *  - the team talk (calm / demand / fire) and the coach's pick;
 *  - the stakes of the next series;
 *  - the coach's read between games (up to two suggestions, each an existing action).
 */

import { CAREER_CLUB, CAREER_CLUB_PREP as CP, CAREER_MATCHDAY as MD } from "@/config/balance";
import { clamp } from "@/lib/util";
import type { KickoffPlan, PlayStyleId, SeriesPrep, TournamentTeam, TraitId } from "../types";
import type { SeriesState } from "../match";
import { indexedAmount } from "./economy";
import type { MoodId } from "./lockerRoom";
import { bestStyleAgainst, kickoffFor, markWorthIt, shownStyle } from "./matchday";
import { deriveSeed } from "./seeds";
import { PLAY_STYLES, styleBeats } from "./styles";
import { traitCount } from "./traits";
import type { ClubTableRow } from "./types";

// ---------------------------------------------------------------------------
// Types and the save field
// ---------------------------------------------------------------------------

/** The week's preparation focus (R336: "train" is the normal week, the coach's fallback). */
export type PrepFocus = "train" | "study" | "sharpen" | "rest" | "bootcamp";
export const PREP_FOCI: readonly PrepFocus[] = ["train", "study", "sharpen", "rest", "bootcamp"];

/** The pre-series team talk. */
export type TeamTalk = "calm" | "demand" | "fire";
export const TEAM_TALKS: readonly TeamTalk[] = ["calm", "demand", "fire"];

/**
 * `CareerSave.clubPrep` (optional, additive; R335). The player's choices for
 * ONE week (they lapse when the clock leaves it) and the players faced in
 * club series (the dossier's known traits). Absent in every classic season.
 */
export interface ClubPrepSave {
  /** The week the focus and the talk below belong to. */
  seasonIndex: number;
  week: number;
  /** The player's focus (absent = the coach's pick). */
  focus?: PrepFocus;
  /** The style a "sharpen" focus works on. */
  style?: PlayStyleId;
  /** The bootcamp booked this week: what it cost (charged at booking; final). */
  bootcampCost?: number;
  /** The player's team talk, for every series of `talkEventId` (absent = the coach's pick, per series). */
  talk?: TeamTalk;
  talkEventId?: string;
  /** Opponent players faced in a club-season series, per season (the last `facedSeasons` kept). */
  faced?: { seasonIndex: number; names: string[] }[];
}

/** What kind of official series it is (the store maps a club event ref to it). */
export type PrepEventKind = "league" | "chal" | "chalpo" | "cup" | "london" | "finale" | "open";

export interface PrepEvent {
  kind: PrepEventKind;
  /** London and the Finale: the LAN mark (the `lan` trait, the bootcamp). */
  lan: boolean;
  /** London, the Finale, the Opens: the week's prep covers the whole field (study × studyFieldShare). */
  multiOpponent: boolean;
}

/**
 * The official series a club event ref holds (SPEC-PYRAMID §3, R335): league
 * and Challenger rounds, the Challenger playoffs, Cup ties, London, the Finale
 * and the Opens' main stage (Swiss groups and finals). Null for everything
 * else: the Regional Series (stops and finals), community cups, classic events.
 */
export function prepEventOf(ref: { kind: string; phase?: string } | null | undefined): PrepEvent | null {
  if (!ref) return null;
  switch (ref.kind) {
    case "league":
    case "chal":
    case "chalpo":
    case "cup":
      return { kind: ref.kind, lan: false, multiOpponent: false };
    case "london":
    case "finale":
      return { kind: ref.kind, lan: true, multiOpponent: true };
    case "kopen":
    case "lopen":
      return { kind: "open", lan: false, multiOpponent: true };
    default:
      return null;
  }
}

// ---------------------------------------------------------------------------
// The week's focus
// ---------------------------------------------------------------------------

function unit(seed: number, key: string): number {
  return deriveSeed(seed, `prep:${key}`) / 4294967296;
}

/** The focus a coach reads as right for the event (R336: the probe's best single choice). */
export function rightFocusFor(event: PrepEvent): PrepFocus {
  return event.multiOpponent ? "rest" : "study";
}

/**
 * The coach's focus (SPEC §3.1, "leave it to the coach"): the right one with
 * chance = quality, otherwise a normal week. The user's side reads at the
 * planning floor (`planningQuality`); an AI side passes `aiQualityOf` (§3.1:
 * "probability = its coach quality"). Never a bootcamp (it costs money: the
 * player's call, R336).
 */
export function coachFocusFor(event: PrepEvent, quality: number, seed: number, key: string): PrepFocus {
  return unit(seed, `focus:${key}`) < quality ? rightFocusFor(event) : "train";
}

/** The week's training gain × this (the sessions only). */
export function devMultOf(focus: PrepFocus): number {
  return CP.devMult[focus] ?? 1;
}

/** A focus the week allows: bootcamp only at a LAN, booked on the event week's Monday (R337). */
export function focusAllowed(focus: PrepFocus, event: PrepEvent, dayOfWeek: number): boolean {
  if (focus === "bootcamp") return event.lan && dayOfWeek <= 1;
  return PREP_FOCI.includes(focus);
}

/** The bootcamp's price this season (the money index, like the gear bootcamps). */
export function prepBootcampCostFor(seasonIndex: number): number {
  return indexedAmount(CP.bootcampCost, seasonIndex);
}

// ---------------------------------------------------------------------------
// The dossier
// ---------------------------------------------------------------------------

/**
 * The basic dossier's "probable" styles: the natural one and a decoy, in a
 * seeded order, fixed per reader, opponent and season (§3.2). Null when the
 * opponent has no style.
 */
export function probablePairFor(
  careerSeed: number,
  seasonIndex: number,
  readerRef: string,
  targetRef: string,
  natural: PlayStyleId | undefined,
): [PlayStyleId, PlayStyleId] | null {
  if (!natural) return null;
  const others = PLAY_STYLES.filter((s) => s !== natural);
  const h = deriveSeed(careerSeed, `prep:decoy:${seasonIndex}:${readerRef}:${targetRef}`);
  const decoy = others[h % others.length];
  return (h >>> 8) % 2 === 0 ? [natural, decoy] : [decoy, natural];
}

/** What a side's dossier lets its coach plan against: the natural style (full) or the pair (basic). */
export function readsFor(full: boolean, pair: [PlayStyleId, PlayStyleId] | null, natural: PlayStyleId | undefined): PlayStyleId[] | undefined {
  if (!natural) return undefined;
  if (full || !pair) return [natural];
  return [...pair];
}

export type FormMark = "W" | "L";

export interface DossierPlayer {
  name: string;
  /** Null = not known at this level (never faced, basic dossier). */
  traits: TraitId[] | null;
}

export interface Dossier {
  level: "basic" | "full";
  rating: number;
  /** Last series, most recent first (league and Challenger rounds). */
  form: FormMark[];
  /** The opponent's place on its table now (null outside a table). */
  tablePos: number | null;
  /** The star: the opponent's playmaker (the one worth marking). */
  star: string | null;
  /** Full: the natural style. Basic: two candidates, one right. */
  style: { known: PlayStyleId } | { probable: [PlayStyleId, PlayStyleId] } | null;
  players: DossierPlayer[];
  /** Full only: the opponent coach's likely kickoff and likely mark (our player's name; null = no mark). */
  likelyKickoff?: KickoffPlan;
  likelyMark?: string | null;
  /** The opponent's coach studied us this week (§3.1, "they studied you"). */
  theyStudied: boolean;
}

export interface DossierInput {
  me: TournamentTeam;
  opp: TournamentTeam;
  full: boolean;
  theyStudied: boolean;
  pair: [PlayStyleId, PlayStyleId] | null;
  form: FormMark[];
  tablePos: number | null;
  /** Player names the user faced in the last `facedSeasons` club seasons. */
  faced: ReadonlySet<string>;
}

/** The pre-series report in a club season (§3.2). Classic seasons keep today's report (the screen's own). */
export function buildDossier(input: DossierInput): Dossier {
  const { me, opp, full } = input;
  const natural = opp.style?.natural;
  const starIdx = opp.playmakerIndex;
  const players = opp.playerNames.map((name, i) => {
    const traits = opp.traits?.[i] ?? [];
    return { name, traits: full || input.faced.has(name) ? [...traits] : null };
  });
  const dossier: Dossier = {
    level: full ? "full" : "basic",
    rating: Math.round(opp.rating.total * 10) / 10,
    form: input.form.slice(0, CP.formWindow),
    tablePos: input.tablePos,
    star: starIdx !== undefined ? opp.playerNames[starIdx] ?? null : null,
    style: !natural ? null : full || !input.pair ? { known: natural } : { probable: input.pair },
    players,
    theyStudied: input.theyStudied,
  };
  if (full) {
    dossier.likelyKickoff = kickoffFor(opp, me);
    const mine = me.playmakerIndex;
    dossier.likelyMark = mine !== undefined && markWorthIt(me) ? me.playerNames[mine] ?? null : null;
  }
  return dossier;
}

/** The last `formWindow` results of `ref` from compact event results (oldest first in the list), most recent first. */
export function formOf(
  results: readonly { eventId: string; rows: readonly { ref: string; placement: string }[] }[],
  ref: string,
  isRound: (eventId: string) => boolean,
): FormMark[] {
  const out: FormMark[] = [];
  for (let i = results.length - 1; i >= 0 && out.length < CP.formWindow; i--) {
    const r = results[i];
    if (!isRound(r.eventId)) continue;
    const row = r.rows.find((x) => x.ref === ref);
    if (row) out.push(row.placement === "swiss_exit" ? "L" : "W");
  }
  return out;
}

/** Folds the opponents' names of a finished club event into the faced list (the last `facedSeasons` seasons, capped). */
export function foldFaced(
  prev: ClubPrepSave["faced"],
  seasonIndex: number,
  names: readonly string[],
): NonNullable<ClubPrepSave["faced"]> {
  const keep = (prev ?? []).filter((f) => f.seasonIndex > seasonIndex - CP.facedSeasons && f.seasonIndex !== seasonIndex);
  const cur = (prev ?? []).find((f) => f.seasonIndex === seasonIndex)?.names ?? [];
  const merged = [...cur];
  for (const n of names) if (!merged.includes(n)) merged.push(n);
  return [...keep, { seasonIndex, names: merged.slice(-CP.facedCap) }].sort((a, b) => a.seasonIndex - b.seasonIndex);
}

/** The names faced in the window that ends at `seasonIndex`. */
export function facedSetOf(prep: ClubPrepSave | undefined, seasonIndex: number): Set<string> {
  const out = new Set<string>();
  for (const f of prep?.faced ?? []) {
    if (f.seasonIndex > seasonIndex - CP.facedSeasons && f.seasonIndex <= seasonIndex) for (const n of f.names) out.add(n);
  }
  return out;
}

// ---------------------------------------------------------------------------
// The table: bounds after a result and the zone-line test
// ---------------------------------------------------------------------------

export type Bounds = [best: number, worst: number];

export interface ZoneLine {
  /** The last position inside the zone (1 = first place). */
  line: number;
  label: "finaleSlot" | "playoffSlot" | "firstPlace";
  /** Clinched in ("in"), out of reach ("out") or still open, after each result. */
  win: "in" | "out" | "open";
  loss: "in" | "out" | "open";
  /** This result can move the user across the line (R340). */
  crosses: boolean;
}

export interface TableRead {
  /** The user's place now (sortTable order). */
  now: number;
  /** The place right after this round, other results of the round unknown. */
  after: { win: Bounds; loss: Bounds };
  /** The place at the end of the table, every other result (the user's later ones too) unknown. */
  final: { win: Bounds; loss: Bounds };
  lines: ZoneLine[];
  /** League only: a win clinches first place, or the last round decides it (R340: weight 3). */
  title: boolean;
  /** Rounds left after this one. */
  roundsAfter: number;
}

function sortRows(rows: readonly ClubTableRow[]): ClubTableRow[] {
  return [...rows].sort(
    (a, b) =>
      b.wins - a.wins ||
      b.gameWins - b.gameLosses - (a.gameWins - a.gameLosses) ||
      b.goalsFor - b.goalsAgainst - (a.goalsFor - a.goalsAgainst) ||
      a.seed - b.seed,
  );
}

/**
 * The table before a round: where the user stands after a win and a loss
 * (§3.5) and which zone lines this round can cross (§3.3). Ties on wins are
 * read both ways (best: the user ahead; worst: behind), and a team's later
 * games are read independently (a conservative clinch, R340).
 */
export function readTable(input: {
  rows: readonly ClubTableRow[];
  userRef: string;
  oppRef: string;
  tableKind: "league" | "chal";
  /** The league's Finale line (its region's slots, plus London's bonus when it applies). */
  finaleSlots: number;
}): TableRead | null {
  const { rows, userRef, oppRef } = input;
  const user = rows.find((r) => r.ref === userRef);
  if (!user) return null;
  const n = rows.length;
  const total = n - 1;
  const roundsAfter = Math.max(0, total - user.played - 1);
  const now = sortRows(rows).findIndex((r) => r.ref === userRef) + 1;
  const bounds = (won: boolean) => {
    const w = user.wins + (won ? 1 : 0);
    let afterAbove = 0;
    let afterMaybe = 0;
    let finalAbove = 0;
    let finalMaybe = 0;
    for (const r of rows) {
      if (r.ref === userRef) continue;
      const plays = r.played < total;
      const later = Math.max(0, total - r.played - (plays ? 1 : 0));
      const min = r.wins + (r.ref === oppRef && !won ? 1 : 0);
      const max = r.ref === oppRef ? min : r.wins + (plays ? 1 : 0);
      if (min > w) afterAbove += 1;
      if (max >= w) afterMaybe += 1;
      if (min > w + roundsAfter) finalAbove += 1;
      if (max + later >= w) finalMaybe += 1;
    }
    return { after: [1 + afterAbove, 1 + afterMaybe] as Bounds, final: [1 + finalAbove, 1 + finalMaybe] as Bounds };
  };
  const win = bounds(true);
  const loss = bounds(false);
  const status = (b: Bounds, line: number) => (b[1] <= line ? "in" : b[0] > line ? "out" : "open");
  const late = roundsAfter + 1 <= CP.zoneLateRounds;
  const lineOf = (line: number, label: ZoneLine["label"]): ZoneLine => {
    const sw = status(win.final, line);
    const sl = status(loss.final, line);
    const inPlay = win.final[0] <= line && loss.final[1] > line;
    return { line, label, win: sw, loss: sl, crosses: sw !== sl || (late && inPlay) };
  };
  const lines: ZoneLine[] =
    input.tableKind === "league"
      ? [lineOf(Math.max(1, input.finaleSlots), "finaleSlot"), lineOf(1, "firstPlace")]
      : [lineOf(CAREER_CLUB.challengerPlayoffTeams, "playoffSlot"), lineOf(1, "firstPlace")];
  const first = lines.find((l) => l.label === "firstPlace")!;
  const title =
    input.tableKind === "league" &&
    ((first.win === "in" && first.loss !== "in") || (roundsAfter === 0 && win.final[0] <= 1 && loss.final[1] > 1));
  return { now, after: { win: win.after, loss: loss.after }, final: { win: win.final, loss: loss.final }, lines, title, roundsAfter };
}

// ---------------------------------------------------------------------------
// Big-game weight
// ---------------------------------------------------------------------------

export interface WeightInput {
  event: PrepEvent;
  stage: "swiss" | "playoff";
  bestOf: number;
  /** League / Challenger round: the table read (the zone test). */
  table?: TableRead | null;
  /** Cup: rounds left including this one (1 = the final). */
  cupRoundsLeft?: number;
}

/** SPEC §3.3: 1 ordinary, 2 a zone line / a later Cup round / the Swiss of a LAN, 3 the LAN playoffs, the Cup final, a title decider. */
export function bigGameWeight(input: WeightInput): 1 | 2 | 3 {
  const { event } = input;
  switch (event.kind) {
    case "league":
    case "chal":
      if (input.table?.title) return 3;
      return input.table?.lines.some((l) => l.crosses) ? 2 : 1;
    case "chalpo":
      return 2;
    case "cup": {
      const left = input.cupRoundsLeft ?? 99;
      return left <= 1 ? 3 : left <= 3 ? 2 : 1;
    }
    case "london":
      // London has no Swiss: its Bo7 rounds (upper semis on) are its playoffs.
      return input.bestOf >= 7 ? 3 : 2;
    case "finale":
      return input.stage === "playoff" ? 3 : 2;
    default:
      return 1;
  }
}

// ---------------------------------------------------------------------------
// The team talk
// ---------------------------------------------------------------------------

const GOOD_MOODS: ReadonlySet<MoodId> = new Set<MoodId>(["neutral", "content", "delighted"]);

/** "Demand" (§3.4): + when the favourite in a neutral-or-better mood, − when the underdog or the mood is low, 0 otherwise. */
export function demandEdgeFor(me: TournamentTeam, opp: TournamentTeam, mood: MoodId): number {
  const gap = me.rating.total - opp.rating.total;
  const ok = GOOD_MOODS.has(mood);
  if (gap >= MD.kickoffEdgeGap && ok) return CP.demandBonus;
  if (gap <= -MD.kickoffEdgeGap || !ok) return -CP.demandBonus;
  return 0;
}

/**
 * The talk a coach reads as right (R343): "demand" for a favourite in a good
 * mood; "calm" in a big game for a side with hot-heads or slow starters;
 * otherwise "fire up".
 */
export function rightTalkFor(me: TournamentTeam, opp: TournamentTeam, mood: MoodId, weight: number): TeamTalk {
  if (demandEdgeFor(me, opp, mood) > 0) return "demand";
  if (weight >= 2 && traitCount(me, "hotHeaded") + traitCount(me, "slowStarter") > 0) return "calm";
  return "fire";
}

/** The coach's talk: the right one with chance = quality, otherwise "calm" (the talk with no upside and no risk). */
export function coachTalkFor(
  me: TournamentTeam,
  opp: TournamentTeam,
  mood: MoodId,
  weight: number,
  quality: number,
  seed: number,
  key: string,
): TeamTalk {
  return unit(seed, `talk:${key}`) < quality ? rightTalkFor(me, opp, mood, weight) : "calm";
}

// ---------------------------------------------------------------------------
// One side's prep for one series
// ---------------------------------------------------------------------------

export interface SidePrepInput {
  focus: PrepFocus;
  /** The sharpened style (focus "sharpen"). */
  sharpen?: PlayStyleId;
  talk: TeamTalk | null;
  /** The squad's mood (the user's locker room; an AI side reads neutral). */
  mood: MoodId;
  /** What this side's dossier shows of the opponent's style (readsFor). */
  reads?: PlayStyleId[];
}

/** The bootcamp's LAN share: each starter without `lan` reads bootcampLanShare × lanBonus. */
export function bootcampLanEdgeOf(team: TournamentTeam): number {
  const starters = team.playerNames.slice(0, 3).map((_, i) => team.traits?.[i] ?? []);
  const without = starters.filter((t) => !t.includes("lan")).length;
  return without * MD.lanBonus * CP.bootcampLanShare;
}

function r3(x: number): number {
  return Math.round(x * 1000) / 1000;
}

/**
 * The `prep` one side of the user's official series carries (§3.1–§3.4). The
 * weight is the series'; every number lands inside the MATCHDAY caps where
 * match.ts reads it (prepEdgeOf ≤ edgeCap inside combinedCap, the meter ≤
 * momentumMax, the off-style cut inside planCap, traits inside traitCap).
 */
export function seriesPrepFor(
  me: TournamentTeam,
  opp: TournamentTeam,
  side: SidePrepInput,
  event: PrepEvent,
  weight: 1 | 2 | 3,
): SeriesPrep {
  const prep: SeriesPrep = { weight };
  if (side.reads && side.reads.length > 0) prep.reads = [...side.reads];
  let meter = 0;
  let edge = 0;
  if (side.focus === "study") prep.study = r3(CP.studyBonus * (event.multiOpponent ? CP.studyFieldShare : 1));
  if (side.focus === "sharpen" && side.sharpen) prep.sharpen = side.sharpen;
  if (side.focus === "rest") meter += CP.restMeter;
  if (side.focus === "bootcamp" && event.lan) edge += bootcampLanEdgeOf(me);
  if (side.talk === "fire") {
    meter += CP.fireMeter;
    prep.fire = true;
  } else if (side.talk === "calm") {
    prep.calm = true;
  } else if (side.talk === "demand") {
    edge += demandEdgeFor(me, opp, side.mood);
  }
  if (meter !== 0) prep.meter = clamp(meter, -MD.momentumMax, MD.momentumMax);
  if (edge !== 0) prep.edge = r3(clamp(edge, -CP.edgeCap, CP.edgeCap));
  return prep;
}

/** A focus gives the full dossier (§3.2: study or bootcamp). */
export function fullDossierOf(focus: PrepFocus): boolean {
  return focus === "study" || focus === "bootcamp";
}

// ---------------------------------------------------------------------------
// Stakes ("what is at stake", §3.5)
// ---------------------------------------------------------------------------

export type StakeLabel =
  | "title"
  | "finaleSlot"
  | "firstPlace"
  | "playoffSlot"
  | "matchday"
  | "promotion"
  | "cupRound"
  | "londonSeat"
  | "leagueSeat"
  | "placement";

export interface Stakes {
  label: StakeLabel;
  weight: 1 | 2 | 3;
  /** Money a win / a loss pays at once (the win fee, the prize for advancing); null = nothing paid per series. */
  money: { win: number; loss: number } | null;
  /** League / Challenger round: the table now and after each result. */
  table: Pick<TableRead, "now" | "after" | "final" | "lines"> | null;
  /** Partners in a league round: the Club Points range a win / a loss leaves (by final rank). */
  clubPoints: { win: Bounds; loss: Bounds } | null;
  /** Cup: the round's label as front A names it (e.g. "QF"). */
  roundLabel?: string;
}

export interface StakesInput {
  event: PrepEvent;
  weight: 1 | 2 | 3;
  table?: TableRead | null;
  /** The user is a partner (Club Points); `leaguePoints` = CAREER_CLUB.clubPoints.league12 / league8. */
  partner?: boolean;
  leaguePoints?: readonly number[];
  /** The win / loss fee of a table round (front A's match fees), or a bracket's prize for advancing. */
  money?: { win: number; loss: number } | null;
  /** Cup ties (front A): the prize for advancing and the round label. */
  cup?: { advancePrize: number; roundLabel: string } | null;
  /** The Opens: kick-off (its champion goes to London) or league (seats). */
  openKind?: "kopen" | "lopen";
}

/** The stakes of the user's next official series (pure; the store builds the input). */
export function stakesFor(input: StakesInput): Stakes {
  const { event, table } = input;
  let label: StakeLabel = "matchday";
  if (event.kind === "league" || event.kind === "chal") {
    const crossing = table?.lines.find((l) => l.crosses);
    label = table?.title ? "title" : crossing ? crossing.label : "matchday";
  } else if (event.kind === "chalpo") label = "promotion";
  else if (event.kind === "cup") label = "cupRound";
  else if (event.kind === "open") label = input.openKind === "kopen" ? "londonSeat" : "leagueSeat";
  else label = "placement";
  const money = input.cup ? { win: input.cup.advancePrize, loss: 0 } : input.money ?? null;
  const pts = input.partner && input.leaguePoints && table && event.kind === "league" ? input.leaguePoints : null;
  const ptsOf = (b: Bounds): Bounds => [pts?.[b[1] - 1] ?? 0, pts?.[b[0] - 1] ?? 0];
  return {
    label,
    weight: input.weight,
    money,
    table: table ? { now: table.now, after: table.after, final: table.final, lines: table.lines } : null,
    clubPoints: pts && table ? { win: ptsOf(table.final.win), loss: ptsOf(table.final.loss) } : null,
    ...(input.cup ? { roundLabel: input.cup.roundLabel } : {}),
  };
}

// ---------------------------------------------------------------------------
// The coach's read between games (§3.6)
// ---------------------------------------------------------------------------

export type CoachSuggestion =
  | { kind: "timeout"; meter: number }
  | { kind: "style"; style: PlayStyleId | null; theirs: PlayStyleId }
  | { kind: "sub"; outId: string; inId: string; outName: string; inName: string };

export interface CoachReadInput {
  state: SeriesState;
  teamA: TournamentTeam;
  teamB: TournamentTeam;
  userSide: "a" | "b";
  /** The sub is still available (one per series, not on a 2v2/1v1 roster). */
  subAvailable: boolean;
  /** The starters on the court, with their last game's box rating (0–10). */
  starters?: { id: string; name: string; overall: number; lastRating: number }[];
  /** The reserves who could come in. */
  bench?: { id: string; name: string; overall: number }[];
}

/**
 * Up to two suggestions after a game, each an existing action: the timeout
 * (their meter ≥ timeoutTrigger), a style switch (the opponent changed style
 * and now beats ours), the sub (a starter rated ≤ subRatingFloor with a
 * reserve within subOverallSlack). Advisory only: the player clicks.
 */
export function coachReadAfterGame(input: CoachReadInput): CoachSuggestion[] {
  const { state, userSide } = input;
  const md = state.matchday;
  if (!md || state.games.length === 0 || state.winsA >= state.target || state.winsB >= state.target) return [];
  const me = userSide === "a" ? input.teamA : input.teamB;
  const opp = userSide === "a" ? input.teamB : input.teamA;
  const myPlan = userSide === "a" ? md.planA : md.planB;
  const oppPlan = userSide === "a" ? md.planB : md.planA;
  const out: CoachSuggestion[] = [];

  const theirMeter = userSide === "a" ? md.momentumB : md.momentumA;
  const spent = userSide === "a" ? md.timeoutA : md.timeoutB;
  if (!spent && theirMeter >= MD.timeoutTrigger) out.push({ kind: "timeout", meter: theirMeter });

  const theirs = shownStyle(opp, oppPlan);
  const firstTheirs = md.userLog?.[0]?.oppStyle ?? opp.style?.natural ?? null;
  const ours = me.style ? myPlan.style ?? me.style.natural : undefined;
  if (theirs && ours && firstTheirs && theirs !== firstTheirs && styleBeats(theirs) === ours) {
    const answer = bestStyleAgainst(me, opp, theirs);
    out.push({ kind: "style", style: answer ?? null, theirs });
  }

  if (input.subAvailable && input.starters && input.bench && input.bench.length > 0) {
    const worst = [...input.starters].sort((a, b) => a.lastRating - b.lastRating)[0];
    if (worst && worst.lastRating <= CP.subRatingFloor) {
      const best = [...input.bench].sort((a, b) => b.overall - a.overall)[0];
      if (best && best.overall >= worst.overall - CP.subOverallSlack) {
        out.push({ kind: "sub", outId: worst.id, inId: best.id, outName: worst.name, inName: best.name });
      }
    }
  }
  return out.slice(0, 2);
}
