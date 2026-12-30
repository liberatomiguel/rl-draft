/**
 * Player Career: the weekends. The amateur cups, the RLCS of all seven regions,
 * who plays what, and what an event leaves behind. Pure (a draft save is changed).
 */

import { noteClip } from "./clip";
import {
  CUPS,
  PC_CALENDAR,
  PC_CUPS,
  PC_DUEL,
  PC_FRIEND,
  PC_DIFFICULTY,
  PC_ENERGY,
  PC_FANS,
  PC_FORM,
  PC_GROWTH as G,
  PC_MATCH,
  PC_MECH,
  PC_MOOD,
  PC_OFFERS,
  PC_ORG,
  PC_OFFICIAL as O,
  PC_REAL,
  PC_REP,
  PC_TEAM,
  PC_TIME,
  PC_WIRE as WIRE,
  REGIONS_PC,
  STYLES,
  type CupId,
  type OfficialId,
} from "@/config/playerCareer";
import { playerNamePoolFor } from "@/engine/career/names";
import { looseNames } from "./names";
import { deriveSeed } from "@/engine/career/seeds";
import type { Rng } from "@/lib/rng";
import type { Attrs, BoxRow, EventKind, EventReport, EventState, MvpRow, PlayerSave, Region, SeriesLine, Side, StatKey, WireRef } from "./types";
import { ME, MY_TEAM } from "./types";
import { mvpRace } from "./awards";
import { nominateChampion } from "./press";
import { createEvent, currentRound, myPair, placeOf, runToMe, setMyResult, standing } from "./bracket";
import { ageAt, weekInfo, weekNo } from "./calendar";
import { learn, overallOf } from "./growth";
import { addFans, addMood, addRep, count, pay } from "./life";
import { BOX, gameMvp, lineups, nextFocus, npc, pairName, playSeriesAuto, ratingOf, seriesOver, startSeries } from "./match";
import { keepShow } from "./show";
import { news, wireNote } from "./news";
import { freeReals, orgStrength, styleOf } from "./scene";
import { clampN, rngOf, round2 } from "./rand";
import { mmrOfLevel, rankIndexOf, teamRating } from "./ranked";
import { FRIEND_TEAM, friendOf, friendSide, isFriendSide } from "./early";
import { expectedRating, knownNames, liveOverall, mix, moveFormBy, moveTrust, mySide, myTeamStrength, rivalOn, teamId } from "./team";
import { checkClubGoal } from "./offers";
import { mechOpen, practise } from "./programs";
import { note } from "./records";

export const RIVAL_TEAM = "rival";
const CUP_LIST = Object.keys(CUPS) as CupId[];
export const isCup = (k: EventKind): k is CupId => (CUP_LIST as string[]).includes(k);

// ---- who is who ------------------------------------------------------------

/** An unsigned team of an Open Qualifier: name and level come from its id, so nothing is stored. */
export function amateurSide(s: PlayerSave, id: string): Side {
  const [, region, n] = id.split(":") as [string, Region, string];
  const rng = rngOf(s.seed, `${id}:${s.clock.s}`);
  const names = looseNames(region, s.seed);
  const h = deriveSeed(s.seed, `pc:am:${region}:${s.clock.s}`);
  const lvl = O.amateur.level + PC_CUPS.regionShift[region] + PC_DIFFICULTY[s.diff].pros + rng.range(-1, 1) * O.amateur.spread;
  return { id, n: names[(h + Number(n) * 13) % names.length], r: region, s: round2(lvl), st: STYLES[deriveSeed(s.seed, `pc:st:${id}`) % STYLES.length] };
}

/** `without`: the user's org as it plays with him on the bench. */
export function sideOf(s: PlayerSave, id: string, without = false): Side {
  if (id.startsWith("am:")) return amateurSide(s, id);
  if (!without && s.team && id === teamId(s)) return mySide(s);
  const org = s.scene.orgs[id];
  if (!org) return { id, n: id, r: s.me.region, s: 60, st: styleOf(s.seed, id) };
  const rivals = org.ids.includes(ME) ? 0 : PC_DIFFICULTY[s.diff].pros;
  return { id, n: org.n, r: org.r, s: round2(orgStrength(s.scene, org, overallOf(s.me.attrs)) + rivals), st: org.st, ...(org.real ? { real: 1 as const } : {}) };
}

export const rivalTeam = (s: PlayerSave): string | null => Object.values(s.scene.orgs).find((o) => o.ids.includes(s.rival.id))?.ref ?? null;
export const isRivalSide = (s: PlayerSave, id: string): boolean => id === RIVAL_TEAM || (s.scene.orgs[id]?.ids.includes(s.rival.id) ?? false);

/** Old enough and with a team: the RLCS is open to him. */
export const rlcsReady = (s: PlayerSave): boolean => ageAt(s.clock.s) >= PC_TIME.rlcsAge && s.team !== null;

const byStrength = (a: Side, b: Side) => b.s - a.s || a.id.localeCompare(b.id);

/** Every team of a region that may play the RLCS, best seed first. */
function regionTeams(s: PlayerSave, region: Region): string[] {
  const ids = Object.values(s.scene.orgs)
    .filter((o) => o.r === region)
    .map((o) => o.ref);
  if (rlcsReady(s) && s.team!.kind !== "org" && s.team!.region === region) ids.push(MY_TEAM);
  const score = new Map(ids.map((id) => [id, sideOf(s, id).s + (s.table.season[id] ?? 0) * O.seedPoint]));
  return ids.sort((a, b) => score.get(b)! - score.get(a)! || a.localeCompare(b));
}

