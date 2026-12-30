/** Player Career: who calls, what they offer, and the user's seat in the team he signs for. Pure. */

import { OBJECTIVES, OBJECTIVE_OF, PC_DIFFICULTY, PC_OFFERS as P, PC_OFFICIAL, PC_ORG, PC_TEAM as T, PC_TIME, REGIONS_PC, STAFF_FX, TRAIT_FX, type ObjectiveId } from "@/config/playerCareer";
import { looseNames } from "./names";
import type { Rng } from "@/lib/rng";
import type { EventKind, Meet, MeetCall, Offer, PcTeam, PlayerSave, Region, SceneOrg, ScenePlayer, TeamCrest } from "./types";
import { ME, MY_TEAM } from "./types";
import { ageAt, seasonYearOf, weekInfo, weekNo } from "./calendar";
import { overallOf } from "./growth";
import { count, pay } from "./life";
import { news } from "./news";
import { clampN, lerpTable, rngOf, round2 } from "./rand";
import { peakPos } from "./ranked";
import { freeReals, makePlayer, orgStrength, realSeats, styleOf, topUp } from "./scene";
import { dreamSigned } from "./scouts";
import { waitingTeam, wantedBy } from "./early";
import { knownNames, mix, tierOf } from "./team";
import { checkAsks } from "./asks";
import { planWeek } from "./week";
import { PC_RANKED } from "@/config/playerCareer";

/** What the scouts see: his level, his form and what he has just won. */
export function valueOf(s: PlayerSave): number {
  const b = s.seasonBest;
  const won = !b ? 0 : b.kind === "worlds" ? 1.5 : b.kind === "major" ? 1.1 : b.kind === "regional" ? (b.place <= 4 ? 0.8 : 0.4) : b.kind === "finals" || b.kind === "rising" || b.kind === "contender" ? (b.place === 1 ? 0.6 : 0.2) : 0;
  return round2(overallOf(s.me.attrs) + clampN(s.me.form * 0.12, -1, 1.2) + won);
}

/** What a club would pay for: his value, moved by the difficulty, less what his age takes off it. */
export function marketValue(s: PlayerSave): number {
  const { from, perYear, max } = P.age;
  return round2(valueOf(s) + PC_DIFFICULTY[s.diff].offers - clampN((ageAt(s.clock.s) - from) * perYear, 0, max));
}

/** A real player: he never speaks (PC81), so nobody real calls him or writes to him. */
export const isReal = (id: string): boolean => id.startsWith("r:");

const nextId = (s: PlayerSave, n: number) => `o${s.clock.s}-${s.clock.w}-${n}`;

function mateFor(s: PlayerSave, region: Region, o: number, rng: Rng, also: string[]): ScenePlayer {
  const mine = ageAt(s.clock.s);
  const p = makePlayer(s.scene, s.seed, region, clampN(o, 42, T.trioCeiling), clampN(mine + rng.int(-1, 3), 13, 24), s.clock.s, rng, also);
  also.push(p.n);
  return p;
}

function trioOffer(s: PlayerSave, rng: Rng, n: number, level: number, spread: readonly [number, number], ceiling: number): Offer {
  const region = s.me.region;
  const names = looseNames(region, s.seed);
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
  const list = kinds.slice(0, count).map((k, i) => trioOffer(s, rng, i, o, k.d, k.c));
  // Somebody he met in ranked is in the first of them.
  const met = s.contacts.find((c) => !isReal(c.p.id));
  if (met && list[0]) list[0].mates[0] = { ...met.p, o: round2(Math.min(T.trioCeiling, Math.max(met.p.o, o - 1))) };
  return list;
}

// ---- the first partner (chapter 1) ------------------------------------------

/** The teams that call him. A save from before PC123 has one: its partner and the even one of the thirds. */
export const callsOf = (m: Meet): MeetCall[] => m.calls ?? [{ team: m.names[0], mates: [m.partner, m.thirds[1] ?? m.thirds[0]] }];

