/**
 * The chair: every club a player can retire at becomes a manager's career.
 * CHAIR_PLAY=1 also plays careers taken over this way with the long-career bot
 * (CHAIR_SEASONS, CHAIR_REGIONS), looking for a day the clock cannot leave.
 */
import { beforeAll, describe, expect, it } from "vitest";
import { CAREER_BOARD, CAREER_ERA, CAREER_WORLD, FEATURES } from "@/config/balance";
import { PC_CHAIR } from "@/config/playerChair";
import { PC_LEGACY, REGIONS_PC } from "@/config/playerCareer";
import { deriveBirthYear, playerViewById } from "@/engine/career/development";
import { GAME_STYLES, PLAYS } from "@/engine/career/styles";
import { honorsTableOf } from "@/engine/career/honors";
import { orgMoneyFor } from "@/engine/career/orgProfile";
import { weeklyWageBill } from "@/engine/career/economy";
import { structureWeeklyOf } from "@/engine/career/established";
import { cleanWeek, WEEK_LENGTH } from "@/engine/career/trainingWeek";
import type { CareerSave } from "@/engine/career/types";
import { chairOffer, chairSeason, chairSeed, toManagerCareer } from "@/engine/player/chair";
import { createSave } from "@/engine/player/create";
import { retire } from "@/engine/player/legacy";
import { evolveScene, makePlayer, orgStrength } from "@/engine/player/scene";
import { rngOf } from "@/engine/player/rand";
import { ME, type PlayerSave, type Region, type TeamKind } from "@/engine/player/types";
import { playArcCareer } from "./careerArcBot";
import { advanceDayFlow, createCareerSave } from "./careerFlow";

const CREST = { crestId: "shield", colors: { primary: "#f97316", secondary: "#ffffff" } };
const FLAGS = ["matchdayStyles", "worldLife", "matchdayDecisions", "matchdayBoxScore", "realOrgStart", "board", "endlessVariety", "fanFeed", "lockerRoom", "mediaDays", "eventFormats", "clubEra"] as const;
beforeAll(() => {
  for (const f of FLAGS) (FEATURES as Record<string, unknown>)[f] = true;
});

/** A career as the world saw it, without playing it: `s` seasons of rosters, nobody's club yet. */
function lived(season: number, seed = 77): PlayerSave {
  const s = createSave({ seed, now: 0, name: "Lumen", country: "br", region: "SAM", archetype: "mechanical", origin: "grinder", color: "#f97316", diff: "normal", mentor: null });
  for (let y = 1; y <= season; y++) evolveScene(s.scene, seed, y, [s.rival.id]);
  s.clock = { s: season, w: 36, step: 0 };
  return s;
}
const team = (kind: TeamKind, over: Partial<NonNullable<PlayerSave["team"]>>): PlayerSave["team"] => ({ kind, org: null, name: "Trio", region: "SAM", mates: [], chem: 50, trust: 50, prep: { attack: 40, defence: 40, rotation: 40 }, role: "starter", wage: 0, endSeason: null, since: { s: 0, w: 1 }, goal: null, report: null, ...over });
const retiredAt = (base: PlayerSave, ref: string): PlayerSave => {
  const s = structuredClone(base);
  const org = s.scene.orgs[ref];
  org.ids[2] = ME;
  s.team = team("org", { org: ref, name: org.n, region: org.r });
  retire(s);
  return s;
};
const take = (s: PlayerSave): CareerSave => createCareerSave(toManagerCareer(s, chairOffer(s)!, CREST), chairSeed(s));

function sound(save: CareerSave, season: number) {
  expect(save.clock).toEqual({ seasonIndex: season, day: 1 });
  expect(save.squad).toHaveLength(3);
  expect(new Set(save.starterIds).size).toBe(3);
  const ctx = { careerSeed: save.careerSeed, seasonIndex: season, world: save.world };
  const seated = Object.values(save.world.orgs).flatMap((o) => o.playerIds);
  const everyone = [...seated, ...save.squad.map((p) => p.id), ...save.world.freeAgentIds];
  expect(new Set(everyone).size).toBe(everyone.length);
  for (const id of everyone) {
    const v = save.squad.find((p) => p.id === id) ? null : playerViewById(id, ctx);
    if (!v) {
      expect(save.squad.some((p) => p.id === id), id).toBe(true);
      continue;
    }
    expect(v.age, id).toBeLessThanOrEqual(CAREER_ERA.longCareers.retireMaxAge);
    expect(v.age, id).toBeGreaterThanOrEqual(13);
    expect(v.potential, id).toBeGreaterThanOrEqual(Math.floor(v.overall));
  }
  for (const p of save.squad) {
    expect(p.overall).toBeGreaterThanOrEqual(60);
    expect(p.salaryPerSplit).toBeGreaterThan(0);
    expect(p.contractEndSeason).toBeGreaterThan(season);
  }
  for (const r of REGIONS_PC) expect(Object.values(save.world.orgs).filter((o) => o.region === r).length, r).toBeGreaterThanOrEqual(CAREER_WORLD.minOrgsPerRegion);
  expect(save.finances.balance).toBeGreaterThan(0);
  // R470: a plan of real styles, and everybody knows it better than the rest. (Day one's training may
  // already have moved a close call, so the squad's lean today is not compared.)
  const plan = save.identity.gamePlan!;
  expect(GAME_STYLES).toContain(plan.game);
  expect(PLAYS).toContain(plan.plays);
  for (const p of save.squad) {
    for (const k of GAME_STYLES) if (k !== plan.game) expect(p.styleKnow![plan.game], p.name).toBeGreaterThan(p.styleKnow![k]!);
    for (const k of PLAYS) if (k !== plan.plays) expect(p.styleKnow![plan.plays], p.name).toBeGreaterThan(p.styleKnow![k]!);
  }
  expect(JSON.parse(JSON.stringify(save))).toEqual(save);
}

