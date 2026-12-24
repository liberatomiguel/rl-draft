/** Player Career: the events' shape. Single elimination (8 or 16) and the RLCS Swiss with a top eight. Pure. */

import type { EventKind, EventRound, EventState, Pair, Side } from "./types";
import { quickSeries } from "./match";
import { rngOf } from "./rand";

export interface NewEvent {
  key: string;
  kind: EventKind;
  split: number;
  lan: boolean;
  format: EventState["format"];
  /** Best of before the playoffs, and in them. */
  bo: [number, number];
  /** Seeded, best first. */
  teams: Side[];
  meId: string | null;
}

export function createEvent(e: NewEvent): EventState {
  const ev: EventState = {
    key: e.key,
    kind: e.kind,
    split: e.split,
    lan: e.lan,
    format: e.format,
    bo: e.bo,
    teams: e.teams,
    mine: e.meId === null ? -1 : e.teams.findIndex((t) => t.id === e.meId),
    rec: e.teams.map(() => [0, 0]),
    alive: [],
    rounds: [],
    place: e.teams.map(() => 0),
    done: false,
  };
  if (e.format === "single") {
    ev.alive = e.teams.map((_, i) => i);
    drawKnockout(ev);
  } else drawSwiss(ev);
  return ev;
}

/** Standard bracket order for n seeds: 1-8, 4-5, 2-7, 3-6. */
function bracketOrder(n: number): number[] {
  let order = [0];
  while (order.length < n) {
    const size = order.length * 2;
    order = order.flatMap((x) => [x, size - 1 - x]);
  }
  return order;
}

const KO: Record<number, EventRound["k"]> = { 16: "r16", 8: "qf", 4: "sf", 2: "final" };

function drawKnockout(ev: EventState): void {
  const n = ev.alive.length;
  const first = !ev.rounds.some((r) => r.k !== "swiss");
  if (first) ev.alive = bracketOrder(n).map((i) => ev.alive[i]);
  const pairs: Pair[] = [];
  for (let i = 0; i < n; i += 2) pairs.push({ a: ev.alive[i], b: ev.alive[i + 1] });
  ev.rounds.push({ k: KO[n], n: ev.rounds.length + 1, bo: ev.bo[1], pairs });
}

const live = (ev: EventState, i: number) => ev.rec[i][0] < 3 && ev.rec[i][1] < 3;

/** High seed against low, with nobody meeting twice; null when the group has no such draw. */
function pairUp(list: readonly number[], fresh: (a: number, b: number) => boolean): Pair[] | null {
  if (list.length < 2) return [];
  const [a, ...rest] = list;
  for (let j = rest.length - 1; j >= 0; j -= 1) {
    if (!fresh(a, rest[j])) continue;
    const more = pairUp([...rest.slice(0, j), ...rest.slice(j + 1)], fresh);
    if (more) return [{ a, b: rest[j] }, ...more];
  }
  return null;
}

function drawSwiss(ev: EventState): void {
  const met = new Set(ev.rounds.flatMap((r) => r.pairs.flatMap((p) => [`${p.a}:${p.b}`, `${p.b}:${p.a}`])));
  const groups = new Map<string, number[]>();
  ev.teams.forEach((_, i) => {
    if (!live(ev, i)) return;
    const k = ev.rec[i].join("-");
    groups.set(k, [...(groups.get(k) ?? []), i]);
  });
  const pairs: Pair[] = [];
  for (const k of [...groups.keys()].sort().reverse()) {
    const list = [...groups.get(k)!].sort((a, b) => a - b);
    pairs.push(...(pairUp(list, (a, b) => !met.has(`${a}:${b}`)) ?? pairUp(list, () => true)!));
  }
  ev.rounds.push({ k: "swiss", n: ev.rounds.length + 1, bo: ev.bo[0], pairs });
}

export const currentRound = (ev: EventState): EventRound => ev.rounds[ev.rounds.length - 1];

/** The user's pairing still to play in this round. */
export function myPair(ev: EventState): { pair: Pair; opp: number; side: 0 | 1 } | null {
  if (ev.done || ev.mine < 0) return null;
  const pair = currentRound(ev).pairs.find((p) => !p.w && (p.a === ev.mine || p.b === ev.mine));
  if (!pair) return null;
  return pair.a === ev.mine ? { pair, opp: pair.b, side: 0 } : { pair, opp: pair.a, side: 1 };
}

function playOthers(ev: EventState, seed: number): void {
  const r = currentRound(ev);
  r.pairs.forEach((p, i) => {
    if (p.w || p.a === ev.mine || p.b === ev.mine) return;
    p.w = quickSeries(rngOf(seed, `s:${ev.key}:${r.n}:${i}`), ev.teams[p.a].s, ev.teams[p.b].s, r.bo);
  });
}

function closeRound(ev: EventState): void {
  const r = currentRound(ev);
  if (r.k === "swiss") {
    for (const p of r.pairs) {
      const aWon = p.w![0] > p.w![1];
      ev.rec[p.a][aWon ? 0 : 1] += 1;
      ev.rec[p.b][aWon ? 1 : 0] += 1;
    }
    ev.teams.forEach((_, i) => {
      if (ev.rec[i][1] >= 3 && !ev.place[i]) ev.place[i] = [16, 14, 11][ev.rec[i][0]];
    });
    if (ev.teams.some((_, i) => live(ev, i))) return drawSwiss(ev);
    const through = ev.teams.map((_, i) => i).filter((i) => ev.rec[i][0] >= 3);
    through.sort((a, b) => ev.rec[a][1] - ev.rec[b][1] || a - b);
    if (ev.format === "swissOnly") {
      through.forEach((i, n) => (ev.place[i] = n + 1));
      ev.done = true;
      return;
    }
    ev.alive = through;
    drawKnockout(ev);
    return;
  }
  const next: number[] = [];
  const n = ev.alive.length;
  for (const p of r.pairs) {
    const aWon = p.w![0] > p.w![1];
    next.push(aWon ? p.a : p.b);
    ev.place[aWon ? p.b : p.a] = n;
  }
  ev.alive = next;
  if (next.length === 1) {
    ev.place[next[0]] = 1;
    ev.done = true;
  } else drawKnockout(ev);
}

/** Run everything that does not need the user: to his next series, or to the end. */
export function runToMe(ev: EventState, seed: number): void {
  while (!ev.done) {
    playOthers(ev, seed);
    if (currentRound(ev).pairs.some((p) => !p.w)) return;
    closeRound(ev);
  }
}

/** The user's series is over: his wins first. */
export function setMyResult(ev: EventState, w: [number, number]): void {
  const m = myPair(ev);
  if (!m) return;
  m.pair.w = m.side === 0 ? [w[0], w[1]] : [w[1], w[0]];
}

/** 2 = lost the final, 4 = semi-final, 8 = quarter-final, 11/14/16 = Swiss. */
export const placeOf = (ev: EventState, i: number): number => ev.place[i];

/** Teams by final place, best first. */
export function standing(ev: EventState): Side[] {
  return ev.teams
    .map((t, i) => ({ t, p: ev.place[i] || 99, r: ev.rec[i][0] - ev.rec[i][1], i }))
    .sort((a, b) => a.p - b.p || b.r - a.r || a.i - b.i)
    .map((x) => x.t);
}
