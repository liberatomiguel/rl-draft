/**
 * How a side plays (R470, docs/ROAD-TO-WORLDS-DECISIONS.md): two axes instead
 * of the five-style cycle of v2.1.
 *
 *  - the GAME STYLE (balanced, pressure, counter): Pressure beats Balanced,
 *    Balanced beats Counter, Counter beats Pressure;
 *  - the PLAYS a side looks for (demos, passing, solo): Demos beat Passing,
 *    Passing beats Solo, Solo beats Demos.
 *
 * A side has a proficiency (`fit`, 0 to 1) in each of the six. It does two
 * things per game, both in rating points and both inside MATCHDAY's caps:
 * the matchup (its played style beats the other's: cap x fit) and the
 * execution (how far its fit is from `execPar`: a drilled side plays above
 * its rating, one that has not learnt the plan plays under it).
 *
 * A player's fit is his aptitude (his attributes against their own mean, so
 * overall never picks a style, plus his archetype's lean) filled up by what he
 * has LEARNT (`styleKnow`, trained by the week: engine/career/trainingWeek.ts).
 * An AI side reads its coach's quality as its knowledge. Pure and
 * deterministic: no RNG.
 */

import { CAREER_GAME_PLAN as GP } from "@/config/balance";
import { clamp } from "@/lib/util";
import type { GameStyleId, PlaysId, StatKey, Stats, StyleAxis, StyleKey, StylePick, TeamStyle, TournamentTeam } from "../types";

/** Each beats the next one; the last beats the first. */
export const GAME_STYLES: readonly GameStyleId[] = GP.gameCycle;
export const PLAYS: readonly PlaysId[] = GP.playsCycle;
export const STYLE_KEYS: readonly StyleKey[] = [...GP.gameCycle, ...GP.playsCycle];

const STAT_KEYS: readonly StatKey[] = ["offense", "defense", "mechanics", "consistency", "experience", "clutch"];

function next<T extends string>(cycle: readonly T[], id: T): T {
  return cycle[(cycle.indexOf(id) + 1) % cycle.length];
}

/** The game style that `style` beats. */
export function gameStyleBeats(style: GameStyleId): GameStyleId {
  return next(GAME_STYLES, style);
}

/** The plays that `plays` beat. */
export function playsBeat(plays: PlaysId): PlaysId {
  return next(PLAYS, plays);
}

/** The style of the same axis that `key` beats. */
export function styleKeyBeats(key: StyleKey): StyleKey {
  return isGameStyle(key) ? gameStyleBeats(key) : playsBeat(key);
}

export function isGameStyle(key: StyleKey): key is GameStyleId {
  return (GAME_STYLES as readonly string[]).includes(key);
}

export interface StylePlayer {
  stats: Stats;
  /** Career archetype id, when the caller has it. */
  archetype?: string;
}

const WEIGHTS: Record<StyleKey, Record<StatKey, number>> = (() => {
  const out = {} as Record<StyleKey, Record<StatKey, number>>;
  for (const key of STYLE_KEYS) {
    const w = GP.statWeights[key];
    const sum = STAT_KEYS.reduce((s, k) => s + w[k], 0);
    out[key] = {} as Record<StatKey, number>;
    for (const k of STAT_KEYS) out[key][k] = w[k] / sum;
  }
  return out;
})();

/** How much each attribute counts for a style (sums to 1). */
export function styleWeightsOf(key: StyleKey): Record<StatKey, number> {
  return WEIGHTS[key];
}

/** One player's lean toward each style, in attribute points (deviations from his own mean + the archetype). */
export function playerStyleScores(player: StylePlayer): Record<StyleKey, number> {
  const mean = STAT_KEYS.reduce((s, k) => s + player.stats[k], 0) / STAT_KEYS.length;
  const lean: readonly StyleKey[] = player.archetype ? (GP.archetypeLean[player.archetype] ?? []) : [];
  const out = {} as Record<StyleKey, number>;
  for (const key of STYLE_KEYS) {
    let score = 0;
    for (const k of STAT_KEYS) score += WEIGHTS[key][k] * (player.stats[k] - mean);
    out[key] = r6(score + (lean.includes(key) ? GP.archetypeLeanBonus : 0));
  }
  return out;
}

