/**
 * Player Career: the newsroom of the RLCS. Everything in it is read from the
 * save: the notes of what happened, his own news, and what this week's calendar,
 * tables and rosters say. The words are in `content/player/wire.*`. Pure.
 */

import { PC_RANKED, PC_WIRE as W, QUEUES, type QueueId } from "@/config/playerCareer";
import { deriveSeed } from "@/engine/career/seeds";
import type { EventKind, NewsItem, PlayerSave, SceneOrg, Side, WireKind, WireRef } from "./types";
import { ME } from "./types";
import { nextWeek, seasonYearOf, weekInfo, weekNo } from "./calendar";
import { cupsOpen, fieldOf, prospectPlace, rivalTeam, rlcsReady, slotsOf } from "./events";
import { overallOf } from "./growth";
import { strangers } from "./match";
import { rngOf } from "./rand";
import { boardPlace } from "./ranked";
import { teamId } from "./team";

export interface WireStory {
  /** The same story keeps its id, and with it its headline. */
  id: string;
  k: WireKind;
  s: number;
  w: number;
  p: Record<string, string | number>;
  /** Teams in it, the main one first. */
  refs: WireRef[];
  weight: number;
  /** About him. */
  me?: true;
  /** Its number in the feed, for something that happened; absent when it is only how the week stands. */
  no?: number;
}

const regionOf = (s: PlayerSave) => s.team?.region ?? s.me.region;
const refOf = (o: Pick<SceneOrg, "ref" | "n" | "real">): WireRef => ({ id: o.real ? o.ref : null, n: o.n });
const sideRef = (t: Side): WireRef => ({ id: t.real ? t.id : null, n: t.n });
/** A team by its id in the tables. */
function byId(s: PlayerSave, id: string): WireRef | null {
  const o = s.scene.orgs[id];
  if (o) return refOf(o);
  return s.team && id === teamId(s) ? { id: null, n: s.team.name } : null;
}
const myRef = (s: PlayerSave, name: string): WireRef[] => {
  const o = Object.values(s.scene.orgs).find((x) => x.n === name);
  return name ? [o ? refOf(o) : { id: null, n: name }] : [];
};

// ---- the ladder of the region -------------------------------------------------

export interface BoardRow {
  place: number;
  n: string;
  team: WireRef | null;
  mmr: number;
  me?: true;
}

/** The first `n` places of a queue in his region this week, him at his own when he is on it. */
export function ladderOf(s: PlayerSave, q: QueueId, n: number): BoardRow[] {
  const region = regionOf(s);
  const { from, top, places } = PC_RANKED.board;
  const rng = rngOf(s.seed, `board:${q}:${s.clock.s}:${s.clock.w}`);
  const pros = Object.values(s.scene.orgs)
    .filter((o) => o.r === region)
    .flatMap((o) => o.ids.filter((id) => id !== ME && s.scene.players[id]).map((id) => ({ n: s.scene.players[id].n, team: refOf(o) as WireRef | null, v: s.scene.players[id].o + rng.range(-4, 4) })))
    .sort((a, b) => b.v - a.v || a.n.localeCompare(b.n));
  const others = strangers(s, `board:${q}:${s.clock.s}`, region, 80, 3);
  const { mmr } = s.me.q[q];
  const mine = boardPlace(mmr);
  // The place an MMR earns (`boardPlace`), read the other way.
  const mmrAt = (place: number) => Math.round(from + (top - from) * (1 - Math.pow((place - 1) / (places - 1), 1 / 1.6)));
  const rows: BoardRow[] = [];
  for (let place = 1; place <= n; place++) {
    if (place === mine) {
      rows.push({ place, n: s.me.name, team: s.team ? { id: s.scene.orgs[teamId(s)]?.real ? teamId(s) : null, n: s.team.name } : null, mmr, me: true });
      continue;
    }
    const next = pros.shift();
    rows.push({ place, n: next?.n ?? others[place % others.length].n, team: next?.team ?? null, mmr: mmrAt(place) });
  }
  return rows;
}

// ---- what this week says ------------------------------------------------------

type Draft = Omit<WireStory, "id" | "s" | "w" | "weight" | "no"> & { key?: string | number; x?: number };

/** The top of a table: the first two, and `level`, how many teams share the lead (1: a leader). */
function race(s: PlayerSave, table: Readonly<Record<string, number>>, keep: (id: string) => boolean): { p: WireStory["p"]; refs: WireRef[]; close: boolean } | null {
  const rows = Object.entries(table)
    .filter(([id, v]) => v > 0 && keep(id) && byId(s, id))
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  if (rows.length < 2) return null;
  const level = rows.filter(([, v]) => v === rows[0][1]).length;
  const refs = rows.slice(0, Math.min(8, Math.max(2, level))).map(([id]) => byId(s, id)!);
  return { p: { team: refs[0].n, pts: rows[0][1], vs: refs[1].n, vpts: rows[1][1], level }, refs, close: rows[0][1] - rows[1][1] <= 4 };
}

