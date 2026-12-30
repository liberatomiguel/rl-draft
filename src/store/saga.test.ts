/** Worlds, stories and eras in the manager's career (docs/SAGAS.md), through the real flows. */
import { beforeAll, afterAll, describe, expect, it, vi } from "vitest";
import { SAGA } from "@/config/sagas";
import type { CareerSave } from "@/engine/career/types";
import type { SagaDraft } from "@/engine/sagas";

type Flow = typeof import("./careerFlow");
type Saga = typeof import("./sagaFlow");
let flow: Flow;
let sf: Saga;
beforeAll(async () => {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_CAREER_SAGAS", "1");
  flow = await import("./careerFlow");
  sf = await import("./sagaFlow");
}, 90_000);
afterAll(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

const make = (saga?: SagaDraft, region = "EU"): CareerSave =>
  flow.createCareerSave(
    { identity: { orgName: "Test Org", abbrev: "TST", region, managerName: "M", crestId: "c1", colors: { primary: "#000000", secondary: "#ffffff" } } as CareerSave["identity"], difficulty: "normal", rosterKey: "balanced", ...(saga ? { saga } : {}) },
    777,
  );
const ghost = { name: "Old Kings", region: "EU" as const, worlds: 2 };
const win = (s: CareerSave, k: "major" | "worlds") => {
  if (k === "worlds") s.stats.titlesWorlds += 1;
  else s.stats.titlesMajor += 1;
  sf.sagaOnTitle(s, k);
};
const news = (s: CareerSave, k: string) => s.news.filter((n) => n.titleKey === k).length;

describe("the manager's saga", () => {
  it("a career without one is the ordinary career", { timeout: 60_000 }, () => {
    const s = make();
    expect(s.saga).toBeUndefined();
    expect(s.wageCap).toBeUndefined();
    expect(s.world.fx).toBeUndefined();
    const next = flow.rolloverToNextSeason(s);
    expect(next.saga).toBeUndefined();
    expect(next.world.fx).toBeUndefined();
    expect(sf.prizeOf(s, 12_345)).toBe(12_345);
    expect(sf.sagaSigningBlock(s, { age: 30 }, { now: 0, after: 1e9 })).toBeNull();
  });
  it.each(["EU", "SAM"] as const)("the old champion has a seat in %s and keeps it season after season", { timeout: 90_000 }, (region) => {
    let s = make({ rules: [], ghost: { ...ghost, region } });
    const ref = s.saga!.ghost!.ref!;
    for (let i = 0; i < 3; i++) {
      expect(s.world.orgs[ref]?.name).toBe("Old Kings");
      expect(s.world.fx?.ghost?.ref).toBe(ref);
      const own = s.world.orgs[ref].playerIds;
      expect(Object.values(s.world.orgs).filter((o) => o.ref !== ref && o.playerIds.some((id) => own.includes(id)))).toEqual([]);
      s = flow.rolloverToNextSeason(s);
    }
  });
  it("two clubs never share a name", () => {
    const s = make({ rules: [], ghost: { ...ghost, name: "test org" } });
    expect(s.world.orgs[s.saga!.ghost!.ref!].name).toBe("test org Legacy");
  });
  it("prize money, the closed market and the wage limit", () => {
    expect(sf.prizeOf(make({ rules: [{ id: "drought" }] }), 10_000)).toBe(10_000 * SAGA.drought);
    const closed = make({ rules: [{ id: "closed" }] });
    expect(sf.signingsLeftOf(closed)).toBe(SAGA.closedSignings);
    const cap = make({ rules: [{ id: "cap" }] });
    expect(cap.wageCap).toBeGreaterThan(0);
    expect(sf.sagaSigningBlock(cap, { age: 20 }, { now: 0, after: cap.wageCap! + 1 })).toBe("sagaCap");
    expect(sf.sagaSigningBlock(cap, { age: 20 }, { now: 0, after: cap.wageCap! })).toBeNull();
    // Over it already: a cheaper bill is always allowed, and so is a third player.
    expect(sf.sagaSigningBlock(cap, { age: 20 }, { now: cap.wageCap! + 500, after: cap.wageCap! + 400 })).toBeNull();
    cap.squad = cap.squad.slice(0, 2);
    expect(sf.sagaSigningBlock(cap, { age: 20 }, { now: 0, after: 1e9 })).toBeNull();
  });
  it("only the young, until the story is over", () => {
    const s = make({ rules: [], story: "academy" });
    expect(sf.sagaSigningBlock(s, { age: SAGA.story.academyAge + 1 })).toBe("sagaAge");
    expect(sf.sagaSigningBlock(s, { age: SAGA.story.academyAge })).toBeNull();
    win(s, "worlds");
    expect(s.saga?.story?.state).toBe("done");
    expect(sf.sagaSigningBlock(s, { age: 30 })).toBeNull();
    expect(news(s, "sagaStoryKept")).toBe(1);
  });
  it("the same three: one leaves and it is lost, once", () => {
    const s = make({ rules: [], story: "sameThree" });
    sf.sagaDay(s);
    expect(s.saga?.story?.state).toBe("open");
    s.squad = s.squad.filter((p) => p.id !== s.saga!.story!.base![0]);
    sf.sagaDay(s);
    sf.sagaDay(s);
    expect(s.saga?.story?.state).toBe("broken");
    expect(news(s, "sagaStoryLost")).toBe(1);
  });
  it("half the money", () => {
    const s = make({ rules: [], story: "tightBelt" });
    expect(s.finances.balance).toBeLessThan(make().finances.balance);
    expect(s.wageCap).toBeGreaterThan(0);
    win(s, "major");
    expect(s.wageCap).toBeUndefined();
  });
  it("a world title opens the eras: three seasons each, a new rule, a goal to pick", { timeout: 90_000 }, () => {
    const s = make();
    win(s, "worlds"); // an old career: no saga yet
    expect(s.saga).toBeUndefined();
    let next = flow.rolloverToNextSeason(s);
    const era = next.saga!.era!;
    expect(era.n).toBe(1);
    expect(era.offer).toHaveLength(SAGA.era.offers);
    const picked = sf.pickEraGoalFlow(next, era.offer[0]);
    expect(picked).not.toBe(next);
    expect(next.saga!.era!.goal).toBeNull();
    expect(sf.pickEraGoalFlow(picked, era.offer[1])).toBe(picked);
    next = flow.rolloverToNextSeason(flow.rolloverToNextSeason(picked));
    expect(next.saga!.era!.n).toBe(1);
    expect(next.saga!.era!.goal?.id).toBe(era.offer[0]);
    next = flow.rolloverToNextSeason(next);
    expect(next.saga!.era!.n).toBe(2);
    expect(next.saga!.era!.goal).toBeNull();
    expect(sf.managerBookEntry(next).worlds).toBe(1);
  });
});

describe("the book in the profile", () => {
  it("keeps a champion once, and writes nothing when there is nothing new", async () => {
    const { useProfileStore } = await import("./profileStore");
    const s = make();
    const { keepCareers } = useProfileStore.getState();
    let moves = 0;
    const off = useProfileStore.subscribe(() => void moves++);
    keepCareers([sf.managerBookEntry(s)]); // nothing won yet
    expect(moves).toBe(0);
    s.stats.titlesWorlds = 1;
    keepCareers([sf.managerBookEntry(s)]);
    keepCareers([{ ...sf.managerBookEntry(s), at: 99 }]);
    off();
    expect(moves).toBe(1);
    expect(useProfileStore.getState().careerBook).toHaveLength(1);
  });
});
