/** Player Career: who calls, what they offer, and the user's seat in the team he signs for. Pure. */

import { PC_DIFFICULTY, PC_OFFERS as P, PC_TEAM as T, PC_TIME, REGIONS_PC, TRAIT_FX } from "@/config/playerCareer";
import { orgNamePoolFor } from "@/engine/career/names";
import type { Rng } from "@/lib/rng";
import type { Offer, PcTeam, PlayerSave, Region, SceneOrg, ScenePlayer } from "./types";
import { ME, MY_TEAM } from "./types";
import { ageAt, seasonYearOf, weekInfo } from "./calendar";
import { overallOf } from "./growth";
import { pay } from "./life";
import { news } from "./news";
import { clampN, lerpTable, rngOf, round2 } from "./rand";
import { makePlayer, orgStrength, styleOf, topUp } from "./scene";
import { mix } from "./team";
import { checkAsks } from "./asks";
import { dreamSigned } from "./people";

/** What the scouts see: his level, his form and what he has just won. */
export function valueOf(s: PlayerSave): number {
  const b = s.seasonBest;
  const won = !b ? 0 : b.kind === "worlds" ? 1.5 : b.kind === "major" ? 1.1 : b.kind === "regional" ? (b.place <= 4 ? 0.8 : 0.4) : b.kind === "finals" || b.kind === "contender" ? (b.place === 1 ? 0.6 : 0.2) : 0;
  return round2(overallOf(s.me.attrs) + clampN(s.me.form * 0.12, -1, 1.2) + won);
}

const nextId = (s: PlayerSave, n: number) => `o${s.clock.s}-${s.clock.w}-${n}`;

function mateFor(s: PlayerSave, region: Region, o: number, rng: Rng, also: string[]): ScenePlayer {
  const mine = ageAt(s.clock.s);
  const p = makePlayer(s.scene, s.seed, region, clampN(o, 42, T.trioCeiling), clampN(mine + rng.int(-1, 3), 13, 24), s.clock.s, rng, also);
  also.push(p.n);
  return p;
}

function trioOffer(s: PlayerSave, rng: Rng, n: number, level: number, spread: readonly [number, number], ceiling: number): Offer {
  const region = s.me.region;
  const names = orgNamePoolFor(region, s.seed, "local", 4);
  const also = [s.me.name, s.rival.name];
  const mates = spread.map((d) => {
    const m = mateFor(s, region, level + d + rng.range(-0.7, 0.7), rng, also);
    m.p = round2(clampN(m.p + ceiling, Math.min(m.o + 1, T.trioCeiling), T.trioCeiling));
    return m;
  });
  const name = names[rng.int(0, names.length - 1)];
  return {
    id: nextId(s, n),
    kind: "trio",
    org: null,
    name,
    region,
    mates,
    role: "starter",
    wage: 0,
    seasons: 0,
    strength: round2(mix([overallOf(s.me.attrs), ...mates.map((m) => m.o)])),
    st: styleOf(s.seed, `trio:${name}`),
    why: "level",
    s: s.clock.s,
    w: Math.min(PC_TIME.weeks, s.clock.w + P.weeks + 1),
  };
}

/** Three groups of friends: the best now, the even one, and the two with the most to grow. */
export function trioOffers(s: PlayerSave, count = 3): Offer[] {
  const rng = rngOf(s.seed, `trio:${s.clock.s}:${s.clock.w}`);
  const o = overallOf(s.me.attrs);
  const kinds: { d: [number, number]; c: number }[] = [
    { d: [2.8, -0.4], c: -4 },
    { d: [0.9, 0.5], c: 0 },
    { d: [-0.8, -1.6], c: 7 },
  ];
  return kinds.slice(0, count).map((k, i) => trioOffer(s, rng, i, o, k.d, k.c));
}

