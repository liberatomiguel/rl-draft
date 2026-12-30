import { describe, expect, it } from "vitest";
import { ERA_GOALS, RULES, RULE_CLASH, SAGA, STORIES, type SagaMode } from "@/config/sagas";
import { bookStars, breakStory, drawWorld, eraDue, ghostOf, goalTarget, lastRules, mergeBooks, moneyMult, newSaga, noteTitle, openEra, pickGoal, plainSaga, rollSeason, rulesOn, sagasOpen, starsOf, storiesFor, tickGoal, worthKeeping, type BookEntry, type TitleFacts } from "./index";

const MODES: SagaMode[] = ["manager", "player"];
const SEEDS = Array.from({ length: 200 }, (_, i) => i * 7919 + 1);
const three = (age = 20, country = "BR") => ["a", "b", "c"].map((id) => ({ id, age, country }));
const title = (k: TitleFacts["k"], s: number, over: Partial<TitleFacts> = {}): TitleFacts => ({ k, s, lineup: three(), ...over });
const entry = (over: Partial<BookEntry>): BookEntry => ({ id: "x", mode: "manager", name: "Org", region: "EU", seasons: 3, regionals: 0, majors: 0, worlds: 0, stars: 0, rules: [], goals: 0, over: false, at: 1, ...over });

describe("the world of a new career", () => {
  it.each(MODES)("%s: two rules that fit it, never a clash, never the last career's", (mode) => {
    for (const seed of SEEDS) {
      const first = drawWorld(seed, mode);
      const next = drawWorld(seed + 1, mode, first.map((r) => r.id));
      for (const list of [first, next]) {
        expect(list).toHaveLength(SAGA.rules);
        for (const r of list) {
          expect(RULES[r.id].modes).toContain(mode);
          expect(RULES[r.id].world).toBe(true);
          if (r.id === "rising") expect(r.region).toBeTruthy();
          if (r.id === "meta") expect(r.stat).toBeTruthy();
        }
        for (const [a, b] of RULE_CLASH) expect(list.some((r) => r.id === a) && list.some((r) => r.id === b)).toBe(false);
      }
      expect(next.some((r) => first.some((f) => f.id === r.id))).toBe(false);
    }
  });
  it("leaves out the rule a story already brings, and only that one", () => {
    for (const seed of SEEDS) {
      const free = drawWorld(seed, "manager");
      const belt = drawWorld(seed, "manager", [], 0, "tightBelt");
      expect(belt.some((r) => r.id === "cap")).toBe(false);
      if (!free.some((r) => r.id === "cap")) expect(belt).toEqual(free);
    }
  });
  it("is the same for the same seed, and another when drawn again", () => {
    expect(drawWorld(5, "manager")).toEqual(drawWorld(5, "manager"));
    expect(SEEDS.filter((s) => JSON.stringify(drawWorld(s, "manager")) === JSON.stringify(drawWorld(s, "manager", [], 1))).length).toBeLessThan(SEEDS.length / 5);
  });
});

describe("seasons and eras", () => {
  it("the first season has no event; later ones have one now and then, for that season only", () => {
    let n = 0;
    for (const seed of SEEDS) {
      const saga = plainSaga(0);
      expect(rollSeason(saga, seed, "manager", 0)).toBeNull();
      if (rollSeason(saga, seed, "manager", 1)) {
        n++;
        expect(rulesOn(saga, 1)).toHaveLength(1);
        expect(rulesOn(saga, 2)).toHaveLength(0);
      }
    }
    expect(n / SEEDS.length).toBeGreaterThan(SAGA.seasonEvent - 0.12);
    expect(n / SEEDS.length).toBeLessThan(SAGA.seasonEvent + 0.12);
  });
  it.each(MODES)("%s: an era lasts three seasons, changes its rule and offers three goals of its kind", (mode) => {
    for (const seed of SEEDS.slice(0, 60)) {
      const saga = newSaga({ rules: drawWorld(seed, mode) }, 0);
      let last: string | undefined;
      for (let s = 4; s < 28; s += SAGA.era.seasons) {
        expect(eraDue(saga, s)).toBe(true);
        const era = openEra(saga, seed, mode, s, { ids: ["a", "b", "c"], wages: 1000, club: "x" }, "SAM");
        expect(eraDue(saga, s + SAGA.era.seasons - 1)).toBe(false);
        expect(era.rule?.id).not.toBe(last);
        expect(saga.rules.some((r) => r.id === era.rule?.id)).toBe(false);
        expect(new Set(era.offer).size).toBe(SAGA.era.offers);
        for (const g of era.offer) expect(ERA_GOALS[g].modes).toContain(mode);
        last = era.rule?.id;
      }
    }
  });
  it("prize money follows the rules in force", () => {
    const saga = newSaga({ rules: [{ id: "drought" }] }, 0);
    expect(moneyMult(saga, 3)).toBe(SAGA.drought);
    expect(moneyMult(undefined, 3)).toBe(1);
  });
});

