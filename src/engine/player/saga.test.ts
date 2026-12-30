import { describe, expect, it } from "vitest";
import { SAGA } from "@/config/sagas";
import { drawWorld, type SagaDraft } from "@/engine/sagas";
import { ageAt } from "./calendar";
import { createSave } from "./create";
import { overallOf } from "./growth";
import { friendsCeiling, myRules, pickEraGoal, playerBookEntry, prizeRules, rivalLevel, sagaSigned, sagaTitle, sagaYear, sideRules, youthRules } from "./saga";
import type { PlayerSave } from "./types";

const make = (saga?: SagaDraft, seed = 77): PlayerSave =>
  createSave({ seed, now: 0, name: "Tester", country: "br", region: "SAM", archetype: "allround", origin: "grinder", color: "#fff", diff: "normal", mentor: null, ...(saga ? { saga } : {}) });
const win = (s: PlayerSave, kind: "regional" | "major" | "worlds") => {
  s.titles.push({ kind, s: s.clock.s } as never);
  sagaTitle(s, kind, []);
};
const has = (s: PlayerSave, k: string) => JSON.stringify(s.news).includes(`"${k}"`);

describe("the player's saga", () => {
  it("a career without one has none of its fields, and starts in the same place as ever", () => {
    const s = make();
    expect(s.saga).toBeUndefined();
    expect(s.sagaFx).toBeUndefined();
    expect(prizeRules(s)).toBe(1);
    expect(youthRules(s)).toBe(1);
    expect(myRules(s)).toBe(0);
    expect(sideRules(s, "x", "EU")).toBe(0);
    sagaYear(s, true);
    expect(s.saga).toBeUndefined(); // no world title yet
  });
  it("an old career with a world title enters its first era at the next season", () => {
    const s = make();
    win(s, "worlds");
    sagaYear(s, false);
    expect(s.saga).toBeUndefined();
    s.clock = { ...s.clock, s: 1 };
    sagaYear(s, true);
    const era = (s as PlayerSave).saga?.era;
    expect(era?.offer).toHaveLength(SAGA.era.offers);
    expect(has(s, "sagaEra")).toBe(true);
    expect(pickEraGoal(s, era!.offer[1])).toBe(true);
    expect(pickEraGoal(s, era!.offer[0])).toBe(false);
  });
  it("the old champion is the rival, under his name and stronger", () => {
    const s = make({ rules: [], ghost: { name: "Oldie", region: "EU", worlds: 2 } });
    expect(s.rival.name).toBe("Oldie");
    expect(s.scene.players[s.rival.id].n).toBe("Oldie");
    expect(s.saga?.ghost?.region).toBe("SAM");
    expect(rivalLevel(s, 6)).toBeGreaterThan(rivalLevel(make(), 6));
    expect(make({ rules: [], ghost: { name: "tester", region: "EU", worlds: 1 } }).rival.name).not.toBe("tester");
  });
  it("late start: 16 years old, better than a boy of 13, with the rival in his scene", () => {
    const s = make({ rules: [], story: "lateStart" });
    expect(ageAt(s.clock.s)).toBe(SAGA.story.lateAge);
    expect(overallOf(s.me.attrs)).toBeGreaterThan(overallOf(make().me.attrs) + 5);
    expect(s.scene.players[s.rival.id]).toBeTruthy();
    expect(s.saga?.from).toBe(s.clock.s);
    s.clock.s += SAGA.story.lateBefore - SAGA.story.lateAge;
    sagaYear(s, true);
    expect(s.saga?.story?.state).toBe("broken");
  });
  it("one club: the first shirt counts, the second loses it", () => {
    const s = make({ rules: [], story: "oneShirt" });
    sagaSigned(s, "a");
    sagaSigned(s, "a");
    expect(s.saga?.story?.state).toBe("open");
    sagaSigned(s, "b");
    expect(s.saga?.story?.state).toBe("broken");
    expect(has(s, "sagaLost")).toBe(true);
  });
  it("never signed: his friends get better while it lasts, and a title keeps it", () => {
    const s = make({ rules: [], story: "trio" });
    expect(friendsCeiling(s)).toBeGreaterThan(friendsCeiling(make()));
    win(s, "major");
    expect(s.saga?.story?.state).toBe("done");
    expect(playerBookEntry(s)).toMatchObject({ story: { id: "trio", done: true }, majors: 1 });
    expect(playerBookEntry(s).stars).toBeGreaterThan(0);
    sagaSigned(s, "a");
    expect(s.saga?.story?.state).toBe("done");
  });
  it("the peak: early in its story, sooner under its rule", () => {
    expect(make({ rules: [], story: "flash" }).me.peakAge).toBe(SAGA.story.flashPeak);
    expect(make({ rules: [{ id: "short" }] }).me.peakAge).toBe(make().me.peakAge - SAGA.short);
  });
  it("every world starts a clean career", () => {
    for (let i = 0; i < 25; i++) {
      const s = make({ rules: drawWorld(i, "player") }, i + 1);
      expect(JSON.parse(JSON.stringify(s))).toEqual(s);
      expect(Object.values(s.me.attrs).every(Number.isFinite)).toBe(true);
    }
  });
});
