/**
 * Player Career: what the newsroom finds in the scene itself (PC81). The market
 * when a season opens (blockbuster lineups, star signings, clubs that move or
 * leave), the name everybody is talking about, the rumour before the window,
 * and the Worlds the pandemic took. Only what the save's own world holds. Pure.
 */

import { PC_CALENDAR, PC_GOLDEN, PC_REP, PC_SEASONS, PC_TIME, PC_WIRE } from "@/config/playerCareer";
import { ME, type PlayerSave, type SceneOrg, type WireItem, type WireKind, type WireRef } from "./types";
import { ageAt, worldsOff } from "./calendar";
import { overallOf } from "./growth";
import { addRep } from "./life";
import { post } from "./mail";
import { wireNote } from "./news";
import { orgStrength, realSeats } from "./scene";
import { rivalOn } from "./team";
import { lateNominee, shortlistOf, worldBest } from "./vote";

const W = PC_WIRE;
const M = PC_WIRE.market;

/** A club as the season before left it, `v` its strength then. */
export type OrgThen = SceneOrg & { v: number };
type P = WireItem["p"];
type Held = { w: number; k: WireKind; p: P; refs: WireRef[] };

const refOf = (o: SceneOrg): WireRef => ({ id: o.real ? o.ref : null, n: o.n });
const homeOf = (s: PlayerSave) => s.team?.region ?? s.me.region;

/** Best first, by what the lineup is worth. */
const ranked = <T extends SceneOrg>(orgs: readonly T[], v: (o: T) => number): T[] => [...orgs].sort((a, b) => v(b) - v(a) || a.ref.localeCompare(b.ref));
const three = (s: PlayerSave, o: SceneOrg) => o.ids.map((id) => s.scene.players[id]).filter(Boolean).sort((a, b) => b.o - a.o);
const names = (s: PlayerSave, o: SceneOrg): P => {
  const [a, b, c] = three(s, o);
  return { x: a?.n ?? "", y: b?.n ?? "", z: c?.n ?? "" };
};

/**
 * Who changed teams from one season to the next, `was` the world before it. The
 * two that shook the market are told a week apart and stop the day; a club that
 * moved region or left the RLCS follows; the rest is on the page from the start.
 */
