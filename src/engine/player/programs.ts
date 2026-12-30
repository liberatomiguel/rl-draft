/** Player Career: the ten training programmes and the mechanics practised in them (PC31). Pure (a draft save is changed). */

import { VARIANT_AT } from "@/config/playerDrills";
import {
  MECHS,
  ORIGINS,
  PC_GROWTH as G,
  PC_MECH,
  PC_TRAIN,
  PROGRAMS,
  STAFF_FX,
  STATS,
  TRAIT_FX,
  type MechId,
  type ProgramDef,
  type ProgramId,
} from "@/config/playerCareer";
import { specialCardById } from "@/data";
import type { BlockLog, PlayerSave, StatKey } from "./types";
import { learn, needOf } from "./growth";
import { count, gearLevel, gearStep, structure } from "./life";
import { news } from "./news";
import { clampN, round2 } from "./rand";
import { clubTier, hasCoach } from "./team";

export const programDef = (id: ProgramId): ProgramDef => PROGRAMS.find((p) => p.id === id)!;

export type ProgramLock = { k: "chapter"; n: number } | { k: "after"; p: ProgramId } | { k: "tools" };

/** What is missing to open a programme, or null. */
export function programLock(s: PlayerSave, id: ProgramId): ProgramLock | null {
  const { need } = programDef(id);
  if (need.chapter && s.path.ch < need.chapter) return { k: "chapter", n: need.chapter };
  if (need.after && !s.known.prog[need.after]) return { k: "after", p: need.after };
  if (!need.gear && !need.org && !need.staff) return null;
  // Any one of them will do: his own kit, his club's structure, or his staff.
  const ok = (need.gear && gearLevel(s, need.gear[0]) >= need.gear[1]) || (need.org && clubTier(s) >= need.org) || (need.staff && s.staff.includes(need.staff));
  return ok ? null : { k: "tools" };
}
export const programOpen = (s: PlayerSave, id: ProgramId): boolean => programLock(s, id) === null;
export const programKnown = (s: PlayerSave, id: ProgramId): boolean => s.known.prog[id] !== undefined;

const levelAt = (runs: number): number => PC_TRAIN.levels.filter((n) => runs >= n).length;
export const programLevel = (s: PlayerSave, id: ProgramId): number => levelAt(s.known.prog[id]?.n ?? 0);
/** How many variations of its game he has, and the one the next run is (PC136): one after another. */
export const variantsOf = (s: PlayerSave, id: ProgramId): number => VARIANT_AT.filter((n) => Math.max(1, programLevel(s, id)) >= n).length;
export const variantNow = (s: PlayerSave, id: ProgramId): number => (s.known.prog[id]?.n ?? 0) % variantsOf(s, id);

/** Runs into the level and what the next one asks, for a bar; null at the last. */
export function programNext(s: PlayerSave, id: ProgramId): { at: number; of: number } | null {
  const n = s.known.prog[id]?.n ?? 0;
  const to = PC_TRAIN.levels[levelAt(n)];
  return to === undefined ? null : { at: n, of: to };
}

/** How much of the level is behind him, of 1 (1 at the last one): `less` runs ago. */
export function programPart(s: PlayerSave, id: ProgramId, less = 0): number {
  const n = Math.max(0, (s.known.prog[id]?.n ?? 0) - less);
  const lv = levelAt(n);
  const to = PC_TRAIN.levels[lv];
  if (to === undefined) return 1;
  const from = lv ? PC_TRAIN.levels[lv - 1] : 0;
  return (n - from) / (to - from);
}

/** The programmes open to him: the one his game asks for first when a coach picks, else in turn. `known`: only the ones he has done once (the routine). */
export function coachList(s: PlayerSave, known: boolean): ProgramId[] {
  const list = PROGRAMS.filter((p) => programOpen(s, p.id) && (!known || programKnown(s, p.id)));
  // With nobody planning his weeks he goes round what he knows, one after another.
  if (!hasCoach(s)) {
    const at = (s.tally.train ?? 0) % Math.max(1, list.length);
    return [...list.slice(at), ...list.slice(0, at)].map((p) => p.id);
  }
  const worth = (p: ProgramDef) => Object.entries(p.stats).reduce((a, [k, v]) => a + needOf(s, k as StatKey) * v, 0);
  return [...list].sort((a, b) => worth(b) - worth(a) || a.id.localeCompare(b.id)).map((p) => p.id);
}
/** The programme of a training nobody chose one for. */
export const coachProgram = (s: PlayerSave, known: boolean): ProgramId => coachList(s, known)[0] ?? "freeplay";

export const gradeOf = (perf: number): number => PC_TRAIN.grades.filter((x) => perf >= x).length - 1;

// ---- mechanics --------------------------------------------------------------

export const mechDef = (id: MechId) => MECHS.find((m) => m.id === id)!;
export const mechLevel = (s: PlayerSave, id: MechId): number => Math.min(PC_MECH.levels, Math.floor((s.me.mechs[id] ?? 0) / mechDef(id).cost + 1e-6));
/** How much of the level under way is behind him, of 1 (1 at the last one). */
export function mechPart(s: PlayerSave, id: MechId): number {
  const lv = mechLevel(s, id);
  return lv >= PC_MECH.levels ? 1 : clampN((s.me.mechs[id] ?? 0) / mechDef(id).cost - lv, 0, 1);
}
/** Open: his attributes are there and the one it grows from is learned. One he already practised stays open. */
export function mechOpen(s: PlayerSave, id: MechId): boolean {
  const { need, after } = mechDef(id);
  if ((s.me.mechs[id] ?? 0) > 0) return true;
  return (!after || mechLevel(s, after) >= PC_MECH.after) && Object.entries(need).every(([k, v]) => s.me.attrs[k as StatKey] >= (v as number));
}