export const directOf = (s: PlayerSave, region: Region): string[] => regionTeams(s, region).slice(0, O.direct);

function qualifierField(s: PlayerSave, region: Region): Side[] {
  const rest = regionTeams(s, region).slice(O.direct);
  // A crowded region sends its best sixteen; the user's team always has its entry.
  const mine = rlcsReady(s) && s.team!.region === region ? teamId(s) : null;
  const ids = rest.slice(0, 16);
  if (mine && rest.includes(mine) && !ids.includes(mine)) ids[15] = mine;
  const list = ids.map((id) => sideOf(s, id));
  for (let i = 0; list.length < 16; i++) list.push(amateurSide(s, `am:${region}:${i}`));
  return list.sort(byStrength);
}

function regionalField(s: PlayerSave, region: Region): Side[] {
  const direct = directOf(s, region);
  const through = (s.quali[region] ?? regionTeams(s, region).slice(O.direct, 16)).filter((id) => !direct.includes(id));
  // A direct seat that moved since the qualifier leaves a hole: the next best team takes it.
  const next = regionTeams(s, region).filter((id) => !direct.includes(id) && !through.includes(id));
  const ids = [...direct, ...through, ...next].slice(0, 16);
  const list = ids.map((id) => sideOf(s, id));
  for (let i = 0; list.length < 16; i++) list.push(amateurSide(s, `am:${region}:${i + 20}`));
  return list.sort(byStrength);
}

/** Teams through to a Major (split points) or Worlds (season points). */
export function slotsOf(s: PlayerSave, by: "split" | "season"): Record<Region, string[]> {
  const out = {} as Record<Region, string[]>;
  for (const r of REGIONS_PC) {
    const alive = new Set(regionTeams(s, r));
    out[r] = Object.entries(s.table[by])
      .filter(([id]) => alive.has(id) || (id.startsWith("am:") && id.split(":")[1] === r))
      .sort((a, b) => b[1] - a[1] || sideOf(s, b[0]).s - sideOf(s, a[0]).s || a[0].localeCompare(b[0]))
      .map(([id]) => id)
      .slice(0, O.slots[r]);
    for (const id of alive) if (out[r].length < O.slots[r] && !out[r].includes(id)) out[r].push(id);
  }
  return out;
}

// ---- cups ------------------------------------------------------------------

/** A cup of one against one: every side is a person. */
export const isSolo = (k: EventKind): boolean => k === "duel";
/** The cups without a team, alone or beside his friend: none of it goes in a team's numbers (PC126). */
export type SmallCup = "duel" | "duo";
export const isSmall = (k: EventKind): k is SmallCup => k === "duel" || k === "duo";
const QUEUE_OF = { duel: "1v1", duo: "2v2" } as const;
const smallId = (k: SmallCup, n: number | "me", mmr: number) => `${k}:${n}:${rankIndexOf(QUEUE_OF[k], mmr)}`;
/** Himself as a side, or himself and his friend; the id carries his rank in that queue, the one of his ladder and not the one his overall would hold (PC118). It stands for a crest. */
export function smallSide(s: PlayerSave, k: SmallCup): Side {
  const o = liveOverall(s);
  const friend = k === "duo" ? friendOf(s) : null;
  const n = friend ? pairName(s.me.name, friend.n) : s.me.name;
  return { id: smallId(k, "me", s.me.q[QUEUE_OF[k]].mmr), n, r: s.me.region, s: friend ? round2(mix([o, friend.o])) : o, st: styleOf(s.seed, `solo:${s.me.name}`) };
}
export const soloSide = (s: PlayerSave): Side => smallSide(s, "duel");
/** Whether a side of a field is his. */
export const isMine = (s: PlayerSave, id: string): boolean => /^(duel|duo):me:/.test(id) || (s.team !== null && id === teamId(s));

/** He plays the 2v2 beside his friend, once they have played their first game. */
const duoOpen = (s: PlayerSave): boolean => friendOf(s) !== null && weekNo(s.clock.s, s.clock.w) > PC_DUEL.first;

const owesDuel = (s: PlayerSave): boolean => s.path.ch === 1 && s.bests.duel === undefined;
/** The cup on a weeknight of a player with a team, beside whatever the weekend holds: 1v1 and 2v2 in turn (PC127). */
export function sideCup(s: PlayerSave, w = s.clock.w): SmallCup | null {
  if (!s.team) return null;
  const { side } = PC_DUEL;
  const every = s.team.kind === "org" ? side.pro : side.every;
  const n = weekNo(s.clock.s, w);
  // The first chapter asks for a 1v1: whoever found a team before playing one has it every week until he does (PC157).
  if (owesDuel(s)) return "duel";
  // Not in the week of the RLCS, nor of a cup worth more than all of these.
  const { official, special } = weekInfo(w, s.clock.s);
  if (n % every !== 0 || (official && rlcsReady(s)) || special === "finals" || special === "invite") return null;
  return (n / every) % 2 === 0 && duoOpen(s) ? "duo" : "duel";
}
/** It is on tonight: his to enter, or to let go. */
export const sideNow = (s: PlayerSave): SmallCup | null =>
  s.phase === "week" && s.clock.step === PC_DUEL.side.step && s.me.out <= 0 && s.sideOff !== weekNo(s.clock.s, s.clock.w) ? sideCup(s) : null;

