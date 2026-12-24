/**
 * Matchday decisions (v2.1 slice 3, docs/MATCHDAY-SPEC.md §6–§7): the series
 * plan, the momentum meter and the coach's choices. Pure helpers, no RNG
 * cursor: every "chance" here is a hash of the series seed and a fixed key,
 * so a decision never moves the series RNG and a reload replays it exactly.
 *
 * match.ts reads `planShift`, `kickoffFactor`, `momentumTerm` and
 * `updateMomentum`; the step drivers (matchdaySeries.ts) and the store read
 * the rest. Everything is gated by the side's `matchday` mark
 * (FEATURES.matchdayDecisions): unmarked sides never reach this file.
 */

import { CAREER_CLUB_PREP as CP, CAREER_GAME_PLAN as GP, CAREER_MATCHDAY as MD, SIMULATION as SIM } from "@/config/balance";
import { clamp } from "@/lib/util";
import type { GameStyleId, KickoffPlan, PlaysId, SeriesPlan, Stats, StyleKey, StylePick, StyleReads, TournamentTeam } from "../types";
import { deriveSeed } from "./seeds";
import { executionOf, fitIn, GAME_STYLES, gameStyleBeats, isGameStyle, matchupCapOf, PLAYS, playedStyle, playsBeat, styleExecution, styleKeyBeats } from "./styles";
import { bigGameScale, traitCount } from "./traits";

export const DEFAULT_PLAN: SeriesPlan = { kickoff: "standard" };

/** A series' matchday layer (plain JSON, persisted with the SeriesState). */
export interface MatchdaySeriesState {
  planA: SeriesPlan;
  planB: SeriesPlan;
  /** The momentum meters, −momentumMax..+momentumMax. */
  momentumA: number;
  momentumB: number;
  /** One timeout per side per series. */
  timeoutA: boolean;
  timeoutB: boolean;
  /** The series seed the coach / AI decisions hash from (0 for a world series). */
  seed: number;
  /**
   * rc9 MATCHDAY (R243): the user's series only (matchdaySeries.playUserGame):
   * what the plan did in each game, read back for the line after the series.
   * Never read by the simulation.
   */
  userLog?: PlanLogEntry[];
  /** rc9: rating points of momentum a timeout cleared, until the next game logs it. */
  cutA?: number;
  cutB?: number;
}

/** rc9 MATCHDAY (R243): one game of the user's series, as the plan played it. */
export interface PlanLogEntry {
  /** 1-based game index. */
  game: number;
  /** What each side played on the two axes (null = no style on that side). */
  mine: StylePick | null;
  theirs: StylePick | null;
  /** The style matchup this game, both axes: the user's bonus minus the opponent's, rating points. */
  edge: number;
  /** The user marked the opponent's playmaker this game. */
  marked: boolean;
  kickoff: KickoffPlan;
  won: boolean;
  /** Rating points of their momentum the user's timeout cleared before this game. */
  timeoutCut?: number;
}

export function initMatchday(planA?: SeriesPlan, planB?: SeriesPlan, seed = 0): MatchdaySeriesState {
  return {
    planA: { ...(planA ?? DEFAULT_PLAN) },
    planB: { ...(planB ?? DEFAULT_PLAN) },
    momentumA: 0,
    momentumB: 0,
    timeoutA: false,
    timeoutB: false,
    seed: seed >>> 0,
  };
}

/**
 * The quality a side's calls are made at: its coach's, never below the
 * planning floor (R145: a coachless side — null — or a weak coach still has a
 * captain who reads the game; quick without a coach must not fall below today).
 */
export function planningQuality(quality: number | null): number {
  return Math.max(MD.coachlessQuality, quality ?? 0);
}

/** Coach overall → decision quality 0..1 (CAREER_MATCHDAY.coachQualityRange). */
export function coachQualityOf(overall: number): number {
  const [lo, hi] = MD.coachQualityRange;
  return Math.round(clamp((overall - lo) / (hi - lo), 0, 1) * 1000) / 1000;
}

/** The starter who makes the special plays: the best mechanics + offense (ties → the earlier one). */
export function playmakerIndexOf(players: readonly { stats: Stats }[]): number {
  let best = 0;
  let bestScore = -Infinity;
  players.slice(0, 3).forEach((p, i) => {
    const score = p.stats.mechanics + p.stats.offense;
    if (score > bestScore) {
      best = i;
      bestScore = score;
    }
  });
  return best;
}

/** A side with its plan's styles as the ones played (the same object when nothing changes). */
export function withPlayed(team: TournamentTeam, plan: Pick<SeriesPlan, "game" | "plays">): TournamentTeam {
  if (!team.style) return team;
  const { game, plays } = team.style;
  if ((!plan.game || game.played === plan.game) && (!plan.plays || plays.played === plan.plays)) return team;
  return {
    ...team,
    style: {
      game: plan.game ? { ...game, played: plan.game } : game,
      plays: plan.plays ? { ...plays, played: plan.plays } : plays,
    },
  };
}