/** Champion: the teams whose trial he passed call, or two players from ranked with an idea for one. Nobody does before that (PC84). */
export function callPartner(s: PlayerSave): void {
  if (s.team || s.meet || s.path.ch > 1) return;
  if (peakPos(s) < PC_RANKED.partner.rank) return;
  if (s.meetAgain !== undefined && weekNo(s.clock.s, s.clock.w) < s.meetAgain) return;
  const rng = rngOf(s.seed, "meet");
  const o = overallOf(s.me.attrs);
  const waits = waitingTeam(s);
  const known = waits ? { q: "3v3" as const, p: waits.mates[0] } : [...s.contacts].filter((c) => !isReal(c.p.id)).sort((a, b) => b.p.o - a.p.o)[0];
  const also = [...knownNames(s)];
  const partner = known ? { ...known.p, o: round2(clampN(known.p.o, o - 1, o + 2)) } : mateFor(s, s.me.region, o + 0.8, rng, also);
  partner.p = round2(Math.max(partner.p, o + 8));
  also.push(partner.n);
  // Ready now, even, or with the most to grow: the ceiling says it.
  const thirds = ([[2.2, 6], [0.4, 11], [-1.8, 19]] as const).map(([d, room]) => {
    const p = mateFor(s, s.me.region, o + d, rng, also);
    p.p = round2(clampN(p.o + room, p.o, T.trioCeiling));
    return p;
  });
  const kinds = ["mechanical", "anchor", "playmaker"] as const;
  thirds.forEach((p, i) => (p.k = kinds[i]));
  // The other one of that team is the even one of the three.
  if (waits) thirds[1] = { ...waits.mates[1], o: round2(clampN(waits.mates[1].o, o - 0.6, o + 1.4)), p: thirds[1].p, k: kinds[1] };
  const names = rng.shuffle(looseNames(s.me.region, s.seed).filter((n) => n !== s.friend?.team && n !== waits?.team));
  s.invite = null;
  // Each comes whole, with the two who tried him out (PC123).
  const others = waits ? wantedBy(s).filter((t) => t.team !== waits.team).slice(0, 1) : [];
  const calls: MeetCall[] = [
    { team: waits ? waits.team : names[0], mates: [partner, thirds[1]], ...(waits ? { rating: waits.rating } : {}) },
    ...others.map((t) => ({
      team: t.team,
      rating: t.rating,
      mates: t.mates.map((p, i) => {
        const now = round2(clampN(p.o, o - 1, o + (i ? 1.4 : 2)));
        return { ...p, o: now, p: round2(Math.max(p.p, i ? Math.min(now + 11, T.trioCeiling) : o + 8)) };
      }),
    })),
  ];
  s.meet = { calls, partner, q: known?.q ?? "2v2", thirds, names: waits ? [waits.team, ...names.slice(0, 2)] : names.slice(0, 3), ...(waits ? { trial: true as const } : {}) };
  news(s, "meet", { name: partner.n });
}

export const TEAM_NAME = { min: 2, max: 18 } as const;
export const cleanTeamName = (n: string): string => n.replace(/\s+/g, " ").trim().slice(0, TEAM_NAME.max);
/** A name nobody in the world uses. */
export function teamNameOk(s: PlayerSave, name: string): boolean {
  const n = cleanTeamName(name);
  return n.length >= TEAM_NAME.min && !Object.values(s.scene.orgs).some((o) => o.n.toLowerCase() === n.toLowerCase());
}

/** Not now: he plays alone, and the idea is back in a few weeks. */
export function passMeet(s: PlayerSave): void {
  if (!s.meet) return;
  s.meet = null;
  s.meetAgain = weekNo(s.clock.s, s.clock.w) + PC_RANKED.partner.again;
}