/** The first 1v1 of a player who already has a team, on tonight. */
export const firstDuel = (s: PlayerSave): boolean => owesDuel(s) && sideNow(s) !== null;

/** The cups the user can enter this weekend, the lowest first. */
export function cupsOpen(s: PlayerSave, w = s.clock.w): CupId[] {
  if (!s.team) return w < PC_DUEL.first ? [] : (w - PC_DUEL.first) % PC_DUEL.every === 0 ? ["duel"] : duoOpen(s) ? ["duo"] : [];
  const { special, cup } = weekInfo(w, s.clock.s);
  if (s.team.kind === "org") return special === "invite" && s.team.role === "starter" ? ["invite"] : [];
  const list: CupId[] = cup ? (["local", "community", "contender"] as CupId[]).filter((id) => s.prospect >= PC_CUPS.need[id]) : [];
  if (special === "open") list.push("open");
  if (special === "rising" && s.prospect >= PC_CUPS.need.rising) list.push("rising");
  // They were two weeks earlier once: a season under way plays them once.
  if (special === "finals" && s.prospect >= PC_CUPS.need.finals && !s.runs?.some((r) => r.k === "finals")) list.push("finals");
  return list;
}

export function cupLevel(s: PlayerSave, id: CupId): number {
  const region = isSmall(id) ? s.me.region : (s.team?.region ?? s.me.region);
  const base = CUPS[id].level + PC_CUPS.regionShift[region] + PC_DIFFICULTY[s.diff].rivals;
  if (!isSmall(id)) return round2(base);
  // The organiser moves whoever wins it up a group, and nobody is far above the group he is in.
  const up = Math.min(PC_DUEL.most, s.titles.filter((t) => t.kind === id).length * PC_DUEL.perTitle);
  return round2(Math.max(base + up, smallSide(s, id).s - PC_DUEL.under));
}
/** What the winner of a cup gets: a harder group of the small ones plays for more. */
export const cupPrize = (s: PlayerSave, id: CupId): number =>
  Math.round(CUPS[id].prize * (isSmall(id) ? clampN(1 + (cupLevel(s, id) - CUPS[id].level) * PC_DUEL.prizeLevel, 1, PC_DUEL.prizeMax) : 1));

/** The cup his team should play: the biggest it is not out of its depth in. */
export function bestCup(s: PlayerSave, w = s.clock.w): CupId | null {
  const open = cupsOpen(s, w);
  if (!open.length) return null;
  const mine = myTeamStrength(s);
  const near = (id: CupId, by: number) => open.includes(id) && mine >= cupLevel(s, id) - by;
  const { reach } = PC_CUPS;
  if (open.includes("finals")) return "finals";
  if (open.includes("invite")) return "invite";
  if (near("rising", reach.rising)) return "rising";
  if (near("open", reach.open)) return "open";
  const fits = open.filter((id) => near(id, reach.weekly));
  return fits[fits.length - 1] ?? open[0];
}

/** What this weekend holds for the user. An RLCS event comes before everything. */
export function weekendOf(s: PlayerSave, w = s.clock.w): { kind: EventKind | null; official: boolean; bench: boolean } {
  const { official } = weekInfo(w, s.clock.s);
  // Further ahead nobody knows who gets through, so the event is taken as his.
  if (official && rlcsReady(s) && (w !== s.clock.w || isIn(s, official))) return { kind: official, official: true, bench: s.team!.role === "sub" };
  if (s.plan.weekend === "rest") return { kind: null, official: false, bench: false };
  const open = cupsOpen(s, w);
  const id = s.plan.weekend !== "auto" && open.includes(s.plan.weekend) ? s.plan.weekend : bestCup(s, w);
  return { kind: id, official: false, bench: false };
}

/** Whether the user's team is in this week's RLCS event. */
export function isIn(s: PlayerSave, kind: OfficialId): boolean {
  if (!rlcsReady(s)) return false;
  const id = teamId(s);
  const region = s.team!.region;
  if (kind === "qualifier") return !directOf(s, region).includes(id);
  if (kind === "regional") return regionalField(s, region).some((t) => t.id === id);
  return slotsOf(s, kind === "major" ? "split" : "season")[region].includes(id);
}

/** One against one there is nobody to pass to: he presses, or he waits. */
const SOLO_STYLES = ["pressure", "solo"] as const;

function smallField(s: PlayerSave, id: SmallCup, rng: Rng): Side[] {
  const { teams, spread } = CUPS[id];
  const level = cupLevel(s, id);
  const known = knownNames(s);
  const names = playerNamePoolFor(s.me.region, s.seed, "local", 4).filter((n) => !known.has(n));
  const draw = rng.shuffle(names);
  // Real players of the region who are nobody yet are at these too (PC131).
  const real = rng.shuffle(freeReals(s.scene, s.me.region, s.clock.s, []).filter((p) => p.full >= level + PC_REAL.room && !known.has(p.name)).map((p) => p.name));
  for (let i = 0; i < draw.length && real.length; i++) if (rng.chance(PC_REAL.small)) draw[i] = real.pop()!;
  const list = Array.from({ length: teams - 1 }, (_, i): Side => {
    const o = round2(level + ((rng.next() + rng.next() + rng.next() - 1.5) / 0.75) * spread);
    const n = id === "duo" ? pairName(draw[(i * 2) % draw.length], draw[(i * 2 + 1) % draw.length]) : draw[i % draw.length];
    return { id: smallId(id, i, mmrOfLevel(QUEUE_OF[id], o)), n, r: s.me.region, s: o, st: rng.pick(id === "duo" ? STYLES : SOLO_STYLES) };
  });
  return [...list, smallSide(s, id)].sort(byStrength);
}

