/**
 * The club's game plan (R470): the game style and the plays the manager sets
 * on the Squad screen (`CareerIdentity.gamePlan`), and how well each player of
 * the squad knows them (`SquadPlayer.styleKnow`).
 *
 * The rules of the two axes live in styles.ts; this file is the user's side of
 * them: a player's proficiency, the trio's, what a training day or an official
 * series teaches, and what is forgotten. Pure: no RNG, no React.
 */

import { CAREER_DEV, CAREER_GAME_PLAN as GP } from "@/config/balance";
import { clamp } from "@/lib/util";
import type { StatKey, StyleKey, StylePick, TeamStyle } from "../types";
import { statsFromView } from "./development";
import { clubStyleFor, coachedKnow, fitOf, GAME_STYLES, leanOfTrio, playerAptitude, playerLean, PLAYS, STYLE_KEYS, styleWeightsOf, type StylePlayer } from "./styles";
import type { CareerIdentity, GamePlan, SquadPlayer } from "./types";

type StyleBody = Pick<SquadPlayer, "overall" | "attrOffsets" | "archetype" | "styleKnow">;

const r4 = (n: number): number => Math.round(n * 10000) / 10000;

const styleBody = (p: Pick<StyleBody, "overall" | "attrOffsets" | "archetype">): StylePlayer => ({ stats: statsFromView(p), archetype: p.archetype });

/** What a player has learnt of a style. One never trained here reads what he brought (GP.signingKnow). */
export function playerKnow(p: StyleBody, key: StyleKey): number {
  const known = p.styleKnow?.[key];
  if (known !== undefined) return clamp(known, 0, 1);
  const lean = playerLean(styleBody(p));
  return lean.game === key || lean.plays === key ? GP.signingKnow.lean : GP.signingKnow.other;
}

/** A player's proficiency in each of the six styles (0 to 1). */
export function playerFits(p: StyleBody): Record<StyleKey, number> {
  const apt = playerAptitude(styleBody(p));
  const out = {} as Record<StyleKey, number>;
  for (const key of STYLE_KEYS) out[key] = fitOf(apt[key], playerKnow(p, key));
  return out;
}

/** The pick a squad leans to: its three best players' attributes. */
export function squadLeanOf(squad: readonly StyleBody[]): StylePick {
  const best = [...squad].sort((a, b) => b.overall - a.overall).slice(0, 3);
  return leanOfTrio(best.map(styleBody));
}

/** The club's game plan; a career without one yet (a save from before R470) plays what its squad leans to. */
export function gamePlanOf(identity: Pick<CareerIdentity, "gamePlan">, squad: readonly StyleBody[]): StylePick {
  return identity.gamePlan ?? squadLeanOf(squad);
}

/** The user's side on the two axes: the plan, and the fielded players' proficiency. */
export function clubStyleOf(fielded: readonly StyleBody[], identity: Pick<CareerIdentity, "gamePlan">): TeamStyle {
  return clubStyleFor(fielded.map(playerFits), gamePlanOf(identity, fielded));
}

/** The fielded trio's proficiency in the plan, 0 to 1 an axis. */
export function planFitOf(fielded: readonly StyleBody[], identity: Pick<CareerIdentity, "gamePlan">): { game: number; plays: number } {
  const s = clubStyleOf(fielded, identity);
  return { game: r4(s.game.fit[s.game.natural]), plays: r4(s.plays.fit[s.plays.natural]) };
}

/** A squad that has worked under a coach of this quality knows the plan, and a little of the rest. */
export function seededKnow(plan: StylePick, coachQuality: number | null): Record<StyleKey, number> {
  const out = {} as Record<StyleKey, number>;
  for (const key of STYLE_KEYS) out[key] = coachedKnow(coachQuality ?? 0, key === plan.game || key === plan.plays);
  return out;
}

/** Gives a career its game plan and its squad what it knows of it. Does nothing when there is one. */
export function seedGamePlan(save: { identity: CareerIdentity; squad: SquadPlayer[] }, coachQuality: number | null): void {
  if (save.identity.gamePlan) return;
  const plan: GamePlan = squadLeanOf(save.squad);
  save.identity = { ...save.identity, gamePlan: plan }; // a copy: a new career's identity is the caller's own object
  const know = seededKnow(plan, coachQuality);
  for (const p of save.squad) if (!p.styleKnow) p.styleKnow = { ...know };
}

// ---------------------------------------------------------------------------
// Learning
// ---------------------------------------------------------------------------

/** What one training day teaches: a share of a full session per axis (0 = nothing on it). */
export interface StyleLesson {
  game: number;
  plays: number;
}
export const NO_LESSON: StyleLesson = { game: 0, plays: 0 };

/**
 * One training day for one player: every style loses a little of what is
 * known, the set ones less, and the day's lesson closes part of what is left.
 * `strength` = the coach's (× the load), `share` = the day's (an event week
 * trains at half).
 */
export function learnDay(p: StyleBody, plan: StylePick, lesson: StyleLesson, strength: number, share = 1): Record<StyleKey, number> {
  const out = {} as Record<StyleKey, number>;
  for (const key of STYLE_KEYS) {
    const set = key === plan.game || key === plan.plays;
    const kept = playerKnow(p, key) * (1 - (set ? GP.learn.forgetSet : GP.learn.forgetOther));
    const dose = key === plan.game ? lesson.game : key === plan.plays ? lesson.plays : 0;
    out[key] = r4(clamp(kept + GP.learn.perSession * dose * strength * share * (1 - kept), 0, 1));
  }
  return out;
}

/** Official series teach the plan by playing it. */
export function learnSeries(p: StyleBody, plan: StylePick, series: number): Partial<Record<StyleKey, number>> {
  const out: Partial<Record<StyleKey, number>> = { ...p.styleKnow };
  for (const key of [plan.game, plan.plays] as StyleKey[]) {
    const know = playerKnow(p, key);
    out[key] = r4(clamp(1 - (1 - know) * Math.pow(1 - GP.learn.perSeries, Math.max(0, series)), 0, 1));
  }
  return out;
}

// ---------------------------------------------------------------------------
// The attribute a player works on
// ---------------------------------------------------------------------------

/**
 * The attribute the staff picks for a player who has none set: the one the
 * club's plan asks most of, where he still has room (his offset below the cap,
 * the attribute below 99) and is furthest behind.
 */
export function planFocusFor(p: Pick<SquadPlayer, "overall" | "attrOffsets">, plan: StylePick): StatKey {
  const game = styleWeightsOf(plan.game);
  const plays = styleWeightsOf(plan.plays);
  const stats = statsFromView(p);
  let best: StatKey = "consistency";
  let bestScore = -Infinity;
  for (const key of Object.keys(stats) as StatKey[]) {
    const weight = game[key] + plays[key];
    if (weight <= 0) continue;
    const full = stats[key] >= 99 || (p.attrOffsets[key] ?? 0) >= CAREER_DEV.attrOffsetCap - 1e-9;
    const score = (full ? -10 : 0) + weight + GP.focusNeed * (p.overall - stats[key]);
    if (score > bestScore + 1e-9) {
      best = key;
      bestScore = score;
    }
  }
  return best;
}

/** Both axes, for the screens that list them. */
export const GAME_PLAN_AXES = { game: GAME_STYLES, plays: PLAYS } as const;
