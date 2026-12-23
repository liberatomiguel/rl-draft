/**
 * Player Career: the key plays. A situation, three ways out, the odds in sight.
 * The same ones come in a match, a ranked night, a scrim, a tryout and a duel,
 * and the same rules answer when he leaves it to instinct (PC19). Pure.
 */

import { MECHS, PC_LAB, type MechId, type PriorityId } from "@/config/playerCareer";
import { PC_PERSONA, PC_PLAY as K, PC_SETS, SITUATIONS, type ExecId, type PlayLose, type PlayOption, type PlayWin, type SetMode, type SituationDef, type SituationId } from "@/config/playerPlays";
import type { Rng } from "@/lib/rng";
import type { Attrs, PlayDone, PlayerSave } from "./types";
import { overallOf } from "./growth";
import { personaLevel } from "./persona";
import { clampN, rngOf, round2 } from "./rand";

export const situationOf = (id: SituationId): SituationDef => SITUATIONS.find((x) => x.id === id)!;

export interface Hands {
  attrs: Attrs;
  ovr: number;
  mechs: readonly { id: MechId; level: number; serves: PriorityId }[];
  persona: { star: number; heart: number; ice: number };
}

export function handsOf(s: PlayerSave): Hands {
  return {
    attrs: s.me.attrs,
    ovr: overallOf(s.me.attrs),
    mechs: s.me.loadout.map((id) => {
      const d = MECHS.find((m) => m.id === id)!;
      return { id, serves: d.serves, level: Math.min(PC_LAB.levels, Math.floor((s.me.mechs[id] ?? 0) / d.cost + 1e-6)) };
    }),
    persona: { star: personaLevel(s, "star"), heart: personaLevel(s, "heart"), ice: personaLevel(s, "ice") },
  };
}

/** The mechanic he would use for it, when he brought one. */
export function mechFor(h: Hands, opt: PlayOption): Hands["mechs"][number] | undefined {
  return h.mechs.filter((m) => m.level > 0 && m.serves === opt.serves).sort((a, b) => b.level - a.level)[0];
}

/** Chance of a way out: his own hands, the level between the sides, what he brought. */
export function oddsOf(h: Hands, opt: PlayOption, gap: number, called = false, exec?: ExecId): number {
  const v =
    opt.base +
    (h.attrs[opt.stat] - h.ovr) * K.own +
    gap * K.gap +
    (mechFor(h, opt)?.level ?? 0) * K.mech +
    h.persona[opt.tone] * PC_PERSONA.odds +
    (called ? K.called : 0) +
    (exec ? K.exec[exec] : 0);
  return round2(clampN(v, K.min, K.max));
}

export function drawSituation(rng: Rng, side: "att" | "def", late: boolean, not?: SituationId): SituationId {
  const list = SITUATIONS.filter((x) => x.side === side && x.id !== not && (late ? true : !x.late));
  return rng.weightedPick(list, (x) => (x.late ? 4 : 1)).id;
}

const worth = (p: number, opt: PlayOption) => p * K.worth[opt.win] + (1 - p) * K.worth[opt.lose];

/** What he does when nobody chooses for him: often the best way, not always. */
export function instinct(rng: Rng, h: Hands, id: SituationId, gap: number, called = false): number {
  const list = situationOf(id).options;
  if (!rng.chance(K.instinct)) return rng.int(0, 2);
  const v = list.map((x) => worth(oddsOf(h, x, gap, called), x));
  return v.indexOf(Math.max(...v));
}

/** Play it: what came of it, and whose goal it led to. */
export function settlePlay(rng: Rng, h: Hands, id: SituationId, o: number, gap: number, called = false, exec?: ExecId): PlayDone {
  const opt = situationOf(id).options[o];
  const won = rng.chance(oddsOf(h, opt, gap, called, exec));
  const out: PlayWin | PlayLose = won ? opt.win : opt.lose;
  const second = rng.next();
  const goal = out === "goal" || out === "assist" ? 0 : out === "concede" ? 1 : out === "break" && second < K.breakGoal ? 0 : out === "counter" && second < K.counter ? 1 : undefined;
  return { id, o, won, out, ...(goal === undefined ? {} : { goal }) };
}

// ---- in a row: ranked, scrims, a tryout, a duel ------------------------------------

export interface SetPlan {
  mode: SetMode;
  tag: string;
  gap: number;
  ids: SituationId[];
}

export function openSet(s: PlayerSave, mode: SetMode, gap: number, tag: string): SetPlan {
  const rng = rngOf(s.seed, `set:${mode}:${tag}`);
  const first = rng.chance(0.5);
  const ids: SituationId[] = [];
  for (let i = 0; i < PC_SETS[mode].plays; i++) ids.push(drawSituation(rng, (i % 2 === 0) === first ? "att" : "def", i === PC_SETS[mode].plays - 1, ids[i - 2]));
  return { mode, tag, gap, ids };
}

export function playInSet(s: PlayerSave, set: SetPlan, i: number, o: number, exec: ExecId): PlayDone {
  return settlePlay(rngOf(s.seed, `setplay:${set.mode}:${set.tag}:${i}`), handsOf(s), set.ids[i], o, set.gap, false, exec);
}

export const setScore = (done: readonly PlayDone[]): number => (done.length ? round2(done.filter((d) => d.won).length / done.length) : 0.5);