function cupField(s: PlayerSave, id: CupId, rng: Rng): Side[] {
  const def = CUPS[id];
  if (isSmall(id)) return smallField(s, id, rng);
  const region = s.team!.region;
  const me = mySide(s);
  if (id === "invite") {
    const list = regionTeams(s, region)
      .filter((x) => x !== me.id)
      .slice(0, def.teams - 1)
      .map((x) => sideOf(s, x));
    return [...list, me].sort(byStrength);
  }
  const names = looseNames(region, s.seed).filter((n) => n !== me.n && n !== s.rival.name && n !== s.friend?.team);
  const theirs = names[deriveSeed(s.seed, "pc:rivalTrio") % names.length];
  // Nobody is at a cup twice.
  const draw = lineups(s, region, rng, (n) => n === theirs || !names.includes(n));
  const level = cupLevel(s, id);
  const list: Side[] = [me];
  const rival = s.scene.players[s.rival.id];
  if (rival && !rivalTeam(s) && rival.o >= level - 5 && rng.chance(id === "local" ? 0.3 : 0.6))
    list.push({ id: RIVAL_TEAM, n: theirs, r: region, s: round2(rival.o - 0.6), st: "solo" });
  // His friend's team, always until they have met.
  const friend = friendSide(s, level);
  const met = !s.friend || s.friend.w + s.friend.l > 0;
  if (friend && (s.tally.cups ?? 0) > 0 && (!met || rng.chance(PC_FRIEND.chance))) list.push(friend);
  for (let i = 0; list.length < def.teams; i++) {
    const g = (rng.next() + rng.next() + rng.next() - 1.5) / 0.75;
    list.push({ id: `cup:${i}`, n: draw[i % draw.length], r: region, s: round2(level + g * def.spread), st: rng.pick(STYLES) });
  }
  list.sort(byStrength);
  // The first time they are at the same cup, the draw puts them face to face.
  const [mine, his] = [list.indexOf(me), friend ? list.indexOf(friend) : -1];
  if (!met && his >= 0) {
    const across = list.length - 1 - mine;
    [list[his], list[across]] = [list[across], list[his]];
  }
  return list;
}

// ---- the RLCS of everybody --------------------------------------------------

/** Who plays an event this week, best seed first: the user's own region for the ones that have one. */
export function fieldOf(s: PlayerSave, kind: EventKind): Side[] {
  if (isCup(kind)) return s.team || isSmall(kind) ? cupField(s, kind, rngOf(s.seed, `cup:${s.clock.s}-${s.clock.w}-${kind}`)) : [];
  return officialField(s, kind, s.team?.region ?? s.me.region);
}

function officialField(s: PlayerSave, kind: OfficialId, region: Region): Side[] {
  if (kind === "qualifier") return qualifierField(s, region);
  if (kind === "regional") return regionalField(s, region);
  return Object.values(slotsOf(s, kind === "major" ? "split" : "season"))
    .flat()
    .map((id) => sideOf(s, id))
    .sort(byStrength);
}

const officialKey = (s: PlayerSave, kind: OfficialId, region?: Region) => `${s.clock.s}-${s.clock.w}-${kind}${region ? `-${region}` : ""}`;

function officialEvent(s: PlayerSave, kind: OfficialId, region: Region | null, meId: string | null, without: boolean): EventState {
  let teams = officialField(s, kind, region ?? s.me.region);
  if (without) teams = teams.map((t) => (s.team && t.id === teamId(s) ? sideOf(s, t.id, true) : t));
  return createEvent({
    key: officialKey(s, kind, region ?? undefined),
    kind,
    split: weekInfo(s.clock.w, s.clock.s).split ?? 0,
    lan: kind === "major" || kind === "worlds",
    format: kind === "qualifier" ? "swissOnly" : "swiss",
    bo: O.bo[kind],
    teams: teams.sort(byStrength),
    meId,
  });
}

const refOf = (t: Side): WireRef => ({ id: t.real ? t.id : null, n: t.n });