describe("goals", () => {
  const withGoal = (id: Parameters<typeof pickGoal>[2], mode: SagaMode = "manager") => {
    const saga = plainSaga(0);
    const era = openEra(saga, 1, mode, 5, { ids: ["a", "x", "y"], wages: 1000, club: "old" }, "EU");
    era.offer = [id];
    expect(pickGoal(saga, mode, id, 5)).toBe(true);
    return saga;
  };
  it("two Worlds in a row, not two apart", () => {
    const apart = withGoal("defend2");
    noteTitle(apart, "manager", title("worlds", 5), 1);
    expect(noteTitle(apart, "manager", title("worlds", 7), 2).goal).toBe(false);
    const run = withGoal("defend2");
    noteTitle(run, "manager", title("worlds", 6), 1);
    expect(noteTitle(run, "manager", title("worlds", 7), 2).goal).toBe(true);
    expect(run.met).toEqual([{ id: "defend2", s: 7 }]);
  });
  it("a Major and Worlds of one season", () => {
    const saga = withGoal("slam");
    noteTitle(saga, "manager", title("major", 5), 0);
    expect(noteTitle(saga, "manager", title("worlds", 6), 1).goal).toBe(false);
    noteTitle(saga, "manager", title("major", 7), 1);
    expect(noteTitle(saga, "manager", title("worlds", 7), 2).goal).toBe(true);
  });
  it("the lineup, the wages and the club", () => {
    expect(noteTitle(withGoal("kids"), "manager", title("major", 5, { lineup: three(19) }), 0).goal).toBe(true);
    expect(noteTitle(withGoal("kids"), "manager", title("major", 5, { lineup: three(20) }), 0).goal).toBe(false);
    expect(noteTitle(withGoal("sameFlag"), "manager", title("major", 5), 0).goal).toBe(true);
    expect(noteTitle(withGoal("newblood"), "manager", title("worlds", 5), 1).goal).toBe(false);
    expect(noteTitle(withGoal("newblood"), "manager", title("worlds", 5, { lineup: three().map((p) => ({ ...p, id: `${p.id}2` })) }), 1).goal).toBe(true);
    expect(noteTitle(withGoal("halfpay"), "manager", title("worlds", 5, { wages: 500 }), 1).goal).toBe(true);
    expect(noteTitle(withGoal("halfpay"), "manager", title("worlds", 5, { wages: 501 }), 1).goal).toBe(false);
    expect(noteTitle(withGoal("newshirt", "player"), "player", title("worlds", 5, { club: "old" }), 1).goal).toBe(false);
    expect(noteTitle(withGoal("newshirt", "player"), "player", title("worlds", 5, { club: "new" }), 1).goal).toBe(true);
  });
  it("counts what was won in the era before he picked", () => {
    const saga = plainSaga(0);
    const era = openEra(saga, 1, "manager", 5, { ids: [] }, "EU");
    era.offer = ["regionals"];
    for (let i = 0; i < goalTarget("regionals", "manager"); i++) noteTitle(saga, "manager", title("regional", 5), 0);
    pickGoal(saga, "manager", "regionals", 5);
    expect(saga.met).toHaveLength(1);
  });
  it("a vote moves its own goal only", () => {
    const saga = withGoal("boosts", "player");
    expect(tickGoal(saga, "player", "ladder", 5)).toBe(false);
    expect(tickGoal(saga, "player", "boosts", 5)).toBe(false);
    expect(tickGoal(saga, "player", "boosts", 6)).toBe(true);
    expect(tickGoal(saga, "player", "boosts", 7)).toBe(false);
  });
});

describe("stories", () => {
  it("four seasons: in time or not", () => {
    const saga = newSaga({ rules: [], story: "clock" }, 6);
    expect(noteTitle(saga, "manager", title("worlds", 6 + SAGA.story.clockSeasons), 1).story).toBe(false);
    expect(noteTitle(saga, "manager", title("worlds", 5 + SAGA.story.clockSeasons), 1).story).toBe(true);
    expect(starsOf(saga, 1)).toBe(1 + STORIES.clock.stars);
  });
  it("a broken one stays broken", () => {
    const saga = newSaga({ rules: [], story: "tightBelt" }, 0);
    expect(breakStory(saga, 2)).toBe(true);
    expect(breakStory(saga, 3)).toBe(false);
    expect(noteTitle(saga, "manager", title("major", 3), 0).story).toBe(false);
  });
  it("open with stars; the old champion needs one", () => {
    expect(storiesFor([], "manager", false).filter((x) => !x.lock).map((x) => x.id).sort()).toEqual(["clock", "sameThree"]);
    expect(storiesFor([], "manager", false, true).find((x) => x.id === "shadow")?.lock).toBe("ghost");
    expect(storiesFor([entry({ stars: 9 })], "player", true).every((x) => !x.lock)).toBe(true);
  });
});

describe("the career book", () => {
  it("keeps the copy that got further, and nothing twice", () => {
    const a = entry({ id: "1", stars: 1, seasons: 5, at: 5 });
    const b = entry({ id: "1", stars: 3, seasons: 6, at: 4 });
    expect(mergeBooks([a], [b])).toEqual([b]);
    expect(mergeBooks([b], [a])).toEqual([b]);
    expect(mergeBooks(undefined, undefined)).toEqual([]);
  });
  it("has a limit, and the careers with stars stay", () => {
    const many = Array.from({ length: SAGA.book + 20 }, (_, i) => entry({ id: `${i}`, over: true, at: i, stars: i === 0 ? 5 : 0 }));
    const kept = mergeBooks(many, []);
    expect(kept).toHaveLength(SAGA.book);
    expect(bookStars(kept)).toBe(5);
  });
  it("brings back the last champion of the same kind", () => {
    const book = [entry({ id: "1", name: "First", worlds: 1, at: 1 }), entry({ id: "2", name: "Last", worlds: 2, at: 9, rules: ["youth"] }), entry({ id: "3", mode: "player", name: "Kid", worlds: 1, at: 20 })];
    expect(ghostOf(book, "manager")?.name).toBe("Last");
    expect(ghostOf([], "player")).toBeNull();
    expect(lastRules(book, "manager")).toEqual(["youth"]);
    expect(sagasOpen(book)).toBe(true);
    expect(sagasOpen([entry({})])).toBe(false);
    expect(worthKeeping(entry({}))).toBe(false);
  });
});
