/**
 * rc4 F6 (R427-R431): nobody plays past 29 in any start or era, and a coach leaves at 35 at the latest.
 * Miguel (07/12): "nenhum jogador de Rocket League hoje tem 30 anos, e no modo carreira eles nao estao aposentando".
 */
import { describe, expect, it } from "vitest";
import { CAREER_AGE, CAREER_ERA, CAREER_SEASONS, CAREER_WORLD_LIFE } from "@/config/balance";
import { playerViewById, retirementChanceFor } from "./development";
import { LAST_START_ERA, retirementTableOf } from "./era";
import { coachAgeOnFirstSight, coachRetireChance } from "./worldLife";
import type { CareerPlayerView, WorldState } from "./types";
import { agePassAndIntake, buildWorldAtCreation, buildWorldAtTakeover } from "./worldSim";

const SEED = 4242;

function activeViews(world: WorldState, seasonIndex: number): CareerPlayerView[] {
  const ctx = { careerSeed: SEED, seasonIndex, world };
  const ids = [
    ...Object.values(world.orgs).flatMap((o) => [...o.playerIds, ...(o.reserveIds ?? [])]),
    ...world.freeAgentIds,
  ];
  return ids.map((id) => playerViewById(id, ctx)).filter((v): v is CareerPlayerView => v !== null);
}

describe("rc4 F6: ages and retirement", () => {
  it("no retirement table lets a season at 30 be played, in any world", () => {
    for (const eraStart of [undefined, 0, 1, 3, LAST_START_ERA]) {
      const T = retirementTableOf({ eraStart });
      expect(T.retireMaxAge, `era ${eraStart}`).toBeLessThanOrEqual(29);
      const p = { peakAge: 22, overall: 80, starOverall: 99 };
      expect(retirementChanceFor({ ...p, age: 29, nextAge: 30 }, T)).toBe(1);
      expect(retirementChanceFor({ ...p, age: 33, nextAge: 34 }, T)).toBe(1); // a legacy save's old player leaves at once
      expect(retirementChanceFor({ ...p, age: 23, nextAge: 24 }, T)).toBe(0);
    }
    expect(CAREER_ERA.longCareers.retireMinAge).toBeGreaterThanOrEqual(CAREER_AGE.retireMinAge);
  });

  it("a world has nobody over 29 at the end of any season, at every start era (takeover and founded worlds)", () => {
    for (const start of [0, 2, LAST_START_ERA]) {
      let world = start === 0 ? buildWorldAtCreation(SEED, 0) : buildWorldAtTakeover(SEED, start);
      for (let k = 0; k < 8; k++) {
        const s = start + k;
        // A season at 30 is never played: at its end nobody active is past 29 (the real history of the
        // dataset's own seasons is the only exception, as in DEV-02's test).
        if (s >= CAREER_SEASONS.length) {
          const old = activeViews(world, s).filter((v) => v.age > CAREER_AGE.retireMaxAge);
          expect(old.map((v) => `${v.name} ${v.age}`), `era ${start} season ${s}`).toEqual([]);
        }
        world = agePassAndIntake(world, s + 1, SEED, [], s + 1 >= CAREER_SEASONS.length, []).world;
      }
    }
  }, 120_000);

  it("the last era's window opens at 26 and every roll is below the certain end", () => {
    const T = CAREER_ERA.longCareers;
    for (let age = T.retireMinAge; age < T.retireMaxAge; age++) expect(T.retirementByAge[age]).toBeGreaterThan(0);
    for (let age = T.retireMinAge; age < T.retireMaxAge; age++) expect(T.retirementByAge[age]).toBeLessThan(1);
    expect(T.retirementByAge[T.retireMaxAge]).toBe(1);
  });
});

describe("rc4 F6: coaches", () => {
  const C = CAREER_WORLD_LIFE.coaches;
  it("every coach has retired by 35, and an ex-pro arrives after his playing career (27-30)", () => {
    expect(coachRetireChance(35)).toBe(1);
    expect(coachRetireChance(27)).toBe(0);
    expect(Math.min(...C.exProAge)).toBeGreaterThanOrEqual(CAREER_AGE.retireMinAge);
    expect(Math.max(...C.exProAge)).toBeGreaterThan(CAREER_AGE.retireMaxAge - 3);
    expect(Math.max(...C.exProAge)).toBeLessThanOrEqual(CAREER_AGE.retireMaxAge + 1);
    for (let i = 0; i < 300; i++) {
      const age = coachAgeOnFirstSight(`coach-${i}`, true, SEED);
      expect(age).toBeGreaterThanOrEqual(C.exProAge[0]);
      expect(age).toBeLessThanOrEqual(C.exProAge[1]);
      expect(coachAgeOnFirstSight(`coach-${i}`, false, SEED)).toBeLessThanOrEqual(C.ageRange[1]);
    }
  });

  it("the longest possible post is bounded: from the youngest first sight to the certain exit", () => {
    const youngest = Math.min(C.ageRange[0], C.exProAge[0]);
    const exit = Math.max(...Object.keys(C.retireByAge).map(Number));
    expect(exit - youngest).toBeLessThanOrEqual(11);
    expect(Math.max(...C.exProAge) <= exit).toBe(true);
    // An ex-pro (27-30 at first sight) is out within eight seasons.
    expect(exit - C.exProAge[0]).toBeLessThanOrEqual(8);
  });
});