/** What the newsroom keeps of an event: the final, the surprise and the best player. */
function noteEvent(s: PlayerSave, ev: EventState, region: Region | null, race: readonly MvpRow[]): void {
  const about = { kind: ev.kind, split: ev.split, ...(region ? { region } : {}) };
  const final = ev.rounds[ev.rounds.length - 1].pairs[0];
  const flip = final.w![0] < final.w![1];
  const [won, lost] = (flip ? [final.b, final.a] : [final.a, final.b]).map((i) => ev.teams[i]);
  const score = { a: Math.max(...final.w!), b: Math.min(...final.w!) };
  let shock: { up: number; down: number; w: [number, number]; gap: number } | null = null;
  for (const r of ev.rounds)
    for (const p of r.pairs) {
      if (!p.w) continue;
      const [up, down] = p.w[0] > p.w[1] ? [p.a, p.b] : [p.b, p.a];
      const gap = ev.teams[down].s - ev.teams[up].s;
      if (down !== ev.mine && gap >= Math.max(WIRE.upset, shock?.gap ?? 0)) shock = { up, down, w: [Math.max(...p.w), Math.min(...p.w)], gap };
    }
  if (shock) {
    const [a, b] = [ev.teams[shock.up], ev.teams[shock.down]];
    wireNote(s, shock.up === ev.mine ? "meUpset" : "upset", { ...about, team: a.n, vs: b.n, a: shock.w[0], b: shock.w[1] }, [refOf(a), refOf(b)]);
  }
  const best = race[0];
  if (best) wireNote(s, best.me ? "meMvp" : "mvp", { ...about, name: best.n, team: best.team, rating: best.rating }, [{ id: best.id, n: best.team }]);
  // His own title is told with his result.
  // `nth`: how many Majors that is for them this season; `home`: a team of his region won it.
  const nth = ev.kind === "major" ? s.champions.filter((c) => c.k === "major" && c.ref === won.id).length : 0;
  const home = region === null && won.r === (s.team?.region ?? s.me.region) && won.r !== WIRE.usual ? 1 : 0;
  if (ev.mine < 0 || won !== ev.teams[ev.mine]) wireNote(s, "result", { ...about, team: won.n, vs: lost.n, ...score, ...(region === null ? { away: won.r, home, nth } : {}) }, [refOf(won), refOf(lost)]);
}

/** What an RLCS event writes in the world: seats, points, the champion. `race`: when it is known already. */
function bookOfficial(s: PlayerSave, ev: EventState, region: Region | null, race?: readonly MvpRow[]): void {
  const kind = ev.kind as OfficialId;
  const home = region === null || region === (s.team?.region ?? s.me.region);
  if (kind === "qualifier") {
    const through = standing(ev).slice(0, 8);
    s.quali[region!] = through.map((t) => t.id);
    if (home) wireNote(s, "through", { kind, split: ev.split, region: region!, team: through[0].n, vs: through[1].n, n: through.length }, through.map(refOf));
    return;
  }
  if (kind !== "worlds")
    ev.teams.forEach((t, i) => {
      const p = O.points[kind][ev.place[i]] ?? 0;
      s.table.split[t.id] = (s.table.split[t.id] ?? 0) + p;
      s.table.season[t.id] = (s.table.season[t.id] ?? 0) + p;
    });
  if (kind !== "regional" || home) keepShow(s, ev, region, (race ?? mvpRace(s, ev))[0]);
  const won = standing(ev)[0];
  s.champions.push({ k: kind, split: ev.split, r: region, n: won.n, ref: won.id });
  if (kind === "worlds") {
    s.worldsWinners.unshift({ s: s.clock.s, n: won.n, ref: won.id });
    nominateChampion(s, won.id);
  }
  if (!home) return;
  const list = race ?? mvpRace(s, ev);
  if (list[0]) {
    const mvps = (s.table.mvps ??= {});
    (mvps[list[0].n] ??= [0, 0])[kind === "regional" ? 0 : 1] += 1;
  }
  noteEvent(s, ev, region, list);
  // His own title is told with his result.
  if (s.team && won.id === teamId(s)) return;
  news(s, "champion", { kind, split: ev.split, team: won.n });
  if (rivalOn(s) && isRivalSide(s, won.id)) news(s, "rival", { kind, split: ev.split, team: won.n, name: s.rival.name });
}

/** Play this week's RLCS for everyone but the event the user is about to play. */
export function runWorld(s: PlayerSave, mine: OfficialId | null): void {
  const { official } = weekInfo(s.clock.w, s.clock.s);
  if (!official) return;
  const single = official === "major" || official === "worlds";
  for (const region of single ? [null] : REGIONS_PC) {
    if (mine && (single || region === s.team!.region)) continue;
    const ev = officialEvent(s, official, region, null, false);
    runToMe(ev, s.seed);
    bookOfficial(s, ev, region);
  }
}

// ---- the user's event -------------------------------------------------------

/** A reserve's coach may start him: trust decides how often, and never two events in a row on the bench. */
export function starts(s: PlayerSave): boolean {
  if (s.team?.role !== "sub") return true;
  const last = s.runs?.filter((r) => !isCup(r.k)).at(-1);
  if (last && last.team === s.team.name && last.rating === 0) return true;
  return rngOf(s.seed, `sub:${s.clock.s}:${s.clock.w}`).chance(clampN(PC_TEAM.subStart * (s.team.trust / 50) + (myTeamStrength(s) > sideOf(s, teamId(s), true).s ? 0.25 : 0), 0.05, 0.85));
}

/**
 * Open the weekend. True when the user has series to play (phase "event");
 * false when there is nothing on, or when he watched it from the bench.
 */
export function openWeekend(s: PlayerSave): boolean {
  const { kind, official } = weekendOf(s);
  runWorld(s, official ? (kind as OfficialId) : null);
  s.seriesLog = [];
  s.report = null;
  if (!kind) return false;
  if (official) {
    const region = kind === "major" || kind === "worlds" ? null : s.team!.region;
    const on = starts(s);
    const ev = officialEvent(s, kind as OfficialId, region, on ? teamId(s) : null, !on);
    s.event = ev;
    runToMe(ev, s.seed);
    if (!on) {
      finishEvent(s, ev.teams.findIndex((t) => t.id === teamId(s)));
      return false;
    }
  } else {
    s.event = cupEvent(s, kind as CupId);
    runToMe(s.event, s.seed);
  }
  s.phase = "event";
  openSeries(s);
  return s.series !== null;
}

