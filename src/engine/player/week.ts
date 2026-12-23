/** Player Career: what a block of the week does. Pure (a draft save is changed). */

import {
  MECHS,
  ORIGINS,
  PC_ENERGY as E,
  PC_GROWTH as G,
  PC_LAB,
  PC_RANKED,
  PC_TEAM,
  STATS,
  TRAIT_FX,
  type ActivityId,
  type MechId,
} from "@/config/playerCareer";
import { specialCardById } from "@/data";
import type { BlockLog, PlayerSave, StatKey } from "./types";
import { ageAt } from "./calendar";
import { coachFocus, learn } from "./growth";
import { PC_DRILL, PC_HOW, PC_PERSONA, type HowId } from "@/config/playerPlays";
import { count } from "./asks";
import { addFans, gearStep, stream } from "./life";
import { addPersona, personaLevel } from "./persona";
import { news } from "./news";
import { playSession, rankIndexOf, rankedXpMult } from "./ranked";
import { clampN, rngOf, round2 } from "./rand";
import { myTeamStrength, teamFacility } from "./team";

export const mechDef = (id: MechId) => MECHS.find((m) => m.id === id)!;

export function mechLevel(s: PlayerSave, id: MechId): number {
  return Math.min(PC_LAB.levels, Math.floor((s.me.mechs[id] ?? 0) / mechDef(id).cost + 1e-6));
}

export function mechOpen(s: PlayerSave, id: MechId): boolean {
  return Object.entries(mechDef(id).need).every(([k, v]) => s.me.attrs[k as StatKey] >= (v as number));
}

/** What the lab works on: his choice, or the first open one not mastered. */
export function labTarget(s: PlayerSave): MechId | null {
  const open = (id: MechId) => mechOpen(s, id) && mechLevel(s, id) < PC_LAB.levels;
  if (s.plan.lab && open(s.plan.lab)) return s.plan.lab;
  const list = MECHS.filter((m) => open(m.id));
  return (list.find((m) => (s.me.mechs[m.id] ?? 0) > 0) ?? list[0])?.id ?? null;
}

/** The two attributes the mentor card helps with (a special card of the player's collection). */
export function mentorStats(id: string | null): StatKey[] {
  const card = id ? specialCardById.get(id) : undefined;
  if (!card) return [];
  const list = "attributes" in card.effect ? (card.effect.attributes as StatKey[]) : [];
  return list.filter((k) => STATS.includes(k)).slice(0, 2);
}

export const MENTOR_BONUS = 0.1;

export function activityOpen(s: PlayerSave, a: ActivityId): boolean {
  if (a === "scrim") return s.team !== null;
  if (a === "lab") return labTarget(s) !== null;
  return true;
}

export function blockCost(s: PlayerSave, a: ActivityId): number {
  const base = E.cost[a];
  if (base < 0) {
    const mult = 1 + gearStep(s, "home") + (s.me.traits.includes("goodSleeper") ? TRAIT_FX.goodSleeper : 0) + (s.staff.includes("performance") ? 0.15 : 0);
    return Math.round(base * mult);
  }
  return Math.round(base * (1 - gearStep(s, "chair")) * (s.me.traits.includes("ironSchedule") ? 1 - TRAIT_FX.ironSchedule : 1) * 10) / 10;
}

/** The activity that will really happen: tired, he rests; closed, he trains. */
export function settledActivity(s: PlayerSave, a: ActivityId): { a: ActivityId; auto: boolean } {
  if (s.plan.autoRest && a !== "rest" && s.me.energy < E.autoRest) return { a: "rest", auto: true };
  if (!activityOpen(s, a)) return { a: a === "scrim" ? "ranked" : "train", auto: false };
  return { a, auto: false };
}

/** What he did himself in a block: a score (0 to 1), or the way he spent it. */
export interface Played {
  perf?: number;
  how?: HowId;
}

export const gradeOf = (perf: number): number => PC_DRILL.grades.filter((x) => perf >= x).length - 1;
const between = ([lo, hi]: readonly [number, number] | readonly number[], perf: number) => lo + (hi - lo) * clampN(perf, 0, 1);