function thisWeek(s: PlayerSave): Draft[] {
  const { w } = s.clock;
  const region = regionOf(s);
  const info = weekInfo(w);
  const split = info.split ?? 0;
  const out: Draft[] = [];
  const add = (k: WireKind, p: WireStory["p"], refs: WireRef[], x = 1, key?: string | number) => out.push({ k, p, refs, x, key });

  if (w === 1) {
    const last = s.worldsWinners[0];
    add("opening", { season: s.clock.s, team: last?.n ?? "" }, last ? myRef(s, last.n) : []);
  }
  if (info.official) {
    const field = fieldOf(s, info.official);
    add("eve", { kind: info.official, split, region, team: field[0].n, vs: field[1].n, n: field.length }, field.slice(0, 8).map(sideRef), W.stage[info.official]);
  }
  const cup = cupsOpen(s).find((c) => c === "open" || c === "finals" || c === "invite");
  if (cup) add("cupEve", { kind: cup }, [], W.stage[cup]);
  const big = nextWeek(w + 1, (i) => i.official === "major" || i.official === "worlds");
  if (big?.official && big.w - w <= 3) {
    const through = slotsOf(s, big.official === "major" ? "split" : "season")[region].map((id) => byId(s, id)).filter((t): t is WireRef => t !== null);
    if (through.length) add("soon", { kind: big.official, split: big.split ?? 0, weeks: big.w - w, region, team: through[0].n, vs: through[1]?.n ?? "", n: through.length }, through, W.stage[big.official]);
  }
  if (info.window) add("window", { split }, []);

  // One or two of the quiet ones a week, in turn.
  const quiet: (() => void)[] = [
    () => {
      const r = race(s, s.table.split, (id) => (s.scene.orgs[id]?.r ?? regionOf(s)) === region);
      if (r) add("race", { split, region, ...r.p }, r.refs, r.close ? 1.25 : 1);
    },
    () => {
      const year = seasonYearOf(s.clock.s);
      const young = Object.values(s.scene.orgs)
        .filter((o) => o.r === region && o.ref !== s.team?.org)
        .flatMap((o) => o.ids.map((id) => ({ o, p: s.scene.players[id] })))
        .filter((x) => x.p && x.p.id !== s.rival.id && year - x.p.b <= 18)
        .sort((a, b) => b.p.o - a.p.o || a.p.id.localeCompare(b.p.id))
        .slice(0, 5);
      const pick = young[Math.floor(weekNo(s.clock.s, w) / 4) % Math.max(1, young.length)];
      if (pick) add("rising", { name: pick.p.n, age: year - pick.p.b, team: pick.o.n, region }, [refOf(pick.o)], 1, pick.p.id);
    },
    () => {
      const r = race(s, s.table.season, () => true);
      if (r) add("world", r.p, r.refs);
    },
    () => {
      const q = QUEUES[w % QUEUES.length];
      const [first] = ladderOf(s, q, 1);
      if (first && !first.me) add("ladder", { name: first.n, team: first.team?.n ?? "", q, mmr: first.mmr, region }, first.team ? [first.team] : []);
    },
  ];
  quiet[w % 4]();
  quiet[(w + 1) % 4]();

  // Him, when his name is worth one.
  if (rlcsReady(s) && w % 3 === 0) {
    const mine = overallOf(s.me.attrs);
    const place = 1 + Object.values(s.scene.orgs).filter((o) => o.r === region).flatMap((o) => o.ids).filter((id) => id !== ME && (s.scene.players[id]?.o ?? 0) >= mine).length;
    if (place <= 10) add("meName", { place, region }, s.team ? myRef(s, s.team.name) : []);
  } else if (!rlcsReady(s) && w % 3 === 1) {
    const place = prospectPlace(s.prospect);
    if (place <= 60) add("meBoard", { place }, s.team ? myRef(s, s.team.name) : []);
  }
  const best = QUEUES.map((q) => ({ q, place: boardPlace(s.me.q[q].mmr) })).filter((x) => x.place !== null).sort((a, b) => a.place! - b.place!)[0];
  if (best && w % 4 === 2) add("meLadder", { q: best.q, place: best.place!, region }, []);
  return out;
}

// ---- his own news -------------------------------------------------------------