/** The crest and the name of a team without a club are its players' to change. */
export function dressTeam(s: PlayerSave, name: string, crest?: TeamCrest): boolean {
  const t = s.team;
  if (!t || t.kind === "org" || (cleanTeamName(name) !== t.name && !teamNameOk(s, name))) return false;
  t.name = cleanTeamName(name);
  if (crest) t.crest = crest;
  else delete t.crest;
  return true;
}

/** Yes to one of the teams that called, under its name and crest or his own. */
export function formTrio(s: PlayerSave, call: number, name: string, crest?: TeamCrest): boolean {
  const x = s.meet ? callsOf(s.meet)[call] : undefined;
  if (!x || s.team || !teamNameOk(s, name)) return false;
  s.team = newTeam(s, { kind: "trio", org: null, name: cleanTeamName(name), region: s.me.region, mates: x.mates, role: "starter", wage: 0 }, null);
  s.team.chem += 8;
  if (crest) s.team.crest = crest;
  s.contacts = s.contacts.filter((c) => !x.mates.some((p) => p.n === c.p.n));
  s.meet = null;
  s.offers = [];
  planWeek(s);
  news(s, "signed", { team: s.team.name, kind: "trio", renewal: 0, role: "starter" });
  return true;
}

function newTeam(s: PlayerSave, o: Pick<Offer, "kind" | "org" | "name" | "region" | "mates" | "role" | "wage" | "goal">, end: number | null): PcTeam {
  return {
    kind: o.kind,
    org: o.org,
    name: o.name,
    region: o.region,
    mates: o.mates,
    chem: T.chemStart[o.kind],
    trust: T.trustStart,
    prep: { attack: T.prep.start, defence: T.prep.start, rotation: T.prep.start },
    role: o.role,
    wage: o.wage,
    endSeason: end,
    since: { s: s.clock.s, w: s.clock.w },
    goal: o.goal ? { id: o.goal } : null,
    report: null,
  };
}

// ---- an established lineup without a club (chapter 2) -------------------------

/** Two real players of the region without a team this season, at the level he can join. Null when nobody fits. */
export function indieOffer(s: PlayerSave, id: string): Offer | null {
  const { up, margin } = P.indie;
  const o = overallOf(s.me.attrs);
  const rng = rngOf(s.seed, `indie:${id}`);
  const pool = freeReals(s.scene, s.me.region, s.clock.s, (s.team?.mates ?? []).map((m) => m.id));
  const pick = (d: number, gone: readonly string[]): ScenePlayer | null => {
    const at = round2(o + d);
    const free = pool.filter((p) => !gone.includes(p.id));
    // His card is what he grows into: close enough that today's level is believable.
    const fits = free.filter((p) => p.full - at >= margin[0] && p.full - at <= margin[1]);
    const who = fits.length ? rng.pick(fits.slice(0, 8)) : null;
    if (!who) return null;
    const age = clampN(ageAt(s.clock.s) + rng.int(0, 3), 14, 24);
    return { id: who.id, n: who.name, ...(who.country ? { c: who.country } : {}), r: s.me.region, b: who.born ?? seasonYearOf(s.clock.s) - age, o: at, k: rng.pick(["mechanical", "playmaker", "anchor", "allround"] as const), p: who.full };
  };
  const a = pick(rng.range(up[0] + 0.8, up[1]), []);
  const b = a ? pick(rng.range(up[0] - 0.8, up[1] - 1.4), [a.id]) : null;
  if (!a || !b) return null;
  const names = looseNames(s.me.region, s.seed).filter((n) => n !== s.team?.name);
  const name = names[rng.int(0, names.length - 1)];
  return {
    id,
    kind: "indie",
    org: null,
    name,
    region: s.me.region,
    mates: [a, b],
    role: "starter",
    wage: 0,
    seasons: 0,
    strength: round2(mix([o, a.o, b.o])),
    st: styleOf(s.seed, `trio:${name}`),
    why: "lineup",
    s: s.clock.s,
    w: Math.min(PC_TIME.weeks, s.clock.w + P.weeks),
  };
}

