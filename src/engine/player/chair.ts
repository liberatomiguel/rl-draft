/**
 * Player Career: the chair. A retired player is asked to manage the club he
 * leaves; saying yes turns his world, one season on, into the first day of a
 * manager's career (`career/heir`, read by the store's `createCareerSave`).
 *
 * What travels: every club and player of his world with their level and age,
 * the champions of his years, his name, country and record. What does not: his
 * money (the club has a normal takeover's budget), and what only the player's
 * career knows (chemistry, sponsors, belongings). Pure.
 */

import { CAREER_CLUB, CAREER_ERA, CAREER_NAMES, CAREER_DEV, CAREER_WORLD } from "@/config/balance";
import { PC_CHAIR as H } from "@/config/playerChair";
import { PC_SCENE, REGIONS_PC } from "@/config/playerCareer";
import { ageOf, anchorOverall, deriveAttrOffsets, deriveBirthYear, deriveDeclineRate, developmentProfileOf, lateArcPeakOf, peakAgeWithRoom, playerViewById, REGION_COUNTRIES, seasonOrderFor, seasonYear } from "@/engine/career/development";
import { LAST_START_ERA } from "@/engine/career/era";
import type { CareerHeir, ManagerPast } from "@/engine/career/heir";
import type { CareerHonor } from "@/engine/career/honors";
import { abbrevFor } from "@/engine/career/orgProfile";
import { deriveSeed } from "@/engine/career/seeds";
import type { CareerColors, CareerDifficulty, CareerIdentity, ClubSeasonSummary, FormerSquadPlayer, WorldOrgState, WorldState } from "@/engine/career/types";
import { buildWorldAtTakeover, fillerOrgName, pickRookieName } from "@/engine/career/worldSim";
import { playerNameBankFor } from "@/engine/career/names";
import type { PlayerSave, Region, Scene, SceneOrg, ScenePlayer } from "./types";
import { ME, MY_TEAM } from "./types";
import { seasonYearOf } from "./calendar";
import { overallOf } from "./growth";
import { legacyOf, legacyTier } from "./legacy";
import { clampN, rngOf, round2, stepTable } from "./rand";
import { evolveScene, makePlayer, orgStrength } from "./scene";
import { matesOf } from "./team";

export interface ChairOffer {
  way: ManagerPast["way"];
  /** The club in his world; null for a club of his own. */
  ref: string | null;
  name: string;
  region: Region;
}

/** The club he leaves; with no club, the best one he played for; with none at all, his own. */
export function chairOffer(s: PlayerSave): ChairOffer | null {
  if (!s.retired) return null;
  const seat = (org: SceneOrg, way: "stayed" | "back"): ChairOffer => ({ way, ref: org.ref, name: org.n, region: org.r });
  const now = s.team?.org ? s.scene.orgs[s.team.org] : undefined;
  if (now) return seat(now, "stayed");
  const known = [...new Set(s.history.map((h) => h.org))].map((ref) => (ref ? s.scene.orgs[ref] : undefined)).filter((o): o is SceneOrg => Boolean(o));
  known.sort((a, b) => orgStrength(s.scene, b) - orgStrength(s.scene, a) || a.ref.localeCompare(b.ref));
  if (known[0]) return seat(known[0], "back");
  return { way: "own", ref: null, name: `Team ${s.me.name}`, region: s.team?.region ?? s.me.region };
}

/** The first season he manages: the one after his last. */
export const chairSeason = (s: PlayerSave): number => Math.max(LAST_START_ERA + 1, (s.retired?.s ?? s.clock.s) + 1);

const tail = (id: string) => id.slice(id.lastIndexOf(id.startsWith("gen-") ? "-" : ":") + 1);
const refIn = (o: Pick<SceneOrg, "ref" | "r" | "real">) => (o.real ? o.ref : `fill:${o.r}:pc${tail(o.ref)}`);
const realOf = (id: string) => (id.startsWith("r:") ? id.slice(2) : null);
const nameKey = (n: string) => n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");

