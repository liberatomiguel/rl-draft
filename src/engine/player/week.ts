/** Player Career: what a block of the week does. Pure (a draft save is changed). */

import {
  PC_ENERGY as E,
  PC_FORM as F,
  PC_GROWTH as G,
  PC_MOOD as M,
  PC_RANKED,
  PC_TEAM as T,
  PC_TIME,
  PC_TRAIN,
  RHYTHM,
  STAFF_FX,
  STATS,
  TEAM_FOCUS,
  TRAIT_FX,
  type ActivityId,
  type TeamFocus, PC_CONTENT, type ContentKind } from "@/config/playerCareer";
import type { Block, BlockDone, BlockLog, PlayerSave, ScenePlayer } from "./types";
import { record } from "./studio";
import { ageAt, weekInfo, weekNo } from "./calendar";
import { learn } from "./growth";
import { addMood, comfortOf, count, gearLevel, gearStep, pay, structure } from "./life";
import { news } from "./news";
import { coachProgram, programKnown, programOpen, runProgram, withMentor } from "./programs";
import { clampN, rngOf, round2 } from "./rand";
import { nightQueue, peakRank, teamRating } from "./ranked";
import { matesOf, moveForm } from "./team";
import { addChem, addPrep, mmrNow, newSession, noteGames, playOut, settleSession } from "./session";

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

/** The week nobody planned, by where he is: alone, with a team, or in the week of something big (PC125). */
export function rhythmOf(s: PlayerSave): readonly [Block, Block, Block] {
  const n = weekNo(s.clock.s, s.clock.w);
  if (!s.team) return RHYTHM.solo[n % RHYTHM.solo.length];
  const { official, special } = weekInfo(s.clock.w, s.clock.s);
  const big = s.team.kind === "org" || ageAt(s.clock.s) >= PC_TIME.rlcsAge ? official ?? special : special;
  const list = big ? RHYTHM.big : RHYTHM.team;
  return list[n % list.length];
}
/** Monday, or a new team: the week ahead, unless he plans his own. */
export function planWeek(s: PlayerSave): void {
  if (s.plan.own) return;
  const mates = matesOf(s);
  const n = weekNo(s.clock.s, s.clock.w);
  // The team day that closes a week is with one of them alone, in turn.
  s.plan.blocks = rhythmOf(s).map((b, i) => ({ ...b, ...(b.a === "team" && i === 2 && mates.length ? { m: mates[(n >> 2) % Math.min(2, mates.length)].id } : {}) })) as unknown as PlayerSave["plan"]["blocks"];
  // The week before a Major or Worlds a club goes away to train, when he can pay for it many times over (PC153).
  if (s.team?.kind === "org" && s.clock.w < PC_TIME.weeks && activityOpen(s, "camp") && s.me.money >= campPrice(s) * T.camp.spare) {
    const { official } = weekInfo(s.clock.w + 1, s.clock.s);
    if (official === "major" || official === "worlds") return void (s.plan.blocks[0] = { a: "camp" });
  }
  // With a studio, one training of the week is a day to record (PC139); never in the week of something big.
  const every = PC_CONTENT.every[gearLevel(s, "studio")];
  const at = RHYTHM.big.includes(rhythmOf(s)) ? -1 : s.plan.blocks.findIndex((b) => b.a === "train");
  if (every && n % every === 0 && at >= 0) s.plan.blocks[at] = { a: "content", c: CONTENT_KINDS[Math.floor(n / every) % CONTENT_KINDS.length] };
}
export const CONTENT_KINDS = Object.keys(PC_CONTENT.kinds) as ContentKind[];

/** What the routine will really do with a block: tired, he rests; closed or never tried, the closest thing he knows. */
export function settledBlock(s: PlayerSave, b: Block): { b: Block; auto: boolean } {
  if (s.plan.autoRest && b.a !== "rest" && s.me.energy < E.autoRest) return { b: { a: "rest" }, auto: true };
  const ok = b.a !== "camp" && activityOpen(s, b.a) && actKnown(s, b.a);
  if (ok && b.a === "train") return { b: { a: "train", p: b.p && programOpen(s, b.p) && programKnown(s, b.p) ? b.p : coachProgram(s, true) }, auto: false };
  if (ok) return { b: b.a === "ranked" ? { ...b, q: b.q ?? nightQueue(s) } : b, auto: false };
  const alt = (["train", "ranked"] as const).find((a) => a !== b.a && actKnown(s, a));
  return { b: alt === "train" ? { a: "train", p: coachProgram(s, true) } : alt ? { a: alt, q: nightQueue(s) } : { a: "rest" }, auto: false };
}

/** The part of the game the team works on: his pick, or what the last scrims asked for. */
export const teamFocusOf = (s: PlayerSave): TeamFocus => (s.plan.focus !== "auto" ? s.plan.focus : s.team?.report && !s.team.report.used ? s.team.report.worst : [...TEAM_FOCUS].sort((a, b) => (s.team?.prep[a] ?? 0) - (s.team?.prep[b] ?? 0))[0]);

/** An afternoon with one mate: he grows, and the two of them play better together. The rest of the board gets a little. */
function runDuo(s: PlayerSave, log: BlockLog, mate: ScenePlayer): void {
  const t = s.team!;
  log.mate = mate.n;
  // A club's player grows with his club: what he gets here is chemistry.
  if (t.kind !== "org") mate.o = round2(Math.max(mate.o, Math.min(mate.p, mate.o + T.duo.grow)));
  log.prep = {};
  for (const k of TEAM_FOCUS) log.prep[k] = addPrep(s, k, T.prep.focus * T.duo.prep * (1 / 3));
  log.chem = addChem(s, T.duo.chem);
  const x = structure(s);
  for (const k of STATS) learn(s, k, G.team.spread * x * withMentor(s, k), log.g);
  learn(s, "experience", G.team.experience * x * withMentor(s, "experience"), log.g);
  learn(s, "consistency", G.team.consistency * x * withMentor(s, "consistency"), log.g);
  teamRating(s);
  count(s, "team");
}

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
    if (log.grade !== undefined && log.grade >= 2) moveForm(s, F.drill);
  } else if (b.a === "team") {
    const mate = b.m ? matesOf(s).find((p) => p.id === b.m) : undefined;
    if (mate) runDuo(s, log, mate);
    else runTeam(s, log, teamFocusOf(s), false);
  }
  else if (b.a === "camp") {
    pay(s, "trip", -campPrice(s), "camp");
    s.campAt = weekNo(s.clock.s, s.clock.w);
    runTeam(s, log, teamFocusOf(s), true);
  } else if (b.a === "content") {
    const got = record(s, b.c, b.t);
    log.c = got.c;
    log.due = got.due;
    count(s, "content");
  }
  if (b.a === "rest" && s.me.energy < G.tiredFrom) moveForm(s, F.rest);
  closeBlock(s, b, log);
  return log;
}

/** The routine's block: games run at once, on the plan he left. */
export function autoBlock(s: PlayerSave, planned: Block): BlockLog {
  if (s.me.out > 0) return outBlock(s);
  const { b, auto } = settledBlock(s, planned);
  let log: BlockLog;
  if (b.a === "ranked" || b.a === "scrim") {
    const x = newSession(s, b.a, { q: b.q, up: b.up });
    const peak = peakRank(s);
    const mmr = mmrNow(s);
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
  s.me.form = round2(s.me.form * F.week);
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