function cupEvent(s: PlayerSave, kind: CupId): EventState {
  const { bo } = CUPS[kind];
  return createEvent({
    key: `${s.clock.s}-${s.clock.w}-${kind}`,
    kind,
    split: weekInfo(s.clock.w, s.clock.s).split ?? 0,
    lan: kind === "finals",
    format: "single",
    bo: [bo, bo],
    teams: fieldOf(s, kind),
    meId: isSmall(kind) ? smallSide(s, kind).id : teamId(s),
  });
}

/** In for tonight's 1v1 or 2v2: the week goes on after it. */
export function openSide(s: PlayerSave): boolean {
  const kind = sideNow(s);
  if (!kind) return false;
  s.seriesLog = [];
  s.report = null;
  s.done = null;
  s.event = { ...cupEvent(s, kind), side: true };
  runToMe(s.event, s.seed);
  s.phase = "event";
  openSeries(s);
  return true;
}
/** Not tonight. */
export function passSide(s: PlayerSave): void {
  if (sideNow(s)) s.sideOff = weekNo(s.clock.s, s.clock.w);
}

/**
 * What an opponent gains from having studied his team: nothing while his team is an outsider or the weaker
 * side of the series, more against a champion. `theirs`: that opponent's strength (his next one by default).
 */
export function studied(s: PlayerSave, kind: EventKind, theirs?: number): number {
  if (isCup(kind)) return 0;
  const m = theirs === undefined && s.event ? myPair(s.event) : null;
  const opp = theirs ?? (m ? s.event!.teams[m.opp].s : null);
  if (opp === null) return 0;
  const mine = myTeamStrength(s);
  const [even, clear] = O.studyLead;
  const full = clampN((mine - O.studyFrom) / (O.studyFull - O.studyFrom), 0, 1) * clampN((mine - opp - even) / (clear - even), 0, 1);
  const won = s.titles.filter((t) => !isCup(t.kind) && t.s >= s.clock.s - 1 && (t.s === s.clock.s || t.split >= (weekInfo(s.clock.w, s.clock.s).split ?? 1))).length;
  return round2(full * (O.study[kind as OfficialId] + Math.min(O.studyTitles, won * O.studyTitle)));
}

/** Sit the user down for his next series, or close the event when there is none. */
export function openSeries(s: PlayerSave): void {
  const ev = s.event;
  if (!ev || s.series) return;
  const m = myPair(ev);
  if (!m) {
    finishEvent(s, ev.mine);
    return;
  }
  const r = currentRound(ev);
  const opp = ev.teams[m.opp];
  s.series = startSeries(s, { ...opp, s: round2(opp.s + studied(s, ev.kind, opp.s)) }, `${ev.key}:${r.n}`, r.bo, r.k, r.n, isSmall(ev.kind) ? ev.teams[ev.mine] : undefined);
  if (opp.id === RIVAL_TEAM) {
    const rival = s.scene.players[s.rival.id];
    if (rival) s.series.sides[1].players[0] = { ...s.series.sides[1].players[0], n: rival.n, o: rival.o };
  }
  const friend = opp.id === FRIEND_TEAM ? friendOf(s) : null;
  if (friend) s.series.sides[1].players[0] = npc(friend.n, friend.o, friend.k);
}

const mean = (l: readonly number[]) => (l.length ? l.reduce((a, b) => a + b, 0) / l.length : 0);