describe("the club he retires at", () => {
  const base = lived(12);
  const refs = Object.keys(base.scene.orgs);

  it("every one of them becomes a career", { timeout: 300_000 }, () => {
    expect(refs.length).toBeGreaterThan(100);
    for (const ref of refs) {
      const s = retiredAt(base, ref);
      const offer = chairOffer(s)!;
      expect(offer).toMatchObject({ way: "stayed", ref });
      const mate = s.scene.players[s.scene.orgs[ref].ids[0]];
      const save = take(s);
      sound(save, 13);
      expect(save.identity.orgName).toBe(offer.name);
      expect(save.identity.managerName).toBe("Lumen");
      expect(save.identity.realOrgRef).toBe(save.world.userOrgRef);
      expect(save.world.orgs[save.identity.realOrgRef!]).toBeUndefined();
      // Whoever is young enough to play on is still there.
      const born = mate.id.startsWith("r:") ? deriveBirthYear(mate.id.slice(2), chairSeed(s)) : mate.b;
      if (2033 - born <= 28) expect(save.squad.map((p) => p.name), ref).toContain(mate.n);
      // The money is a takeover's: its stature's weeks of its own bill, the season's budget, and what the sponsor and the league pay on the first day.
      const b = save.board!;
      const week = weeklyWageBill(save.squad.map((p) => p.salaryPerSplit), save.coach?.salaryPerSplit ?? null);
      const cash = orgMoneyFor(b.stature as never, week, save.difficulty, 13, week + structureWeeklyOf(save.finances.gear, 13)).startCash;
      const budget = b.season!.offers.find((o) => o.id === b.season!.choice)!.grant;
      const dayOne = save.finances.ledger.filter((l) => l.kind === "sponsorSigning" || l.refName === "Partner share").reduce((a, l) => a + l.amount, 0);
      expect(save.finances.balance - budget - dayOne, `${ref} ${JSON.stringify(save.finances.ledger)}`).toBe(cash);
    }
  });

  it("a champion whose team grew old signs players of its level", () => {
    const top = Object.values(base.scene.orgs).filter((o) => o.r === "EU").sort((a, b) => orgStrength(base.scene, b) - orgStrength(base.scene, a))[0];
    const s = structuredClone(base);
    s.scene.orgs[top.ref].ids = top.ids.map((id, i) => {
      s.scene.players[`g:old${i}`] = { ...s.scene.players[id], id: `g:old${i}`, b: 2000 };
      return `g:old${i}`;
    });
    const save = take(retiredAt(s, top.ref));
    expect(save.squad.reduce((a, p) => a + p.overall, 0) / 3).toBeGreaterThan(orgStrength(base.scene, top) - 12);
  });

  it("the days go by", () => {
    let save = take(retiredAt(base, refs.find((r) => r.startsWith("gen-"))!));
    for (let i = 0; i < 6; i++) save = advanceDayFlow(save);
    expect(save.clock.day).toBeGreaterThan(1);
    // R471: a coached week of real sessions is running.
    const week = (save.training?.plan?.package ?? save.training?.proposal?.package)?.week;
    expect(cleanWeek(week)).toEqual(week);
    expect(week).toHaveLength(WEEK_LENGTH);
  });
});

describe("with no club", () => {
  const free = (base: PlayerSave): PlayerSave => {
    const s = structuredClone(base);
    const rng = rngOf(s.seed, "test");
    s.team = team("trio", { mates: [70, 72].map((o) => makePlayer(s.scene, s.seed, "SAM", o, 20, 12, rng)) });
    return s;
  };
  const base = lived(12);

  it("the best club of his career calls", () => {
    const s = free(base);
    const orgs = Object.values(s.scene.orgs).filter((o) => o.r === "SAM").sort((a, b) => orgStrength(s.scene, b) - orgStrength(s.scene, a));
    const line = (n: number, org: string | null) => ({ s: n, age: 13 + n, team: org ? s.scene.orgs[org].n : "Trio", org, ovr: 80, attrs: s.me.attrs, mmr: 1000, rating: 6, stats: s.career, titles: 0, best: null, awards: [] });
    s.history = [line(12, null), line(11, orgs[3].ref), line(10, orgs[1].ref)];
    retire(s);
    expect(chairOffer(s)).toMatchObject({ way: "back", ref: orgs[1].ref });
    sound(take(s), 13);
  });

  it("or he founds his own, with his friends", () => {
    const s = free(base);
    retire(s);
    expect(chairOffer(s)).toMatchObject({ way: "own", ref: null, name: "Team Lumen" });
    const save = take(s);
    sound(save, 13);
    expect(save.identity.realOrgRef).toBeUndefined();
    expect(save.board!.kind).toBe("owners");
    for (const m of s.team!.mates) expect(save.squad.map((p) => p.name)).toContain(m.n);
  });

  it("alone too", () => {
    const s = structuredClone(base);
    s.team = null;
    retire(s);
    sound(take(s), 13);
  });
});

