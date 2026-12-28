/**
 * Club era rc.3 (docs/club-era/SPEC-PYRAMID.md §1–§2): the regional
 * pyramid's pure rules — the money identity (fees + end prizes = the table's
 * prizes), the Cup's field and draw, the Series' eligibility, fields and
 * Finals, the template (one user event a day at most), names and ids.
 */
import { describe, expect, it } from "vitest";
import { CAREER_CLUB } from "@/config/balance";
import { createRng } from "@/lib/rng";
import type { Region } from "../types";
import {
  clubCupRoundsOf,
  clubCupSizeOf,
  clubCupTeamsLeftOf,
  clubCupWeekOf,
  clubEventIdFor,
  clubEventNameFor,
  clubLeagueRoundsFor,
  clubLeagueWeekOf,
  clubRefOfEventId,
  clubRefOfEventName,
  clubSeriesStopCount,
  eventEndDayFor,
  officialEventDefsForWeek,
} from "./calendar";
import {
  clubFeeUnit,
  clubMatchFee,
  clubShareInstallment,
  clubShareWeeks,
  clubTableEndPrize,
  clubTablePool,
  clubTablePrize,
} from "./clubEra";
import {
  cupEntrantsFor,
  cupFirstDraw,
  emptySeries,
  openingKnockoutFor,
  seriesEligible,
  seriesFieldFor,
  seriesFinalsRefsFor,
  seriesFoldStop,
  seriesOpensSeedsFor,
  seriesUserIn,
  withClubOpening,
} from "./clubPyramid";
import { isLocalRef } from "./localScene";
import type { CareerDifficulty, ClubEventRef, ClubSeasonState, CompactEventResult } from "./types";

const P = CAREER_CLUB.pyramid;
const REGIONS = Object.keys(CAREER_CLUB.leagueSize) as Region[];
const DIFFS: CareerDifficulty[] = ["easy", "normal", "hard"];
const ERA = CAREER_CLUB.fromSeasonIndex;

/** A bare pyramid club season: only the fields the rules read. */
function clubOf(patch: Partial<ClubSeasonState> = {}): ClubSeasonState {
  return {
    seasonIndex: ERA,
    partners: {},
    replaced: {},
    promoted: {},
    opens: {},
    kickoffChampions: {},
    londonSlots: null,
    londonPlacements: null,
    londonWinnerRegion: null,
    league: {},
    challenger: {},
    tables: {},
    challengerChampions: {},
    finaleRefs: null,
    finalePlacements: null,
    settled: [],
    leaderboardPaid: false,
    previous: null,
    pyramid: true,
    cup: {},
    series: {},
    seriesUser: { withdrawn: [], accepted: [] },
    ...patch,
  } as ClubSeasonState;
}

/** org-01 … org-NN, org-01 the strongest. */
const orgs = (n: number) => Array.from({ length: n }, (_, i) => `org-${String(i + 1).padStart(2, "0")}`);
const strength = (ref: string) => (ref === "user" ? 50 : 100 - Number(ref.slice(4)));

describe("rc.3 §2.4: the money identity", () => {
  it("fees + end prizes over a whole table = today's table prizes, every region, kind, difficulty and two seasons", () => {
    const F = P.fees;
    for (const s of [ERA, ERA + 1]) {
      for (const d of DIFFS) {
        for (const region of REGIONS) {
          for (const kind of ["league", "chal"] as const) {
            const n = CAREER_CLUB.leagueSize[region];
            const pool = clubTablePool(kind, region, s, d);
            let today = 0;
            for (let rank = 1; rank <= n; rank++) today += clubTablePrize(kind, region, rank, s, d);
            expect(pool).toBe(today);
            // A single round robin: n(n−1)/2 series, each paying one win and one loss.
            const series = (n * (n - 1)) / 2;
            const fees = series * (clubMatchFee(kind, region, true, s, d) + clubMatchFee(kind, region, false, s, d));
            let ends = 0;
            for (let rank = 1; rank <= n; rank++) ends += clubTableEndPrize(kind, region, rank, s, d);
            expect(fees + ends).toBe(today);
            // A win pays twice a loss; fees are about feeShare of the pool (the unit is rounded).
            expect(clubMatchFee(kind, region, true, s, d)).toBe(2 * clubMatchFee(kind, region, false, s, d));
            expect(clubFeeUnit(kind, region, s, d) * (F.winUnits + F.lossUnits) * series).toBe(fees);
            expect(Math.abs(fees / pool - F.feeShare)).toBeLessThan(0.05);
            // The end prizes keep the table's order (the top earns the most).
            for (let rank = 2; rank <= n; rank++) {
              expect(clubTableEndPrize(kind, region, rank, s, d)).toBeLessThanOrEqual(clubTableEndPrize(kind, region, rank - 1, s, d));
              expect(clubTableEndPrize(kind, region, rank, s, d)).toBeGreaterThanOrEqual(0);
            }
          }
        }
      }
    }
  });

  it("the partner share: eight installments from W1, every four weeks", () => {
    expect(clubShareWeeks()).toEqual([1, 5, 9, 13, 17, 21, 25, 29]);
    expect(clubShareInstallment(ERA, "normal")).toBeGreaterThan(0);
  });
});

