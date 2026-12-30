/**
 * Player Career: the world. Real orgs and rosters by season while the dataset
 * lasts (RLCS X to 2027), generated orgs up to sixteen a region, and from then
 * on a world that ages, retires, discovers and transfers by itself. Pure.
 */

import { PC_SCENE as W, PC_SEASONS, PC_TIME, REGIONS_PC, STYLES, type StyleId } from "@/config/playerCareer";
import { careerLineups, orgById, playerById, playerCardById } from "@/data";
import { finalOverall } from "@/engine/cardOverall";
import { playerNamePoolFor, gamertagVariant } from "@/engine/career/names";
import { clubNames } from "./names";
import { deriveSeed } from "@/engine/career/seeds";
import type { Lineup } from "@/engine/types";
import type { Rng } from "@/lib/rng";
import type { ArchetypeId, Region, Scene, SceneOrg, ScenePlayer } from "./types";
import { ME } from "./types";
import { seasonYearOf } from "./calendar";
import { clampN, rngOf, round2, stepTable } from "./rand";

const KINDS: readonly ArchetypeId[] = ["allround", "mechanical", "playmaker", "anchor", "icecold", "veteranmind"];
const nameKey = (n: string) => n.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

/** An org's way of playing: the same all its life. */
export function styleOf(seed: number, ref: string): StyleId {
  return STYLES[deriveSeed(seed, `pc:style:${ref}`) % STYLES.length];
}

function lineupsOf(s: number): Lineup[] {
  const id = PC_SEASONS[s]?.id;
  return id ? careerLineups.filter((l) => l.seasonId === id && !l.national) : [];
}

const realId = (playerId: string) => `r:${playerId}`;

/** Where the real players of a season are, best first: what the market and the scouts already know. */
export function realSeats(s: number): { id: string; n: string; o: number; org: string; r: Region }[] {
  return lineupsOf(s)
    .flatMap((l) =>
      l.playerCardIds.flatMap((c) => {
        const card = playerCardById.get(c);
        return card ? [{ id: realId(card.playerId), n: playerById.get(card.playerId)?.nickname ?? card.playerId, o: finalOverall(card), org: l.orgId, r: l.region }] : [];
      }),
    )
    .sort((a, b) => b.o - a.o || a.id.localeCompare(b.id));
}

function putReal(scene: Scene, seed: number, cardId: string, region: Region, s: number): string | null {
  const card = playerCardById.get(cardId);
  if (!card) return null;
  const id = realId(card.playerId);
  const who = playerById.get(card.playerId);
  const known = scene.players[id];
  const o = finalOverall(card);
  if (known) {
    known.o = o;
    known.p = Math.max(known.p, o);
    known.r = region;
    return id;
  }
  const rng = rngOf(seed, `real:${card.playerId}`);
  const born = who?.birthday ? Number(who.birthday.slice(0, 4)) : seasonYearOf(s) - rng.int(17, 21);
  scene.players[id] = { id, n: who?.nickname ?? card.playerId, c: who?.country, r: region, b: born, o, k: rng.pick(KINDS), p: o + 1 };
  return id;
}

/** A name nobody in the scene carries. */
export function freshName(scene: Scene, seed: number, region: Region, rng: Rng, also: readonly string[] = []): string {
  const pool = playerNamePoolFor(region, seed, "player", 4);
  const used = new Set([...Object.values(scene.players).map((p) => nameKey(p.n)), ...also.map(nameKey)]);
  for (let i = 0; i < 40; i++) {
    const base = rng.pick(pool);
    const n = i < 24 ? base : gamertagVariant(base, 1 + (i % 3));
    if (!used.has(nameKey(n))) return n;
  }
  return gamertagVariant(rng.pick(pool), 2 + rng.int(1, 60));
}

export function makePlayer(scene: Scene, seed: number, region: Region, o: number, age: number, s: number, rng: Rng, also: readonly string[] = []): ScenePlayer {
  const id = `g:${scene.next++}`;
  const room = age <= 15 ? 26 : age <= 17 ? 18 : age <= 19 ? 11 : age <= 21 ? 6 : 2;
  return {
    id,
    n: freshName(scene, seed, region, rng, also),
    r: region,
    b: seasonYearOf(s) - age,
    o: round2(clampN(o, 40, 97)),
    k: rng.pick(KINDS),
    p: round2(clampN(o + rng.range(room * 0.35, room), 45, 97)),
  };
}