export const wageFor = (s: PlayerSave, value: number, strength: number, role: "starter" | "sub"): number => {
  const top = 0.8 + clampN((strength - 72) / 24, 0, 1) * 0.4;
  return Math.round((lerpTable(P.wage, value) * top * (role === "sub" ? 0.55 : 1) * PC_DIFFICULTY[s.diff].money) / 10) * 10;
};

export const lowestOf = (s: PlayerSave, org: SceneOrg): number =>
  Math.min(...org.ids.filter((id) => id !== ME).map((id) => s.scene.players[id]?.o ?? 60));

/** The seat an org would give him now, or null. */
export function seatAt(s: PlayerSave, org: SceneOrg, value = valueOf(s) + PC_DIFFICULTY[s.diff].offers): "starter" | "sub" | null {
  const str = orgStrength(s.scene, org, overallOf(s.me.attrs));
  if (str > value + P.max + 2.5) return null;
  const low = lowestOf(s, org);
  if (value >= low + P.starterMargin) return "starter";
  return value >= low + P.subMargin ? "sub" : null;
}

function orgOffers(s: PlayerSave, rng: Rng, max: number, minStrength: number): Offer[] {
  const value = valueOf(s) + PC_DIFFICULTY[s.diff].offers;
  const regions = value >= P.importFrom ? REGIONS_PC : [s.me.region];
  const now = s.team?.kind === "org" ? s.team.org : null;
  const list = Object.values(s.scene.orgs)
    .filter((o) => regions.includes(o.r) && o.ref !== now)
    .map((o) => ({ o, role: seatAt(s, o, value), str: orgStrength(s.scene, o, value) }))
    .filter((x) => x.role !== null && x.str >= minStrength)
    .sort((a, b) => b.str - a.str || a.o.ref.localeCompare(b.o.ref));
  const own = list.filter((x) => x.o.r === s.me.region);
  const pool = [...own, ...list.filter((x) => x.o.r !== s.me.region).slice(0, 4)].slice(0, 10);
  const picks: typeof pool = [];
  while (picks.length < max && pool.length) {
    const x = rng.weightedPick(pool, (y) => (y.role === "starter" ? 3 : 1) * (1 + Math.max(0, y.str - 74) / 6) * (y.o.r === s.me.region ? 1.6 : 0.7));
    pool.splice(pool.indexOf(x), 1);
    picks.push(x);
  }
  return picks.sort((a, b) => b.str - a.str).map(({ o, role }, i) => orgOffer(s, o, role!, nextId(s, 10 + i), rng));
}

/** The contract an org would put on the table for that seat. */
export function orgOffer(s: PlayerSave, o: SceneOrg, role: "starter" | "sub", id: string, rng: Rng = rngOf(s.seed, `offer:${id}`)): Offer {
  const value = valueOf(s) + PC_DIFFICULTY[s.diff].offers;
  const strength = orgStrength(s.scene, o, value);
  return {
    id,
    kind: "org",
    org: o.ref,
    name: o.n,
    region: o.r,
    mates: [],
    role,
    wage: wageFor(s, value, strength, role),
    seasons: role === "sub" ? 1 : rng.int(1, ageAt(s.clock.s) <= 19 ? 3 : 2),
    strength,
    st: o.st,
    why: s.me.form >= 4 ? "form" : ageAt(s.clock.s) <= 16 ? "youth" : value >= lowestOf(s, o) + 3 ? "need" : "level",
    s: s.clock.s,
    w: Math.min(PC_TIME.weeks, s.clock.w + P.weeks),
  };
}

function academyOffers(s: PlayerSave, rng: Rng, max: number): Offer[] {
  return rng
    .shuffle(Object.values(s.scene.orgs).filter((x) => x.r === s.me.region))
    .slice(0, max)
    .map((org, i) => ({ offer: academyOffer(s, org, nextId(s, 20 + i), rng), str: orgStrength(s.scene, org, overallOf(s.me.attrs)) }))
    .sort((a, b) => b.str - a.str)
    .map((x) => x.offer);
}