/** Close a finished series: the bracket, what it taught, the numbers. */
export function bookSeries(s: PlayerSave): void {
  const x = s.series;
  const ev = s.event;
  if (!x || !ev || !seriesOver(x)) return;
  const won = x.wins[0] > x.wins[1];
  const box = [0, 0, 0, 0, 0, 0, 0] as BoxRow;
  const mates: [number[], number[]] = [[], []];
  const n = x.sides[0].players.length;
  let mvps = 0;
  const small = isSmall(ev.kind);
  for (const g of x.games) {
    g.box[0][0].forEach((v, i) => (box[i] += v));
    const w = g.score[0] > g.score[1];
    for (let i = 1; i < n; i++) mates[i - 1].push(ratingOf(g.box[0][i], g.score[1], w));
    if (!small) {
      note(s, "goals", g.box[0][0][BOX.goals], ev.kind);
      note(s, "saves", g.box[0][0][BOX.saves], ev.kind);
      note(s, "rating", g.rating, ev.kind);
    }
    const best = gameMvp(g);
    if (best.side === 0 && best.p === 0) mvps += 1;
  }
  noteClip(s, x.games.map((g) => ({ line: g, at: { k: ev.kind, us: x.sides[0].n || s.me.name, foe: x.sides[1].n } })));
  const rivalry = isRivalSide(s, x.sides[1].id);
  const line: SeriesLine = {
    key: x.key,
    round: x.round,
    roundNo: x.roundNo,
    opp: x.sides[1].n,
    oppId: x.sides[1].id,
    oppStrength: x.sides[1].s,
    w: [...x.wins],
    rating: round2(mean(x.games.map((g) => g.rating))),
    mr: [round2(mean(mates[0])), round2(mean(mates[1]))],
    box,
    mvps,
    ...(rivalry ? { rival: true as const } : {}),
  };
  // His numbers are the ones he makes in a team.
  if (!small) {
    count(s, "series");
    if (won) count(s, "seriesWon");
    count(s, "games", x.games.length);
    count(s, "ratingSum", x.games.reduce((a, g) => a + g.rating, 0));
    count(s, "goals", box[BOX.goals]);
    count(s, "assists", box[BOX.assists]);
    count(s, "saves", box[BOX.saves]);
  }
  teach(s, x.games.map((g) => g.prio), ev.kind, x.sides[1].s, x.round !== "swiss");
  teamRating(s);
  s.seriesLog.push(line);
  s.eventConceded += x.games.reduce((a, g) => a + g.score[1], 0);
  if (rivalry) {
    s.rival[won ? "w" : "l"] += 1;
    news(s, "rival", { won: won ? 1 : 0, name: s.rival.name, a: x.wins[0], b: x.wins[1], w: s.rival.w, l: s.rival.l });
  }
  if (s.friend && isFriendSide(s, x.sides[1].id)) {
    s.friend[won ? "w" : "l"] += 1;
    news(s, "friend", { won: won ? 1 : 0, name: s.friend.name, team: x.sides[1].n, a: x.wins[0], b: x.wins[1], w: s.friend.w, l: s.friend.l });
  }
  for (const t of small ? [] : [s.season, s.career]) {
    t.series += 1;
    t.seriesWon += won ? 1 : 0;
    t.games += x.games.length;
    t.gamesWon += x.wins[0];
    t.goals += box[BOX.goals];
    t.assists += box[BOX.assists];
    t.saves += box[BOX.saves];
    t.shots += box[BOX.shots];
    t.demos += box[BOX.demos];
    t.ratingSum += x.games.reduce((a, g) => a + g.rating, 0);
    t.mvps += mvps;
  }
  // An RLCS series won pays, by contract.
  if (won && !isCup(ev.kind) && s.team?.kind === "org" && s.team.wage) pay(s, "bonus", s.team.wage * PC_ORG.winBonus, ev.kind);
  if (s.plan.mech && mechOpen(s, s.plan.mech)) practise(s, s.plan.mech, PC_MECH.series);
  setMyResult(ev, x.wins);
  s.series = null;
  runToMe(ev, s.seed);
  openSeries(s);
}

const xpOf = (kind: EventKind): number => (isCup(kind) ? CUPS[kind].xp : O.xp[kind]);

/** A series teaches: the first ones of a season in full, then less each. */
function teach(s: PlayerSave, prios: readonly (keyof typeof PC_MATCH.uses)[], kind: EventKind, opp: number, playoff: boolean): void {
  const n = s.season.series + 1;
  const full = n <= G.matchFull ? 1 : G.matchFull / n;
  const level = clampN(1 + (opp - overallOf(s.me.attrs)) * 0.03, 0.6, 1.4);
  const x = xpOf(kind) * full * level * (0.7 + prios.length * 0.1);
  const got: Partial<Attrs> = {};
  learn(s, "experience", G.match.experience * x, got);
  learn(s, "clutch", G.match.clutch * x * (playoff ? 1.3 : 0.8), got);
  learn(s, "consistency", G.match.consistency * x, got);
  // The calls he played are what he practised.
  for (const p of prios) for (const k of PC_MATCH.uses[p]) learn(s, k, (G.match.own * x) / prios.length, got);
  s.eventGrowth = merge(s.eventGrowth, got);
}

export function merge(a: Partial<Attrs>, b: Partial<Attrs>): Partial<Attrs> {
  const out: Partial<Attrs> = { ...a };
  for (const [k, v] of Object.entries(b)) out[k as StatKey] = round2((out[k as StatKey] ?? 0) + (v ?? 0));
  return out;
}