function fillRegion(scene: Scene, seed: number, region: Region, s: number): void {
  const have = Object.values(scene.orgs).filter((o) => o.r === region);
  const missing = W.perRegion - have.length;
  if (missing <= 0) return;
  const rng = rngOf(seed, `fill:${region}:${s}`);
  const [hi, lo] = W.fill[region];
  const names = clubNames(region, seed);
  const taken = new Set(Object.values(scene.orgs).map((o) => nameKey(o.n)));
  const free = names.filter((n) => !taken.has(nameKey(n)));
  for (let i = 0; i < missing; i++) {
    const level = missing === 1 ? lo : hi - ((hi - lo) * i) / (missing - 1);
    const ref = `gen-${region.toLowerCase()}-${scene.next++}`;
    const ids: string[] = [];
    for (let j = 0; j < 3; j++) {
      const p = makePlayer(scene, seed, region, level + rng.range(-2.5, 2.5), rng.int(16, 22), s, rng);
      scene.players[p.id] = p;
      ids.push(p.id);
    }
    scene.orgs[ref] = { ref, n: free[i] ?? `${names[i % names.length]} ${i + 2}`, r: region, ids, st: styleOf(seed, ref) };
  }
}

/** Put a season's real rosters in the world. Teams with the user or the rival keep them. */
function applyRosters(scene: Scene, seed: number, s: number, keep: readonly string[], locked: readonly string[] = []): void {
  const lines = lineupsOf(s);
  const seated = new Set<string>();
  const present = new Set<string>();
  for (const l of lines) {
    if (present.has(l.orgId)) continue;
    present.add(l.orgId);
    const ids: string[] = [];
    for (const cardId of l.playerCardIds) {
      const id = putReal(scene, seed, cardId, l.region, s);
      if (id && !seated.has(id) && !locked.includes(id) && ids.length < 3) {
        ids.push(id);
        seated.add(id);
      }
    }
    const old = scene.orgs[l.orgId];
    const stay = old ? old.ids.filter((id) => keep.includes(id) || locked.includes(id)) : [];
    const ranked = ids.sort((a, b) => scene.players[b].o - scene.players[a].o);
    scene.orgs[l.orgId] = {
      ref: l.orgId,
      n: orgById.get(l.orgId)?.name ?? l.name,
      r: l.region,
      ids: [...stay, ...ranked.slice(0, 3 - stay.length)],
      st: styleOf(seed, l.orgId),
      real: 1,
    };
  }
  // A real player seated by this season's rosters leaves whatever team still holds him.
  for (const org of Object.values(scene.orgs)) {
    if (present.has(org.ref)) continue;
    org.ids = org.ids.filter((id) => !seated.has(id));
  }
  // Real orgs without a team this season have left, unless the user or the rival is there.
  for (const org of Object.values(scene.orgs)) {
    if (org.real && !present.has(org.ref) && !org.ids.some((id) => keep.includes(id))) delete scene.orgs[org.ref];
  }
}

/** Every roster at three, the empty seats filled at the level of the team. */
export function topUp(scene: Scene, seed: number, s: number): void {
  for (const org of Object.values(scene.orgs)) {
    const missing = 3 - org.ids.length;
    if (missing <= 0) continue;
    const rng = rngOf(seed, `seat:${org.ref}:${s}:${org.ids.join()}`);
    const others = org.ids.map((id) => scene.players[id]?.o).filter((o): o is number => o !== undefined);
    const level = others.length ? others.reduce((a, b) => a + b, 0) / others.length - 1 : W.fill[org.r][1] + 2;
    for (let i = 0; i < missing; i++) {
      const p = makePlayer(scene, seed, org.r, Math.min(level + rng.range(-3, 1.5), 90), rng.int(16, 20), s, rng);
      scene.players[p.id] = p;
      org.ids.push(p.id);
    }
  }
}

function dropLoose(scene: Scene, keep: readonly string[]): void {
  const seated = new Set(Object.values(scene.orgs).flatMap((o) => o.ids));
  for (const id of Object.keys(scene.players)) if (!seated.has(id) && !keep.includes(id)) delete scene.players[id];
}

export function buildScene(seed: number): Scene {
  const scene: Scene = { players: {}, orgs: {}, next: 1 };
  applyRosters(scene, seed, 0, []);
  for (const r of REGIONS_PC) fillRegion(scene, seed, r, 0);
  topUp(scene, seed, 0);
  dropLoose(scene, []);
  return scene;
}

/**
 * Real players of a region without a team in this season: they have a card in a
 * season near it and none in it. `full` is the level that card shows, what they
 * grow into. The closest season first, then the best.
 */
