/**
 * Club era (SPEC §2, opt-in: CLUB_INCOME=1): a club season's prize income
 * against a classic 2026 season's, for top and mid orgs (takeovers). The
 * calibration target: within ±20 % (CAREER_CLUB.prizes.realToGame).
 *
 *   CLUB_INCOME=1 CLUB_INCOME_OUT=<file> node ../../../node_modules/vitest/vitest.mjs run src/store/clubEra.income.probe.test.ts
 *
 * Prints, per org: the season's prize total (stats.totalPrize, start → end)
 * classic 2026 (era 5, flag off) and club 2027 (era 6, flag on), and the
 * ratio with 2027's money index taken out (moneyIndex(6) / moneyIndex(5)).
 */
import { writeFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CAREER_CLUB, FEATURES } from "@/config/balance";
import { moneyIndex, prizeFor, prizeShapeOf } from "@/engine/career/economy";
import { officialEventDefsForWeek } from "@/engine/career/calendar";
import { clubEventPrize, clubLeaderboardPrize, clubTablePrize } from "@/engine/career/clubEra";
import type { Placement } from "@/engine/types";
import { realOrgChoicesFor } from "@/engine/career/orgProfile";
import type { CareerDifficulty, CareerSave } from "@/engine/career/types";
import type { Region } from "@/engine/types";
import { buildWorldAtCreation, computeStars } from "@/engine/career/worldSim";
import { playArcCareer } from "./careerArcBot";
import { createCareerSave } from "./careerFlow";

const ON = process.env.CLUB_INCOME === "1";
const SAME = process.env.CLUB_INCOME_SAME === "1";
const REGIONS = (process.env.CLUB_INCOME_REGIONS ?? "EU,NA").split(",") as Region[];
const SEEDS = [9100, 4242, 1234];
/** The same orgs both years (all four are 2027 partners): a top and a mid side per region. */
const ORGS: Record<string, [string, string][]> = {
  EU: [["top", "karmine-corp"], ["mid", "manchester-city-esports"]],
  NA: [["top", "nrg-esports"], ["mid", "fut-esports-na"]],
};
const flags = FEATURES as { clubEra: boolean; realOrgStart: boolean };

function seasonPrize(region: Region, era: number, ref: string, seed: number, club: boolean): { name: string; prize: number } {
  const before = { ...flags };
  flags.clubEra = club;
  flags.realOrgStart = true;
  try {
    const difficulty: CareerDifficulty = "normal";
    const world = computeStars(buildWorldAtCreation(seed, era), { seasonIndex: era, careerSeed: seed, difficulty });
    const list = realOrgChoicesFor(region, { careerSeed: seed, seasonIndex: era, difficulty, world });
    const pick = list.find((o) => o.ref === ref)!;
    const save = createCareerSave(
      {
        identity: { orgName: pick.name, abbrev: "ORG", managerName: "Bot", country: pick.country, region, crestId: "shield", colors: { primary: "#f97316", secondary: "#fff" }, buffType: "offense" },
        difficulty,
        rosterKey: "balanced",
        realOrgRef: pick.ref,
        startSeasonIndex: era,
      },
      seed,
    );
    let start = 0;
    let end = 0;
    playArcCareer({
      region,
      difficulty,
      policy: "tuned",
      seed,
      seasons: 1,
      startFrom: save,
      budgetMs: 1_800_000,
      onSeason: (moment, s: CareerSave) => {
        if (moment === "start") start = s.stats.totalPrize;
        else end = s.stats.totalPrize;
      },
    });
    return { name: pick.ref, prize: end - start };
  } finally {
    flags.clubEra = before.clubEra;
    flags.realOrgStart = before.realOrgStart;
  }
}

describe.skipIf(!ON)("club era: club-season income vs classic 2026", () => {
  it("measures", () => {
    const era = CAREER_CLUB.fromSeasonIndex;
    const index = SAME ? 1 : moneyIndex(era, "prizes") / moneyIndex(era - 1, "prizes");
    const lines = [SAME ? "classic 2027 vs club 2027 (same rosters)" : `money index 2027/2026 (prizes): ${index.toFixed(3)}`];
    const ratios: number[] = [];
    const totals = { classic: 0, club: 0 };
    for (const region of REGIONS) {
      for (const [label, ref] of ORGS[region] ?? []) {
        for (const seed of SEEDS) {
          // CLUB_INCOME_SAME=1: classic 2027 (flag off, the same rosters) in place of classic 2026 — the format alone.
          const classic = seasonPrize(region, SAME ? era : era - 1, ref, seed, false);
          const club = seasonPrize(region, era, ref, seed, true);
          const ratio = club.prize / index / Math.max(1, classic.prize);
          ratios.push(ratio);
          totals.classic += classic.prize;
          totals.club += club.prize;
          lines.push(
            `${region} ${label} ${ref} seed ${seed}: classic 2026 ${classic.prize} · club 2027 ${club.prize} · ratio (index out) ${ratio.toFixed(2)}`,
          );
        }
      }
    }
    const mean = ratios.reduce((a, b) => a + b, 0) / ratios.length;
    lines.push(`mean ratio ${mean.toFixed(2)} over ${ratios.length}`);
    lines.push(`totals (index out): classic ${totals.classic} · club ${Math.round(totals.club / index)} · ratio ${(totals.club / index / Math.max(1, totals.classic)).toFixed(2)}`);
    if (process.env.CLUB_INCOME_OUT) writeFileSync(process.env.CLUB_INCOME_OUT, lines.join("\n"));
    expect(ratios.length).toBeGreaterThan(0);
  }, 3_600_000);
});

