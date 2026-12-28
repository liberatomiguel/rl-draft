import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { orgById } from "@/data";
import { takeoverStartEraFor } from "@/engine/career/era";
import { realOrgChoicesFor, takeoverStartsOf } from "@/engine/career/orgProfile";
import { buildWorldAtTakeover, computeStars } from "@/engine/career/worldSim";
import type { Region } from "@/engine/types";
import { careerTakeoverHref, linkedOrgOf } from "./careerEntry";
import { dbSeason, dbTeam } from "./database";
import { LANDING_SHOWCASE, LANDING_STARTS, TAKEOVER_ORGS, TAKEOVER_ORG_COUNT, TAKEOVER_SEASON_SLUG, isTakeoverOrg } from "./takeoverOrgs";

// The pick's region tabs (TakeoverPick), in its order.
const REGIONS: Region[] = ["EU", "NA", "SAM", "MENA", "OCE", "APAC", "SSA"];

describe("the takeover pool the content pages name (#313)", () => {
  const era = takeoverStartEraFor("");
  const pool = (seed: number) => {
    const world = computeStars(buildWorldAtTakeover(seed, era), { seasonIndex: era, careerSeed: seed, difficulty: "normal" });
    return Object.fromEntries(
      REGIONS.map((r) => [r, realOrgChoicesFor(r, { careerSeed: seed, seasonIndex: era, difficulty: "normal", world })]),
    );
  };

  it("matches the engine's pick, region by region (copy the printed list when it fails)", () => {
    const engine = pool(1);
    const refs = Object.fromEntries(REGIONS.map((r) => [r, engine[r].map((c) => c.ref)]));
    expect(refs, `TAKEOVER_ORGS should be:\n${JSON.stringify(refs)}`).toEqual(TAKEOVER_ORGS);
    expect(TAKEOVER_ORG_COUNT).toBe(REGIONS.reduce((n, r) => n + refs[r].length, 0));
  }, 60_000);

  it("does not depend on the save's seed", () => {
    const a = pool(1);
    const b = pool(424_242);
    for (const r of REGIONS) expect(b[r].map((c) => c.ref), r).toEqual(a[r].map((c) => c.ref));
  }, 60_000);

  it("the landing's cards are real takeovers, with the stature the pick shows", () => {
    const engine = pool(1);
    for (const s of LANDING_SHOWCASE) {
      expect(isTakeoverOrg(s.id), s.id).toBe(true);
      const choice = engine[s.region].find((c) => c.ref === s.id);
      expect(choice?.stature, s.id).toBe(s.stature);
      expect(orgById.get(s.id), s.id).toBeDefined();
    }
    expect(new Set(LANDING_SHOWCASE.map((s) => s.id)).size).toBe(LANDING_SHOWCASE.length);
  }, 60_000);

  it("the landing's three starts are the pick's own suggestions for their region (R481)", () => {
    const engine = pool(1);
    for (const s of LANDING_STARTS) {
      expect(takeoverStartsOf(engine[s.region]).find((x) => x.start === s.start)?.org.ref, s.id).toBe(s.id);
    }
    expect(new Set(LANDING_STARTS.map((s) => s.region)).size).toBe(LANDING_STARTS.length);
    for (const r of REGIONS) {
      const refs = takeoverStartsOf(engine[r]).map((x) => x.org.ref);
      expect(new Set(refs).size, r).toBe(refs.length);
      expect(refs.length, r).toBeGreaterThanOrEqual(engine[r].length >= 10 ? 3 : 2);
    }
  }, 60_000);

  it("every pool org has a team page; the landing's cards are on the takeover season's page", () => {
    const season = dbSeason(TAKEOVER_SEASON_SLUG);
    expect(season?.label).toContain("2027");
    for (const id of Object.values(TAKEOVER_ORGS).flat()) expect(dbTeam(id), id).toBeDefined();
    // A few pool orgs return from earlier seasons; the cards say "as they stand in RLCS 2027".
    const inSeason = new Set(season?.lineups.map((l) => l.team.id));
    for (const s of LANDING_SHOWCASE) expect(inSeason.has(s.id), s.id).toBe(true);
  });

  it("llms.txt states the pool's size", () => {
    expect(readFileSync(join(process.cwd(), "public", "llms.txt"), "utf8")).toContain(`take over one of ${TAKEOVER_ORG_COUNT} real RLCS 2027`);
  });

  it("every pool org has a link the takeover pick reads back", () => {
    for (const id of Object.values(TAKEOVER_ORGS).flat()) {
      expect(linkedOrgOf(new URL(careerTakeoverHref(id), "https://rocketdraft.app").search), id).toBe(id);
    }
  });
});