/** The styles a side plays under `plan`: the plan's, else its own. */
export function shownStyle(team: TournamentTeam, plan: Pick<SeriesPlan, "game" | "plays">): StylePick | undefined {
  return team.style ? { game: plan.game ?? team.style.game.natural, plays: plan.plays ?? team.style.plays.natural } : undefined;
}

/** The plan's own shift per game (R470): how well the side executes both styles, and the mark, within ±planCap. */
export function planShift(team: TournamentTeam, opponent: TournamentTeam, plan: SeriesPlan): number {
  let shift = styleExecution(withPlayed(team, plan));
  if (plan.mark !== undefined) shift += plan.mark !== (opponent.playmakerIndex ?? 0) ? MD.markWrongCost : MD.markRightCost;
  return clamp(shift, -MD.planCap, MD.planCap);
}

/**
 * rc.3 club prep (SPEC-PYRAMID §3.1/§3.4): the side's prep edge this game, in
 * the briefing slot (match.ts adds it inside ±combinedCap): the flat edge
 * (the bootcamp's LAN share) plus the study bonus, on each axis where
 * the opponent plays its natural style and this side's played one beats it,
 * within ±edgeCap. 0 without `prep`.
 */
export function prepEdgeOf(team: TournamentTeam, opponent: TournamentTeam): number {
  const p = team.prep;
  if (!p) return 0;
  let edge = p.edge ?? 0;
  if (p.study && team.style && opponent.style) {
    const mine = playedStyle(team.style);
    const theirs = playedStyle(opponent.style);
    if (theirs.game === opponent.style.game.natural && gameStyleBeats(mine.game) === theirs.game) edge += p.study * GP.studyShare.game;
    if (theirs.plays === opponent.style.plays.natural && playsBeat(mine.plays) === theirs.plays) edge += p.study * GP.studyShare.plays;
  }
  return clamp(edge, -CP.edgeCap, CP.edgeCap);
}

/**
 * rc9 MATCHDAY (R242): what marking `opponent`'s playmaker saves per game, in
 * rating points: the special plays it cuts (match.ts gameSide's proc, the same
 * formula). Worth the mark when it beats −markRightCost.
 */
export function markValue(opponent: TournamentTeam): number {
  const n = clamp((opponent.stats.mechanics - SIM.statBaseline) / SIM.statDivisor, -1.2, 1.2);
  const proc = SIM.mechProcBaseChance * (0.5 + Math.max(0, n));
  return MD.markProcCut * proc * SIM.mechProcBonus;
}

/** True when the mark pays for itself against this opponent. */
export function markWorthIt(opponent: TournamentTeam): boolean {
  return markValue(opponent) > -MD.markRightCost;
}

/** True when the opponent's plan marks this side's playmaker. */
export function playmakerMarked(team: TournamentTeam, opponentPlan: SeriesPlan): boolean {
  return opponentPlan.mark !== undefined && opponentPlan.mark === (team.playmakerIndex ?? 0);
}

/** Both kickoff choices, multiplied: the spread on BOTH sides' per-game roll. */
export function kickoffFactor(planA: SeriesPlan, planB: SeriesPlan): number {
  return (MD.kickoffScale[planA.kickoff] ?? 1) * (MD.kickoffScale[planB.kickoff] ?? 1);
}

/** A meter's score shift for one game, within ±momentumCap. */
export function momentumTerm(meter: number): number {
  return clamp(MD.momentumPerPoint * meter, -MD.momentumCap, MD.momentumCap);
}

function r3(x: number): number {
  return Math.round(x * 1000) / 1000;
}

export interface GameOutcome {
  winner: "a" | "b";
  overtime: boolean;
  /** Winner's goals minus loser's. */
  goalDiff: number;
  /** The winner trailed in the series before this game. */
  comeback: boolean;
}