export function academyOffer(s: PlayerSave, org: SceneOrg, id: string, rng: Rng = rngOf(s.seed, `offer:${id}`)): Offer {
  const o = overallOf(s.me.attrs);
  const [lo, hi] = P.academy.wage;
  const also = [s.me.name, s.rival.name];
  const mates = [mateFor(s, org.r, o + rng.range(0.5, 3), rng, also), mateFor(s, org.r, o + rng.range(-1.5, 1.5), rng, also)];
  return {
    id,
    kind: "academy",
    org: org.ref,
    name: org.n,
    region: org.r,
    mates,
    role: "starter",
    wage: Math.round((lo + (hi - lo) * clampN((o - 58) / 16, 0, 1)) / 10) * 10,
    seasons: 1,
    strength: round2(mix([o, ...mates.map((m) => m.o)])),
    st: org.st,
    why: "youth",
    s: s.clock.s,
    w: Math.min(PC_TIME.weeks, s.clock.w + P.weeks),
  };
}

/** Before a window opens: the coach looks at the seat. */
export function reviewSeat(s: PlayerSave): void {
  const t = s.team;
  if (t?.kind !== "org" || !t.org) return;
  const org = s.scene.orgs[t.org];
  if (!org) return;
  const v = valueOf(s);
  if (t.role === "starter" && t.trust < T.bench && v < lowestOf(s, org) + 4) {
    t.role = "sub";
    t.trust = 40;
    org.ids = org.ids.filter((id) => id !== ME);
    topUp(s.scene, s.seed, s.clock.s);
    news(s, "benched", { team: t.name });
  } else if (t.role === "sub" && (t.trust >= T.promote || v >= lowestOf(s, org) + 1)) {
    takeSeat(s, org);
    t.role = "starter";
    t.trust = Math.max(t.trust, T.trustStart);
    news(s, "promoted", { team: t.name });
  }
}

/** The user takes the seat of the weakest of the three. */
function takeSeat(s: PlayerSave, org: SceneOrg): void {
  const out = org.ids.filter((id) => id !== ME && id !== s.rival.id).sort((a, b) => (s.scene.players[a]?.o ?? 0) - (s.scene.players[b]?.o ?? 0))[0];
  org.ids = org.ids.filter((id) => id !== out && id !== ME).concat(ME);
  if (!out) return;
  // The one who leaves finds a place if a team of the region is worse off without him.
  const next = Object.values(s.scene.orgs)
    .filter((o) => o.r === org.r && o.ref !== org.ref && !o.ids.includes(ME) && !o.ids.includes(s.rival.id))
    .map((o) => ({ o, low: [...o.ids].sort((a, b) => (s.scene.players[a]?.o ?? 0) - (s.scene.players[b]?.o ?? 0))[0] }))
    .filter((x) => (s.scene.players[x.low]?.o ?? 0) < s.scene.players[out].o - 1)
    .sort((a, b) => orgStrength(s.scene, b.o) - orgStrength(s.scene, a.o) || a.o.ref.localeCompare(b.o.ref))[0];
  if (next) next.o.ids = next.o.ids.filter((id) => id !== next.low).concat(out);
}

function renewal(s: PlayerSave, rng: Rng): Offer | null {
  const t = s.team;
  if (!t || t.kind === "trio" || t.endSeason !== s.clock.s) return null;
  const v = valueOf(s) + PC_DIFFICULTY[s.diff].offers;
  const base = { id: nextId(s, 30), name: t.name, org: t.org, region: t.region, why: "renewal" as const, s: s.clock.s, w: PC_TIME.weeks };
  const org = t.org ? s.scene.orgs[t.org] : undefined;
  if (!org) return null;
  if (t.kind === "academy") {
    if (ageAt(s.clock.s + 1) > 17) return null;
    return { ...base, kind: "academy", mates: t.mates, role: "starter", wage: Math.round((t.wage * 1.2) / 10) * 10, seasons: 1, strength: mix([v, ...t.mates.map((m) => m.o)]), st: org.st };
  }
  if (t.trust < 30 && v < lowestOf(s, org) + 1) return null;
  const str = orgStrength(s.scene, org, v);
  return { ...base, kind: "org", mates: [], role: t.role, wage: Math.max(wageFor(s, v, str, t.role), Math.round((t.wage * 0.9) / 10) * 10), seasons: rng.int(1, 3), strength: str, st: org.st };
}