export function freeReals(scene: Scene, region: Region, s: number, avoid: readonly string[]): FreeReal[] {
  const out = new Set(avoid);
  return realsWithout(region, s).filter((p) => !out.has(p.id) && !scene.players[p.id]);
}

export interface FreeReal {
  id: string;
  name: string;
  country?: string;
  born?: number;
  full: number;
}
const freeMemo = new Map<string, FreeReal[]>();
/** The same before anybody of this world is taken off it: it is the calendar's, so it is worked out once. */
function realsWithout(region: Region, s: number): FreeReal[] {
  const key = `${region}:${s}`;
  const had = freeMemo.get(key);
  if (had) return had;
  const out = new Map<string, { id: string; name: string; country?: string; born?: number; full: number; far: number }>();
  for (let i = 0; i < PC_SEASONS.length; i++) {
    const far = Math.abs(i - s);
    if (far === 0 || far > 3) continue;
    for (const l of lineupsOf(i)) {
      if (l.region !== region) continue;
      for (const cardId of l.playerCardIds) {
        const card = playerCardById.get(cardId);
        if (!card) continue;
        const known = out.get(card.playerId);
        if (known && known.far <= far) continue;
        const who = playerById.get(card.playerId);
        out.set(card.playerId, { id: realId(card.playerId), name: who?.nickname ?? card.playerId, country: who?.country, ...(who?.birthday ? { born: Number(who.birthday.slice(0, 4)) } : {}), full: finalOverall(card), far });
      }
    }
  }
  const now = new Set(lineupsOf(s).flatMap((l) => l.playerCardIds.map((c) => playerCardById.get(c)?.playerId)));
  const list = [...out.entries()].filter(([p]) => !now.has(p)).map(([, x]) => x).sort((a, b) => a.far - b.far || b.full - a.full || a.id.localeCompare(b.id));
  freeMemo.set(key, list);
  return list;
}

const growthAt = (age: number) => stepTable(W.grow, age);

/** One year for the generated players (all of them once the real rosters end). */
function ageWorld(scene: Scene, seed: number, s: number, everyone: boolean, keep: readonly string[]): void {
  const rng = rngOf(seed, `age:${s}`);
  const year = seasonYearOf(s);
  for (const id of Object.keys(scene.players).sort()) {
    const p = scene.players[id];
    if (keep.includes(id) || (!everyone && id.startsWith("r:"))) continue;
    const age = year - p.b;
    const g = growthAt(age);
    // The real youngsters of the last season keep growing past their last card.
    if (everyone && id.startsWith("r:") && age <= 20) p.p = Math.max(p.p, Math.min(97, p.o + 4));
    p.o = round2(clampN(g > 0 ? Math.min(Math.max(p.p, p.o), p.o + g * rng.range(0.6, 1.4)) : p.o + g * rng.range(0.6, 1.4), 40, 97));
  }
}

function endlessYear(scene: Scene, seed: number, s: number, keep: readonly string[], me: number): void {
  const rng = rngOf(seed, `endless:${s}`);
  const year = seasonYearOf(s);
  for (const org of Object.values(scene.orgs)) {
    org.ids = org.ids.filter((id) => {
      if (id === ME || keep.includes(id)) return true;
      const p = scene.players[id];
      return p && !rng.chance(year - p.b < W.retire[0][0] ? 0 : stepTable(W.retire, year - p.b));
    });
  }
  // The best of the smaller teams move up.
  for (const r of REGIONS_PC) {
    const orgs = Object.values(scene.orgs)
      .filter((o) => o.r === r)
      .sort((a, b) => orgStrength(scene, b, me) - orgStrength(scene, a, me) || a.ref.localeCompare(b.ref));
    const top = orgs.slice(0, 8);
    for (const org of top) {
      const holes = 3 - org.ids.length;
      const move = holes > 0 ? holes : rng.chance(W.transfers) ? 1 : 0;
      for (let i = 0; i < move; i++) {
        const target = orgs
          .slice(orgs.indexOf(org) + 1)
          .flatMap((o) => o.ids.filter((id) => id !== ME && !keep.includes(id)).map((id) => ({ o, id, v: scene.players[id]?.o ?? 0 })))
          .sort((a, b) => b.v - a.v || a.id.localeCompare(b.id))
          .slice(0, 6);
        if (!target.length) break;
        const pick = rng.pick(target);
        if (org.ids.length >= 3) {
          const out = org.ids.filter((id) => id !== ME && !keep.includes(id)).sort((a, b) => scene.players[a].o - scene.players[b].o)[0];
          if (!out || scene.players[out].o >= pick.v) continue;
          org.ids = org.ids.filter((id) => id !== out);
          pick.o.ids = pick.o.ids.filter((id) => id !== pick.id).concat(out);
        } else pick.o.ids = pick.o.ids.filter((id) => id !== pick.id);
        org.ids.push(pick.id);
      }
    }
  }
  // Young players take the empty seats; the region is pulled back to its level.
  topUp(scene, seed, s);
  for (const r of REGIONS_PC) {
    const best = Object.values(scene.orgs)
      .filter((o) => o.r === r)
      .map((o) => ({ o, v: orgStrength(scene, o, me) }))
      .sort((a, b) => b.v - a.v)
      .slice(0, 8);
    const mean = best.reduce((a, b) => a + b.v, 0) / Math.max(1, best.length);
    const pull = (W.anchor[r] - 2 - mean) * W.anchorPull;
    for (const { o } of best) for (const id of o.ids) if (id !== ME && !keep.includes(id) && scene.players[id]) scene.players[id].o = round2(clampN(scene.players[id].o + pull, 40, 97));
  }
}

