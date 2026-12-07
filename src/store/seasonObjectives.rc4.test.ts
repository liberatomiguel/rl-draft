/**
 * rc.4 F5 (R421–R422): the board's season objectives read the season's
 * format and the squad's level. Community: "the start of year org objectives
 * never changed, so the challenging one is still make two regionals".
 *
 * - A classic season's objectives follow the squad (rc.3: the measured
 *   record per stature outweighed the squad about 7 to 1, so a founded club
 *   was asked to play two Sunday regionals whatever it fielded).
 * - A club season names no Sunday regional: league seat and table, London,
 *   the Regional Cup and Series, the Challenger League, the Club Finale.
 */
import { describe, expect, it } from "vitest";
import { CAREER_CLUB } from "@/config/balance";
import { objectiveText } from "@/components/career/board/briefLines";
import { CAREER_EN } from "@/content/copy.career.en";
import { CAREER_PT } from "@/content/copy.career.pt";
import { boardPackagesFor, legacyFor, stretchFor, type ObjectiveInput, type PackageInput } from "@/engine/career/board";
import { clubGoalCandidatesFor, seasonGoalPlanFor } from "@/engine/career/seasonGoals";
import { teamLevelFor } from "@/engine/career/sponsorDeals";
import type { CareerDifficulty, SeasonGoalSpec } from "@/engine/career/types";
import { buildWorldAtCreation, computeStars } from "@/engine/career/worldSim";
import type { Region } from "@/engine/types";

const ratingsOf = (seasonIndex: number, seed = 9100) => {
  const world = computeStars(buildWorldAtCreation(seed, seasonIndex), { seasonIndex, careerSeed: seed, difficulty: "normal" });
  return Object.values(world.orgs).map((o) => ({ region: o.region, rating: o.rating ?? 70 + o.prestige * 6 }));
};

/** The squad's level at the region's rank `rank` (1 = the best), or above the best by `over`. */
function levelAt(orgs: ReturnType<typeof ratingsOf>, region: Region, difficulty: CareerDifficulty, at: { rank?: number; over?: number }) {
  const home = orgs.filter((o) => o.region === region).map((o) => o.rating).sort((a, b) => b - a);
  const userRating = at.over !== undefined ? home[0] + at.over : home[Math.min(home.length - 1, (at.rank ?? 1) - 1)] - 0.01;
  return teamLevelFor({ region, userRating, difficulty, orgs });
}

const keyOf = (g: Pick<SeasonGoalSpec, "kind" | "count" | "place">) => `${g.kind}:${g.count}:${g.place ?? ""}`;

function packagesFor(input: ObjectiveInput, stature: PackageInput["stature"], difficulty: CareerDifficulty, established = false) {
  return boardPackagesFor({ ...input, stature, difficulty, grantBase: 10_000, budgetMult: 1, weekWages: 1_000, ...(established ? { established: true } : {}) });
}

/** A Sunday regional named in a goal's label (the Regional Cup and the Regional Series are club competitions, not one). */
const SUNDAY_REGIONAL = /sunday|\bregionals?\b(?! (cup|series))|regional top|regionais|regional de domingo/i;

describe("a classic season's objectives follow the squad (R421)", () => {
  for (const region of ["NA", "EU", "SAM"] as Region[]) {
    for (const difficulty of ["normal", "hard"] as CareerDifficulty[]) {
      it(`${region} ${difficulty}: a founded club near the bottom and one at the top are asked different things`, () => {
        const orgs = ratingsOf(2);
        const cal = { stature: "owners" as const, difficulty, first: false };
        const weak = packagesFor({ level: levelAt(orgs, region, difficulty, { rank: 20 }), seasonIndex: 2, cal }, "owners", difficulty);
        const strong = packagesFor({ level: levelAt(orgs, region, difficulty, { over: 2 }), seasonIndex: 2, cal }, "owners", difficulty);
        for (const id of ["expected", "ambitious"] as const) {
          const w = weak.find((p) => p.id === id)!.objective;
          const s = strong.find((p) => p.id === id)!.objective;
          expect(keyOf(s)).not.toBe(keyOf(w));
        }
        // The strong side's ambitious objective is no longer about playing Sunday regionals.
        expect(strong.find((p) => p.id === "ambitious")!.objective.kind).not.toBe("regionalReach");
      });
    }
  }

  it("an established org's board moves with its squad too", () => {
    const orgs = ratingsOf(3);
    const cal = { stature: "mid" as const, difficulty: "normal" as const, first: false };
    const low = packagesFor({ level: levelAt(orgs, "EU", "normal", { rank: 14 }), seasonIndex: 3, cal }, "mid", "normal", true);
    const high = packagesFor({ level: levelAt(orgs, "EU", "normal", { rank: 2 }), seasonIndex: 3, cal }, "mid", "normal", true);
    expect(keyOf(high.find((p) => p.id === "expected")!.objective)).not.toBe(keyOf(low.find((p) => p.id === "expected")!.objective));
  });
});

describe("a club season names no Sunday regional (R422)", () => {
  const S = CAREER_CLUB.fromSeasonIndex;
  for (const region of ["NA", "EU", "SAM"] as Region[]) {
    it(`${region}: every objective, stretch and legacy the board can state reads the club calendar`, () => {
      const orgs = ratingsOf(S);
      for (const pyramid of [false, true]) {
        for (const partner of [true, false]) {
          const club = { region, partner, ...(pyramid ? { pyramid: true as const } : {}) };
          // Every goal on the menu, labelled.
          for (const c of clubGoalCandidatesFor(club)) {
            for (const C of [CAREER_EN, CAREER_PT]) expect(objectiveText(C, { ...c, club: true })).not.toMatch(SUNDAY_REGIONAL);
          }
          for (const at of [{ rank: 20 }, { rank: 8 }, { rank: 2 }, { over: 3 }]) {
            for (const stature of ["owners", "underdog", "mid", "contender", "elite"] as const) {
              const input: ObjectiveInput = { level: levelAt(orgs, region, "normal", at), seasonIndex: S, club, cal: { stature, difficulty: "normal", first: false } };
              const offers = packagesFor(input, stature, "normal", stature !== "owners");
              const specs: SeasonGoalSpec[] = offers.map((o) => o.objective);
              const stretch = stretchFor(offers[1].objective, input);
              if (stretch) specs.push(stretch);
              const legacy = legacyFor({ worlds: true, majors: 1 }, input);
              if (legacy) specs.push(legacy.objective);
              const plan = seasonGoalPlanFor({ level: input.level, seasonIndex: S, rep: 40, hasHistory: true, lastTargetMet: null, runwayWeeks: null, loanOwed: false, club });
              specs.push(plan.target, plan.stretch);
              for (const g of specs) {
                expect(g.club).toBeTruthy();
                expect(objectiveText(CAREER_EN, g)).not.toMatch(SUNDAY_REGIONAL);
                expect(objectiveText(CAREER_EN, g)).not.toBe("");
              }
            }
          }
        }
      }
    });
  }

  it("the club season's objectives move with the squad's level", () => {
    const orgs = ratingsOf(S);
    const club = { region: "EU" as Region, partner: true };
    const at = (rank: number) =>
      packagesFor({ level: levelAt(orgs, "EU", "normal", { rank }), seasonIndex: S, club, cal: { stature: "mid", difficulty: "normal", first: false } }, "mid", "normal", true);
    expect(keyOf(at(2).find((p) => p.id === "expected")!.objective)).not.toBe(keyOf(at(12).find((p) => p.id === "expected")!.objective));
  });
});
