/** Player Career: the end of the road. Chapter 7 closes, the eighth is the last one played, and Worlds puts its champion in the vote (PC159, PC160). */

import { beforeAll, describe, expect, it } from "vitest";
import { LUX_IDS, PC_GOLDEN, PC_PATH } from "@/config/playerCareer";
import { botSeason } from "./bot";
import { CHAPTERS, chapterGoals, checkPath } from "./chapters";
import { createSave } from "./create";
import { heal } from "./heal";
import { retire } from "./legacy";
import { nominateChampion } from "./press";
import { teamId } from "./team";
import { ME, type PlayerSave } from "./types";
import { worldBest } from "./vote";

/** A pro at the end of a season, just before its awards. */
let pro: PlayerSave;
beforeAll(() => {
  const s = createSave({ seed: 4000, now: 0, name: "Kaique", country: "br", region: "EU", archetype: "mechanical", origin: "grinder", color: "#f97316", diff: "normal", mentor: null });
  for (let i = 0; i < 9; i++) botSeason(s, "good", (x) => {
    if (x.shortlist?.s === x.clock.s && x.season.games >= PC_GOLDEN.games && x.team?.kind === "org") pro = structuredClone(x);
  });
}, 60_000);
const copy = () => structuredClone(pro);
/** Every goal of chapter 7 met, in it. */
const atSeven = () => {
  const s = copy();
  Object.assign(s, { phase: "week", review: null });
  s.path = { ch: 7, done: CHAPTERS.filter((c) => c.n <= 7).flatMap((c) => c.goals.map((g) => g.id)).filter((id) => id !== "move"), fresh: null, at: [{ n: 7, s: 5, w: 1 }] };
  return s;
};

describe("the last chapters", () => {
  it("chapter 7 closes and the eighth opens on its own page", () => {
    const s = atSeven();
    checkPath(s);
    expect(s.path).toMatchObject({ ch: 8, fresh: 8 });
    expect(s.path.at.at(-1)!.n).toBe(8);
  });
  it("the eighth is the last: with everything done it stays open", () => {
    const s = atSeven();
    s.path.done.push(...CHAPTERS[7].goals.map((g) => g.id));
    s.path.ch = 8;
    checkPath(s);
    expect(s.path).toMatchObject({ ch: 8, fresh: null });
    expect(chapterGoals(s).every((g) => g.done)).toBe(true);
    retire(s);
    expect(s.path.ch).toBe(CHAPTERS.length + 1);
    expect(PC_PATH.retired).toBe(CHAPTERS.length + 1);
  });
  it("95 overall counts from his best, not from what age left him", () => {
    const s = copy();
    const at = () => chapterGoals({ ...s, path: { ...s.path, done: [] } }, 7).find((g) => g.id === "overall95")!;
    for (const k of Object.keys(s.me.attrs)) s.me.attrs[k as keyof typeof s.me.attrs] = 80;
    s.me.peakOvr = 94.9;
    expect(at()).toMatchObject({ v: 94, done: false });
    s.me.peakOvr = 95.1;
    expect(at()).toMatchObject({ v: 95, done: true });
  });
  it("the house is done with everything in it", () => {
    const s = copy();
    s.path.done = [];
    s.lux = LUX_IDS.slice(1);
    expect(chapterGoals(s, 8).find((g) => g.id === "fullHouse")!.done).toBe(false);
    s.lux = [...LUX_IDS];
    expect(chapterGoals(s, 8).find((g) => g.id === "fullHouse")!.done).toBe(true);
  });
  it("a save from before keeps the goal it met, and a retired one its last page", () => {
    const s = atSeven();
    s.path.done = s.path.done.filter((id) => id !== "overall95");
    (s.path.done as string[]).push("attribute99");
    expect(heal(s).path.done).toContain("overall95");
    const old = atSeven();
    retire(old);
    old.path.ch = 8;
    old.path.at.at(-1)!.n = 8;
    for (let i = 0; i < 2; i++) {
      expect(heal(old).path.ch).toBe(PC_PATH.retired);
      expect(old.path.at.at(-1)!.n).toBe(PC_PATH.retired);
    }
  });
});

describe("the world champion and the Golden Boost", () => {
  const ten = (s: PlayerSave, mine: boolean) => {
    delete s.shortlist;
    const list = worldBest(s, 40).list.filter((n) => !n.me).slice(0, mine ? 9 : 10).map((n) => n.n);
    s.shortlist = { s: s.clock.s, names: mine ? [ME, ...list] : list };
    s.mail = [];
    return s;
  };
  it("he won Worlds and was not among the ten: he is the eleventh, with a letter", () => {
    const s = ten(copy(), false);
    nominateChampion(s, teamId(s));
    expect(s.shortlist!.names).toHaveLength(PC_GOLDEN.nominees + 1);
    expect(s.shortlist!.names).toContain(ME);
    expect(worldBest(s).place).toBeLessThanOrEqual(PC_GOLDEN.nominees + 1);
    expect(s.mail![0]).toMatchObject({ k: "shortlist", p: { mine: 1, late: 1 } });
    expect(String(s.mail![0].p.names).split("\n")).toHaveLength(PC_GOLDEN.nominees + 1);
    nominateChampion(s, teamId(s));
    expect(s.shortlist!.names).toHaveLength(PC_GOLDEN.nominees + 1);
  });
  it("already among them, nothing changes", () => {
    const s = ten(copy(), true);
    nominateChampion(s, teamId(s));
    expect(s.shortlist!.names).toHaveLength(PC_GOLDEN.nominees);
    expect(s.mail).toHaveLength(0);
  });
  it("another champion sends its best, only when none of its own is up", () => {
    const s = ten(copy(), false);
    const names = new Set(s.shortlist!.names);
    const orgs = Object.values(s.scene.orgs).filter((o) => !o.ids.includes(ME) && o.ids.length >= 3);
    const up = (o: (typeof orgs)[number]) => o.ids.some((id) => names.has(s.scene.players[id]?.n));
    nominateChampion(s, orgs.find(up)!.ref);
    expect(s.shortlist!.names).toHaveLength(PC_GOLDEN.nominees);
    const out = orgs.find((o) => !up(o))!;
    nominateChampion(s, out.ref);
    expect(s.shortlist!.names).toHaveLength(PC_GOLDEN.nominees + 1);
    expect(out.ids.map((id) => s.scene.players[id].n)).toContain(s.shortlist!.names.at(-1));
    expect(s.mail).toHaveLength(0);
  });
});
