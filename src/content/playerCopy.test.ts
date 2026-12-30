/** Player Career copy: the same shape in both languages, a text for every id the engine knows. */
import { describe, expect, it } from "vitest";
import { ACTIVITIES, BIZ_IDS, CUPS, GEAR, GEAR_IDS, LUX_IDS, MECHS, OBJECTIVES, ORIGINS, PC_MECH, PRIORITIES, PROGRAMS, ROUTINE_IDS, STAFF_IDS, STANCES, STYLES, TRAITS, TRIPS, WATCHES } from "@/config/playerCareer";
import { CHAPTERS } from "@/engine/player/chapters";
import { STORIES } from "@/engine/player/story";
import { PLAYER_EN } from "./copy.player.en";
import { PLAYER_FR, PLAYER_FR_PARTIAL } from "./copy.player.fr";
import { PLAYER_PT } from "./copy.player.pt";

const shape = (v: unknown): unknown =>
  typeof v === "function" ? "fn" : Array.isArray(v) ? v.map(shape) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b)).map(([k, x]) => [k, shape(x)])) : typeof v;
const texts = (v: unknown): string[] => (typeof v === "string" ? [v] : v && typeof v === "object" ? Object.values(v).flatMap(texts) : []);

describe("player career copy", () => {
  it("PT has the shape of EN", () => expect(shape(PLAYER_PT)).toEqual(shape(PLAYER_EN)));
  it("FR is complete: nothing in this mode falls back to English", () => expect(shape(PLAYER_FR_PARTIAL)).toEqual(shape(PLAYER_EN)));

  it.each([
    ["en", PLAYER_EN],
    ["pt", PLAYER_PT],
    ["fr", PLAYER_FR],
  ])("%s: names everything the engine can show", (_, c) => {
    for (const a of ACTIVITIES) expect(c.ACT[a].n && c.MOVE.go[a] && c.DONE.title[a]).toBeTruthy();
    for (const r of ROUTINE_IDS) expect(c.ROUTINE[r].n).toBeTruthy();
    for (const p of PROGRAMS) expect(c.PROGRAM[p.id].n && c.LAB.how[p.drill].n).toBeTruthy();
    // What owned gear, a club or the staff open says so.
    for (const p of PROGRAMS.filter((x) => x.need.gear)) expect(c.PLAYER.tools[p.id], p.id).toBeTruthy();
    for (const m of MECHS) expect(c.MECH[m.id].n && c.MECH_KIND[m.kind]).toBeTruthy();
    expect(c.MECH_LEVEL).toHaveLength(PC_MECH.levels + 1);
    for (const t of TRAITS) expect(c.TRAIT[t].n).toBeTruthy();
    for (const x of STYLES) expect(c.STYLE[x].n).toBeTruthy();
    for (const x of STANCES) expect(c.STANCE[x].n).toBeTruthy();
    for (const x of PRIORITIES) expect(c.PRIO[x].n).toBeTruthy();
    for (const x of WATCHES) expect(c.MATCH.watch[x]).toBeTruthy();
    for (const x of GEAR_IDS) expect(c.GEAR[x].steps, x).toHaveLength(GEAR[x].price.length);
    for (const x of LUX_IDS) expect(c.LUX[x]).toBeTruthy();
    for (const x of STAFF_IDS) expect(c.STAFF[x].n).toBeTruthy();
    for (const x of BIZ_IDS) expect(c.BIZ[x].n).toBeTruthy();
    for (const x of Object.keys(OBJECTIVES)) expect(c.OBJECTIVE[x as keyof typeof c.OBJECTIVE]).toBeTruthy();
    for (const x of Object.keys(TRIPS)) expect(c.TRIP[x as keyof typeof c.TRIP].n).toBeTruthy();
    for (const x of Object.keys(ORIGINS)) expect(c.ORIGIN[x as keyof typeof c.ORIGIN].n).toBeTruthy();
    for (const x of Object.keys(CUPS)) expect(c.EVENT[x as keyof typeof c.EVENT]).toBeTruthy();
    // The last chapter is retirement: it has a name, and no goals.
    expect(c.CHAPTER.list).toHaveLength(CHAPTERS.length + 1);
    for (const g of CHAPTERS.flatMap((x) => x.goals)) expect(c.GOAL[g.id], g.id).toBeTruthy();
    for (const d of STORIES) {
      expect(c.STORY.s[d.id]?.c, d.id).toHaveLength(d.choices.length);
      expect(c.STORY.s[d.id].d({ mate: "A", rival: "B", team: "C" })).toBeTruthy();
    }
    expect(Object.keys(c.STORY.s)).toHaveLength(STORIES.length);
  });

  it("no em dash", () => {
    for (const t of [...texts(PLAYER_EN), ...texts(PLAYER_PT)]) expect(t).not.toContain("\u2014");
  });
});
