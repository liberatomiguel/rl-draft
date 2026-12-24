/** Player Career: the week and the weeks ahead, ready to be drawn. Reads the save and changes nothing. Pure. */

import { PC_ENERGY, PC_TIME, type CupId, type OfficialId } from "@/config/playerCareer";
import type { Block, BlockLog, EventKind, PlayerSave, Side } from "./types";
import { dateOfWeek, weekInfo } from "./calendar";
import { bestCup, fieldOf, rlcsReady, weekendOf } from "./events";
import { clampN } from "./rand";
import { teamId } from "./team";
import { blockCost, settledBlock } from "./week";

/** The step of the week each day belongs to, Monday first. */
const STEP_OF = [0, 0, 1, 1, 2, 3, 3] as const;

export interface DayCell {
  /** 0 to 6, Monday first. */
  day: number;
  date: Date;
  /** The block it belongs to: 0 to 2, and 3 for the weekend. */
  step: 0 | 1 | 2 | 3;
  /** The first day of its block: the one that carries the picture and the words. */
  first: boolean;
  state: "done" | "now" | "next";
  /** What the routine will do there; null once done, and at the weekend. `tired`: it rests instead of what he planned. */
  plan: { b: Block; energy: number; tired?: true } | null;
  /** What was done, with its gains. */
  log: BlockLog | null;
}

/** A team of a field, enough for its crest and its name. */
export interface FieldTeam {
  id: string | null;
  n: string;
  me?: boolean;
}

export interface WeekendView {
  /** What he plays; null when his weekend is free. */
  kind: EventKind | null;
  /** The RLCS event on, his or not. */
  rlcs: OfficialId | null;
  bench: boolean;
  split: number | null;
  /** The teams of the event he plays, or else of the RLCS one in his region, best seed first. */
  field: FieldTeam[];
}

export interface WeekView {
  s: number;
  w: number;
  cells: DayCell[];
  weekend: WeekendView;
}

const crestOf = (s: PlayerSave, t: Side): FieldTeam => ({ id: t.real ? t.id : null, n: t.n, ...(s.team && t.id === teamId(s) ? { me: true as const } : {}) });

export function weekDays(s: PlayerSave): WeekView {
  const { s: season, w, step } = s.clock;
  let energy = s.me.energy;
  const plans = s.plan.blocks.map((b, i) => {
    if (i < step) return null;
    // Out of action he rests, whatever was planned.
    const real = s.me.out > 0 ? { b: { a: "rest" } as Block, auto: false } : settledBlock({ ...s, me: { ...s.me, energy } }, b);
    const cost = blockCost(s, real.b, real.b.a === "ranked" ? s.plan.games : undefined);
    const before = energy;
    energy = clampN(energy - cost, 0, PC_ENERGY.max);
    return { b: real.b, energy: Math.round(energy - before), ...(real.auto ? { tired: true as const } : {}) };
  });
  const cells = STEP_OF.map((at, day): DayCell => ({
    day,
    date: dateOfWeek(season, w, day),
    step: at,
    first: day === 0 || STEP_OF[day - 1] !== at,
    state: at < step ? "done" : at === step ? "now" : "next",
    plan: at < 3 ? plans[at] : null,
    log: s.log[at] ?? null,
  }));
  const next = weekendOf(s);
  const { official, split } = weekInfo(w);
  const shown = next.kind ?? official;
  // Once the event is open its own field is the truth.
  const teams = s.event && s.phase === "event" ? s.event.teams : shown ? fieldOf(s, shown) : [];
  return { s: season, w, cells, weekend: { kind: next.kind, rlcs: official, bench: next.bench, split, field: teams.map((t) => crestOf(s, t)) } };
}

export interface WeekAhead {
  s: number;
  w: number;
  /** Its Monday. */
  date: Date;
  now: boolean;
  split: number | null;
  /** The first week of a split; the first of a season. */
  opens: "split" | "season" | null;
  rlcs: OfficialId | null;
  /** What he would play that weekend as things stand. */
  mine: EventKind | null;
  /** The bigger amateur cups. */
  cup: CupId | null;
  /** The clubs are calling. */
  window: boolean;
}

/** This week and the next ones, `n` in all, on into the next season. */
export function ahead(s: PlayerSave, n: number): WeekAhead[] {
  return Array.from({ length: n }, (_, i): WeekAhead => {
    const at = s.clock.w - 1 + i;
    const season = s.clock.s + Math.floor(at / PC_TIME.weeks);
    const w = (at % PC_TIME.weeks) + 1;
    const info = weekInfo(w);
    const then = season === s.clock.s ? s : { ...s, clock: { ...s.clock, s: season, w } };
    return {
      s: season,
      w,
      date: dateOfWeek(season, w),
      now: i === 0,
      split: info.split,
      opens: w === 1 ? "season" : info.split && info.offset === 1 ? "split" : null,
      rlcs: info.official,
      mine: i === 0 ? weekendOf(s).kind : info.official && rlcsReady(then) ? info.official : bestCup(then, w),
      cup: info.special,
      window: info.window,
    };
  });
}