describe("rc.3 §2.2: the Regional Cup", () => {
  it("the field: partners first, last season's league and Challenger by rank, then strength, then the circuit seats", () => {
    const region: Region = "NA";
    const candidates = [...orgs(40), "user"];
    const club = clubOf({
      partners: { NA: ["org-05", "org-01"] },
      previous: {
        seasonIndex: ERA - 1,
        partners: {},
        clubPoints: {},
        kickoffChampions: {},
        challengerChampions: {},
        finalePlacements: {},
        leagueRank: { "org-30": 1, "org-20": 2, "org-01": 3, "gone-org": 4 },
        challengerRank: { "org-35": 1 },
      },
    });
    const circuit = ["org-39", "org-38", "user"];
    const entrants = cupEntrantsFor(club, { region, seasonIndex: ERA, candidates, strength, circuit });
    expect(entrants).toHaveLength(clubCupSizeOf(region));
    expect(new Set(entrants).size).toBe(entrants.length);
    // Partners by strength, then last season's league (partners and gone orgs skipped), then the Challenger.
    expect(entrants.slice(0, 5)).toEqual(["org-01", "org-05", "org-30", "org-20", "org-35"]);
    // The circuit leaders take the last seats.
    const seats = P.cup.circuitSeats[region];
    expect(entrants.slice(clubCupSizeOf(region) - seats, clubCupSizeOf(region) - seats + 3)).toEqual(circuit);
    expect(entrants).not.toContain("gone-org");
  });

  it("a short region fills with local sides", () => {
    const entrants = cupEntrantsFor(clubOf(), { region: "SSA", seasonIndex: ERA, candidates: orgs(5), strength, circuit: [] });
    expect(entrants).toHaveLength(clubCupSizeOf("SSA"));
    expect(entrants.filter(isLocalRef)).toHaveLength(clubCupSizeOf("SSA") - 5);
  });

  it("round 1: the top half of the entry order meets the bottom half", () => {
    const entrants = orgs(32);
    const slots = cupFirstDraw(entrants, createRng(7));
    expect(slots).toHaveLength(32);
    expect(new Set(slots).size).toBe(32);
    for (let i = 0; i < 32; i += 2) {
      expect(entrants.indexOf(slots[i])).toBe(i / 2);
      expect(entrants.indexOf(slots[i + 1])).toBeGreaterThanOrEqual(16);
    }
  });

  it("rounds, teams left and weeks: 32 → 5 rounds (final W28), 16 → 4", () => {
    expect(clubCupRoundsOf("EU")).toBe(5);
    expect(clubCupRoundsOf("SAM")).toBe(4);
    expect([1, 2, 3, 4, 5].map((r) => clubCupTeamsLeftOf("NA", r))).toEqual([32, 16, 8, 4, 2]);
    expect(clubCupWeekOf("NA", 5)).toBe(28);
    expect(clubCupWeekOf("OCE", 4)).toBe(28);
  });
});