/** His world after the summer: he is gone, whoever is past the last age of the manager's career too, and the seats are filled. */
function nextSummer(s: PlayerSave, offer: ChairOffer, seed: number, season: number): { scene: Scene; mine: SceneOrg } {
  const scene = structuredClone(s.scene);
  const last = CAREER_ERA.longCareers.retireMaxAge;
  const age = (p: ScenePlayer) => {
    const real = realOf(p.id);
    return real ? ageOf(deriveBirthYear(real, seed), season) : seasonYearOf(season) - p.b;
  };
  let mine = offer.ref ? scene.orgs[offer.ref] : undefined;
  if (!mine) {
    const mates = matesOf(s).filter((p) => p.id !== ME);
    for (const p of mates) scene.players[p.id] = { ...p };
    mine = scene.orgs[MY_TEAM] = { ref: MY_TEAM, n: offer.name, r: offer.region, ids: mates.map((p) => p.id), st: "passing", real: 1 };
  }
  const was = new Map(Object.values(scene.orgs).map((o) => [o.ref, orgStrength(scene, o, overallOf(s.me.attrs))]));
  for (const o of Object.values(scene.orgs)) o.ids = o.ids.filter((id) => id !== ME && scene.players[id] && age(scene.players[id]) <= last);
  if (offer.ref) signReplacements(scene, was, offer.ref);
  evolveScene(scene, s.seed, season, [], 0, mine.ids);
  return { scene, mine: scene.orgs[mine.ref] };
}

/** Who left is replaced from below, the strongest club choosing first: a champion does not start again with teenagers. Nobody signs from `mine`. */
function signReplacements(scene: Scene, was: ReadonlyMap<string, number>, mine: string): void {
  const level = (o: SceneOrg) => was.get(o.ref) ?? 0;
  const ranked = Object.values(scene.orgs).sort((a, b) => level(b) - level(a) || a.ref.localeCompare(b.ref));
  ranked.forEach((o, i) => {
    while (o.ids.length < 3) {
      const from = ranked
        .slice(i + 1)
        .filter((x) => x.r === o.r && x.ref !== mine)
        .flatMap((x) => x.ids.map((id) => ({ x, id, o: scene.players[id].o })))
        .sort((a, b) => b.o - a.o || a.id.localeCompare(b.id))[0];
      if (!from || from.o < level(o) - H.replace) return;
      from.x.ids = from.x.ids.filter((id) => id !== from.id);
      o.ids.push(from.id);
    }
  });
}

/** A generated player as the manager's world keeps one with no dataset card. */
function recordOf(p: ScenePlayer, id: string, seed: number, season: number): FormerSquadPlayer {
  const age = clampN(seasonYearOf(season) - p.b, 13, CAREER_ERA.longCareers.retireMaxAge);
  const overall = round2(clampN(p.o, 60, 99));
  const potential = Math.round(clampN(Math.max(Math.ceil(overall), p.p), 60, 99));
  const lands = REGION_COUNTRIES[p.r];
  return {
    name: p.n,
    country: p.c ?? lands[deriveSeed(seed, `pc:land:${id}`) % lands.length],
    region: p.r,
    birthYear: seasonYear(season) - age,
    archetype: p.k,
    overall,
    attrOffsets: deriveAttrOffsets(id, seed, p.k),
    potential,
    peakAge: lateArcPeakOf(id, seed, peakAgeWithRoom(developmentProfileOf(id, seed).peakAge, age, potential - overall)),
    declineRate: deriveDeclineRate(id, seed),
  };
}

/** Free agents to sign from day one, by region: around the middle club, and young ones with room. */
function freeAgents(scene: Scene, seed: number, season: number): ScenePlayer[] {
  const out: ScenePlayer[] = [];
  for (const r of REGIONS_PC) {
    const rng = rngOf(seed, `chair:free:${r}`);
    const levels = Object.values(scene.orgs).filter((o) => o.r === r).map((o) => orgStrength(scene, o)).sort((a, b) => b - a);
    const middle = levels[Math.floor(levels.length / 2)] ?? PC_SCENE.fill[r][1];
    const add = (o: number, age: number, p?: number) => {
      const made = makePlayer(scene, seed, r, Math.max(60, o), age, season, rng, out.map((x) => x.n));
      if (p) made.p = Math.max(made.o, p);
      out.push(made);
    };
    for (const d of H.freeAgents) add(middle + d + rng.range(-1, 1), rng.int(19, 26));
    for (const k of H.prospects) add(middle + k.o + rng.range(-1, 1), k.age, k.p);
  }
  return out;
}

interface Built {
  world: WorldState;
  idOf: (id: string) => string;
}

