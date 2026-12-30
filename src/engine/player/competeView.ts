/** Player Career: what the Compete and Team screens and the reports read in a save, worked out. Pure. */

import { CUPS, OBJECTIVES, PC_CALENDAR, PC_CUPS, PC_OFFICIAL, PC_RANKED, PC_TIME, QUEUES, type CupId, type OfficialId, type QueueId } from "@/config/playerCareer";
import type { EventKind, EventReport, EventRun, IdleReport, PlayerSave, Region, WireRef } from "./types";
import { nextWeek, weekInfo, weekNo, type WeekInfo } from "./calendar";
import { cupsOpen, isCup, isIn, isSmall, prospectPlace, rlcsReady, sideOf, slotsOf } from "./events";
import { overallOf } from "./growth";
import { calledOff } from "./press";
import { rankIndexOf } from "./ranked";
import { orgStrength } from "./scene";
import { strengthParts, teamId } from "./team";
import type { WireStory } from "./wire";

export const homeRegion = (s: PlayerSave): Region => s.team?.region ?? s.me.region;

/** The queue he plays most; the threes when nothing sets them apart. */
export function mainQueue(s: PlayerSave): QueueId {
  const games = (q: QueueId) => s.me.q[q].w + s.me.q[q].l;
  return [...QUEUES].sort((a, b) => games(b) - games(a) || QUEUES.indexOf(b) - QUEUES.indexOf(a))[0];
}

// ---- the season as a track ------------------------------------------------------

export type PartId = "pre" | "s1" | "s2" | "s3" | "end";

export interface WeekMark {
  w: number;
  state: "past" | "now" | "next";
  /** The RLCS that weekend. */
  rlcs: OfficialId | null;
  /** The league has called it off. */
  off?: true;
  /** Not his to enter yet: too young or without a team for the RLCS, or a cup that asks for more. */
  locked?: true;
  /** A cup of the amateur scene he can enter, when it is what he would play. */
  cup: CupId | null;
  /** Under a locked one: the cup that is open to him that weekend. */
  own?: CupId | null;
  window: boolean;
  /** How he did, once played. */
  run: EventRun | null;
  /** Who won the RLCS event: his region's, or the world's. */
  won: WireRef | null;
}
export interface SeasonPart {
  id: PartId;
  split: 0 | 1 | 2 | 3;
  now: boolean;
  weeks: WeekMark[];
}

/** The champions of a kind of event in a region, in the order they were played. */
const winners = (s: PlayerSave, kind: EventKind, split: number, region: Region) => s.champions.filter((c) => c.k === kind && c.split === split && (c.r === null || c.r === region));

const refOf = (s: PlayerSave, id: string, n: string): WireRef => ({ id: s.scene.orgs[id]?.real ? id : null, n });

export function seasonTrack(s: PlayerSave): SeasonPart[] {
  const region = homeRegion(s);
  const org = s.team?.kind === "org";
  const mark = (w: number): WeekMark => {
    const i = weekInfo(w, s.clock.s);
    const split = i.split ?? 0;
    const run = s.runs?.find((r) => r.w === w && !r.side) ?? null;
    let won: WireRef | null = null;
    if (i.official && i.official !== "qualifier" && w <= s.clock.w) {
      const no = i.official === "regional" ? (PC_CALENDAR.regional as readonly number[]).indexOf(i.offset) : 0;
      const c = winners(s, i.official, split, region)[no];
      if (c) won = refOf(s, c.ref, c.n);
    }
    // A club's calendar has the invitational; the amateur scene, everything else.
    const open = cupsOpen(s, w);
    const cup: CupId | null = org ? (i.special === "invite" ? "invite" : null) : i.special && i.special !== "invite" ? i.special : (open.at(-1) ?? null);
    // The Worlds the pandemic took stands on the calendar until the league says so.
    const lost = w === PC_CALENDAR.worlds && !i.official;
    const locked = w >= s.clock.w && !run && (i.official || lost ? !rlcsReady(s) : cup !== null && !open.includes(cup));
    return { w, ...(locked ? { locked: true as const, own: open.at(-1) ?? null } : {}), state: w < s.clock.w ? "past" : w === s.clock.w ? "now" : "next", rlcs: lost ? "worlds" : i.official, ...(lost && calledOff(s) ? { off: true as const } : {}), cup, window: i.window, run, won };
  };
  const part = (id: PartId, split: SeasonPart["split"], from: number, to: number): SeasonPart => ({
    id,
    split,
    now: s.clock.w >= from && s.clock.w <= to,
    weeks: Array.from({ length: to - from + 1 }, (_, k) => mark(from + k)),
  });
  const [a, b, c] = PC_CALENDAR.splitStart;
  return [part("pre", 0, 1, a - 1), part("s1", 1, a, b - 1), part("s2", 2, b, c - 1), part("s3", 3, c, c + 9), part("end", 0, c + 10, PC_TIME.weeks)];
}

/**
 * The next weekend with something for him, this one included: the RLCS when he is old enough, a big cup otherwise.
 * The first RLCS event ahead already has its field, so one he is not in is passed over; further on nobody knows.
 */