/** Moves both meters after a game (§6: the kind of result and the behaviour traits). */
export function updateMomentum(
  md: MatchdaySeriesState,
  outcome: GameOutcome,
  teamA: TournamentTeam,
  teamB: TournamentTeam,
): MatchdaySeriesState {
  const rout = !outcome.overtime && outcome.goalDiff >= MD.routGoalMargin;
  const winnerTeam = outcome.winner === "a" ? teamA : teamB;
  const loserTeam = outcome.winner === "a" ? teamB : teamA;

  let win = rout ? MD.momentumWinRout : outcome.overtime ? MD.momentumWinOvertime : MD.momentumWinPlain;
  if (outcome.comeback) win += MD.momentumWinComeback;

  // rc.3 club prep (R339): big-game weight on the behaviour traits; every factor is exactly 1 without `prep`.
  let loss = rout ? MD.momentumLossRout : outcome.overtime ? MD.momentumLossOvertime : MD.momentumLossPlain;
  loss += MD.leaderLift * traitCount(loserTeam, "leader") * bigGameScale(loserTeam);
  if (outcome.overtime || rout) loss += MD.hotHeadedDrop * traitCount(loserTeam, "hotHeaded") * bigGameScale(loserTeam);
  if (loss < 0) loss *= Math.max(0, 1 - MD.iceColdDamp * traitCount(loserTeam, "iceCold") * bigGameScale(loserTeam));
  else loss *= Math.max(0, 1 - MD.iceColdDamp * traitCount(winnerTeam, "iceCold") * bigGameScale(winnerTeam));

  const max = MD.momentumMax;
  const decayA = md.momentumA * MD.momentumDecay;
  const decayB = md.momentumB * MD.momentumDecay;
  const aWon = outcome.winner === "a";
  return {
    ...md,
    momentumA: r3(clamp(decayA + (aWon ? win : loss), -max, max)),
    momentumB: r3(clamp(decayB + (aWon ? loss : win), -max, max)),
  };
}

/**
 * The timeout (one per series): clears the opponent's positive momentum, up to
 * CAREER_MATCHDAY.timeoutMax rating points of it. Used even at no value (the
 * player's call). The same state back when the side has none left.
 */
export function applyTimeout(md: MatchdaySeriesState, side: "a" | "b"): MatchdaySeriesState {
  if (side === "a" ? md.timeoutA : md.timeoutB) return md;
  const opp = side === "a" ? md.momentumB : md.momentumA;
  const cut = Math.min(Math.max(0, opp), MD.timeoutMax / MD.momentumPerPoint);
  const points = r3(cut * MD.momentumPerPoint);
  return side === "a"
    ? { ...md, timeoutA: true, momentumB: r3(opp - cut), cutA: points }
    : { ...md, timeoutB: true, momentumA: r3(opp - cut), cutB: points };
}

/**
 * What playing `key` is worth per game for `team`, against an opponent whose
 * style on the same axis is `theirs`: the matchup it wins or concedes, how
 * well the side executes it, and the study bonus when it beats their natural
 * one (R470; rating points).
 */
export function styleValue(team: TournamentTeam, opponent: TournamentTeam, key: StyleKey, theirs: StyleKey): number {
  if (!team.style) return 0;
  const fit = fitIn(team.style, key);
  const beats = styleKeyBeats(key) === theirs;
  let value = executionOf(fit) + (beats ? matchupCapOf(key) * fit : 0);
  if (opponent.style && styleKeyBeats(theirs) === key) value -= matchupCapOf(key) * fitIn(opponent.style, theirs);
  const study = team.prep?.study;
  if (study && beats && opponent.style) {
    const own = isGameStyle(key) ? opponent.style.game.natural : opponent.style.plays.natural;
    if (own === theirs) value += study * (isGameStyle(key) ? GP.studyShare.game : GP.studyShare.plays);
  }
  return value;
}

/** What a whole pick is worth per game against theirs (both axes). */
export function pickValue(team: TournamentTeam, opponent: TournamentTeam, pick: StylePick, theirs: StylePick): number {
  return styleValue(team, opponent, pick.game, theirs.game) + styleValue(team, opponent, pick.plays, theirs.plays);
}

function bestOnAxis<T extends StyleKey>(team: TournamentTeam, opponent: TournamentTeam, axis: readonly T[], natural: T, reads: readonly T[]): T | undefined {
  if (reads.length === 0) return undefined;
  const mean = (key: T) => reads.reduce((s, r) => s + styleValue(team, opponent, key, r), 0) / reads.length;
  let best = natural;
  let bestValue = mean(natural);
  for (const key of axis) {
    const v = mean(key);
    if (v > bestValue + 1e-9) {
      best = key;
      bestValue = v;
    }
  }
  return best === natural ? undefined : best;
}

/**
 * The best change to a side's own styles against a dossier's reads, per axis:
 * the highest mean `styleValue` over what the opponent may play (ties → the
 * natural one). An absent axis = play your own.
 */
export function bestPickAgainstReads(team: TournamentTeam, opponent: TournamentTeam, reads: StyleReads): Partial<StylePick> {
  if (!team.style) return {};
  const game = bestOnAxis<GameStyleId>(team, opponent, GAME_STYLES, team.style.game.natural, reads.game ?? []);
  const plays = bestOnAxis<PlaysId>(team, opponent, PLAYS, team.style.plays.natural, reads.plays ?? []);
  return { ...(game ? { game } : {}), ...(plays ? { plays } : {}) };
}