/** His world in the manager's own terms. */
function worldOf(scene: Scene, free: ScenePlayer[], seed: number, season: number, wins: Record<string, number>): Built {
  // The dataset's last world: what a real club is worth, and who was a professional before the years he played.
  const before = buildWorldAtTakeover(seed, LAST_START_ERA);
  const world: WorldState = {
    orgs: {},
    overallDelta: {},
    freeAgentIds: [],
    retiredIds: [],
    version: 0,
    nameBankVersion: CAREER_NAMES.bankVersion,
    growthModel: CAREER_DEV.growthModel,
    eraStart: season,
    formerSquad: {},
    potentialLift: {},
  };
  const ids = new Map<string, string>();
  const put = (p: ScenePlayer): string => {
    const real = realOf(p.id);
    const anchor = real ? anchorOverall(real, seasonOrderFor(season)) : null;
    if (real && anchor !== null) {
      world.overallDelta[real] = round2(clampN(p.o, 60, 99) - anchor);
      ids.set(p.id, real);
      const v = playerViewById(real, { careerSeed: seed, seasonIndex: season, world })!;
      if (v.potential < v.overall) world.potentialLift![real] = { potential: Math.ceil(v.overall), peakAge: v.peakAge };
      return real;
    }
    const id = `fic:${p.r}:pc${real ? `r-${real}` : tail(p.id)}`;
    world.formerSquad![id] = recordOf(p, id, seed, season);
    ids.set(p.id, id);
    return id;
  };
  for (const o of Object.values(scene.orgs)) {
    const ref = refIn(o);
    const old = o.real ? before.orgs[ref] : undefined;
    const prestige = Math.max(old?.prestige ?? 0, stepTable(H.prestige, wins[o.ref] ?? 0)) as WorldOrgState["prestige"];
    world.orgs[ref] = {
      ref,
      name: o.n,
      region: o.r,
      prestige,
      playerIds: o.ids.slice(0, 3).map((id) => put(scene.players[id])) as [string, string, string],
      ...(old?.coachOverall !== undefined ? { coachOverall: old.coachOverall } : {}),
      stars: prestige,
    };
  }
  world.freeAgentIds = free.map(put);
  const here = new Set(ids.values());
  world.retiredIds = [...Object.values(before.orgs).flatMap((o) => o.playerIds), ...before.freeAgentIds].filter((id) => !id.startsWith("fic:") && !here.has(id));
  nameGuard(world, scene, free, seed);
  return { world, idOf: (id) => ids.get(id) ?? id };
}

/** The players the manager's world will still create take no name already worn in it. */
function nameGuard(world: WorldState, scene: Scene, free: ScenePlayer[], seed: number): void {
  const worn = new Set([...Object.values(scene.players), ...free].map((p) => nameKey(p.n)));
  const names: Record<string, string> = {};
  for (const r of REGIONS_PC) {
    const bank = playerNameBankFor(r, world.nameBankVersion, seed);
    for (let n = 0; n < H.nameGuard; n++) {
      const plain = bank[n % bank.length];
      if (!worn.has(nameKey(plain))) continue;
      const name = pickRookieName(r, plain, worn, bank, world.nameBankVersion);
      names[`fic:${r}:${n}`] = name;
      worn.add(nameKey(name));
    }
  }
  world.rookieNames = names;
}

/** The seats of the Club Championship as last season left them: the strongest clubs of each region. */
function seatsOf(scene: Scene, mine: SceneOrg, season: number): ClubSeasonSummary {
  const partners: ClubSeasonSummary["partners"] = {};
  const leagueRank: Record<string, number> = {};
  for (const r of REGIONS_PC) {
    const list = Object.values(scene.orgs)
      .filter((o) => o.r === r)
      .sort((a, b) => orgStrength(scene, b) - orgStrength(scene, a) || a.ref.localeCompare(b.ref))
      .map((o) => (o === mine ? "user" : refIn(o)));
    partners[r] = list.slice(0, CAREER_CLUB.partnerQuota[r] ?? 0);
    list.slice(0, CAREER_CLUB.leagueSize[r] ?? 8).forEach((ref, i) => (leagueRank[ref] = i + 1));
  }
  return { seasonIndex: season - 1, partners, clubPoints: {}, kickoffChampions: {}, challengerChampions: {}, finalePlacements: {}, leagueRank };
}