describe("rc.3 §2.3: the Regional Series", () => {
  const busy = P.series.leagueBusy;
  const club = clubOf({
    partners: { EU: ["org-01"] },
    league: { EU: ["org-02"] },
    challenger: { EU: ["org-03"] },
  });

  it("eligibility: never a partner; a League or Challenger club only outside its season (W15–25)", () => {
    expect(seriesEligible(club, "EU", "org-01", 2)).toBe(false);
    expect(seriesEligible(club, "EU", "org-02", busy[0])).toBe(false);
    expect(seriesEligible(club, "EU", "org-03", busy[1])).toBe(false);
    expect(seriesEligible(club, "EU", "org-02", busy[1] + 2)).toBe(true);
    expect(seriesEligible(club, "EU", "org-04", busy[0])).toBe(true);
  });

  it("the user is in by default and may withdraw; a partner too, at the partner stops only (R442)", () => {
    expect(seriesUserIn(club, "EU", 1, 2)).toBe(true);
    expect(seriesUserIn({ ...club, seriesUser: { withdrawn: [1], accepted: [] } }, "EU", 1, 2)).toBe(false);
    const partner = { ...club, partners: { EU: ["org-01", "user"] } };
    expect(seriesUserIn(partner, "EU", 1, 2)).toBe(true);
    expect(seriesUserIn({ ...partner, seriesUser: { withdrawn: [1], accepted: [] } }, "EU", 1, 2)).toBe(false);
    // Stop 5 (W10) is not a partner stop: a partner is never in it.
    expect(seriesUserIn(partner, "EU", 5, 10)).toBe(false);
    // An rc.3–rc.10 save's `accepted` list no longer decides anything.
    expect(seriesUserIn({ ...partner, seriesUser: { withdrawn: [], accepted: [5] } }, "EU", 5, 10)).toBe(false);
  });

  it("a stop's field: 16, the user when in, no partner outside the partner stops, no busy league side", () => {
    const candidates = [...orgs(30), "user"];
    for (let stop = 1; stop <= clubSeriesStopCount(); stop++) {
      const week = P.series.stopWeeks[stop - 1];
      const field = seriesFieldFor(club, { region: "EU", seasonIndex: ERA, stop, week, candidates, strength, careerSeed: 9100, userIn: true });
      expect(field).toHaveLength(P.series.fieldSize);
      expect(new Set(field).size).toBe(field.length);
      expect(field).toContain("user");
      if (!P.series.partnerStops.includes(stop)) expect(field).not.toContain("org-01");
      if (week >= busy[0] && week <= busy[1]) {
        expect(field).not.toContain("org-02");
        expect(field).not.toContain("org-03");
      }
    }
  });

  it("points: partners and local sides earn none; the Finals take the top 8 in the hybrid bracket's slot order", () => {
    const rows = [
      { ref: "org-01", placement: "champion" },
      { ref: "org-04", placement: "runner_up" },
      { ref: "local:EU:1", placement: "third" },
      { ref: "org-05", placement: "swiss_exit" },
    ] as unknown as CompactEventResult["rows"];
    const result = { rows } as CompactEventResult;
    const folded = seriesFoldStop(emptySeries(), 1, ["org-01"], result, "org-01");
    expect(folded.points["org-01"]).toBeUndefined();
    expect(Object.keys(folded.points).some(isLocalRef)).toBe(false);
    expect(folded.points["org-04"]).toBe(P.series.points.runner_up);
    expect(folded.points["org-05"]).toBe(P.series.points.swiss_exit);
    expect(folded.winners["1"]).toBe("org-01");

    const points: Record<string, number> = {};
    orgs(10).forEach((ref, i) => (points[ref] = 100 - i * 5));
    const ranked = clubOf({ series: { EU: { ...emptySeries(), points } }, partners: { EU: ["org-01"] } });
    const finals = seriesFinalsRefsFor(ranked, { region: "EU", seasonIndex: ERA, candidates: orgs(30), strength });
    // org-01 is a partner: seeds 1–8 are org-02 … org-09.
    const s = orgs(9).slice(1);
    expect(finals).toEqual([s[0], s[3], s[1], s[2], s[4], s[7], s[5], s[6]]);
    // The W12 cut: the points top 4 without a seat (partners, the Kick-Off champion, the promoted side skipped).
    const cut = seriesOpensSeedsFor({ ...ranked, kickoffChampions: { EU: "org-02" } }, "EU", strength);
    expect(cut).toEqual(["org-03", "org-04", "org-05", "org-06"]);
  });
});

describe("rc.3 §2.1: the template", () => {
  it("every league ends in W25; the 8-team rounds follow league8Weeks", () => {
    for (const region of REGIONS) {
      expect(clubLeagueWeekOf(clubLeagueRoundsFor(region), region, true)).toBe(25);
    }
    expect(Array.from({ length: 7 }, (_, i) => clubLeagueWeekOf(i + 1, "SAM", true))).toEqual([...P.league8Weeks]);
  });

  it("the user is never booked into two events on one day: no two user-possible club events share a day", () => {
    for (const region of REGIONS) {
      // Every event a club of this region could play: its region's (or region-less) club events.
      const defs = Array.from({ length: 32 }, (_, i) => officialEventDefsForWeek(ERA, i + 1, "club", true))
        .flat()
        .filter((d) => d.club && (!d.region || d.region === region));
      const byDay = new Map<number, Set<string>>();
      for (const d of defs) {
        // League and Challenger rounds are one slot (a club holds one seat); an Open's phases and groups are one event.
        const slot = d.club!.kind === "chal" ? "league" : d.club!.kind;
        for (let day = d.day; day <= eventEndDayFor(d); day++) {
          const set = byDay.get(day) ?? new Set<string>();
          set.add(slot);
          byDay.set(day, set);
        }
      }
      const clashes = [...byDay].filter(([, kinds]) => kinds.size > 1).map(([day, kinds]) => `${region} day ${day}: ${[...kinds].join("+")}`);
      expect(clashes).toEqual([]);
    }
  });

  it("names and ids round-trip (Cup rounds by teams left, Series stops, the Finals)", () => {
    const refs: ClubEventRef[] = [
      ...[1, 2, 3, 4, 5].map((round) => ({ kind: "cup", region: "NA", round }) as ClubEventRef),
      ...[1, 2, 3, 4].map((round) => ({ kind: "cup", region: "SAM", round }) as ClubEventRef),
      ...[1, 7, 10].map((stop) => ({ kind: "series", region: "EU", stop }) as ClubEventRef),
      { kind: "seriesfin", region: "MENA" },
    ];
    for (const ref of refs) {
      expect(clubRefOfEventId(clubEventIdFor(ERA, ref))).toEqual(ref);
      expect(clubRefOfEventName(clubEventNameFor(ref))).toEqual(ref);
    }
    expect(clubEventNameFor({ kind: "cup", region: "NA", round: 1 })).toBe("NA Regional Cup · Round of 32");
    expect(clubEventNameFor({ kind: "cup", region: "OCE", round: 4 })).toBe("OCE Regional Cup · Final");
    expect(clubEventNameFor({ kind: "series", region: "EU", stop: 3 })).toBe("EU Regional Series · Stop 3");
  });
});