/** The best change against a known pick (`bestPickAgainstReads` with one read an axis). */
export function bestPickAgainst(team: TournamentTeam, opponent: TournamentTeam, theirs: StylePick): Partial<StylePick> {
  return bestPickAgainstReads(team, opponent, { game: [theirs.game], plays: [theirs.plays] });
}

/** The kickoff a reader of the ratings picks: the favourite plays safe, the underdog aggressive. */
export function kickoffFor(team: TournamentTeam, opponent: TournamentTeam): KickoffPlan {
  const gap = team.rating.total - opponent.rating.total;
  if (gap >= MD.kickoffEdgeGap) return "safe";
  if (gap <= -MD.kickoffEdgeGap) return "aggressive";
  return "standard";
}

/** A deterministic 0..1 from the series seed and a key (no RNG cursor). */
export function decisionUnit(seed: number, key: string): number {
  return deriveSeed(seed, `md:${key}`) / 4294967296;
}

/** A side's coach quality as the engine reads it (an AI side whose builder knew no coach → the default). */
export function aiQualityOf(team: TournamentTeam): number {
  return team.coachQuality ?? MD.aiCoachQualityDefault;
}

/**
 * The coach between games, on the matchday layer alone (R140 rev.: the AI
 * uses it too): the timeout once the opponent's meter is up, and after a loss
 * a style that answers the opponent's plus the kickoff the ratings call for —
 * each the right call with chance = quality. Null quality = nothing. Draws nothing.
 */
export function coachBreakOn(
  md: MatchdaySeriesState,
  side: "a" | "b",
  me: TournamentTeam,
  opp: TournamentTeam,
  quality: number | null,
  ctx: { gamesPlayed: number; lostLast: boolean; adapt?: boolean },
): MatchdaySeriesState {
  if (ctx.gamesPlayed === 0) return md;
  const q = planningQuality(quality);
  const g = ctx.gamesPlayed;
  let next = md;
  const oppMeter = side === "a" ? md.momentumB : md.momentumA;
  const spent = side === "a" ? md.timeoutA : md.timeoutB;
  if (!spent && oppMeter >= MD.timeoutTrigger && decisionUnit(md.seed, `coach:${side}:timeout:${g}`) < q) {
    next = applyTimeout(next, side);
  }
  if (ctx.lostLast) {
    const theirs = shownStyle(opp, side === "a" ? next.planB : next.planA);
    if (theirs && decisionUnit(md.seed, `coach:${side}:adjust:${g}`) < q) {
      const plan: SeriesPlan = { ...(side === "a" ? next.planA : next.planB) };
      // R470: a coach told to keep the club's game plan answers with the kickoff only.
      if (ctx.adapt !== false) {
        delete plan.game;
        delete plan.plays;
        Object.assign(plan, bestPickAgainst(me, opp, theirs));
      }
      plan.kickoff = kickoffFor(me, opp);
      next = side === "a" ? { ...next, planA: plan } : { ...next, planB: plan };
    }
  }
  return next;
}

/**
 * "Leave it to the coach": the pre-series plan. Each part is the right call
 * with chance = quality (never below the planning floor, `planningQuality`),
 * otherwise the default. Quality 1 is the "good manual" policy the probes
 * measure against. R470: with `adapt` false he keeps the side's own styles
 * (the club's game plan) and only calls the kickoff and the mark.
 */
export function coachPlanFor(
  team: TournamentTeam,
  opponent: TournamentTeam,
  quality: number | null,
  seed: number,
  sideKey: string,
  adapt = true,
): SeriesPlan {
  const q = planningQuality(quality);
  const plan: SeriesPlan = { kickoff: "standard" };
  if (adapt && opponent.style) {
    // rc.3 club prep (R338): with a dossier the coach plans against what it shows (the pair when basic).
    const reads = team.prep?.reads ?? { game: [opponent.style.game.natural], plays: [opponent.style.plays.natural] };
    const best = bestPickAgainstReads(team, opponent, reads);
    if (best.game && decisionUnit(seed, `${sideKey}:style`) < q) plan.game = best.game;
    if (best.plays && decisionUnit(seed, `${sideKey}:plays`) < q) plan.plays = best.plays;
  }
  if (decisionUnit(seed, `${sideKey}:kickoff`) < q) plan.kickoff = kickoffFor(team, opponent);
  // rc9 MATCHDAY (R242): the right call is to mark only a playmaker worth it.
  if (opponent.playmakerIndex !== undefined && markWorthIt(opponent) && decisionUnit(seed, `${sideKey}:mark`) < q) {
    plan.mark = opponent.playmakerIndex;
  }
  return plan;
}