export function nextStop(s: PlayerSave): { w: number; kind: EventKind; split: number; his: boolean } | null {
  if (rlcsReady(s)) {
    let first = true;
    const i = nextWeek(s.clock.w, s.clock.s, (x) => {
      if (!x.official) return false;
      const go = !first || isIn(s, x.official);
      first = false;
      return go && !(x.w === s.clock.w && s.runs?.some((r) => r.w === x.w && !r.side));
    });
    return i ? { w: i.w, kind: i.official!, split: i.split ?? 0, his: true } : null;
  }
  // The RLCS is not open to him yet: what leads is the next one he can enter.
  const i = nextWeek(s.clock.w, s.clock.s, (x) => cupsOpen(s, x.w).length > 0 && !(x.w === s.clock.w && s.runs?.some((r) => r.w === x.w && !r.side)));
  if (i) return { w: i.w, kind: cupsOpen(s, i.w).at(-1)!, split: i.split ?? 0, his: true };
  const o = nextWeek(s.clock.w, s.clock.s, (x) => Boolean(x.official));
  return o ? { w: o.w, kind: o.official!, split: o.split ?? 0, his: false } : null;
}

/** The cup his points open next, and how many are missing. */
export function nextCup(s: PlayerSave): { cup: CupId; need: number } | null {
  const list = (Object.keys(CUPS) as CupId[]).filter((c) => PC_CUPS.need[c] > s.prospect).sort((a, b) => PC_CUPS.need[a] - PC_CUPS.need[b]);
  return list[0] ? { cup: list[0], need: PC_CUPS.need[list[0]] - s.prospect } : null;
}

// ---- the race -------------------------------------------------------------------

export type RaceBy = "split" | "season";
export interface RaceRow {
  id: string;
  ref: WireRef;
  p: number;
  place: number;
  /** Would go through today. */
  in: boolean;
  me: boolean;
}
export interface Race {
  by: RaceBy;
  /** Nobody has points yet: the rows are the strongest teams, `p` their strength. */
  blank: boolean;
  rows: RaceRow[];
  slots: number;
  /** His row, wherever it is. */
  mine: RaceRow | null;
  /** Points between him and the last seat (or the first team out, when he is in). */
  gap: number;
  /** The next event of the season that gives points in it; none: it is settled. */
  next: WeekInfo | null;
}

const refOfTeam = (s: PlayerSave, id: string): WireRef => {
  const t = sideOf(s, id);
  return { id: t.real ? id : null, n: t.n };
};

/** A region's race for the Major (split points) or for Worlds (season points). */
export function raceOf(s: PlayerSave, region: Region, by: RaceBy): Race {
  const me = s.team && s.team.region === region ? teamId(s) : null;
  const slots = PC_OFFICIAL.slots[region];
  const inRegion = (id: string) => (id === "mine" ? s.team?.region === region : id.startsWith("am:") ? id.split(":")[1] === region : s.scene.orgs[id]?.r === region);
  const points = Object.entries(s.table[by]).filter(([id, p]) => p > 0 && inRegion(id));
  const blank = !points.length;
  const strength = (id: string) => sideOf(s, id).s;
  const list: [string, number][] = blank ? strongest(s, region) : points.sort((a, b) => b[1] - a[1] || strength(b[0]) - strength(a[0]) || a[0].localeCompare(b[0]));
  const seats = new Set(blank ? [] : slotsOf(s, by)[region]);
  const rows = list.map(([id, p], i) => ({ id, ref: refOfTeam(s, id), p, place: i + 1, in: seats.has(id), me: id === me }));
  if (me && !blank && !rows.some((r) => r.me) && rlcsReady(s)) rows.push({ id: me, ref: refOfTeam(s, me), p: 0, place: rows.length + 1, in: seats.has(me), me: true });
  const mine = rows.find((r) => r.me) ?? null;
  const edge = mine && !blank ? (rows[mine.place <= slots ? slots : slots - 1]?.p ?? 0) : 0;
  const { split } = weekInfo(s.clock.w, s.clock.s);
  const played = (w: number) => w === s.clock.w && Boolean(s.runs?.some((r) => r.w === w && !isCup(r.k)));
  const next = nextWeek(s.clock.w, s.clock.s, (i) => !played(i.w) && (by === "season" ? i.official === "regional" || i.official === "major" : i.official === "regional" && i.split === split));
  return { by, blank, rows, slots, mine, gap: mine ? Math.abs(mine.p - edge) : 0, next };
}