/** A player's aptitude for each style (0 to 1): what he brings before learning it. */
export function playerAptitude(player: StylePlayer): Record<StyleKey, number> {
  const scores = playerStyleScores(player);
  const out = {} as Record<StyleKey, number>;
  for (const key of STYLE_KEYS) out[key] = r3(clamp(GP.aptBase + GP.aptPerPoint * scores[key], GP.aptRange[0], GP.aptRange[1]));
  return out;
}

/** Aptitude filled up by what was learnt. */
export function fitOf(aptitude: number, know: number): number {
  return r3(aptitude + (1 - aptitude) * clamp(know, 0, 1));
}

/** The best key of an axis (ties go to the earlier one in the cycle, so float noise never decides). */
function bestOf<T extends StyleKey>(axis: readonly T[], value: Record<StyleKey, number>): T {
  let best = axis[0];
  for (const key of axis) if (value[key] > value[best] + 1e-9) best = key;
  return best;
}

/** The styles a player is most at home in. */
export function playerLean(player: StylePlayer): StylePick {
  const apt = playerStyleScores(player);
  return { game: bestOf(GAME_STYLES, apt), plays: bestOf(PLAYS, apt) };
}

function meanOver(players: readonly Record<StyleKey, number>[]): Record<StyleKey, number> {
  const out = {} as Record<StyleKey, number>;
  for (const key of STYLE_KEYS) out[key] = players.length ? r6(players.reduce((s, p) => s + p[key], 0) / players.length) : 0;
  return out;
}

/** The pick a trio leans to: what an AI side plays, and what the user's coach would build on. */
export function leanOfTrio(players: readonly StylePlayer[]): StylePick {
  const scores = meanOver(players.slice(0, 3).map(playerStyleScores));
  return players.length === 0 ? { game: "balanced", plays: "passing" } : { game: bestOf(GAME_STYLES, scores), plays: bestOf(PLAYS, scores) };
}

/** What a side drilled by a coach of this quality (0 to 1) knows of its own styles, and of the others. */
export function coachedKnow(quality: number | null | undefined, own: boolean): number {
  const q = clamp(quality ?? GP.defaultCoachQuality, 0, 1);
  const row = own ? GP.ownKnow : GP.otherKnow;
  return r3(row.base + row.perQuality * q);
}

/**
 * An AI side's identity: the styles its three starters lean to, known as well
 * as its coach drills them. An empty lineup reads as a balanced passing side.
 */
export function teamStyleFor(players: readonly StylePlayer[], coachQuality?: number | null): TeamStyle {
  const starters = players.slice(0, 3);
  const lean = leanOfTrio(starters);
  const apt = meanOver(starters.map(playerAptitude));
  const fit = (key: StyleKey, own: boolean) => fitOf(apt[key], coachedKnow(coachQuality, own));
  return {
    game: { natural: lean.game, fit: { pressure: fit("pressure", lean.game === "pressure"), balanced: fit("balanced", lean.game === "balanced"), counter: fit("counter", lean.game === "counter") } },
    plays: { natural: lean.plays, fit: { demos: fit("demos", lean.plays === "demos"), passing: fit("passing", lean.plays === "passing"), solo: fit("solo", lean.plays === "solo") } },
  };
}

/**
 * The user's side: the club's game plan is what it plays, and each starter's
 * fit is his own (`playerFit`). A missing starter counts as a man who knows nothing.
 */
export function clubStyleFor(fits: readonly Record<StyleKey, number>[], plan: StylePick): TeamStyle {
  const seats = Math.max(3, fits.length);
  const mean = (key: StyleKey) => r3(fits.reduce((s, f) => s + f[key], 0) / seats);
  return {
    game: { natural: plan.game, fit: { pressure: mean("pressure"), balanced: mean("balanced"), counter: mean("counter") } },
    plays: { natural: plan.plays, fit: { demos: mean("demos"), passing: mean("passing"), solo: mean("solo") } },
  };
}

function r3(x: number): number {
  return Math.round(x * 1000) / 1000;
}
function r6(x: number): number {
  return Math.round(x * 1e6) / 1e6;
}

