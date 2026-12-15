/**
 * R451 (org-mode calibration, 15/12/2026): the club-era board goals (B1 a League seat meets the
 * Challenger goal, B2 the Regional Cup read round by round, B3 a missed goal not asked again), the
 * league seat kept by a top-half finish (P2) and the favourite pressure in a club season (C1).
 */
import { describe, expect, it } from "vitest";
import { CAREER_BOARD, CAREER_CLUB } from "@/config/balance";
import type { Region, TournamentTeam } from "../types";
import { boardPackagesFor, ratedGoals } from "./board";
import { initClubSeason, leagueSeatsFor, summarizeClubSeason } from "./clubEra";
import { directLeagueSeatsOf } from "./clubPyramid";
import { seasonGoalChance, seasonGoalProgressOf, type ClubGoalReads } from "./seasonGoals";
import type { TeamLevel } from "./sponsorDeals";

const REGIONS: Region[] = ["NA", "EU", "SAM", "MENA", "OCE", "APAC", "SSA"];

function orgsByRegion(extra = 30): Partial<Record<Region, string[]>> {
  const out: Partial<Record<Region, string[]>> = {};
  for (const r of REGIONS) {
    out[r] = [
      ...(CAREER_CLUB.partners2027[r] ?? []),
      ...(CAREER_CLUB.realKickoffChampions[r] ? [CAREER_CLUB.realKickoffChampions[r]] : []),
      ...Array.from({ length: extra }, (_, i) => `${r.toLowerCase()}-org-${String(i).padStart(2, "0")}`),
    ];
  }
  return out;
}

const strength = (ref: string): number => {
  if (ref === "user") return 70;
  const m = ref.match(/-org-(\d+)$/);
  return m ? 60 - Number(m[1]) * 0.5 : 80 - ref.length * 0.1;
};

/** A level `m` points over every reference side (the same margin everywhere). */
function flat(m: number, over: Partial<TeamLevel> = {}): TeamLevel {
  return { rank: 1, teams: 32, slots: 4, majorRank: 1, vs12: m, vs8: m, vs6: m, vs4: m, vs1: m, vsCut: m, vsMajor4: m, vsMajor8: m, vsMajor1: m, ...over };
}

function reads(over: Partial<ClubGoalReads>): ClubGoalReads {
  return {
    tableRank: null,
    inLeague: false,
    seated: false,
    inLondon: null,
    londonPlacement: null,
    leagueOver: false,
    finaleRefs: null,
    pyramid: { cupIn: null, cupBest: null, cupOut: false, seriesWins: 0, seriesStopsLeft: 0, seriesFinalsIn: null, seriesFinalsWon: false, seriesFinalsOver: false, chalRank: null, chalChampion: null },
    ...over,
  };
}

const ctxOf = (club: ClubGoalReads, over = true) => ({
  seasonIndex: 6,
  today: { seasonIndex: 6, day: 200 },
  results: [],
  majorFieldRefs: null,
  worldsFieldRefs: null,
  club,
  over,
});

describe("B1: a League seat meets the Challenger goal", () => {
  it("top 4 and the title both count as met with a League seat; a Challenger side still needs its rank", () => {
    const league = reads({ inLeague: true, seated: true, tableRank: 7, leagueOver: true });
    expect(seasonGoalProgressOf({ kind: "clubChal", count: 1, place: 4 }, ctxOf(league)).hit).toBe(true);
    expect(seasonGoalProgressOf({ kind: "clubChal", count: 1, place: 1 }, ctxOf(league)).hit).toBe(true);
    const chal = reads({ seated: true, tableRank: 6, leagueOver: true, pyramid: { ...reads({}).pyramid!, chalRank: 6, chalChampion: false } });
    expect(seasonGoalProgressOf({ kind: "clubChal", count: 1, place: 4 }, ctxOf(chal)).hit).toBe(false);
  });

  it("its chance includes the League seat (never under the chance of the seat itself)", () => {
    const club = { region: "EU" as Region, partner: false, pyramid: true };
    for (const m of [-6, -2, 0, 3]) {
      const chal = seasonGoalChance({ kind: "clubChal", count: 1, place: 4 }, flat(m), null, undefined, club);
      const league = seasonGoalChance({ kind: "regionalFinish", count: 1, place: 12 }, flat(m), null, undefined, club);
      expect(chal).toBeGreaterThanOrEqual(league - 1e-9);
    }
  });
});