describe("what he brings", () => {
  const base = lived(14, 5);
  const ref = Object.values(base.scene.orgs).find((o) => o.r === "EU" && o.real)!.ref;
  const legend = (): PlayerSave => {
    const s = retiredAt(base, ref);
    s.titles = [9, 10, 11].flatMap((y) => [{ kind: "worlds" as const, s: y, split: 0, team: s.team!.name, mvp: true }, { kind: "major" as const, s: y, split: 1, team: s.team!.name, mvp: false }]);
    s.worldsWinners = [9, 10, 11].map((y) => ({ s: y, n: s.team!.name, ref }));
    s.me.money = 9_000_000;
    return s;
  };

  it("his record, and none of his money", () => {
    const rich = legend();
    const poor = legend();
    poor.me.money = 0;
    const save = take(rich);
    expect(save.past).toMatchObject({ worlds: 3, majors: 3, way: "stayed" });
    expect(take(poor).finances.balance).toBe(save.finances.balance);
    const me = honorsTableOf(save, "players").find((r) => r.name === "Lumen");
    expect(me).toMatchObject({ worlds: 3, majors: 3 });
    // The club's table: his years' titles over what it had won before them, and nothing of the real years since.
    const before = honorsTableOf({ ...save, honors: [] }, "orgs").find((r) => r.id === ref) ?? { worlds: 0, majors: 0 };
    expect(honorsTableOf(save, "orgs").find((r) => r.id === ref)).toMatchObject({ worlds: before.worlds + 3, majors: before.majors + 3 });
  });

  it("a head start inside the manager's own limits", () => {
    const save = take(legend());
    expect(save.manager!.reputation).toBeGreaterThan(CAREER_BOARD.manager.start);
    expect(PC_CHAIR.reputation).toHaveLength(PC_LEGACY.tiers.length);
    expect(PC_CHAIR.confidence).toHaveLength(PC_LEGACY.tiers.length);
    expect(Math.max(...PC_CHAIR.reputation)).toBeLessThan(CAREER_BOARD.manager.offerReach.elite);
    expect(PC_CHAIR.reputation[0]).toBe(CAREER_BOARD.manager.start);
    expect(PC_CHAIR.confidence[0]).toBe(CAREER_BOARD.confidence.start);
    expect(Math.max(...PC_CHAIR.confidence)).toBeLessThan(90);
  });

  it("the same answer every time", () => {
    const s = legend();
    expect(take(s)).toEqual(take(s));
    expect(chairSeason(s)).toBe(15);
  });

  it("a save from before the question has no answer, and still gets the offer", () => {
    const s = legend();
    expect("chair" in s).toBe(false);
    expect(chairOffer(s)).not.toBeNull();
    expect(chairOffer({ ...s, retired: null })).toBeNull();
  });
});

describe.skipIf(process.env.CHAIR_PLAY !== "1")("played", () => {
  const regions = (process.env.CHAIR_REGIONS ?? "EU,SAM,MENA,SSA").split(",") as Region[];
  const seasons = Number(process.env.CHAIR_SEASONS ?? 2);
  it.each(regions)("%s", { timeout: 1_200_000 }, (region) => {
    const base = lived(Number(process.env.CHAIR_FROM ?? 12), 31);
    const orgs = Object.values(base.scene.orgs).filter((o) => o.r === region).sort((a, b) => orgStrength(base.scene, b) - orgStrength(base.scene, a));
    for (const pick of [orgs[0], orgs[Math.floor(orgs.length / 2)], orgs[orgs.length - 1]]) {
      const save = take(retiredAt(base, pick.ref));
      const fa = save.world.freeAgentIds.map((id) => playerViewById(id, { careerSeed: save.careerSeed, seasonIndex: save.clock.seasonIndex, world: save.world })!).filter((v) => v.region === region).map((v) => Math.round(v.overall)).sort((a, b) => b - a);
      const out = playArcCareer({ region, difficulty: "normal", policy: "tuned", seed: 1, seasons, startFrom: save, budgetMs: 900_000 });
      console.log(JSON.stringify({ region, club: pick.n, stature: save.board!.stature, cash: save.finances.balance, squad: save.squad.map((p) => Math.round(p.overall)), fa: fa.slice(0, 5), ended: out.ended, softlock: out.softlock, seasons: out.seasons }));
      expect(out.softlock).toBeNull();
    }
  });
});