/** What a finished event pays, teaches and leaves on record. */
function finishEvent(s: PlayerSave, at: number): void {
  const ev = s.event!;
  const played = ev.mine >= 0;
  const cup = isCup(ev.kind);
  const place = placeOf(ev, at) || ev.teams.length;
  const log = s.seriesLog;
  const rating = round2(mean(log.map((l) => l.rating)));
  const race = mvpRace(s, ev, log);
  const mvp = race[0]?.me ?? false;
  if (cup) keepShow(s, ev, null, race[0]);
  else bookOfficial(s, ev, ev.kind === "major" || ev.kind === "worlds" ? null : s.team!.region, race);

  const table = cup ? null : O.prize[ev.kind as OfficialId];
  const purse = cup ? cupPrize(s, ev.kind as CupId) * (PC_FANS.prize[place] ?? 0) : (table![place] ?? 0);
  const small = isSmall(ev.kind);
  const name = small ? ev.teams[at].n : s.team!.name;
  const share = isSmall(ev.kind) ? (ev.kind === "duo" ? 1 / 2 : 1) : s.team!.kind === "org" ? PC_OFFERS.prizeShare * (played ? 1 : 0.5) : 1 / 3;
  const prize = purse > 0 ? pay(s, "prize", purse * share * PC_DIFFICULTY[s.diff].money, ev.kind) : 0;

  let points = 0;
  if (cup) {
    points = Math.round(CUPS[ev.kind as CupId].points * (PC_FANS.points[place] ?? 0));
    s.prospect += points;
  } else if (ev.kind === "regional" || ev.kind === "major") points = O.points[ev.kind][place] ?? 0;

  const rep = addRep(s, PC_REP.win[ev.kind] * (PC_FANS.place[place] ?? 0.05) * (played ? 1 : 0.2) * (1 + (mvp ? PC_REP.mvp : 0)));
  if (prize > 0) note(s, "prize", prize, ev.kind);
  const seen = PC_FANS.win[ev.kind] * (PC_FANS.place[place] ?? 0.05) * (played ? 1 : 0.15) * (1 + (mvp ? PC_FANS.mvp : 0));
  const fans = addFans(s, seen + (played && !cup ? s.me.fans * PC_FANS.seen : 0));

  if (played) {
    const won = log.filter((l) => l.w[0] > l.w[1]).length;
    // Better or worse than the bracket expected of the team.
    const seed = ev.mine + 1;
    const over = (Math.log2(Math.max(1, seed)) - Math.log2(Math.max(1, place))) * 1.2 + (won ? 0.3 : -0.6);
    // What a player of his level makes of those opponents: anything over it is good form.
    const mine = ev.teams[at].s;
    const expected = mean(log.map((l) => expectedRating(ev.kind === "duel" ? 1 : ev.kind === "duo" ? 2 : 3, mine - l.oppStrength)));
    if (log.length) moveFormBy(s, rating, expected, over);
    // A coach looks at the rating; mates at what the opponents allowed.
    if (!small) moveTrust(s, rating || 6, over, s.team!.kind === "org" ? PC_FORM.trust : expected || PC_FORM.trust);
    s.me.energy = round2(clampN(s.me.energy - (isSmall(ev.kind) ? PC_ENERGY[ev.kind] : cup ? PC_ENERGY.cup : PC_ENERGY.official), 0, PC_ENERGY.max));
    addMood(s, place === 1 ? PC_MOOD.title : place <= ev.teams.length / 4 ? PC_MOOD.through : PC_MOOD.out);
    if (!small) count(s, cup ? "cups" : "officials");
    if (!cup && s.team!.kind === "org" && ev.kind !== "qualifier") s.proRegional = true;
  } else if (s.team) s.team.trust = clampN(s.team.trust + 1.5, 0, 100);
  if (!cup) checkClubGoal(s, ev.kind, place);

  const qualified = ev.kind === "qualifier" ? place <= 8 && place > 0 : undefined;
  (s.runs ??= []).push({ k: ev.kind, split: ev.split, w: s.clock.w, team: name, place, rating: played ? rating : 0, ...(ev.side ? { side: true as const } : {}), ...(qualified === undefined ? {} : { through: qualified }) });
  const report: EventReport = {
    key: ev.key,
    kind: ev.kind,
    split: ev.split,
    s: s.clock.s,
    w: s.clock.w,
    team: name,
    place,
    teams: ev.teams.length,
    played,
    rating,
    mvp,
    prize,
    points,
    fans,
    rep,
    next: nextFocus(sumBox(log), log.reduce((a, l) => a + l.w[0] + l.w[1], 0), s.eventConceded),
    growth: s.eventGrowth,
    series: log,
    champion: standing(ev)[0].n,
    ...(race.length ? { mvpRace: race } : {}),
    ...(qualified === undefined ? {} : { qualified }),
  };
  s.eventGrowth = {};
  s.eventConceded = 0;
  s.report = report;
  if (played && !cup && ev.kind !== "qualifier" && place <= 8) count(s, "top8");
  if (played) {
    s.bests[ev.kind] = Math.min(s.bests[ev.kind] ?? 99, place);
    if (place === 1 && ev.kind !== "qualifier") s.titles.unshift({ kind: ev.kind, s: s.clock.s, split: ev.split, team: name, mvp });
    if (!s.best || weightOf(ev.kind, place) > weightOf(s.best.kind, s.best.place)) s.best = { kind: ev.kind, place };
    if (!s.seasonBest || weightOf(ev.kind, place) > weightOf(s.seasonBest.kind, s.seasonBest.place)) s.seasonBest = { kind: ev.kind, place };
  }
  news(s, cup ? "cup" : "official", { kind: ev.kind, split: ev.split, place, team: name, played: played ? 1 : 0 });
  s.phase = "week";
}

const sumBox = (log: readonly SeriesLine[]): BoxRow => log.reduce((a, l) => a.map((v, i) => v + l.box[i]) as BoxRow, [0, 0, 0, 0, 0, 0, 0] as BoxRow);

const TIER: Record<EventKind, number> = { duel: 0, duo: 0, local: 1, community: 2, open: 4, contender: 4, rising: 5, finals: 6, invite: 7, qualifier: 5, regional: 9, major: 13, worlds: 17 };
/** To compare two results: a deep run in a bigger event beats a win in a small one. */
export const weightOf = (kind: EventKind, place: number): number => TIER[kind] * 10 - Math.log2(Math.max(1, place)) * 9;

/** The rest of the event on the coach's calls (idle, or his own choice). */
export function playEventAuto(s: PlayerSave): void {
  let guard = 0;
  while (s.phase === "event" && s.series && guard++ < 40) {
    playSeriesAuto(s);
    bookSeries(s);
  }
}

export const prospectPlace = (points: number): number => Math.max(1, Math.round(1 + PC_CUPS.ranking.places * Math.exp(-points / PC_CUPS.ranking.scale)));

/** The next RLCS week from here (this season), for the calendar. */
export function nextOfficial(s: PlayerSave): { w: number; kind: OfficialId } | null {
  for (let w = s.clock.w; w <= PC_CALENDAR.worlds; w++) {
    const { official } = weekInfo(w, s.clock.s);
    if (official) return { w, kind: official };
  }
  return null;
}