/** `played` is null when the routine does it; then it may also rest instead. */
export function runBlock(s: PlayerSave, planned: ActivityId, tag: string, played: Played | null = null): BlockLog {
  if (s.me.out > 0) {
    const e = Math.min(E.max - s.me.energy, 14);
    s.me.energy = round2(s.me.energy + e);
    return { a: "rest", g: {}, energy: e, out: true };
  }
  const { a, auto } = played && activityOpen(s, planned) ? { a: planned, auto: false } : settledActivity(s, planned);
  const perf = played?.perf === undefined ? undefined : clampN(played.perf, 0, 1);
  const log: BlockLog = { a, g: {}, energy: 0, ...(auto ? { auto: true } : {}), ...(perf === undefined ? {} : { perf }) };
  const train = (1 + gearStep(s, "pc") + teamFacility(s)) * (s.idle.boost.train > 0 && (a === "train" || a === "vod") ? 1.5 : 1);
  const mentor = mentorStats(s.mentor);
  const m = (k: StatKey) => train * (mentor.includes(k) ? 1 + MENTOR_BONUS : 1);

  if (a === "train") {
    const focus = s.plan.focus === "auto" ? coachFocus(s) : s.plan.focus;
    if (perf !== undefined) {
      log.grade = gradeOf(perf);
      if (log.grade >= 2) count(s, "grade");
      s.drills[focus] = Math.max(s.drills[focus] ?? 0, log.grade);
    }
    count(s, "train");
    learn(s, focus, m(focus) * (1 + PC_DRILL.bonus[s.drills[focus] ?? 0]), log.g);
    for (const k of STATS) if (k !== focus) learn(s, k, (m(k) * G.spill) / 5, log.g);
    if (s.idle.boost.train > 0) s.idle.boost.train -= 1;
  } else if (a === "lab") {
    const id = labTarget(s)!;
    const def = mechDef(id);
    const mult =
      1 + gearStep(s, "controller") + (ORIGINS[s.me.origin].lab ?? 0) + (s.me.traits.includes("labRat") ? TRAIT_FX.labRat : 0) + (s.staff.includes("mechCoach") ? 0.2 : 0);
    const tired = s.me.energy >= G.tiredFrom ? 1 : 0.7;
    const pts = round2(PC_LAB.points * mult * tired * (s.idle.boost.lab > 0 ? 2 : 1) * (perf === undefined ? 1 : between(PC_DRILL.lab, perf)));
    if (perf !== undefined) log.grade = gradeOf(perf);
    if (s.idle.boost.lab > 0) s.idle.boost.lab -= 1;
    const was = mechLevel(s, id);
    s.me.mechs[id] = round2(Math.min(def.cost * PC_LAB.levels, (s.me.mechs[id] ?? 0) + pts));
    const now = mechLevel(s, id);
    log.mech = id;
    log.mechPts = pts;
    if (now > was) {
      log.level = now;
      count(s, "mech");
      if (!s.me.loadout.includes(id) && s.me.loadout.length < PC_LAB.slots) s.me.loadout.push(id);
      news(s, "mech", { mech: id, level: now });
    }
    learn(s, "mechanics", m("mechanics") * PC_LAB.growth, log.g);
    if (def.stat !== "mechanics") learn(s, def.stat, m(def.stat) * PC_LAB.growth * 0.8, log.g);
  } else if (a === "ranked") {
    const peak = rankIndexOf(s.me.peakMmr);
    const night = playSession(s, tag, perf);
    log.games = night.games;
    log.wins = night.wins;
    log.mmr = night.mmr;
    if (night.rank[0] !== night.rank[1]) log.rank = night.rank;
    const x = rankedXpMult(s) * train * (perf === undefined ? 1 : 1 + (perf - 0.5) * PC_DRILL.ranked.xp);
    for (const [k, v] of Object.entries(G.ranked)) learn(s, k as StatKey, v * x, log.g);
    // A rank counts once, the first time he gets there.
    if (night.rank[1] > peak) {
      log.fans = addFans(s, PC_RANKED.rankFans * Math.pow(night.rank[1], 1.7));
      news(s, "rank", { rank: night.rank[1] });
    }
    // Now and then somebody known is in the lobby.
    const rng = rngOf(s.seed, `met:${tag}`);
    if (night.rank[1] >= 7 && rng.chance(0.16)) {
      const near = Object.values(s.scene.players).filter((p) => p.r === s.me.region && p.id !== s.rival.id && p.o >= 78);
      if (near.length) log.met = rng.pick(near).n;
    }
  } else if (a === "scrim") {
    const x = train * (s.me.traits.includes("student") ? 1 + TRAIT_FX.student : 1);
    for (const k of STATS) learn(s, k, G.scrim.spread * x, log.g);
    learn(s, "experience", G.scrim.experience * x, log.g);
    learn(s, "consistency", G.scrim.consistency * x, log.g);
    count(s, "scrim");
    if (s.team) {
      const lead = perf === undefined ? 1 : 1 + (perf - 0.5) * PC_DRILL.scrim.chem;
      const before = s.team.chem;
      s.team.chem = clampN(s.team.chem + PC_TEAM.chemScrim * (s.me.traits.includes("shotCaller") ? 1.3 : 1) * lead * (1 + personaLevel(s, "heart") * PC_PERSONA.chem), 0, 100);
      s.team.trust = clampN(s.team.trust + 1 + (perf === undefined ? 0 : (perf - 0.5) * PC_DRILL.scrim.trust), 0, 100);
      log.chem = round2(s.team.chem - before);
      if (myTeamStrength(s) > 0) for (const p of s.team.mates) p.o = round2(Math.min(p.p, p.o + PC_TEAM.mateGrow));
    }
  } else if (a === "vod") {
    const x = m("experience") * (1 + (ORIGINS[s.me.origin].vod ?? 0)) * (s.me.traits.includes("student") ? 1 + TRAIT_FX.student : 1) * (s.staff.includes("analyst") ? 1.2 : 1) * (perf === undefined ? 1 : between(PC_DRILL.vod, perf));
    if (perf !== undefined) log.grade = gradeOf(perf);
    for (const [k, v] of Object.entries(G.vod)) learn(s, k as StatKey, v * x, log.g);
  } else if (a === "stream") {
    const how = played?.how === "teach" || played?.how === "chat" ? played.how : "grind";
    const got = stream(s, PC_HOW[how]);
    log.money = got.money;
    log.fans = got.fans;
    if (played?.how) {
      log.how = how;
      addPersona(s, how === "chat" ? "star" : how === "teach" ? "heart" : "ice", PC_PERSONA.live);
      if (how === "grind") {
        s.me.mmr += PC_HOW.grind.mmr;
        s.me.peakMmr = Math.max(s.me.peakMmr, s.me.mmr);
        log.mmr = PC_HOW.grind.mmr;
      }
    }
  }
  let share = 1;
  if (a === "rest" && played?.how === "friends" && s.team) {
    share = PC_HOW.friends.energy;
    s.team.chem = clampN(s.team.chem + PC_HOW.friends.chem, 0, 100);
    log.chem = PC_HOW.friends.chem;
    log.how = "friends";
  } else if (a === "rest" && played?.how === "family") {
    share = PC_HOW.family.energy;
    s.me.form = round2(clampN(s.me.form + PC_HOW.family.form, -10, 10));
    log.form = PC_HOW.family.form;
    log.how = "family";
  }

  const before = s.me.energy;
  s.me.energy = round2(clampN(before - blockCost(s, a) * share, 0, E.max));
  log.energy = round2(s.me.energy - before);
  return log;
}

/** The end of the week: a night's sleep, form cooling, chemistry of living together, the odd burnout. */
export function restWeek(s: PlayerSave): void {
  if (s.me.out > 0) s.me.out -= 1;
  else if (s.me.energy < E.burnout && rngOf(s.seed, `burn:${s.clock.s}:${s.clock.w}`).chance(E.burnoutChance)) {
    s.me.out = 1;
    s.me.form = clampN(s.me.form - 2, -10, 10);
    news(s, "burnout", {});
  }
  s.me.energy = round2(clampN(s.me.energy + E.weekly, 0, E.max));
  if (s.team) {
    s.team.chem = clampN(s.team.chem + PC_TEAM.chemWeek, 0, 100);
    if (s.team.kind !== "org") {
      // Young teammates keep growing too, a little faster than the calendar needs.
      const young = ageAt(s.clock.s) <= 17 ? 1 : 0.6;
      for (const p of s.team.mates) p.o = round2(Math.min(p.p, p.o + PC_TEAM.mateGrow * young));
    }
  }
}