/** The phone rings: what a window (or a player without a team) brings. */
export function makeOffers(s: PlayerSave): void {
  if (s.offers.length) return;
  const { s: season, w } = s.clock;
  const rng = rngOf(s.seed, `offers:${season}:${w}`);
  const age = ageAt(season);
  const win = weekInfo(w).window;
  const list: Offer[] = [];
  const t = s.team;
  const agent = s.staff.includes("agent") ? 1 : 0;

  if (win && t) {
    const back = renewal(s, rng);
    if (back) list.push(back);
  }
  if (win && age >= PC_TIME.rlcsAge) {
    const free = !t || t.kind !== "org";
    const ending = t?.endSeason === season;
    const now = t?.kind === "org" && t.org ? orgStrength(s.scene, s.scene.orgs[t.org], overallOf(s.me.attrs)) : 0;
    if (free || ending || s.wantsOut) list.push(...orgOffers(s, rng, 2 + agent, 0));
    else if (rng.chance(0.42 + agent * 0.2)) list.push(...orgOffers(s, rng, 1 + agent, now + 1.3));
    // The academy's own first team looks at its people first.
    if (t?.kind === "academy" && t.org && !list.some((o) => o.org === t.org && o.kind === "org")) {
      const org = s.scene.orgs[t.org];
      const role = org ? seatAt(s, org, valueOf(s) + 1.2) : null;
      if (org && role)
        list.unshift({ id: nextId(s, 40), kind: "org", org: org.ref, name: org.n, region: org.r, mates: [], role, wage: wageFor(s, valueOf(s), orgStrength(s.scene, org), role), seasons: 2, strength: orgStrength(s.scene, org), st: org.st, why: "youth", s: season, w: Math.min(PC_TIME.weeks, w + P.weeks) });
    }
  }
  if (win && age >= PC_TIME.academyAge && age <= 17 && (!t || t.kind === "trio") && !list.some((o) => o.kind === "org" && o.role === "starter"))
    if (valueOf(s) + PC_DIFFICULTY[s.diff].offers >= P.academy.value && rng.chance(P.academy.chance + agent * 0.15)) list.push(...academyOffers(s, rng, 2));
  if (!t) list.push(...trioOffers(s, list.length ? 1 : 3));
  else if (win && t.kind === "trio" && list.length < 2 && rng.chance(P.trioEvery)) {
    // A better group, when his own has fallen behind him.
    const mine = overallOf(s.me.attrs);
    if (mix([mine, ...t.mates.map((m) => m.o)]) < mine + 0.4) list.push(...trioOffers(s, 2));
  }
  if (!list.length) return;
  s.offers = list;
  news(s, t || season > 0 ? "offers" : "trio", { n: list.length });
}

export function counterChance(s: PlayerSave, o: Offer): number {
  const org = o.org ? s.scene.orgs[o.org] : undefined;
  if (!org || o.kind !== "org") return 0;
  const over = valueOf(s) - lowestOf(s, org);
  return round2(clampN(P.counter.base + over * P.counter.perPoint + (s.me.traits.includes("negotiator") ? TRAIT_FX.negotiator : 0) + (s.staff.includes("agent") ? 0.1 : 0), 0.1, 0.92));
}

/** Ask for more, once. A no leaves the offer as it was. */
export function counter(s: PlayerSave, id: string): boolean {
  const o = s.offers.find((x) => x.id === id);
  if (!o || o.countered || o.kind !== "org") return false;
  const won = rngOf(s.seed, `counter:${id}`).chance(counterChance(s, o));
  o.countered = won ? "won" : "lost";
  if (won) o.wage = Math.round((o.wage * P.counter.raise) / 10) * 10;
  return won;
}