/** What of his feed the newsroom would run. */
function fromNews(s: PlayerSave, n: NewsItem): Draft | null {
  const p = n.p;
  const team = String(p.team ?? "");
  const stage = p.kind ? (W.stage[p.kind as EventKind] ?? 1) : 1;
  const refs = myRef(s, team);
  if (n.k === "official" || n.k === "cup") {
    if (!Number(p.played ?? 1)) return null;
    const place = Number(p.place);
    if (n.k === "cup" && place > 4) return null;
    if (p.kind === "qualifier") return { k: "meResult", p, refs, x: place <= 8 ? 0.8 : 0.45 };
    return { k: "meResult", p, refs, x: stage * (place === 1 ? 1.4 : place === 2 ? 1.05 : place <= 4 ? 0.85 : place <= 8 ? 0.7 : 0.45) };
  }
  if (n.k === "signed") return { k: "meSigned", p: { ...p, deal: p.kind }, refs, x: Number(p.renewal) ? 0.7 : p.kind === "org" ? 1.25 : 0.8 };
  if (n.k === "left") return { k: "meLeft", p, refs };
  if (n.k === "promoted" || n.k === "benched") return { k: "meSeat", p: { ...p, up: n.k === "promoted" ? 1 : 0 }, refs };
  // Below Champion nobody writes about a rank.
  if (n.k === "rank") return Number(p.rank) >= 7 ? { k: "meRank", p, refs: [], x: 0.6 + (Number(p.rank) - 7) * 0.12 } : null;
  if (n.k === "eligible") return { k: "meEligible", p, refs: s.team ? myRef(s, s.team.name) : [] };
  if (n.k === "award" || n.k === "nominee") return { k: "meAward", p: { ...p, won: n.k === "award" ? 1 : 0 }, refs: s.team ? myRef(s, s.team.name) : [], x: n.k === "award" ? 1 : 0.6 };
  if (n.k === "record") return { k: "meRecord", p, refs: [] };
  if (n.k === "tryout") return { k: "meTryout", p, refs };
  if (n.k === "transfer" && p.out) return { k: "mateMove", p, refs };
  if (n.k === "matePoached") return { k: "poached", p, refs: s.team ? myRef(s, s.team.name) : [] };
  if (n.k === "rival") {
    const his = rivalTeam(s);
    if (p.kind) return { k: "rivalWin", p, refs, x: stage };
    return { k: "duel", p, refs: his ? [refOf(s.scene.orgs[his])] : [] };
  }
  // Saves from before the notes: the champion alone.
  if (n.k === "champion" && !s.wire?.some((x) => x.k === "result" && x.s === n.s && x.w === n.w)) return { k: "result", p, refs, x: stage };
  return null;
}

const ABOUT_HIM: ReadonlySet<WireKind> = new Set(["duel", "mateMove", "poached"]);

/** The newsroom, newest first. The front page is `leadStory`. */
export function wireOf(s: PlayerSave): WireStory[] {
  const now = weekNo(s.clock.s, s.clock.w);
  const fame = W.fame.min + (1 - W.fame.min) * (s.me.rep / 100);
  const make = (d: Draft, id: string, at: { s: number; w: number }, no?: number): WireStory => {
    const me = d.k.startsWith("me") || ABOUT_HIM.has(d.k);
    return {
      id,
      k: d.k,
      s: at.s,
      w: at.w,
      p: me ? { ...d.p, me: s.me.name, star: s.me.rep >= W.fame.star ? 1 : 0 } : d.p,
      refs: d.refs,
      weight: Math.round(W.weight[d.k] * (d.x ?? 1) * (me ? fame : 1) * 10) / 10,
      ...(me ? { me: true as const } : {}),
      ...(no === undefined ? {} : { no }),
    };
  };
  const recent = (x: { s: number; w: number }) => now - weekNo(x.s, x.w) <= W.weeks;
  const week = thisWeek(s).map((d) => make(d, `${d.k}:${s.clock.s}:${d.key ?? s.clock.w}`, s.clock));
  const notes = (s.wire ?? []).filter(recent).map((n) => make({ ...n, x: n.p.kind ? W.stage[n.p.kind as EventKind] : 1 }, `n:${n.no}`, n, n.no));
  const his = s.news.filter(recent).flatMap((n) => {
    const d = fromNews(s, n);
    return d ? [make(d, `n:${n.id}`, n, n.id)] : [];
  });
  return [...week, ...notes, ...his].sort((a, b) => weekNo(b.s, b.w) - weekNo(a.s, a.w) || b.weight - a.weight || a.id.localeCompare(b.id)).slice(0, W.show);
}

/** It happened after he last opened the news. `since`: `s.readNews` as it was then, for a page that is marking itself read. */
export const isFresh = (x: Pick<WireStory, "no">, since: number): boolean => x.no !== undefined && x.no > since;

/** What the newsroom has for him to read, for the badge. `playerActions.readNews()` brings it to 0. */
export const unreadNews = (s: PlayerSave): number => wireOf(s).filter((x) => isFresh(x, s.readNews)).length;

/** The front page: the heaviest, each week that goes by taking some of it. */
export function leadStory(s: PlayerSave, list: readonly WireStory[] = wireOf(s)): WireStory | null {
  const now = weekNo(s.clock.s, s.clock.w);
  const v = (x: WireStory) => x.weight - (now - weekNo(x.s, x.w)) * W.fade;
  return list.reduce<WireStory | null>((a, x) => (!a || v(x) > v(a) ? x : a), null);
}

/** Which of its headlines a story takes, for `wireText`. */
export const wireRoll = (x: Pick<WireStory, "id">): number => deriveSeed(7, x.id);