/** What a programme practises: his choice when it fits, else the first open one it works on. */
export function mechTarget(s: PlayerSave, p: ProgramDef): MechId | null {
  const fits = (id: MechId) => mechOpen(s, id) && mechLevel(s, id) < PC_MECH.levels && p.mechs.includes(mechDef(id).kind);
  if (s.plan.mech && fits(s.plan.mech)) return s.plan.mech;
  const list = MECHS.filter((m) => fits(m.id));
  return (list.find((m) => (s.me.mechs[m.id] ?? 0) > 0) ?? list[0])?.id ?? null;
}

/** Practice points into a mechanic; the log carries what it moved. */
export function practise(s: PlayerSave, id: MechId, points: number, log?: BlockLog): void {
  const def = mechDef(id);
  const was = mechLevel(s, id);
  const before = s.me.mechs[id] ?? 0;
  s.me.mechs[id] = round2(Math.min(def.cost * PC_MECH.levels, before + points));
  const now = mechLevel(s, id);
  if (log) {
    log.mech = id;
    log.mechPts = round2((log.mechPts ?? 0) + (s.me.mechs[id]! - before));
    if (now > was) log.level = now;
  }
  // Mastered: his pick is over, and the next one is picked for him until he chooses.
  if (now >= PC_MECH.levels && s.plan.mech === id) s.plan.mech = null;
  if (now > was) {
    count(s, "mech");
    news(s, "mech", { mech: id, level: now });
  }
}

/** Something is left to learn in what is open to him. */
export const canLearn = (s: PlayerSave): boolean => MECHS.some((m) => mechOpen(s, m.id) && mechLevel(s, m.id) < PC_MECH.levels);

export function setSignature(s: PlayerSave, id: MechId | null): void {
  if (id === null || mechLevel(s, id) >= PC_MECH.signature) s.me.sign = id;
}

// ---- the inspiration ----------------------------------------------------------

/** The two attributes the card he looks up to helps with (a special card of the player's collection). */
export function mentorStats(id: string | null): StatKey[] {
  const card = id ? specialCardById.get(id) : undefined;
  if (!card) return [];
  const list = "attributes" in card.effect ? (card.effect.attributes as StatKey[]) : [];
  return list.filter((k) => STATS.includes(k)).slice(0, 2);
}
export const MENTOR_BONUS = 0.1;
/** The inspiration opens with the second chapter: first he learns the basics. */
export const MENTOR_FROM = 2;

export const withMentor = (s: PlayerSave, k: StatKey): number => (s.path.ch >= MENTOR_FROM && mentorStats(s.mentor).includes(k) ? 1 + MENTOR_BONUS : 1);

// ---- a block of training ------------------------------------------------------

/** `perf` (0 to 1) when he played the drill; undefined when the routine does it. `pace`: what it teaches, for the time away. `counts`: false for the small ones on screen, which are no run of the programme. */
export function runProgram(s: PlayerSave, id: ProgramId, log: BlockLog, perf?: number, pace = 1, counts = true): void {
  const p = programDef(id);
  const was = programLevel(s, id);
  const seen = (s.known.prog[id] ??= { n: 0, best: 0 });
  const hand = perf === undefined ? 1 : 1 + PC_TRAIN.hand * clampN((perf - PC_TRAIN.grades[1]) / (PC_TRAIN.grades[3] - PC_TRAIN.grades[1]), 0, 1);
  const own = (k: StatKey) =>
    (k === "consistency" || k === "defense" ? gearStep(s, "monitor") : 0) +
    (id === "replay" ? gearStep(s, "screen2") + (s.staff.includes("analyst") ? STAFF_FX.analyst : 0) + (ORIGINS[s.me.origin].replay ?? 0) : 0) +
    (id === "replay" && s.me.traits.includes("student") ? TRAIT_FX.student : 0);
  const base = pace * hand * (1 + Math.max(0, was - 1) * PC_TRAIN.perLevel);
  for (const [k, v] of Object.entries(p.stats) as [StatKey, number][]) learn(s, k, v * base * structure(s, own(k)) * withMentor(s, k), log.g);
  const rest = STATS.filter((k) => p.stats[k] === undefined);
  for (const k of rest) learn(s, k, pace * (G.spill / rest.length) * structure(s) * withMentor(s, k), log.g);

  const mech = mechTarget(s, p);
  if (mech) {
    const mult =
      1 + gearStep(s, "controller") + (ORIGINS[s.me.origin].mech ?? 0) + (s.me.traits.includes("labRat") ? TRAIT_FX.labRat : 0) + (s.staff.includes("mechCoach") ? STAFF_FX.mechCoach : 0);
    const tired = s.me.energy >= G.tiredFrom ? 1 : 0.7;
    const twice = s.idle.boost > 0 ? 2 : 1;
    if (s.idle.boost > 0) s.idle.boost -= 1;
    practise(s, mech, p.points * mult * tired * hand * twice * pace, log);
    learn(s, mechDef(mech).stat, PC_MECH.growth, log.g);
  }

  if (perf !== undefined) {
    log.perf = perf;
    log.grade = gradeOf(perf);
    seen.best = Math.max(seen.best, log.grade);
    if (seen.n === 0) log.first = true;
  }
  log.p = id;
  if (!counts) return;
  seen.n += 1;
  const now = programLevel(s, id);
  if (now > was && was > 0) log.prog = now;
  count(s, "train");
}