/**
 * The world of season `s`, from the one before it. `keep`: ids no roster change touches
 * (the user, the rival). `locked`: teammates who stay with him, though they age like anybody.
 */
export function evolveScene(scene: Scene, seed: number, s: number, keep: readonly string[], me = 0, locked: readonly string[] = []): void {
  const real = s < PC_SEASONS.length;
  ageWorld(scene, seed, s, !real, keep);
  if (real) applyRosters(scene, seed, s, keep, locked);
  else endlessYear(scene, seed, s, [...keep, ...locked], me);
  // Generated orgs make room where a region has more real ones than seats.
  for (const r of REGIONS_PC) {
    const orgs = Object.values(scene.orgs).filter((o) => o.r === r);
    const extra = orgs.length - W.perRegion;
    if (extra > 0) {
      orgs
        .filter((o) => !o.real && !o.ids.some((id) => id === ME || keep.includes(id)))
        .sort((a, b) => orgStrength(scene, a) - orgStrength(scene, b) || a.ref.localeCompare(b.ref))
        .slice(0, extra)
        .forEach((o) => delete scene.orgs[o.ref]);
    }
    fillRegion(scene, seed, r, s);
  }
  topUp(scene, seed, s);
  dropLoose(scene, keep.filter((k) => k !== ME));
}

/** Strength of an org without the user's own form: its three best, best first. */
export function orgStrength(scene: Scene, org: SceneOrg, meOvr = 0): number {
  const o = org.ids.map((id) => (id === ME ? meOvr : (scene.players[id]?.o ?? 60))).sort((a, b) => b - a);
  return round2((o[0] ?? 60) * 0.4 + (o[1] ?? 60) * 0.33 + (o[2] ?? 60) * 0.27);
}

export function rivalOverall(seed: number, s: number): number {
  const t = W.rival;
  const lean = rngOf(seed, "rivalLean").range(-W.rivalSpread, W.rivalSpread);
  return round2((t[Math.min(s, t.length - 1)] ?? 88) - Math.max(0, s - t.length + 1) * 1.6 + lean);
}

/** The rival takes a seat in an org of his level once he is of age. */
export function seatRival(scene: Scene, seed: number, id: string, s: number): void {
  const p = scene.players[id];
  if (!p || PC_TIME.startAge + s < PC_TIME.rlcsAge) return;
  const now = Object.values(scene.orgs).find((o) => o.ids.includes(id));
  if (now && orgStrength(scene, now) >= p.o - 4) return;
  const options = Object.values(scene.orgs)
    .filter((o) => o.r === p.r && !o.ids.includes(ME) && o.ref !== now?.ref)
    .map((o) => ({ o, gap: Math.abs(orgStrength(scene, o) - (p.o + 0.5)) - (o.real ? 1.5 : 0) }))
    .sort((a, b) => a.gap - b.gap || a.o.ref.localeCompare(b.o.ref));
  const to = options[0]?.o;
  if (!to) return;
  if (now) now.ids = now.ids.filter((x) => x !== id);
  const out = [...to.ids].sort((a, b) => scene.players[a].o - scene.players[b].o)[0];
  to.ids = to.ids.filter((x) => x !== out).concat(id);
  topUp(scene, seed, s);
}