/** The world champions of his years, and the Majors he won himself. */
function honorsOf(s: PlayerSave): CareerHonor[] {
  const me = { id: "pc:me", name: s.me.name };
  const refByName = new Map(Object.values(s.scene.orgs).map((o) => [o.n, refIn(o)]));
  const line = new Map(s.history.filter((h) => h.org).map((h) => [h.team, h.org!]));
  const refOf = (name: string) => refByName.get(name) ?? line.get(name) ?? name;
  const won = new Map(s.titles.filter((t) => t.kind === "worlds").map((t) => [t.s, t.team]));
  const worlds = s.worldsWinners.map((w): CareerHonor => {
    const org = s.scene.orgs[w.ref];
    return { eventId: `pc:worlds:${w.s}`, seasonIndex: w.s, tier: "worlds", orgRef: org ? refIn(org) : w.ref === MY_TEAM ? refOf(w.n) : w.ref, orgName: w.n, players: won.get(w.s) === w.n ? [me] : [] };
  });
  const majors = s.titles.filter((t) => t.kind === "major").map((t): CareerHonor => ({ eventId: `pc:major:${t.s}:${t.split}`, seasonIndex: t.s, tier: "major", orgRef: refOf(t.team), orgName: t.team, players: [me] }));
  return [...worlds, ...majors];
}

export function pastOf(s: PlayerSave, way: ManagerPast["way"]): ManagerPast {
  const of = (k: string) => s.titles.filter((t) => t.kind === k).length;
  const lines = [...s.history].reverse();
  return {
    from: lines[0]?.s ?? 0,
    to: s.retired?.s ?? s.clock.s,
    peak: Math.floor(Math.max(s.me.peakOvr, ...lines.map((h) => h.ovr))),
    worlds: of("worlds"),
    majors: of("major"),
    regionals: of("regional"),
    clubs: [...new Set(lines.map((h) => h.team).filter(Boolean))],
    way,
  };
}

/** What the manager's `createCareer` takes, and the seed it takes it with. */
export interface ChairInput {
  identity: CareerIdentity;
  difficulty: CareerDifficulty;
  rosterKey: "balanced";
  realOrgRef?: string;
  startSeasonIndex: number;
  heir: CareerHeir;
}

export const chairSeed = (s: PlayerSave): number => deriveSeed(s.seed, "pc:chair") >>> 0;

/** The hand-over. `crest`: how a club without a logo is drawn (the same drawing the player's career shows). */
export function toManagerCareer(s: PlayerSave, offer: ChairOffer, crest: { crestId: string; colors: CareerColors }): ChairInput {
  const seed = chairSeed(s);
  const season = chairSeason(s);
  const { scene, mine } = nextSummer(s, offer, seed, season);
  const wins: Record<string, number> = {};
  for (const w of s.worldsWinners) wins[w.ref] = (wins[w.ref] ?? 0) + 1;
  const { world, idOf } = worldOf(scene, freeAgents(scene, seed, season), seed, season, wins);
  const clubPrev = seatsOf(scene, mine, season);
  const { tier } = legacyTier(legacyOf(s));
  const ref = refIn(mine);
  const playerIds = mine.ids.map(idOf);
  if (!offer.ref) {
    // His own club is founded by the manager's career, out of these players.
    delete world.orgs[ref];
    world.freeAgentIds.push(...playerIds);
  }
  const at = (list: readonly number[]) => list[Math.min(tier, list.length - 1)];
  return {
    identity: {
      orgName: offer.name,
      abbrev: abbrevFor(offer.name),
      managerName: s.me.name,
      country: s.me.country,
      region: offer.region,
      crestId: crest.crestId,
      colors: crest.colors,
      buffType: "offense",
    },
    difficulty: s.diff,
    rosterKey: "balanced",
    ...(offer.ref ? { realOrgRef: ref } : {}),
    startSeasonIndex: season,
    heir: {
      seasonIndex: season,
      world: padded(world, offer, seed),
      ...(offer.ref ? {} : { founded: { name: offer.name, playerIds } }),
      reputation: at(H.reputation),
      confidence: at(H.confidence),
      past: pastOf(s, offer.way),
      honors: honorsOf(s),
      clubPrev,
    },
  };
}

/** Every region keeps the number of clubs the manager's events need; a club of his own takes nobody's place. */
function padded(world: WorldState, offer: ChairOffer, seed: number): WorldState {
  const taken = new Set([offer.name, ...Object.values(world.orgs).map((o) => o.name)]);
  for (const r of REGIONS_PC) {
    let have = Object.values(world.orgs).filter((o) => o.region === r).length;
    for (let i = 0, n = 0; have < CAREER_WORLD.minOrgsPerRegion; i++) {
      const name = fillerOrgName(r, i, seed, world.nameBankVersion ?? 1);
      if (taken.has(name)) continue;
      taken.add(name);
      const ref = `fill:${r}:${i}`;
      world.orgs[ref] = { ref, name, region: r, prestige: 0, playerIds: [`fic:${r}:${n++}`, `fic:${r}:${n++}`, `fic:${r}:${n++}`], stars: 0 };
      have += 1;
    }
  }
  return world;
}