/** A real club that the next season does not have signs nobody for it. */
const staysNext = (s: PlayerSave, ref: string): boolean => !s.scene.orgs[ref]?.real || realSeats(s.clock.s + 1).some((x) => x.org === ref);

/** Between two windows, a club that has seen enough of a player without one. */
export function callClub(s: PlayerSave): void {
  if (s.offers.length || !s.team || s.team.kind === "org" || ageAt(s.clock.s) < PC_TIME.rlcsAge || valueOf(s) < P.call.value) return;
  const rng = rngOf(s.seed, `clubCall:${s.clock.s}:${s.clock.w}`);
  if (!rng.chance(P.call.chance)) return;
  s.offers = orgOffers(s, rng, 1, 0);
  if (s.offers.length) news(s, "offers", { n: s.offers.length });
}

/** The year he turns fifteen: the club that signed him before gets him, if it is still there. */
export function keepPromise(s: PlayerSave): void {
  const o = s.promise;
  if (!o || o.from !== s.clock.s) return;
  s.promise = null;
  if (!o.org || !s.scene.orgs[o.org]) {
    news(s, "promiseOff", { team: o.name });
    return;
  }
  const now: Offer = { ...o, s: s.clock.s, w: s.clock.w };
  delete now.from;
  s.offers = [now];
  acceptOffer(s, o.id, true);
}

/** A cup or two behind him and the level for it: the better lineup calls, between windows too. */
export function callIndie(s: PlayerSave): void {
  const t = s.team;
  if (s.offers.length || t?.kind !== "trio" || s.path.ch < 2) return;
  if (weekNo(s.clock.s, s.clock.w) - weekNo(t.since.s, t.since.w) < P.indie.weeks) return;
  if (valueOf(s) < P.indie.value || (s.tally.cups ?? 0) < P.indie.cups || s.prospect < P.indie.points) return;
  if (!rngOf(s.seed, `indieCall:${s.clock.s}:${s.clock.w}`).chance(P.indie.chance)) return;
  const o = indieOffer(s, nextId(s, 50));
  if (!o) return;
  s.offers = [o];
  news(s, "offers", { n: 1 });
}

// ---- clubs ------------------------------------------------------------------

/** What a club of this size asks of a season, in this region. */
export function objectiveFor(tier: number, region: Region): ObjectiveId {
  const id = OBJECTIVE_OF[tier - 1];
  if (PC_OFFICIAL.slots[region] >= 4) return id;
  return id === "major4" ? "major" : id === "major" ? "regional4" : id;
}

/** An RLCS result against the club's goal: a bigger stage always covers a smaller one. */
export function checkClubGoal(s: PlayerSave, kind: EventKind, place: number): void {
  const t = s.team;
  if (t?.kind !== "org" || !t.goal || t.goal.done) return;
  const goal = OBJECTIVES[t.goal.id];
  const rank = (k: EventKind) => ["qualifier", "regional", "major", "worlds"].indexOf(k);
  if (rank(kind) < rank(goal.kind) || (kind === goal.kind && place > goal.place)) return;
  t.goal.done = true;
  t.trust = clampN(t.trust + PC_ORG.goalTrust[0], 0, 100);
  const v = pay(s, "goal", t.wage * PC_ORG.goalWages, "club");
  news(s, "clubGoal", { team: t.name, v, done: 1 });
}

