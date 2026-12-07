/**
 * rc4 F6: the chasing history. A career that starts after an international Major or Worlds shows it; one that
 * starts before it plays it. Miguel's list: docs/club-era/rc4/titulos-rlcs-por-org-ate-2026.md.
 */
import { describe, expect, it } from "vitest";
import { HISTORICAL_INTERNATIONALS, HISTORICAL_WORLDS } from "@/data/career/historicalHonors";
import { lineups, orgById, playerById, playerCardById } from "@/data";
import { CAREER_SEASONS } from "@/config/balance";
import type { CareerSave } from "./types";
import { honorsTableOf } from "./honors";

const saveAt = (startSeasonIndex?: number): CareerSave =>
  ({
    ...(startSeasonIndex === undefined ? {} : { startSeasonIndex }),
    honors: [],
    eventResults: [],
    identity: { orgName: "Test Org" },
    stats: { titlesMajor: 0, titlesWorlds: 0 },
  }) as unknown as CareerSave;

const count = (rows: { id: string; majors: number; worlds: number }[], id: string) => {
  const r = rows.find((x) => x.id === id);
  return r ? r.majors + r.worlds : 0;
};

describe("rc4 F6: chasing history", () => {
  it("a 2027 start shows all 25 international titles (12 Majors, 13 Worlds), a Season X start only the 8 Worlds", () => {
    const orgs = honorsTableOf(saveAt(6), "orgs");
    expect(orgs.reduce((n, r) => n + r.majors, 0)).toBe(12);
    expect(orgs.reduce((n, r) => n + r.worlds, 0)).toBe(13);
    const early = honorsTableOf(saveAt(), "orgs");
    expect(early.reduce((n, r) => n + r.majors, 0)).toBe(0);
    expect(early.reduce((n, r) => n + r.worlds, 0)).toBe(8);
    // Starting in 2021-22 (index 1) plays that season: nothing of it is shown, the 8 old Worlds still are.
    expect(honorsTableOf(saveAt(1), "orgs").reduce((n, r) => n + r.worlds + r.majors, 0)).toBe(8);
    // Starting in 2024 (index 3) shows 2021-22 and 2022-23: 3+1 and 3+1 titles.
    expect(honorsTableOf(saveAt(3), "orgs").reduce((n, r) => n + r.worlds + r.majors, 0)).toBe(8 + 4 + 4);
  });

  it("org counts of a 2027 start match Miguel's table", () => {
    const rows = honorsTableOf(saveAt(6), "orgs");
    const expected: Record<string, number> = {
      "team-bds": 3, "team-vitality": 3, "karmine-corp": 3, "nrg-esports": 2, "team-falcons": 2, "g2-esports": 2, "gentle-mates-alpine": 2,
      "gen-g-mobil1-racing": 1, "moist-esports": 1, "cloud9": 1, "dignitas": 1, "flipsid3-tactics": 1, "gale-force-esports": 1, "ibuypower": 1, "northern-gaming": 1,
    };
    for (const [id, n] of Object.entries(expected)) expect(count(rows, id), id).toBe(n);
    expect(rows.filter((r) => r.id !== "user" && r.majors + r.worlds > 0)).toHaveLength(Object.keys(expected).length);
    expect(rows.find((r) => r.id === "team-vitality")?.name).toBe("Team Vitality");
  });

  it("every org ref and player id exists in the dataset; the seasons are real dataset seasons", () => {
    for (const e of [...HISTORICAL_INTERNATIONALS, ...HISTORICAL_WORLDS]) {
      expect(orgById.has(e.org), e.org).toBe(true);
      if ("players" in e && e.players) for (const [id] of e.players) expect(playerById.has(id), id).toBe(true);
    }
    for (const e of HISTORICAL_INTERNATIONALS) expect(e.seasonIndex).toBeLessThan(CAREER_SEASONS.length);
  });

  it("players are credited only for a trio the dataset records for that org and season", () => {
    const seasonIds = [undefined, "rlcs-2021-22", "rlcs-2022-23", "rlcs-2024", "rlcs-2025", "rlcs-2026"];
    for (const e of HISTORICAL_INTERNATIONALS) {
      if (!("players" in e) || !e.players) continue;
      const trio = e.players.map(([id]) => id).sort().join("/");
      const recorded = lineups
        // G2 Stride's 2024 lineups belong to G2 Esports in the attribution table.
        .filter((l) => (l.orgId === e.org || (e.org === "g2-esports" && l.orgId === "g2-stride")) && l.seasonId === seasonIds[e.seasonIndex])
        .map((l) => l.playerCardIds.map((c) => playerCardById.get(c)!.playerId).sort().join("/"));
      expect(recorded, `${e.org} ${e.event}`).toContain(trio);
    }
  });

  it("players mode credits only the recorded trios; the 2026 events stay org only", () => {
    const rows = honorsTableOf(saveAt(6), "players");
    expect(rows.reduce((n, r) => n + r.majors, 0)).toBe(10 * 3);
    expect(rows.reduce((n, r) => n + r.worlds, 0)).toBe((8 + 4) * 3);
    expect(count(rows, "vatira")).toBe(3); // Moist 2022, Karmine 2023, Karmine 2025
    expect(HISTORICAL_INTERNATIONALS.filter((e) => !("players" in e)).map((e) => e.seasonIndex)).toEqual([5, 5, 5]);
  });

  it("the career's own results are added on top, never replaced", () => {
    const save = saveAt(6);
    save.honors = [{ eventId: "own-worlds", seasonIndex: 6, tier: "worlds", orgRef: "team-bds", orgName: "Team BDS", players: [{ id: "x", name: "X" }] }];
    const rows = honorsTableOf(save, "orgs");
    expect(rows.find((r) => r.id === "team-bds")?.worlds).toBe(3);
  });
});