/** What one axis is playing now (the plan's, else its own). */
export function playedOn<T extends string>(axis: StyleAxis<T>): T {
  return axis.played ?? axis.natural;
}

/** The pick a side plays this series. */
export function playedStyle(style: TeamStyle): StylePick {
  return { game: playedOn(style.game), plays: playedOn(style.plays) };
}

/** A side's fit in one style of either axis. */
export function fitIn(style: TeamStyle, key: StyleKey): number {
  return isGameStyle(key) ? style.game.fit[key] : style.plays.fit[key];
}

/** The matchup cap of the axis `key` belongs to. */
export function matchupCapOf(key: StyleKey): number {
  return isGameStyle(key) ? GP.matchupCap.game : GP.matchupCap.plays;
}

/** What playing `key` at `fit` gives (or costs) by itself, per game, in rating points. */
export function executionOf(fit: number): number {
  return GP.execPerFit * (clamp(fit, 0, 1) - GP.execPar);
}

/**
 * Per-game matchup bonus for `team` against `opponent`, in rating points: on
 * each axis, cap x fit when its played style beats the opponent's. 0 without a
 * style on either side.
 */
export function styleMatchupBonus(team: TournamentTeam, opponent: TournamentTeam): number {
  if (!team.style || !opponent.style) return 0;
  const mine = playedStyle(team.style);
  const theirs = playedStyle(opponent.style);
  let bonus = 0;
  if (gameStyleBeats(mine.game) === theirs.game) bonus += GP.matchupCap.game * fitIn(team.style, mine.game);
  if (playsBeat(mine.plays) === theirs.plays) bonus += GP.matchupCap.plays * fitIn(team.style, mine.plays);
  return bonus;
}

/** Per-game execution of the played styles, in rating points (0 without a style). */
export function styleExecution(team: TournamentTeam): number {
  if (!team.style) return 0;
  const mine = playedStyle(team.style);
  return executionOf(fitIn(team.style, mine.game)) + executionOf(fitIn(team.style, mine.plays));
}

/** Proficiency in words: how many of `CAREER_GAME_PLAN.levels` a fit has passed (0 to 3). */
export type FitLevel = 0 | 1 | 2 | 3;
export function fitLevelOf(fit: number): FitLevel {
  return GP.levels.filter((x) => fit >= x - 1e-9).length as FitLevel;
}

// ---------------------------------------------------------------------------
// Saves from before R470 (the five-style cycle)
// ---------------------------------------------------------------------------

/** The v2.1 style a frozen event team may still carry. */
interface LegacyTeamStyle {
  natural: string;
  fit: Record<string, number>;
  played?: string;
}

const LEGACY_GAME: Record<string, GameStyleId> = { pressure: "pressure", possession: "balanced", counter: "counter", individual: "balanced", teamplay: "balanced" };
const LEGACY_PLAYS: Record<string, PlaysId> = { pressure: "demos", possession: "passing", counter: "passing", individual: "solo", teamplay: "passing" };

/** True for a style already on the two axes. */
export function isTeamStyle(style: unknown): style is TeamStyle {
  return typeof style === "object" && style !== null && "game" in style && "plays" in style;
}

/** An old five-style identity on the two axes, for an event in progress when the update lands. */
export function convertLegacyStyle(old: unknown): TeamStyle | undefined {
  if (isTeamStyle(old)) return old;
  const o = old as LegacyTeamStyle | null | undefined;
  if (!o || typeof o !== "object" || !o.fit) return undefined;
  const f = (id: string) => clamp(o.fit[id] ?? GP.aptBase, 0, 1);
  const top = f(o.natural);
  return {
    game: { natural: LEGACY_GAME[o.natural] ?? "balanced", fit: { pressure: f("pressure"), counter: f("counter"), balanced: LEGACY_GAME[o.natural] === "balanced" ? top : Math.max(f("possession"), f("teamplay")) } },
    plays: {
      natural: LEGACY_PLAYS[o.natural] ?? "passing",
      fit: { demos: f("pressure"), solo: f("individual"), passing: LEGACY_PLAYS[o.natural] === "passing" ? top : Math.max(f("possession"), f("teamplay")) },
    },
  };
}