export function noteMarket(s: PlayerSave, was: ReadonlyMap<string, OrgThen>): void {
  const region = homeOf(s);
  const mine = s.team?.org;
  const level = (o: SceneOrg) => orgStrength(s.scene, o, overallOf(s.me.attrs));
  const all = ranked(Object.values(s.scene.orgs), level);
  const place = (o: SceneOrg) => all.indexOf(o) + 1;
  const from = new Map([...was.values()].flatMap((o) => o.ids.map((id) => [id, o] as const)));
  const near = (o: SceneOrg) => (o.r === region ? W.home : 0);
  // His own club and the rival's have their own stories.
  const orgs = all.filter((o) => o.ref !== mine && !o.ids.includes(ME) && !o.ids.includes(s.rival.id));
  const fresh = (o: SceneOrg) => o.ids.filter((id) => !was.get(o.ref)?.ids.includes(id));
  const stars = orgs.flatMap((o) => o.ids.map((id) => ({ id, v: s.scene.players[id]?.o ?? 0 }))).sort((a, b) => b.v - a.v || a.id.localeCompare(b.id)).slice(0, M.stars).map((x) => x.id);
  const best = new Set(stars);
  // One of the very best with a new partner is a story about the star, unless both came from the same club.
  const solo = (o: SceneOrg) => {
    const f = fresh(o);
    return f.length === 2 && f.some((id) => stars.indexOf(id) >= 0 && stars.indexOf(id) < M.solo) && (!from.get(f[0]) || from.get(f[0]) !== from.get(f[1]));
  };
  const past = Array.from({ length: Math.min(s.clock.s, PC_SEASONS.length) }, (_, i) => realSeats(i)).flat();
  const before = new Set(past.map((x) => x.id));
  const clubs = new Set(past.map((x) => x.org));

  const lineups = orgs
    .filter((o) => o.ids.length === 3 && fresh(o).length >= 2 && !solo(o))
    .map((o) => {
      const olds = fresh(o).map((id) => from.get(id));
      const old = olds.find((x) => x && x.ref !== o.ref && olds.filter((y) => y?.ref === x.ref).length >= 2);
      // A club that takes on another's lineup says so (`whole`: the three of it); one that was out may be coming back.
      const p: P = { team: o.n, ...names(s, o), place: place(o), fresh: fresh(o).length, enters: was.has(o.ref) ? 0 : clubs.has(o.ref) ? 2 : 1, ...(old ? { from: old.n, whole: olds.filter((y) => y?.ref === old.ref).length === 3 ? 1 : 0 } : {}) };
      return { o, v: level(o) + fresh(o).length + near(o), big: Boolean(o.real) && place(o) <= M.places, k: "lineup" as const, p, refs: [refOf(o), ...(old ? [refOf(old)] : [])], lost: old?.ref };
    });
  const moves = orgs
    .filter((o) => !lineups.some((x) => x.o === o))
    .flatMap((o) =>
      fresh(o).flatMap((id) => {
        const player = s.scene.players[id];
        const old = from.get(id);
        const star = best.has(id);
        // A stranger who fills a seat is not a signing anybody writes about.
        if (!player || (!old && !star) || old?.ref === o.ref) return [];
        const [x, y] = three(s, o).filter((q) => q.id !== id);
        const p: P = { name: player.n, team: o.n, from: old?.n ?? "", x: x?.n ?? "", y: y?.n ?? "", first: !old && !before.has(id) ? 1 : 0 };
        return [{ o, v: player.o + near(o), big: Boolean(o.real) && star, k: "move" as const, p, refs: [refOf(o), ...(old ? [refOf(old)] : [])], lost: undefined as string | undefined }];
      }),
    );
  const sorted = (list: readonly ((typeof lineups)[number] | (typeof moves)[number])[]) => [...list].sort((a, b) => b.v - a.v || String(a.p.team).localeCompare(String(b.p.team)));
  const bombs: ReturnType<typeof sorted> = [];
  // One a club: the same window does not shake twice at the same door.
  for (const x of sorted([...lineups, ...moves].filter((x) => x.big))) if (bombs.length < M.weeks.length && !bombs.some((b) => b.o === x.o)) bombs.push(x);
  const wait: Held[] = bombs.map((x, i) => ({ w: M.weeks[i], k: x.k, p: { ...x.p, big: 1 }, refs: x.refs }));

  // Clubs that crossed the map, and the ones that are gone.
  const taken = new Set(lineups.flatMap((x) => (x.lost ? [x.lost] : [])));
  const old = ranked([...was.values()], (o) => o.v);
  const word = (n: string) => n.split(" ")[0].toLowerCase();
  const crossed = orgs
    .filter((o) => o.real && was.has(o.ref) && was.get(o.ref)!.r !== o.r)
    .map((o) => ({ v: 100 - place(o) + (o.r === region || was.get(o.ref)!.r === region ? 100 : 0), big: place(o) <= M.places || o.r === region || was.get(o.ref)!.r === region, k: "relocate" as const, p: { team: o.n, region: o.r, away: was.get(o.ref)!.r, kept: 3 - fresh(o).length } as P, refs: [refOf(o)] }));
  const gone = old
    .slice(0, M.places)
    .filter((o) => o.real && !s.scene.orgs[o.ref] && !taken.has(o.ref) && !orgs.some((x) => word(x.n) === word(o.n)))
    .map((o) => ({ v: 90 - old.indexOf(o) + (o.r === region ? 20 : 0), big: old.indexOf(o) < M.top, k: "exit" as const, p: { team: o.n, region: o.r } as P, refs: [refOf(o)] }));
  [...crossed, ...gone]
    .sort((a, b) => b.v - a.v || String(a.p.team).localeCompare(String(b.p.team)))
    .slice(0, M.later.length)
    .forEach((x, i) => wait.push({ w: M.later[i], k: x.k, p: { ...x.p, ...(x.big && i === 0 ? { big: 1 } : {}) }, refs: x.refs }));
  s.press = { ...s.press, wait };

  // The rest of the market, the biggest on top.
  const told = new Set(bombs);
  for (const x of sorted(moves.filter((x) => !told.has(x))).slice(0, W.moves).reverse()) wireNote(s, x.k, x.p, x.refs);
  for (const x of sorted(lineups.filter((x) => !told.has(x))).slice(0, W.lineups).reverse()) wireNote(s, x.k, x.p, x.refs);
  const now = Object.values(s.scene.orgs).find((o) => o.ids.includes(s.rival.id));
  if (rivalOn(s) && now && from.get(s.rival.id)?.ref !== now.ref) wireNote(s, "rivalMove", { name: s.rival.name, team: now.n }, [refOf(now)]);
}

/** The league calls the season's Worlds off: from here on nobody plays for it. */
export const calledOff = (s: PlayerSave): boolean => worldsOff(s.clock.s) && s.clock.w >= PC_CALENDAR.cancelled.week && !s.worldsWinners.some((x) => x.s === s.clock.s);