/** Empty his seat wherever he sits. */
export function leaveTeam(s: PlayerSave): void {
  const t = s.team;
  if (!t) return;
  if (t.kind === "org" && t.org) {
    const org = s.scene.orgs[t.org];
    if (org) org.ids = org.ids.filter((id) => id !== ME);
    topUp(s.scene, s.seed, s.clock.s);
  }
  if (t.kind === "trio") {
    delete s.table.split[MY_TEAM];
    delete s.table.season[MY_TEAM];
    for (const r of Object.keys(s.quali) as Region[]) s.quali[r] = s.quali[r]!.filter((id) => id !== MY_TEAM);
  }
  s.team = null;
}

export function acceptOffer(s: PlayerSave, id: string): boolean {
  const o = s.offers.find((x) => x.id === id);
  if (!o) return false;
  const end = o.kind === "trio" ? null : o.why === "renewal" ? s.clock.s + o.seasons : s.clock.s + o.seasons - (s.clock.w >= 30 ? 0 : 1);
  if (o.why === "renewal" && s.team) {
    s.team.wage = o.wage;
    s.team.endSeason = end;
    s.team.trust = clampN(s.team.trust + 6, 0, 100);
  } else {
    leaveTeam(s);
    const team: PcTeam = {
      kind: o.kind,
      org: o.org,
      name: o.name,
      region: o.region,
      mates: o.mates,
      chem: T.chemStart[o.kind],
      trust: T.trustStart,
      role: o.role,
      wage: o.wage,
      endSeason: end,
      since: { s: s.clock.s, w: s.clock.w },
    };
    s.team = team;
    if (o.kind === "org" && o.org && o.role === "starter") takeSeat(s, s.scene.orgs[o.org]);
  }
  if (o.wage > 0) pay(s, "signing", o.wage * 2, o.name);
  if (o.kind === "org" && !s.cards.some((c) => c.k === "debut"))
    s.cards.push({ k: "debut", s: s.clock.s, age: ageAt(s.clock.s), ovr: round2(overallOf(s.me.attrs)), attrs: { ...s.me.attrs }, team: o.name, org: o.org });
  news(s, "signed", { team: o.name, kind: o.kind, renewal: o.why === "renewal" ? 1 : 0, role: o.role });
  s.offers = [];
  s.wantsOut = false;
  dreamSigned(s);
  checkAsks(s);
  return true;
}

export function declineOffers(s: PlayerSave): void {
  s.offers = [];
}

export function expireOffers(s: PlayerSave): void {
  s.offers = s.offers.filter((o) => o.s === s.clock.s && o.w >= s.clock.w);
}

/** Leave on his own: a trio whenever he wants; a contract only by asking for a move. */
export const canLeave = (s: PlayerSave): boolean => s.team !== null && s.team.kind !== "org";

/** A year for the friends he plays with; now and then somebody signs one of them. */
export function ageMates(s: PlayerSave): void {
  const t = s.team;
  if (!t || t.kind === "org") return;
  const rng = rngOf(s.seed, `mates:${s.clock.s}`);
  t.mates = t.mates.map((m) => {
    m.o = round2(Math.min(m.p, m.o + rng.range(0.8, 2.4)));
    if (t.kind !== "trio" || m.o < T.poachFrom || seasonYearOf(s.clock.s) - m.b < PC_TIME.rlcsAge || !rng.chance(T.poach)) return m;
    const next = mateFor(s, t.region, overallOf(s.me.attrs) - rng.range(0.5, 2.5), rng, [s.me.name, s.rival.name, ...t.mates.map((x) => x.n)]);
    news(s, "matePoached", { name: m.n, by: next.n });
    t.chem = clampN(t.chem - 14, 0, 100);
    return next;
  });
}