/**
 * The deterministic read: one placement profile per tier of org, priced by
 * the payout tables (2026 classic events vs 2027 club events + the league
 * table + the Club Points leaderboard), money index taken out.
 */
describe.skipIf(!ON)("club era: income by placement profile", () => {
  it("prices a top and a mid season both ways", () => {
    const era = CAREER_CLUB.fromSeasonIndex;
    const index = moneyIndex(era, "prizes") / moneyIndex(era - 1, "prizes");
    const d: CareerDifficulty = "normal";
    const defs = Array.from({ length: 32 }, (_, i) => officialEventDefsForWeek(era - 1, i + 1)).flat();
    const regionals = defs.filter((x) => x.tier === "regional" && x.region === "EU");
    const majors = defs.filter((x) => x.tier === "major");
    const worlds = defs.find((x) => x.tier === "worlds")!;
    const classic = (reg: Placement, nMajors: number, maj: Placement, w: Placement | null) =>
      regionals.reduce((n, x) => n + prizeFor("regional", reg, prizeShapeOf(x), d, era - 1), 0) +
      majors.slice(0, nMajors).reduce((n, x) => n + prizeFor("major", maj, prizeShapeOf(x), d, era - 1), 0) +
      (w ? prizeFor("worlds", w, prizeShapeOf(worlds), d, era - 1) : 0);
    const club = (london: Placement, rank: number, finale: Placement | null, board: number) =>
      (clubEventPrize({ kind: "london" }, london, era, d) +
        clubTablePrize("league", "EU", rank, era, d) +
        (finale ? clubEventPrize({ kind: "finale" }, finale, era, d) : 0) +
        clubLeaderboardPrize(board, era, d)) /
      index;
    const rows = [
      { label: "champion", classic: classic("champion", 3, "champion", "champion"), club: club("champion", 1, "champion", 1) },
      { label: "contender", classic: classic("runner_up", 3, "third", "fourth"), club: club("runner_up", 1, "third", 2) },
      { label: "top", classic: classic("third", 3, "top6", "top6"), club: club("fourth", 2, "top6", 4) },
      { label: "upper-mid", classic: classic("top6", 2, "top8", "swiss_exit"), club: club("top8", 4, "top8", 8) },
      { label: "mid", classic: classic("top8", 1, "swiss_exit", null), club: club("top12", 6, null, 12) },
    ];
    const lines = rows.map((r) => `${r.label}: classic 2026 ${r.classic} · club 2027 ${Math.round(r.club)} · ratio ${(r.club / r.classic).toFixed(2)}`);
    lines.unshift(`realToGame ${CAREER_CLUB.prizes.realToGame}`);
    // The parts, per placement: where a club season's money comes from.
    for (const pl of ["champion", "runner_up", "third", "fourth", "top6", "top8"] as Placement[]) {
      lines.push(
        `${pl}: london ${clubEventPrize({ kind: "london" }, pl, era, d)} · finale ${clubEventPrize({ kind: "finale" }, pl, era, d)} · classic major ${prizeFor("major", pl, prizeShapeOf(majors[0]), d, era - 1)} · worlds ${prizeFor("worlds", pl, prizeShapeOf(worlds), d, era - 1)} · regional ${prizeFor("regional", pl, prizeShapeOf(regionals[0]), d, era - 1)}`,
      );
    }
    for (const r of [1, 2, 4, 8, 12]) lines.push(`league rank ${r}: ${clubTablePrize("league", "EU", r, era, d)} · board rank ${r}: ${clubLeaderboardPrize(r, era, d)}`);
    lines.push(`regionals ${regionals.length} · majors ${majors.length}`);
    if (process.env.CLUB_INCOME_OUT) writeFileSync(`${process.env.CLUB_INCOME_OUT}.profile.txt`, lines.join("\n"));
    expect(rows.length).toBeGreaterThan(0);
  });
});
