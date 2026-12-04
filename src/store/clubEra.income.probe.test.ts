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
 *
 * rc.3 (SPEC-PYRAMID §2.4, R313 method): the pyramid's cash flow, four
 * profiles. CLUB_INCOME_PART=partners|others|all (default all).
 *   (a) partners: club 2027 season prize total within 0.95–1.10× classic 2026;
 *   (b) a non-partner Challenger club (Opens → Challenger → Cup): measured;
 *   (c) a weak non-partner (Series + Cup only, the region's last org): with its
 *       own takeover payroll, no zero cash before W25 on Normal without selling
 *       (the lowest W1–W25 balance with every transfer fee received taken out);
 *   (d) the cash curve: a partner's lowest W1–W25 balance is no lower than its
 *       classic-2026 equivalent (index out).
 * The cash rows go to `<CLUB_INCOME_OUT>.cash.txt`. (d) is read on the passive
 * manager below (no window moves, no sales), so the curve is the money's rhythm,
 * not the bot's transfers; the tuned bot's lows are printed beside it.
 *
 * CLUB_INCOME_RC2=1: every club season on the rc.2 template (no Cup, no Series,
 * no fees or share) — the reference the pyramid's increment is read against.
 * Run with the staging flags (R313): NEXT_PUBLIC_MATCHDAY_STYLES, WORLD_LIFE,
 * MATCHDAY_DECISIONS, MATCHDAY_BOXSCORE, REAL_ORG_START, BOARD, ENDLESS_VARIETY,
 * FAN_FEED, LOCKER_ROOM, MEDIA_DAYS, EVENT_FORMATS, CLUB_ERA = 1.
 */
import { writeFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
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

/** CLUB_INCOME_RC2=1: the season's template reads "rc.2" (the flow test's seam). */
const seam = vi.hoisted(() => ({ rc2: process.env.CLUB_INCOME_RC2 === "1" }));
vi.mock("@/engine/career/calendar", async (importOriginal) => {
  const m = await importOriginal<typeof import("@/engine/career/calendar")>();
  return {
    ...m,
    clubPyramidOf: (...args: Parameters<typeof m.clubPyramidOf>) => (seam.rc2 ? false : m.clubPyramidOf(...args)),
    clubPyramidFor: (...args: Parameters<typeof m.clubPyramidFor>) => (seam.rc2 ? false : m.clubPyramidFor(...args)),
  };
});

const ON = process.env.CLUB_INCOME === "1";
const SAME = process.env.CLUB_INCOME_SAME === "1";
const PART = process.env.CLUB_INCOME_PART ?? "all";
const REGIONS = (process.env.CLUB_INCOME_REGIONS ?? "EU,NA").split(",") as Region[];
const SEEDS = (process.env.CLUB_INCOME_SEEDS ?? "9100,4242,1234").split(",").map(Number);
/** The same orgs both years (all four are 2027 partners): a top and a mid side per region. */
const ORGS: Record<string, [string, string][]> = {
  EU: [["top", "karmine-corp"], ["mid", "manchester-city-esports"]],
  NA: [["top", "nrg-esports"], ["mid", "fut-esports-na"]],
};
/** (b): the region's strength rank the Challenger profile starts from (the first non-partner at or below it). */
const CHALLENGER_RANK = Number(process.env.CLUB_INCOME_CHAL_RANK ?? 8);
/**
 * (c) "without selling": a passive manager — keeps the takeover squad (no window
 * moves), declines every bid and works no sales mandate — so the curve is the
 * takeover payroll against the pyramid's money. The tuned bot is printed too.
 */
const PASSIVE = { market: "keep", bids: "decline", followsMandate: false } as const;
const flags = FEATURES as { clubEra: boolean; realOrgStart: boolean };

/** Which org: a ref, the region's last org, or the first non-partner at or below a strength rank. */
type Pick = { ref: string } | { last: true } | { nonPartnerFrom: number };

interface SeasonRun {
  name: string;
  prize: number;
  startBalance: number;
  endBalance: number;
  /** The lowest balance W1–W25 and its week. */
  minW25: number;
  /** (c)'s read: the lowest balance before W25 (W1–W24). */
  minBefore25: number;
  minWeek: number;
  /** The same, with every transfer fee received so far taken out ("without selling"). */
  minW25NoSales: number;
  /** Players sold and loan principal received W1–W25. */
  salesW25: number;
  loansW25: number;
  /** Where the user's club sat at the season's end (club seasons). */
  tier: string;
  found: boolean;
}

function pickRef(list: { ref: string }[], region: Region, pick: Pick): string | null {
  if ("ref" in pick) return list.some((o) => o.ref === pick.ref) ? pick.ref : null;
  if ("last" in pick) return list[list.length - 1]?.ref ?? null;
  const partners = CAREER_CLUB.partners2027[region] ?? [];
  const rest = list.slice(Math.max(0, pick.nonPartnerFrom - 1)).filter((o) => !partners.includes(o.ref));
  return rest[0]?.ref ?? null;
}

function seasonRun(region: Region, era: number, pick: Pick, seed: number, club: boolean, passive = false): SeasonRun {
  const before = { ...flags };
  flags.clubEra = club;
  flags.realOrgStart = true;
  try {
    const difficulty: CareerDifficulty = "normal";
    const world = computeStars(buildWorldAtCreation(seed, era), { seasonIndex: era, careerSeed: seed, difficulty });
    const list = realOrgChoicesFor(region, { careerSeed: seed, seasonIndex: era, difficulty, world });
    const ref = pickRef(list, region, pick);
    const empty: SeasonRun = { name: "-", prize: 0, startBalance: 0, endBalance: 0, minW25: 0, minBefore25: 0, minWeek: 0, minW25NoSales: 0, salesW25: 0, loansW25: 0, tier: "-", found: false };
    if (!ref) return empty;
    const choice = list.find((o) => o.ref === ref)!;
    const save = createCareerSave(
      {
        identity: { orgName: choice.name, abbrev: "ORG", managerName: "Bot", country: choice.country, region, crestId: "shield", colors: { primary: "#f97316", secondary: "#fff" }, buffType: "offense" },
        difficulty,
        rosterKey: "balanced",
        realOrgRef: choice.ref,
        startSeasonIndex: era,
      },
      seed,
    );
    const out: SeasonRun = { ...empty, name: ref, found: true, minW25: Infinity, minBefore25: Infinity, minW25NoSales: Infinity };
    let start = 0;
    const seen = new Set<string>();
    let salesIn = 0;
    playArcCareer({
      region,
      difficulty,
      policy: "tuned",
      seed,
      seasons: 1,
      startFrom: save,
      budgetMs: 1_800_000,
      ...(passive ? { policyOverride: PASSIVE } : {}),
      onDay: (s: CareerSave) => {
        if (s.clock.seasonIndex !== era) return;
        const week = Math.ceil(s.clock.day / 7);
        for (const l of s.finances.ledger) {
          if (l.seasonIndex !== era || seen.has(l.id)) continue;
          seen.add(l.id);
          if (week > 25) continue;
          if (l.kind === "transferIn") {
            salesIn += l.amount;
            out.salesW25 += 1;
          } else if (l.kind === "bankLoan" || l.kind === "loanGrant") out.loansW25 += l.amount;
        }
        if (week > 25) return;
        const b = s.finances.balance;
        if (week < 25) out.minBefore25 = Math.min(out.minBefore25, b);
        if (b < out.minW25) {
          out.minW25 = b;
          out.minWeek = week;
        }
        out.minW25NoSales = Math.min(out.minW25NoSales, b - salesIn);
      },
      onSeason: (moment, s: CareerSave) => {
        if (moment === "start") {
          start = s.stats.totalPrize;
          out.startBalance = s.finances.balance;
          return;
        }
        out.prize = s.stats.totalPrize - start;
        out.endBalance = s.finances.balance;
        const c = s.competition.club;
        if (c) {
          const r = region;
          out.tier = (c.partners[r] ?? []).includes("user")
            ? "partner"
            : (c.league[r] ?? []).includes("user")
              ? "league"
              : (c.challenger[r] ?? []).includes("user")
                ? "challenger"
                : "series";
        } else out.tier = "classic";
      },
    });
    return out;
  } finally {
    flags.clubEra = before.clubEra;
    flags.realOrgStart = before.realOrgStart;
  }
}

const k = (n: number) => `${Math.round(n / 100) / 10}k`;

describe.skipIf(!ON || PART === "others")("club era: club-season income vs classic 2026 — (a) partners, (d) the cash curve", () => {
  it("measures", () => {
    const era = CAREER_CLUB.fromSeasonIndex;
    const index = SAME ? 1 : moneyIndex(era, "prizes") / moneyIndex(era - 1, "prizes");
    const lines = [`${SAME ? "classic 2027 vs club 2027 (same rosters)" : `money index 2027/2026 (prizes): ${index.toFixed(3)}`}${seam.rc2 ? " · RC2 TEMPLATE" : ""}`];
    const cash = [`(d) partner cash curve, passive manager: lowest balance W1–W25, classic vs club (index out)${seam.rc2 ? " · RC2 TEMPLATE" : ""}`];
    const ratios: number[] = [];
    const totals = { classic: 0, club: 0 };
    let curveBelow = 0;
    for (const region of REGIONS) {
      for (const [label, ref] of ORGS[region] ?? []) {
        for (const seed of SEEDS) {
          // CLUB_INCOME_SAME=1: classic 2027 (flag off, the same rosters) in place of classic 2026 — the format alone.
          const classic = seasonRun(region, SAME ? era : era - 1, { ref }, seed, false);
          const club = seasonRun(region, era, { ref }, seed, true);
          const ratio = club.prize / index / Math.max(1, classic.prize);
          ratios.push(ratio);
          totals.classic += classic.prize;
          totals.club += club.prize;
          lines.push(
            `${region} ${label} ${ref} seed ${seed}: classic 2026 ${classic.prize} · club 2027 ${club.prize} · ratio (index out) ${ratio.toFixed(2)}`,
          );
          // (d) on the passive manager: the money's rhythm without the bot's transfers.
          const calm = seasonRun(region, SAME ? era : era - 1, { ref }, seed, false, true);
          const still = seasonRun(region, era, { ref }, seed, true, true);
          const clubMin = still.minW25 / index;
          if (clubMin < calm.minW25) curveBelow += 1;
          // The drawdown from the season's start balance (scale-free), next to the index-out level.
          const dd = (r: SeasonRun) => (r.startBalance > 0 ? (r.startBalance - r.minW25) / r.startBalance : 0);
          cash.push(
            `${region} ${label} ${ref} seed ${seed}: start ${k(calm.startBalance)} / ${k(still.startBalance / index)} · min W1–W25 classic ${k(calm.minW25)} (W${calm.minWeek}) · club ${k(clubMin)} (W${still.minWeek}) · drawdown ${(dd(calm) * 100).toFixed(0)}% / ${(dd(still) * 100).toFixed(0)}% · ${clubMin >= calm.minW25 ? "ok" : "BELOW"}` +
              ` · tuned bot: classic ${k(classic.minW25)} / club ${k(club.minW25 / index)}`,
          );
        }
      }
    }
    const mean = ratios.reduce((a, b) => a + b, 0) / ratios.length;
    lines.push(`mean ratio ${mean.toFixed(2)} over ${ratios.length}`);
    lines.push(`totals (index out): classic ${totals.classic} · club ${Math.round(totals.club / index)} · ratio ${(totals.club / index / Math.max(1, totals.classic)).toFixed(2)}`);
    cash.push(`(d) club min below classic min: ${curveBelow} of ${ratios.length}`);
    if (process.env.CLUB_INCOME_OUT) {
      writeFileSync(process.env.CLUB_INCOME_OUT, lines.join("\n"));
      writeFileSync(`${process.env.CLUB_INCOME_OUT}.cash.txt`, cash.join("\n"));
    }
    expect(ratios.length).toBeGreaterThan(0);
  }, 3_600_000);
});

describe.skipIf(!ON || PART === "partners")("club era: the pyramid's non-partners — (b) a Challenger club, (c) a weak side", () => {
  it("measures", () => {
    const era = CAREER_CLUB.fromSeasonIndex;
    const index = moneyIndex(era, "prizes") / moneyIndex(era - 1, "prizes");
    const lines = [`money index 2027/2026 (prizes): ${index.toFixed(3)} · balances raw (not index-adjusted)`];
    let weakZero = 0;
    let weakRuns = 0;
    for (const region of REGIONS) {
      const profiles: [string, Pick][] = [
        ["(b) challenger", { nonPartnerFrom: CHALLENGER_RANK }],
        ["(c) weak", { last: true }],
      ];
      for (const [label, pick] of profiles) {
        for (const seed of SEEDS) {
          const weak = label.startsWith("(c)");
          const club = seasonRun(region, era, pick, seed, true);
          // The same org in classic 2026 when it was there (the context, not a target).
          const classic = club.found ? seasonRun(region, era - 1, { ref: club.name }, seed, false) : null;
          if (weak) {
            // The target's run: the passive manager on the takeover payroll.
            const still = seasonRun(region, era, pick, seed, true, true);
            weakRuns += 1;
            if (still.minBefore25 <= 0) weakZero += 1;
            lines.push(
              `${region} (c) weak PASSIVE ${still.name} seed ${seed} [${still.tier}]: prize ${still.prize} · start ${k(still.startBalance)} · min W1–W25 ${k(still.minW25)} (W${still.minWeek}) · before W25 ${k(still.minBefore25)} · sales ${still.salesW25} · loans ${k(still.loansW25)} · end ${k(still.endBalance)}`,
            );
          }
          lines.push(
            `${region} ${label} ${club.name} seed ${seed} [${club.tier}]: prize club ${club.prize}${classic?.found ? ` · classic 2026 ${classic.prize} · ratio ${(club.prize / index / Math.max(1, classic.prize)).toFixed(2)}` : ""}` +
              ` · start ${k(club.startBalance)} · min W1–W25 ${k(club.minW25)} (W${club.minWeek}) · without sales ${k(club.minW25NoSales)} · sales ${club.salesW25} · loans ${k(club.loansW25)} · end ${k(club.endBalance)}` +
              (classic?.found ? ` · classic min W1–W25 ${k(classic.minW25)} (W${classic.minWeek}), sales ${classic.salesW25}` : ""),
          );
        }
      }
    }
    lines.push(`(c) weak side (passive) at or below zero before W25: ${weakZero} of ${weakRuns}`);
    if (process.env.CLUB_INCOME_OUT) writeFileSync(`${process.env.CLUB_INCOME_OUT}.pyramid.txt`, lines.join("\n"));
    expect(weakRuns).toBeGreaterThan(0);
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
