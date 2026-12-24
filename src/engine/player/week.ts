/** Player Career: what a block of the week does. Pure (a draft save is changed). */

import {
  PC_ENERGY as E,
  PC_GROWTH as G,
  PC_MOOD as M,
  PC_RANKED,
  PC_TEAM as T,
  PC_TRAIN,
  STAFF_FX,
  STATS,
  TEAM_FOCUS,
  TRAIT_FX,
  type ActivityId,
  type TeamFocus,
} from "@/config/playerCareer";
import type { Block, BlockDone, BlockLog, PlayerSave } from "./types";
import { ageAt, weekNo } from "./calendar";
import { learn } from "./growth";
import { addMood, comfortOf, count, gearLevel, gearStep, makeContent, pay, structure } from "./life";
import { news } from "./news";
import { coachProgram, programKnown, programOpen, runProgram, withMentor } from "./programs";
import { clampN, rngOf, round2 } from "./rand";
import { coachQueue, teamRating, topPeak } from "./ranked";
import { addChem, addPrep, newSession, noteGames, playOut, settleSession } from "./session";

export type ActLock = "team" | "chapter" | "studio" | "money" | "gap";

/** Why an activity is closed, or null. */
export function activityLock(s: PlayerSave, a: ActivityId): ActLock | null {
  if (a === "team" || a === "scrim") return s.team ? null : "team";
  if (a === "content") return gearLevel(s, "studio") > 0 ? null : "studio";
  if (a === "camp") {
    if (s.path.ch < 6) return "chapter";
    if (!s.team) return "team";
    if (weekNo(s.clock.s, s.clock.w) - s.campAt < T.camp.gap) return "gap";
    return s.me.money < campPrice(s) ? "money" : null;
  }
  return null;
}
export const activityOpen = (s: PlayerSave, a: ActivityId): boolean => activityLock(s, a) === null;
export const campPrice = (s: PlayerSave): number => Math.max(T.camp.floor, Math.round(((s.team?.wage ?? 0) * T.camp.wages) / 10) * 10);

export const actKnown = (s: PlayerSave, a: ActivityId): boolean => a === "rest" || s.known.act.includes(a);
const know = (s: PlayerSave, a: ActivityId): boolean => {
  if (actKnown(s, a)) return false;
  s.known.act.push(a);
  return true;
};

export function blockCost(s: PlayerSave, b: Block, games: number = PC_RANKED.full): number {
  const base = E.cost[b.a];
  if (base < 0) {
    const mult = 1 + gearStep(s, "home") + (s.me.traits.includes("goodSleeper") ? TRAIT_FX.goodSleeper : 0) + (s.staff.includes("performance") ? STAFF_FX.performance : 0);
    return Math.round(base * mult);
  }
  const share = b.a === "ranked" ? games / PC_RANKED.full : b.a === "train" && b.p === "replay" ? PC_TRAIN.light : 1;
  return Math.round(base * share * (1 - gearStep(s, "chair")) * (s.me.traits.includes("ironSchedule") ? 1 - TRAIT_FX.ironSchedule : 1) * 10) / 10;
}

/** What the routine will really do with a block: tired, he rests; closed or never tried, the closest thing he knows. */
export function settledBlock(s: PlayerSave, b: Block): { b: Block; auto: boolean } {
  if (s.plan.autoRest && b.a !== "rest" && s.me.energy < E.autoRest) return { b: { a: "rest" }, auto: true };
  const ok = b.a !== "camp" && activityOpen(s, b.a) && actKnown(s, b.a);
  if (ok && b.a === "train") return { b: { a: "train", p: b.p && programOpen(s, b.p) && programKnown(s, b.p) ? b.p : coachProgram(s, true) }, auto: false };
  if (ok) return { b: b.a === "ranked" ? { ...b, q: b.q ?? coachQueue(s) } : b, auto: false };
  const alt = (["train", "ranked"] as const).find((a) => a !== b.a && actKnown(s, a));
  return { b: alt === "train" ? { a: "train", p: coachProgram(s, true) } : alt ? { a: alt, q: coachQueue(s) } : { a: "rest" }, auto: false };
}

/** The part of the game the team works on: his pick, or what the last scrims asked for. */
export const teamFocusOf = (s: PlayerSave): TeamFocus => (s.plan.focus !== "auto" ? s.plan.focus : s.team?.report && !s.team.report.used ? s.team.report.worst : [...TEAM_FOCUS].sort((a, b) => (s.team?.prep[a] ?? 0) - (s.team?.prep[b] ?? 0))[0]);