/** The year is over: a goal missed costs trust; a contract that goes on gets a new one. */
export function renewClubGoal(s: PlayerSave): void {
  const t = s.team;
  if (t?.kind !== "org" || !t.org) return;
  if (t.goal && !t.goal.done) {
    t.trust = clampN(t.trust + PC_ORG.goalTrust[1], 0, 100);
    t.missed = (t.missed ?? 0) + 1;
    news(s, "clubGoal", { team: t.name, v: 0, done: 0 });
  } else t.missed = 0;
  const org = s.scene.orgs[t.org];
  const R = P.release;
  if (org && t.missed >= R.goals && t.trust < R.trust && (t.endSeason ?? 0) > s.clock.s && marketValue(s) < lowestOf(s, org) + R.margin) {
    t.endSeason = s.clock.s;
    const v = pay(s, "signing", t.wage * R.wages, t.name);
    news(s, "released", { team: t.name, v });
  }
  if (org) t.goal = { id: objectiveFor(tierOf(orgStrength(s.scene, org, overallOf(s.me.attrs))), org.r) };
}

export const wageFor = (s: PlayerSave, value: number, strength: number, role: "starter" | "sub"): number => {
  const top = 0.8 + clampN((strength - 72) / 24, 0, 1) * 0.4;
  return Math.round((lerpTable(P.wage, value) * top * (role === "sub" ? 0.55 : 1) * PC_DIFFICULTY[s.diff].money) / 10) * 10;
};

export const lowestOf = (s: PlayerSave, org: SceneOrg): number =>
  Math.min(...org.ids.filter((id) => id !== ME).map((id) => s.scene.players[id]?.o ?? 60));

/** The seat an org would give him now, or null. */
export function seatAt(s: PlayerSave, org: SceneOrg, value = marketValue(s)): "starter" | "sub" | null {
  const str = orgStrength(s.scene, org, overallOf(s.me.attrs));
  if (str > value + P.max + 2.5) return null;
  const low = lowestOf(s, org);
  if (value >= low + P.starterMargin) return "starter";
  return value >= low + P.subMargin ? "sub" : null;
}

function orgOffers(s: PlayerSave, rng: Rng, max: number, minStrength: number): Offer[] {
  const value = marketValue(s);
  const regions = value >= P.importFrom ? REGIONS_PC : [s.me.region];
  const now = s.team?.kind === "org" ? s.team.org : null;
  const list = Object.values(s.scene.orgs)
    .filter((o) => regions.includes(o.r) && o.ref !== now)
    .map((o) => ({ o, role: seatAt(s, o, value), str: orgStrength(s.scene, o, value) }))
    // The name he has made decides who picks up the phone.
    .filter((x) => x.role !== null && x.str >= minStrength && s.me.rep >= PC_ORG.rep[tierOf(x.str) - 1] - (s.staff.includes("agent") ? 4 : 0))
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
  const value = marketValue(s);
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
    goal: objectiveFor(tierOf(strength), o.r),
    tier: tierOf(strength),
    why: s.me.form >= 4 ? "form" : ageAt(s.clock.s) <= 16 ? "youth" : value >= lowestOf(s, o) + 3 ? "need" : "level",
    s: s.clock.s,
    w: Math.min(PC_TIME.weeks, s.clock.w + P.weeks),
  };
}