/** The teams of a region by the three they have today, his with him in it: lineups against lineups (PC152). */
export function strongest(s: PlayerSave, region: Region): [string, number][] {
  const me = s.team && s.team.region === region ? teamId(s) : null;
  const ovr = overallOf(s.me.attrs);
  const list = Object.values(s.scene.orgs)
    .filter((o) => o.r === region)
    .map((o): [string, number] => [o.ref, o.ref === me ? strengthParts(s).lineup : orgStrength(s.scene, o, ovr)]);
  if (me && !s.scene.orgs[me]) list.push([me, strengthParts(s).lineup]);
  return list.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

/** The place a strength would take among the clubs of a region. */
export const strengthPlace = (s: PlayerSave, region: Region, strength: number, but: string | null = null): number => 1 + strongest(s, region).filter(([id, v]) => id !== but && v > strength).length;

// ---- the club's goal --------------------------------------------------------------

export interface GoalState {
  kind: OfficialId;
  place: number;
  done: boolean;
  /** His best at that event this season with this team. */
  best: number | null;
  /** How many of them are still to come. */
  left: number;
}
export function goalState(s: PlayerSave): GoalState | null {
  const g = s.team?.goal;
  if (!g) return null;
  const { kind, place } = OBJECTIVES[g.id];
  const places = (s.runs ?? []).filter((r) => r.k === kind && r.team === s.team!.name).map((r) => r.place);
  let left = 0;
  for (let w = s.clock.w; w <= PC_TIME.weeks; w++) if (weekInfo(w, s.clock.s).official === kind && !(w === s.clock.w && (s.runs ?? []).some((r) => r.w === w))) left += 1;
  return { kind, place, done: Boolean(g.done), best: places.length ? Math.min(...places) : null, left };
}

// ---- what a result means ------------------------------------------------------------

export type Meaning =
  | { k: "regional" }
  | { k: "nextQualifier"; weeks: number }
  | { k: "race"; to: "major" | "worlds"; place: number; slots: number; in: boolean; gap: number; settled: boolean }
  | { k: "amateur"; place: number; next: { cup: CupId; need: number } | null }
  | { k: "over" };

/** What an event that ended does to his season. */
export function meaningOf(s: PlayerSave, r: EventReport): Meaning | null {
  if (r.kind === "qualifier") {
    if (r.qualified) return { k: "regional" };
    const next = nextWeek(r.w + 1, s.clock.s, (i) => i.official === "qualifier");
    return next ? { k: "nextQualifier", weeks: next.w - r.w } : { k: "over" };
  }
  if (isCup(r.kind)) return s.team?.kind === "org" || isSmall(r.kind) ? null : { k: "amateur", place: prospectPlace(s.prospect), next: nextCup(s) };
  if (r.kind === "worlds") return { k: "over" };
  const to = r.kind === "regional" ? "major" : "worlds";
  const race = raceOf(s, homeRegion(s), to === "major" ? "split" : "season");
  if (!race.mine) return null;
  return { k: "race", to, place: race.mine.place, slots: race.slots, in: race.mine.in, gap: race.gap, settled: race.next === null };
}

// ---- the time away ----------------------------------------------------------------

/** What moved most while he was away: a queue's MMR or his overall. A new rank comes before everything. */
export function topMove(r: IdleReport): { k: "mmr"; q: QueueId; from: number; to: number; ranks: [number, number] } | { k: "ovr"; from: number; to: number } {
  const moved = QUEUES.map((q) => ({ q, from: r.before.q[q], to: r.after.q[q] })).filter((x) => x.from !== x.to);
  const v = (x: { q: QueueId; from: number; to: number }) => Math.abs(x.to - x.from) + (rankIndexOf(x.q, x.to) !== rankIndexOf(x.q, x.from) ? 1000 : 0);
  const best = moved.sort((a, b) => v(b) - v(a))[0];
  // A tenth of overall weighs about as much as two games.
  const ovr = Math.abs(r.after.ovr - r.before.ovr) * 10 * PC_RANKED.points.mid * 2;
  if (!best || v(best) < ovr) return { k: "ovr", from: r.before.ovr, to: r.after.ovr };
  return { k: "mmr", ...best, ranks: [rankIndexOf(best.q, best.from), rankIndexOf(best.q, best.to)] };
}

// ---- the newsroom -----------------------------------------------------------------

/** How old a story may be to stand beside the lead. */
const FRESH_WEEKS = 8;

/** The front page: the lead, a few beside it, and the rest by the week they are from. */
export function frontPage(s: PlayerSave, list: readonly WireStory[], lead: WireStory | null, beside: number): { mid: WireStory[]; weeks: { s: number; w: number; list: WireStory[] }[] } {
  const rest = list.filter((x) => x.id !== lead?.id);
  // The heaviest of what is recent, about other teams than the lead's when there are any.
  const now = weekNo(s.clock.s, s.clock.w);
  const recent = rest.filter((x) => now - weekNo(x.s, x.w) <= FRESH_WEEKS);
  const about = new Set(lead?.refs.slice(0, 1).map((t) => t.n));
  const mid: WireStory[] = [];
  for (const other of [true, false])
    for (const x of [...recent].sort((a, b) => b.weight - a.weight)) {
      if (mid.length >= beside || mid.includes(x)) continue;
      const n = x.refs[0]?.n;
      if (other && (n === undefined || about.has(n))) continue;
      if (n) about.add(n);
      mid.push(x);
    }
  const weeks: { s: number; w: number; list: WireStory[] }[] = [];
  for (const x of rest) {
    if (mid.includes(x)) continue;
    const at = weeks.find((k) => k.s === x.s && k.w === x.w);
    if (at) at.list.push(x);
    else weeks.push({ s: x.s, w: x.w, list: [x] });
  }
  return { mid, weeks };
}