describe("R480: a taken-over club's opening knockout", () => {
  const refs = Array.from({ length: 16 }, (_, i) => (i === 9 ? "user" : `org${i}`));
  const strength = (ref: string) => 100 - refs.indexOf(ref) * 2;

  it("takes one of each pair by strength, the favourite and the user always in, a close first rival", () => {
    for (let seed = 1; seed <= 40; seed++) {
      const { slots, out } = openingKnockoutFor(refs, strength, createRng(seed));
      expect(slots).toHaveLength(P.series.opening.fieldSize);
      expect(out).toHaveLength(P.series.fieldSize - P.series.opening.fieldSize);
      expect(new Set([...slots, ...out])).toEqual(new Set(refs));
      for (let i = 0; i < 16; i += 2) expect(slots.filter((r) => r === refs[i] || r === refs[i + 1])).toHaveLength(1);
      expect(slots[0]).toBe("user");
      expect(slots.indexOf("org0")).toBeGreaterThanOrEqual(4); // the favourite waits in the other half
      const gap = Math.abs(strength(slots[1]) - strength("user"));
      for (const r of slots.slice(1)) expect(Math.abs(strength(r) - strength("user"))).toBeGreaterThanOrEqual(gap);
    }
  });

  it("works for the favourite itself, and the same seed draws the same field", () => {
    const fav = refs.map((r) => (r === "user" ? "org9" : r === "org0" ? "user" : r));
    const by = (ref: string) => 100 - fav.indexOf(ref) * 2;
    const a = openingKnockoutFor(fav, by, createRng(5));
    expect(new Set(a.slots).size).toBe(8);
    expect(openingKnockoutFor(fav, by, createRng(5))).toEqual(a);
  });

  it("shapes only that stop's def, and not when the user withdrew (a field of 16)", () => {
    const defs = officialEventDefsForWeek(ERA, P.series.stopWeeks[0], "club").filter((d) => d.club?.kind === "series");
    const eu = defs.find((d) => d.region === "EU")!;
    const na = defs.find((d) => d.region === "NA")!;
    const club = clubOf({ opening: { region: "EU", stop: 1, out: [] } });
    expect(withClubOpening(eu, club).layout).toEqual({ stage: "none", bracket: "single8" });
    expect(withClubOpening(na, club)).toBe(na);
    expect(withClubOpening(eu, clubOf())).toBe(eu);
    const field = (n: number) => clubOf({ opening: { region: "EU", stop: 1, out: [] }, series: { EU: { ...emptySeries(), fields: { "1": refs.slice(0, n) } } } });
    expect(withClubOpening(eu, field(16))).toBe(eu);
    expect(withClubOpening(eu, field(8)).layout?.bracket).toBe("single8");
    const second = officialEventDefsForWeek(ERA, P.series.stopWeeks[1], "club").find((d) => d.club?.kind === "series" && d.region === "EU")!;
    expect(withClubOpening(second, club)).toBe(second);
  });

  it("pays the sides the short draw left out the first exit's points, partners and locals none", () => {
    const result = { rows: [{ ref: "user", placement: "champion" }] } as unknown as CompactEventResult;
    const after = seriesFoldStop(emptySeries(), 1, ["org0"], result, "user", ["org0", "org3"]);
    expect(after.points).toEqual({ user: P.series.points.champion, org3: P.series.points.swiss_exit });
  });
});