/** A small club takes the whole lineup when it plays as well as the club's own. */
function wholeOffer(s: PlayerSave, rng: Rng): Offer | null {
  const t = s.team;
  if (!t || t.kind === "org") return null;
  const ours = mix([overallOf(s.me.attrs), ...t.mates.map((m) => m.o)]);
  const list = Object.values(s.scene.orgs)
    .filter((o) => o.r === t.region && !o.ids.includes(s.rival.id))
    .map((o) => ({ o, str: orgStrength(s.scene, o) }))
    .filter((x) => x.str <= ours + P.whole && x.str >= ours - 6 && s.me.rep >= PC_ORG.rep[tierOf(x.str) - 1])
    .sort((a, b) => b.str - a.str || a.o.ref.localeCompare(b.o.ref))
    .slice(0, 4);
  if (!list.length) return null;
  const { o } = rng.pick(list);
  const base = orgOffer(s, o, "starter", nextId(s, 45), rng);
  return { ...base, whole: true, mates: t.mates, strength: round2(ours), why: "results" };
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

/** Whether his club would go on with him today: his level beside the weakest of the others, how the coach sees him, and the season goal. */
export function wouldRenew(s: PlayerSave): boolean {
  const t = s.team;
  const org = t?.kind === "org" && t.org ? s.scene.orgs[t.org] : undefined;
  if (!t || !org) return false;
  const R = P.renew;
  return marketValue(s) >= lowestOf(s, org) + (t.trust < R.trust ? R.cold : R.warm) + (t.missed ? R.missed : 0);
}

function renewal(s: PlayerSave, rng: Rng): Offer | null {
  const t = s.team;
  if (t?.kind !== "org" || !t.org || t.endSeason !== s.clock.s || s.clock.w < P.renew.week) return null;
  const v = marketValue(s);
  const org = s.scene.orgs[t.org];
  if (!org) return null;
  if (!wouldRenew(s)) {
    if (!s.news.some((n) => n.k === "noRenewal" && n.s === s.clock.s)) news(s, "noRenewal", { team: t.name });
    return null;
  }
  const str = orgStrength(s.scene, org, v);
  return {
    id: nextId(s, 30),
    kind: "org",
    org: t.org,
    name: t.name,
    region: t.region,
    mates: [],
    role: t.role,
    wage: Math.max(wageFor(s, v, str, t.role), Math.round((t.wage * P.renew.wage) / 10) * 10),
    seasons: rng.int(1, 3),
    strength: str,
    st: org.st,
    why: "renewal",
    goal: objectiveFor(tierOf(str), org.r),
    tier: tierOf(str),
    s: s.clock.s,
    w: PC_TIME.weeks,
  };
}

/** The phone rings: what a window (or a player without a team) brings. */
export function makeOffers(s: PlayerSave): void {
  if (s.offers.length || s.path.ch < 2) return;
  const { s: season, w } = s.clock;
  const rng = rngOf(s.seed, `offers:${season}:${w}`);
  const win = weekInfo(w, s.clock.s).window;
  const list: Offer[] = [];
  const t = s.team;
  const agent = s.staff.includes("agent") ? 1 : 0;

  if (win && t) {
    const back = renewal(s, rng);
    if (back) list.push(back);
  }
  if (win && t && ageAt(season) === PC_TIME.rlcsAge - 1 && !s.promise && valueOf(s) >= P.promise.value)
    list.push(
      ...orgOffers(s, rng, 4, 0)
        .filter((o) => staysNext(s, o.org!))
        .slice(0, 1 + agent)
        .map((o) => ({ ...o, from: season + 1, why: "youth" as const })),
    );
  if (win && ageAt(season) >= PC_TIME.rlcsAge) {
    const free = t?.kind !== "org";
    const ending = t?.endSeason === season;
    const now = t?.kind === "org" && t.org ? orgStrength(s.scene, s.scene.orgs[t.org], overallOf(s.me.attrs)) : 0;
    if (free || ending || s.wantsOut) list.push(...orgOffers(s, rng, 2 + agent, 0));
    else if (rng.chance(0.42 + agent * 0.2)) list.push(...orgOffers(s, rng, 1 + agent, now + 1.3));
    const whole = wholeOffer(s, rng);
    if (whole && !list.some((o) => o.org === whole.org)) list.push(whole);
  }
  if (!t) list.push(...trioOffers(s, list.length ? 1 : 3));
  if (!list.length) return;
  s.offers = list;
  news(s, "offers", { n: list.length });
}

export function counterChance(s: PlayerSave, o: Offer): number {
  const org = o.org ? s.scene.orgs[o.org] : undefined;
  if (!org || o.kind !== "org") return 0;
  const over = valueOf(s) - lowestOf(s, org);
  return round2(clampN(P.counter.base + over * P.counter.perPoint + (s.me.traits.includes("negotiator") ? TRAIT_FX.negotiator : 0) + (s.staff.includes("agent") ? STAFF_FX.agent : 0), 0.1, 0.92));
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
  if (t.kind !== "org") {
    delete s.table.split[MY_TEAM];
    delete s.table.season[MY_TEAM];
    for (const r of Object.keys(s.quali) as Region[]) s.quali[r] = s.quali[r]!.filter((id) => id !== MY_TEAM);
  }
  s.team = null;
}

/** `paid`: he had the signing bonus when he gave his word. */
export function acceptOffer(s: PlayerSave, id: string, paid = false): boolean {
  const o = s.offers.find((x) => x.id === id);
  if (!o) return false;
  if (o.from !== undefined && o.from > s.clock.s) {
    // Signed now, for next year: until then he plays where he is.
    s.promise = o;
    s.offers = [];
    pay(s, "signing", o.wage * 2, o.name);
    news(s, "promise", { team: o.name });
    return true;
  }
  const end = o.kind !== "org" ? null : o.why === "renewal" ? s.clock.s + o.seasons : s.clock.s + o.seasons - (s.clock.w >= 30 ? 0 : 1);
  if (o.why === "renewal" && s.team) {
    s.team.wage = o.wage;
    s.team.endSeason = end;
    s.team.trust = clampN(s.team.trust + 6, 0, 100);
  } else {
    leaveTeam(s);
    s.team = newTeam(s, o, end);
    const org = o.org ? s.scene.orgs[o.org] : undefined;
    if (org && o.whole) {
      // The lineup moves in: the three who were there look for another place.
      for (const m of o.mates) s.scene.players[m.id] = { ...m };
      org.ids = [ME, ...o.mates.map((m) => m.id)];
      s.team.mates = [];
      s.team.chem = T.chemStart.org + 26;
    } else if (org) {
      s.team.mates = [];
      if (o.role === "starter") takeSeat(s, org);
    }
  }
  if (o.wage > 0 && !paid) pay(s, "signing", o.wage * 2, o.name);
  if (o.kind === "org" && !s.cards.some((c) => c.k === "debut"))
    s.cards.push({ k: "debut", s: s.clock.s, age: ageAt(s.clock.s), ovr: round2(overallOf(s.me.attrs)), attrs: { ...s.me.attrs }, team: o.name, org: o.org });
  news(s, "signed", { team: o.name, kind: o.kind, renewal: o.why === "renewal" ? 1 : 0, role: o.role });
  s.offers = [];
  s.wantsOut = false;
  s.meet = null;
  if (o.kind === "org" && o.why !== "renewal") count(s, "clubs");
  dreamSigned(s);
  planWeek(s);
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

// ---- another player in the place of a mate (PC128) ------------------------------

/** Weeks until the lineup may change again; 0 when it may, null when it is not his to change. */
export function swapWait(s: PlayerSave): number | null {
  const t = s.team;
  if (!t || t.kind === "org") return null;
  const last = Math.max(t.swapAt ?? -99, weekNo(t.since.s, t.since.w));
  return Math.max(0, last + T.swap.gap - weekNo(s.clock.s, s.clock.w));
}

export interface SwapChoice {
  p: ScenePlayer;
  /** He met him in ranked. */
  met: boolean;
}
/** Who would come in for that mate: the people he met in ranked first, and somebody ready now or with more to grow. */
export function swapList(s: PlayerSave, mate: string): SwapChoice[] {
  const t = s.team;
  const out = t && t.kind !== "org" ? t.mates.find((m) => m.id === mate) : undefined;
  if (!t || !out) return [];
  const o = overallOf(s.me.attrs);
  const low = Math.min(out.o, o) - T.swap.under;
  const met = [...s.contacts]
    .filter((c) => !t.mates.some((m) => m.n === c.p.n))
    .map((c): SwapChoice => ({ p: { ...c.p, o: round2(clampN(c.p.o, low, o + T.swap.under)), p: round2(Math.max(c.p.p, clampN(c.p.o, low, o + T.swap.under))) }, met: true }))
    .sort((a, b) => b.p.o - a.p.o)
    .slice(0, T.swap.shown - 1);
  const rng = rngOf(s.seed, `swap:${s.clock.s}:${Math.floor(s.clock.w / T.swap.gap)}:${mate}`);
  const also = [...knownNames(s)];
  const kinds = [[1.4, 5], [-1.2, 15]] as const;
  const list = [...met];
  // Somebody real without a team this year, when his level is near.
  if (!met.some((x) => isReal(x.p.id))) {
    const real = freeReals(s.scene, t.region, s.clock.s, t.mates.map((m) => m.id)).filter((p) => !knownNames(s).has(p.name) && p.full >= out.o + P.indie.margin[0]);
    const who = real.length ? rng.pick(real.slice(0, 10)) : null;
    const at = round2(clampN(out.o + rng.range(0, 1.6), low, o + T.swap.under));
    if (who) list.push({ p: { id: who.id, n: who.name, ...(who.country ? { c: who.country } : {}), r: t.region, b: who.born ?? seasonYearOf(s.clock.s) - ageAt(s.clock.s) - 1, o: at, k: rng.pick(["mechanical", "playmaker", "anchor", "allround"] as const), p: Math.max(who.full, at) }, met: false });
  }
  for (const [d, room] of kinds) {
    const p = mateFor(s, t.region, Math.max(out.o, o - 1) + d + rng.range(-0.4, 0.4), rng, also);
    p.p = round2(clampN(p.o + room, p.o, T.trioCeiling));
    if (list.length < T.swap.shown) list.push({ p, met: false });
  }
  return list;
}

export function swapMate(s: PlayerSave, mate: string, id: string): boolean {
  const t = s.team;
  if (!t || swapWait(s) !== 0 || s.phase !== "week") return false;
  const into = swapList(s, mate).find((x) => x.p.id === id)?.p;
  const at = t.mates.findIndex((m) => m.id === mate);
  if (!into || at < 0) return false;
  const out = t.mates[at];
  t.mates = t.mates.map((m, i) => (i === at ? into : m));
  t.chem = clampN(t.chem - T.swap.chem, 0, 100);
  t.swapAt = weekNo(s.clock.s, s.clock.w);
  s.contacts = s.contacts.filter((c) => c.p.n !== into.n);
  news(s, "mateSwap", { name: into.n, by: out.n, team: t.name });
  return true;
}

/** A year for the people he plays with; a club or the real calendar takes one of them now and then. */
export function ageMates(s: PlayerSave): void {
  const t = s.team;
  if (!t || t.kind === "org") return;
  const rng = rngOf(s.seed, `mates:${s.clock.s}`);
  const others = () => [s.me.name, s.rival.name, ...t.mates.map((x) => x.n)];
  // One at a time: a newcomer counts when the next seat is filled.
  t.mates.forEach((m, i) => {
    // A real player whose team exists this season goes to it.
    const called = m.id.startsWith("r:") && s.scene.players[m.id] !== undefined;
    m.o = round2(Math.max(m.o, Math.min(m.p, m.o + rng.range(0.8, 2.4))));
    const signed = !m.id.startsWith("r:") && m.o >= T.poachFrom && seasonYearOf(s.clock.s) - m.b >= PC_TIME.rlcsAge && rng.chance(T.poach);
    if (!called && !signed) return;
    const next = (t.kind === "indie" ? indieOffer(s, `swap:${s.clock.s}:${m.id}`)?.mates.find((x) => !t.mates.some((y) => y.id === x.id)) : undefined) ?? mateFor(s, t.region, overallOf(s.me.attrs) - rng.range(0.5, 2.5), rng, others());
    news(s, "matePoached", { name: m.n, by: next.n });
    t.chem = clampN(t.chem - 14, 0, 100);
    t.mates[i] = next;
  });
}