/** The nominees for the Golden Boost: in the news for everybody, and a letter from the RLCS to who plays in it. */
function nominate(s: PlayerSave): void {
  const { list } = worldBest(s, PC_GOLDEN.nominees);
  if (list.length < PC_GOLDEN.nominees) return;
  s.shortlist = { s: s.clock.s, names: list.map((x) => (x.me ? ME : x.n)) };
  const mine = list.some((x) => x.me);
  const others = list.filter((x) => !x.me);
  const [x, y, z] = others;
  const refs = others.reduce<WireRef[]>((a, n) => (a.some((r) => r.n === n.team) ? a : [...a, { id: n.org, n: n.team }]), []);
  const club = list.find((n) => n.me);
  wireNote(s, mine ? "meShortlist" : "shortlist", { x: x.n, y: y.n, z: z.n, n: list.length }, club ? [{ id: club.org, n: club.team }] : refs.slice(0, 2));
  if (mine) {
    s.nominated = true;
    addRep(s, PC_REP.nominee);
  }
  if (ageAt(s.clock.s) >= PC_TIME.rlcsAge) post(s, "shortlist", { mine: mine ? 1 : 0, names: list.map((n) => `${n.n}\t${n.team}`).join("\n") }, String(s.clock.s));
}

/** Worlds is over: its champion joins the nominees when the ten had left him out (PC160). */
export function nominateChampion(s: PlayerSave, champion: string): void {
  const name = lateNominee(s, champion);
  if (!name) return;
  s.shortlist!.names.push(name);
  if (name !== ME) return;
  s.nominated = true;
  addRep(s, PC_REP.nominee);
  post(s, "shortlist", { mine: 1, late: 1, names: worldBest(s, s.shortlist!.names.length).list.map((n) => `${n.n}\t${n.team}`).join("\n") }, `${s.clock.s}:late`);
}

/** Monday, before the phone rings: what the newsroom held for this week. */
export function press(s: PlayerSave): void {
  const { s: season, w } = s.clock;
  const region = homeOf(s);
  const held = s.press?.wait ?? [];
  for (const x of held.filter((h) => h.w <= w)) wireNote(s, x.k, x.p, x.refs);
  if (held.length) s.press = { ...s.press, wait: held.filter((h) => h.w > w) };

  // RLCS X opens with the lineup everybody fears.
  if (season === 0 && w === M.first) {
    const [top] = ranked(Object.values(s.scene.orgs).filter((o) => o.real && !o.ids.includes(ME)), (o) => orgStrength(s.scene, o));
    if (top) wireNote(s, "lineup", { team: top.n, ...names(s, top), place: 1, fresh: 3, enters: 0, big: 1 }, [refOf(top)]);
  }
  if (calledOff(s) && !s.press?.off) {
    s.press = { wait: s.press?.wait ?? [], off: true };
    wireNote(s, "worldsOff", { season }, []);
  }
  if (w >= PC_GOLDEN.week && w < PC_CALENDAR.worlds && !shortlistOf(s)) nominate(s);
  if (season + 1 >= PC_SEASONS.length) return;
  // The scouts and the agents know next season before the public does.
  const next = realSeats(season + 1);
  if (w === M.prodigy) {
    const known = new Set([...Object.keys(s.scene.players), ...Array.from({ length: season + 1 }, (_, i) => realSeats(i)).flat().map((x) => x.id)]);
    const [star] = next.filter((x) => !known.has(x.id) && x.id !== s.rival.id && x.o >= M.gift).sort((a, b) => b.o + (b.r === region ? W.home : 0) - a.o - (a.r === region ? W.home : 0) || a.id.localeCompare(b.id));
    if (star) wireNote(s, "prodigy", { name: star.n, region: star.r, turn: season % 3 }, []);
  }
  if (w === M.rumour) {
    const at = new Map(Object.values(s.scene.orgs).flatMap((o) => o.ids.map((id) => [id, o] as const)));
    const hot = next.find((x) => {
      const now = at.get(x.id);
      const to = s.scene.orgs[x.org];
      return now && to?.real && now.ref !== x.org && x.id !== s.rival.id && !now.ids.includes(ME) && !to.ids.includes(ME);
    });
    if (hot) {
      const [to, now] = [s.scene.orgs[hot.org], at.get(hot.id)!];
      wireNote(s, "rumour", { name: hot.n, team: to.n, from: now.n }, [refOf(to), refOf(now)]);
    }
  }
}