describe("B2: the Regional Cup round by round", () => {
  const club = { region: "EU" as Region, partner: true, pyramid: true };
  it("a side well under the region's best rarely wins it, however easy its first rounds", () => {
    // A mid partner 4 points over the 8th and 12th, 5 under the best: the old flat-tie model said ~0.6.
    const lvl = flat(4, { rank: 5, vs6: 1, vs4: -1, vs1: -5 });
    const win = seasonGoalChance({ kind: "clubCup", count: 1, place: 1 }, lvl, null, undefined, club);
    const r16 = seasonGoalChance({ kind: "clubCup", count: 1, place: 16 }, lvl, null, undefined, club);
    expect(win).toBeLessThan(0.25);
    expect(r16).toBeGreaterThan(0.85);
    // What the board states (the club table and the Cup title's own correction): about one in eight.
    const stated = ratedGoals({ level: lvl, seasonIndex: 6, club, cal: { stature: "mid", difficulty: "normal", first: false } }).find((g) => g.kind === "clubCup" && g.place === 1)!;
    expect(stated.chance).toBeLessThan(0.15);
  });

  it("deeper rounds are never likelier, and the region's best side is the favourite", () => {
    const lvl = flat(3, { vs1: 1 });
    const chances = [16, 8, 4, 2, 1].map((place) => seasonGoalChance({ kind: "clubCup", count: 1, place }, lvl, null, undefined, club));
    for (let i = 1; i < chances.length; i++) expect(chances[i]).toBeLessThanOrEqual(chances[i - 1]);
    expect(chances[4]).toBeGreaterThan(0.2);
  });
});

describe("B3: last season's missed classification goal", () => {
  it("is not asked again while another goal fits the aim", () => {
    const base = {
      level: flat(1),
      seasonIndex: 6,
      club: { region: "EU" as Region, partner: false, pyramid: true },
      stature: "mid" as const,
      difficulty: "normal" as const,
      grantBase: 100_000,
      budgetMult: 1,
      weekWages: 10_000,
      established: true,
    };
    const first = boardPackagesFor(base).find((p) => p.id === "expected")!.objective;
    const again = boardPackagesFor({ ...base, avoid: first }).find((p) => p.id === "expected")!.objective;
    expect(`${again.kind}:${again.count}:${again.place ?? ""}`).not.toBe(`${first.kind}:${first.count}:${first.place ?? ""}`);
    expect(Math.abs(again.chance - first.chance)).toBeLessThanOrEqual(2 * CAREER_BOARD.objectivePrefWindow + 1e-9);
  });
});

describe("P2: a top-half league finish keeps the seat", () => {
  it("a non-partner in the league's top half skips the next League Open; a partner or a bottom-half side does not", () => {
    const club = initClubSeason({ seasonIndex: 6, orgsByRegion: orgsByRegion(), strength, user: { region: "NA", takenRef: null, lastRegionRank: null }, previous: null });
    const prev = summarizeClubSeason(club);
    const partner = club.partners.NA![0];
    prev.leagueRank = { "na-org-05": 2, user: 5, "na-org-06": 9, [partner]: 1 };
    const next = initClubSeason({ seasonIndex: 7, orgsByRegion: orgsByRegion(), strength, user: { region: "NA", takenRef: null, lastRegionRank: null }, previous: prev });
    expect(next.retained?.NA).toEqual(["na-org-05", "user"]);
    expect(directLeagueSeatsOf(next, "NA")).toEqual(["na-org-05", "user"]);
    const seats = leagueSeatsFor(next, "NA", ["na-org-10", "na-org-11", "na-org-12", "na-org-13", "na-org-14", "na-org-15", "na-org-16", "na-org-17"], strength);
    expect(seats.league).toContain("user");
    expect(seats.league).toContain("na-org-05");
    expect(seats.league).toHaveLength(CAREER_CLUB.leagueSize.NA);
    expect(seats.league).not.toContain("na-org-06");
  });
});

describe("C1: the favourite pressure (match.ts)", () => {
  it("is set for Normal and Hard, none on Easy, and only bites past its gap", () => {
    expect(CAREER_CLUB.favouritePressure.easy).toBeUndefined();
    for (const d of ["normal", "hard"]) {
      const fp = CAREER_CLUB.favouritePressure[d]!;
      expect(fp.gap).toBeGreaterThan(0);
      expect(fp.max).toBeGreaterThan(0);
    }
    const fp: TournamentTeam["favouritePressure"] = CAREER_CLUB.favouritePressure.normal;
    expect(fp).toBeDefined();
  });
});