function runTeam(s: PlayerSave, log: BlockLog, focus: TeamFocus, camp: boolean): void {
  const t = s.team!;
  const plan = t.report && !t.report.used && t.report.worst === focus;
  log.prep = {};
  for (const k of TEAM_FOCUS) log.prep[k] = addPrep(s, k, camp ? T.camp.prep : k === focus ? T.prep.focus * (plan ? 1 + T.planBonus : 1) : T.prep.other);
  if (plan) t.report!.used = true;
  log.chem = addChem(s, camp ? T.camp.chem : T.chemTeam);
  t.trust = clampN(t.trust + 1, 0, 100);
  const x = structure(s) * (camp ? T.camp.growth : 1);
  for (const k of STATS) learn(s, k, G.team.spread * x * withMentor(s, k), log.g);
  learn(s, "experience", G.team.experience * x * withMentor(s, "experience"), log.g);
  learn(s, "consistency", G.team.consistency * x * withMentor(s, "consistency"), log.g);
  for (const p of t.mates) p.o = round2(Math.max(p.o, Math.min(p.p, p.o + T.mateGrow)));
  teamRating(s);
  count(s, "team");
}

/** Energy, mood and the memory of having done it. Everything a block costs goes through here. */
export function closeBlock(s: PlayerSave, b: Block, log: BlockLog, games?: number): void {
  const before = s.me.energy;
  s.me.energy = round2(clampN(before - blockCost(s, b, games), 0, E.max));
  log.energy = round2(s.me.energy - before);
  const prev = s.log[s.log.length - 1] ?? s.lastLog[s.lastLog.length - 1];
  const mood = (b.a === "rest" ? M.rest : b.a === "content" ? M.content : 0) + (b.a !== "rest" && prev?.a === b.a ? M.repeat : 0) + (s.me.energy < M.tiredFrom && b.a !== "rest" ? M.tired : 0);
  log.mood = round2((log.mood ?? 0) + (mood ? addMood(s, mood) : 0));
  if (know(s, b.a)) log.first = true;
}

const blank = (a: ActivityId): BlockLog => ({ a, g: {}, energy: 0, mood: 0 });

/** A block away from the pitch or at the training ground. `perf` when he played it himself. */
export function runBlock(s: PlayerSave, b: Block, perf?: number): BlockLog {
  const log = blank(b.a);
  if (b.a === "train") {
    const p = b.p && programOpen(s, b.p) ? b.p : coachProgram(s, perf === undefined);
    runProgram(s, p, log, perf);
    b = { a: "train", p };
  } else if (b.a === "team") runTeam(s, log, teamFocusOf(s), false);
  else if (b.a === "camp") {
    pay(s, "trip", -campPrice(s), "camp");
    s.campAt = weekNo(s.clock.s, s.clock.w);
    runTeam(s, log, teamFocusOf(s), true);
  } else if (b.a === "content") {
    const got = makeContent(s);
    log.money = got.money;
    log.fans = got.fans;
    count(s, "content");
  }
  closeBlock(s, b, log);
  return log;
}

/** The routine's block: games run at once, on the plan he left. */
export function autoBlock(s: PlayerSave, planned: Block): BlockLog {
  if (s.me.out > 0) return outBlock(s);
  const { b, auto } = settledBlock(s, planned);
  let log: BlockLog;
  if (b.a === "ranked" || b.a === "scrim") {
    const x = newSession(s, b.a, { q: b.q, games: s.plan.games });
    const peak = topPeak(s);
    const mmr = s.me.q[x.q].mmr;
    playOut(s, x);
    noteGames(s, x);
    log = settleSession(s, x, peak, mmr).log;
    closeBlock(s, b, log, x.games.length);
  } else log = runBlock(s, b);
  if (auto) log.auto = true;
  return log;
}

export function outBlock(s: PlayerSave): BlockLog {
  const e = Math.min(E.max - s.me.energy, 14);
  s.me.energy = round2(s.me.energy + e);
  return { ...blank("rest"), energy: round2(e), out: true };
}

/** The end of the week: a night's sleep, form cooling, the team losing some of its edge, the odd burnout. */
export function restWeek(s: PlayerSave): void {
  if (s.me.out > 0) s.me.out -= 1;
  else if (s.me.energy < E.burnout && rngOf(s.seed, `burn:${s.clock.s}:${s.clock.w}`).chance(E.burnoutChance)) {
    s.me.out = 1;
    s.me.form = clampN(s.me.form - 2, -10, 10);
    news(s, "burnout", {});
  }
  s.me.energy = round2(clampN(s.me.energy + E.weekly, 0, E.max));
  s.me.mood = round2(s.me.mood + (M.base + comfortOf(s) - s.me.mood) * M.pull);
  const t = s.team;
  if (!t) return;
  t.chem = round2(t.chem + (T.chemRest - t.chem) * T.chemCool);
  for (const k of TEAM_FOCUS) t.prep[k] = round2(t.prep[k] * T.prep.decay);
  if (t.kind !== "org") {
    // Young teammates keep growing too, a little faster than the calendar needs.
    const young = ageAt(s.clock.s) <= 17 ? 1 : 0.6;
    for (const p of t.mates) p.o = round2(Math.max(p.o, Math.min(p.p, p.o + T.mateGrow * young)));
  }
}

export const beforeOf = (s: PlayerSave, ovr: number): BlockDone["before"] => ({ ovr: round2(ovr), attrs: { ...s.me.attrs } });
