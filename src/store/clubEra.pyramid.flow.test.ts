/**
 * Club era rc.3 (docs/club-era/SPEC-PYRAMID.md §1–§2): the store plays the
 * regional pyramid (Regional Cup, Regional Series, the cash flow), and a save
 * already inside an rc.2 club season keeps the rc.2 template until its next
 * season turn (R274 rule, decision D7).
 *
 * The rc.2 golden: a SAM partner takeover (an 8-team league, so the league
 * spread would show) without `clubPyramidFrom` is captured at 2027 W16 and
 * played to its season's end. Its fingerprint was recorded on the rc.2 code
 * (v2.3.0-rc.2, commit bee2ef39) before any rc.3 change:
 * CLUB_RC2_GOLDEN=<file> writes the current value instead of asserting.
 */
import { writeFileSync } from "node:fs";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { CAREER_CLUB, FEATURES } from "@/config/balance";
import { clubCupSizeOf, clubEventDef, clubRefOfEventId, clubSeriesStopCount, firstDayOfWeek } from "@/engine/career/calendar";
import { realOrgChoicesFor } from "@/engine/career/orgProfile";
import type { CareerDifficulty, CareerSave } from "@/engine/career/types";
import type { Region } from "@/engine/types";
import { buildWorldAtCreation, computeStars } from "@/engine/career/worldSim";
import { playArcCareer } from "./careerArcBot";
import { advanceDayFlow, createCareerSave, setClubSeriesEntryFlow } from "./careerFlow";

/**
 * The rc.2 seam: while `rc2` is on, every read of the season's template says
 * "rc.2" — so a save created now is the save rc.2 created (its day-1 club
 * state, its first goals), before its `clubPyramidFrom` is dropped.
 */
const seam = vi.hoisted(() => ({ rc2: false }));
vi.mock("@/engine/career/calendar", async (importOriginal) => {
  const m = await importOriginal<typeof import("@/engine/career/calendar")>();
  return {
    ...m,
    clubPyramidOf: (...args: Parameters<typeof m.clubPyramidOf>) => (seam.rc2 ? false : m.clubPyramidOf(...args)),
    clubPyramidFor: (...args: Parameters<typeof m.clubPyramidFor>) => (seam.rc2 ? false : m.clubPyramidFor(...args)),
  };
});

/** An rc.2 save: created under the seam, without the field rc.2 never wrote. */
function rc2TakeoverFor(region: Region, ref: string | null, seed: number): CareerSave {
  seam.rc2 = true;
  try {
    const save = takeoverFor(region, ref, seed);
    delete (save as { clubPyramidFrom?: number }).clubPyramidFrom;
    return save;
  } finally {
    seam.rc2 = false;
  }
}

/** CLUB_RC2_GOLDEN=<file>: write the current fingerprint there instead of asserting. */
const PRINT = process.env.CLUB_RC2_GOLDEN;
/**
 * Recorded on the rc.2 code (bee2ef39): SAM, furia, seed 9100, from W16 to the season's review.
 * rc4 (re-recorded, it was "2b9ace70"): two fronts move this season on purpose, each checked on its
 * own branch (with its change switched off the save prints the previous fingerprint again):
 *  - F1 (R361): the eve of a one-day club event (here the league rounds) is no longer a "Start
 *    Sunday" stop, so the arc bot no longer records its Continuity briefing there and those
 *    rounds lose that briefing's +0.1 rating edge (F1 alone: "651bc055").
 *  - F4 (every build): the bot buys a player under contract through a fee offer (R397, R409), the
 *    2027 movers are locked on day one (R406), and a player leaving the squad keeps his overall
 *    (R404) (F4 alone: "5a761cc4"). The rc.2 template itself is unchanged (R274).
 * Together (the rc.4 integration, all six fronts) it prints "5a761cc4", F4's own value: F2, F3, F5
 * and F6 never moved it, and with F4's squad F1's lost +0.1 edge no longer changes a result (the
 * fingerprint reads results, money, standings and overalls, not the briefing itself).
 *
 * R451 (re-recorded, it was "5a761cc4"): the org-mode calibration moves results and money on purpose
 * (the favourite pressure, the grant on the running bill, the owners' share, the narrower budget
 * multiplier, the club-era goal calibration). With those switched off (favouritePressure empty,
 * grantFollowsBill false, dividend off, the old budget step / range, no club calibration or goal
 * shifts, no retained seats, prizeLift 1) the save prints "5a761cc4" again; the rc.2 template is unchanged.
 */
// v2.2.11: the approved 2027 rating changes move this simulated season. An isolated
// run with the pre-review dataset reproduces 6a457025; calendar/save assertions stay.
// R470/R471 (every build): the game plan and the training week change training, scrims and matches.
// The previous digests pass on staging v2.4.0-rc.9 (9d6d3b49); 144 paired seasons there and here keep ratings and win rates level. The rc.2 template is unchanged.
const RC2_GOLDEN = "d6abc726";

const flags = FEATURES as { clubEra: boolean; realOrgStart: boolean };
const before = { ...flags };
beforeAll(() => {
  flags.clubEra = true;
  flags.realOrgStart = true;
});
afterAll(() => {
  flags.clubEra = before.clubEra;
  flags.realOrgStart = before.realOrgStart;
});

export function takeoverFor(region: Region, ref: string | null, seed: number, difficulty: CareerDifficulty = "normal"): CareerSave {
  const era = CAREER_CLUB.fromSeasonIndex;
  const world = computeStars(buildWorldAtCreation(seed, era), { seasonIndex: era, careerSeed: seed, difficulty });
  const list = realOrgChoicesFor(region, { careerSeed: seed, seasonIndex: era, difficulty, world });
  const pick = ref ? list.find((o) => o.ref === ref)! : list[list.length - 1];
  return createCareerSave(
    {
      identity: { orgName: pick.name, abbrev: "ORG", managerName: "Bot", country: pick.country, region, crestId: "shield", colors: { primary: "#f97316", secondary: "#fff" }, buffType: "offense" },
      difficulty,
      rosterKey: "balanced",
      realOrgRef: pick.ref,
      startSeasonIndex: era,
    },
    seed,
  );
}

/** FNV-1a (32 bits), hex. */
function fnv(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

/** What a season leaves: every result (rows, prizes), the money, the reputation, the squad, the club tables and fields. */
function fingerprintOf(save: CareerSave, season: number): string {
  const club = save.competition.club;
  return fnv(
    JSON.stringify({
      results: save.eventResults
        .filter((r) => r.seasonIndex === season)
        .map((r) => [r.eventId, r.week, r.userPlacement ?? "", r.rows.map((x) => `${x.ref}:${x.placement}:${x.prize}`).join(",")]),
      balance: save.finances.balance,
      prize: save.stats.totalPrize,
      rep: save.reputation,
      squad: save.squad.map((p) => `${p.id}:${p.overall}`),
      tables: club?.tables ?? null,
      league: club?.league ?? null,
      challenger: club?.challenger ?? null,
      chalChamps: club?.challengerChampions ?? null,
      london: club?.londonPlacements ?? null,
      finale: club?.finalePlacements ?? null,
    }),
  );
}

describe("club era rc.3: an rc.2 club season keeps the rc.2 template (R274 rule, D7)", () => {
  it("an rc.2 save captured at 2027 W16 plays the rest of its season exactly as rc.2", () => {
    const seed = 9100;
    // The rc.2 save: no pyramid field (rc.2 never wrote one), no pyramid state.
    const start = rc2TakeoverFor("SAM", "furia", seed);
    expect(start.competition.club?.pyramid).toBeUndefined();
    const w16Day = firstDayOfWeek(16);
    let w16: CareerSave | null = null;
    const first = playArcCareer({
      region: "SAM",
      difficulty: "normal",
      policy: "tuned",
      seed,
      seasons: 1,
      startFrom: start,
      budgetMs: 1_800_000,
      onDay: (s) => {
        if (!w16 && s.clock.day >= w16Day) w16 = structuredClone(s);
      },
    });
    expect(first.softlock).toBeNull();
    expect(w16).not.toBeNull();
    const loaded = w16 as unknown as CareerSave;
    expect((loaded as { clubPyramidFrom?: number }).clubPyramidFrom).toBeUndefined();
    let end: CareerSave | null = null;
    const rest = playArcCareer({
      region: "SAM",
      difficulty: "normal",
      policy: "tuned",
      seed,
      seasons: 1,
      startFrom: loaded,
      budgetMs: 1_800_000,
      onSeason: (moment, s) => {
        if (moment === "end") end = s;
      },
    });
    expect(rest.softlock).toBeNull();
    const done = end as unknown as CareerSave;
    const print = fingerprintOf(done, CAREER_CLUB.fromSeasonIndex);
    if (PRINT) {
      writeFileSync(PRINT, print);
      return;
    }
    // No pyramid event ever reached the save, and the 8-team league kept W15–W21.
    const ids = done.eventResults.filter((r) => r.seasonIndex === CAREER_CLUB.fromSeasonIndex).map((r) => r.eventId);
    expect(ids.some((id) => /:club:(cup|series|seriesfin):/.test(id))).toBe(false);
    const league = done.eventResults.filter((r) => r.eventId.startsWith(`${CAREER_CLUB.fromSeasonIndex}:club:league:SAM:`));
    expect(Math.max(...league.map((r) => r.week))).toBe(21);
    expect(print).toBe(RC2_GOLDEN);
  }, 1_800_000);
});

/** Every club event of the user's season, with the day it was on (the result keeps only the week). */
function userClubDays(save: CareerSave, season: number): { id: string; day: number }[] {
  return save.eventResults
    .filter((r) => r.seasonIndex === season && r.userPlacement && r.eventId.includes(":club:"))
    .map((r) => {
      const ref = clubRefOfEventId(r.eventId)!;
      return { id: r.eventId, day: clubEventDef(season, ref).day };
    });
}

function playPyramid(start: CareerSave, region: Region, seed: number) {
  const ends: CareerSave[] = [];
  const career = playArcCareer({
    region,
    difficulty: "normal",
    policy: "tuned",
    seed,
    seasons: 1,
    startFrom: start,
    budgetMs: 1_800_000,
    onSeason: (moment, s) => {
      if (moment === "end") ends.push(s);
    },
  });
  return { career, end: ends[0] };
}

describe("club era rc.3: the pyramid plays end to end (SPEC-PYRAMID §2)", () => {
  it("a SAM partner (8-team league): the leagues end in W25, every region's Cup and Series finish, the cash flow pays", () => {
    const seed = 9100;
    const start = takeoverFor("SAM", "furia", seed);
    const era = CAREER_CLUB.fromSeasonIndex;
    expect(start.clubPyramidFrom).toBe(era);
    expect(start.competition.club?.pyramid).toBe(true);
    const { career, end } = playPyramid(start, "SAM", seed);
    expect(career.softlock).toBeNull();
    const club = end.competition.club!;
    for (const r of Object.keys(CAREER_CLUB.leagueSize) as Region[]) {
      const cup = club.cup?.[r];
      expect(cup?.entrants).toHaveLength(clubCupSizeOf(r));
      expect(cup?.champion).toBeTruthy();
      const series = club.series?.[r];
      expect(Object.keys(series?.fields ?? {})).toHaveLength(clubSeriesStopCount());
      expect(series?.finalsRefs).toHaveLength(CAREER_CLUB.pyramid.series.finalsSize);
      expect(series?.champion).toBeTruthy();
      // No partner earns Series points.
      for (const p of club.partners[r] ?? []) expect(series?.points[p] ?? 0).toBe(0);
    }
    const league = end.eventResults.filter((r) => r.eventId.startsWith(`${era}:club:league:SAM:`));
    expect(Math.max(...league.map((r) => r.week))).toBe(25);
    // The user is never booked into two events on one day.
    const days = userClubDays(end, era).map((d) => d.day);
    expect(new Set(days).size).toBe(days.length);
    // The partner share: eight installments, the leaderboard paid less what was advanced.
    expect(club.shareWeeks).toEqual([1, 5, 9, 13, 17, 21, 25, 29]);
    expect(club.leaderboardPaid).toBe(true);
    // The user played the Cup (partners are in its field).
    expect(end.eventResults.some((r) => r.eventId.startsWith(`${era}:club:cup:SAM:`) && r.userPlacement)).toBe(true);
  }, 1_800_000);

  it("a weak non-partner (NA, the region's last org) plays the Series by default and finishes the season", () => {
    const seed = 4242;
    const start = takeoverFor("NA", null, seed);
    const era = CAREER_CLUB.fromSeasonIndex;
    const { career, end } = playPyramid(start, "NA", seed);
    expect(career.softlock).toBeNull();
    const club = end.competition.club!;
    expect(club.partners.NA).not.toContain("user");
    const stops = end.eventResults.filter((r) => r.eventId.startsWith(`${era}:club:series:NA:`) && r.userPlacement);
    expect(stops.length).toBeGreaterThanOrEqual(5);
    const days = userClubDays(end, era).map((d) => d.day);
    expect(new Set(days).size).toBe(days.length);
    expect((club.series?.NA?.points.user ?? 0) > 0).toBe(true);
  }, 1_800_000);
});

describe("club era rc.3: the user's Regional Series choice (setClubSeriesEntry, R324)", () => {
  it("a partner is entered at its invited stops and may withdraw from one; a stop it is not invited to is refused (R442)", () => {
    const seed = 9100;
    const era = CAREER_CLUB.fromSeasonIndex;
    const start = takeoverFor("SAM", "furia", seed);
    expect(setClubSeriesEntryFlow(start, 5, true).error).toBe("notInvited");
    // Withdraw from every partner stop but the first: the club plays stop 1 alone.
    let save = start;
    for (const stop of CAREER_CLUB.pyramid.series.partnerStops.filter((s) => s !== 1)) {
      const out = setClubSeriesEntryFlow(save, stop, false);
      expect(out.error).toBeUndefined();
      save = out.save;
    }
    expect(save.competition.club?.seriesUser?.withdrawn).toEqual(CAREER_CLUB.pyramid.series.partnerStops.filter((s) => s !== 1));
    // The input save is untouched (the flow clones).
    expect(start.competition.club?.seriesUser?.withdrawn).toEqual([]);
    const { career, end } = playPyramid(save, "SAM", seed);
    expect(career.softlock).toBeNull();
    const mine = end.eventResults.filter((r) => r.userPlacement && r.eventId.startsWith(`${era}:club:series:SAM:`)).map((r) => r.eventId);
    expect(mine).toEqual([`${era}:club:series:SAM:1`]);
    // A partner earns no Series points.
    expect(end.competition.club?.series?.SAM?.points.user ?? 0).toBe(0);
  }, 1_800_000);

  it("a non-partner withdraws from a stop and skips it; a closed stop is refused", () => {
    const seed = 4242;
    const era = CAREER_CLUB.fromSeasonIndex;
    const start = takeoverFor("NA", null, seed);
    const out = setClubSeriesEntryFlow(start, 2, false);
    expect(out.error).toBeUndefined();
    expect(out.save.competition.club?.seriesUser?.withdrawn).toEqual([2]);
    let closed: string | undefined;
    const { career, end } = (() => {
      const ends: CareerSave[] = [];
      const c = playArcCareer({
        region: "NA",
        difficulty: "normal",
        policy: "tuned",
        seed,
        seasons: 1,
        startFrom: out.save,
        budgetMs: 1_800_000,
        onDay: (s) => {
          // Stop 1 is W2's Sunday: from W3 on its choice is closed.
          if (closed === undefined && s.clock.day > firstDayOfWeek(3)) closed = setClubSeriesEntryFlow(s, 1, false).error;
        },
        onSeason: (moment, s) => {
          if (moment === "end") ends.push(s);
        },
      });
      return { career: c, end: ends[0] };
    })();
    expect(career.softlock).toBeNull();
    expect(closed).toBe("closed");
    const ids = end.eventResults.filter((r) => r.userPlacement).map((r) => r.eventId);
    expect(ids).toContain(`${era}:club:series:NA:1`);
    expect(ids).not.toContain(`${era}:club:series:NA:2`);
    // Withdrawn: not in the stop's field either.
    expect(end.competition.club?.series?.NA?.fields["2"]).not.toContain("user");
  }, 1_800_000);
});

describe("R480: the first event of a taken-over club", () => {
  /** Day by day to the stop's Monday, with nothing decided. */
  const toStopWeek = (start: CareerSave) => {
    let save = start;
    for (let i = 0; i < 14 && save.clock.day < firstDayOfWeek(CAREER_CLUB.pyramid.series.stopWeeks[0]); i++) save = advanceDayFlow(save);
    return save;
  };

  it("is a knockout of eight, set at creation; withdrawing gives the usual 16, and entering again the eight", () => {
    const start = takeoverFor("EU", "karmine-corp", 9100);
    expect(start.competition.club?.opening).toEqual({ region: "EU", stop: 1, out: [] });
    const save = toStopWeek(start);
    const club = save.competition.club!;
    expect(club.series!.EU!.fields["1"]).toHaveLength(8);
    expect(club.series!.EU!.fields["1"][0]).toBe("user");
    expect(club.opening!.out).toHaveLength(8);
    expect(club.series!.NA!.fields["1"]).toHaveLength(16);
    expect(save.pendingEventDef?.layout).toEqual({ stage: "none", bracket: "single8" });

    const gone = setClubSeriesEntryFlow(save, 1, false).save;
    expect(gone.competition.club!.series!.EU!.fields["1"]).toHaveLength(16);
    expect(gone.competition.club!.opening!.out).toEqual([]);
    const back = setClubSeriesEntryFlow(gone, 1, true).save;
    expect(back.competition.club!.series!.EU!.fields["1"]).toEqual(club.series!.EU!.fields["1"]);
    expect(back.pendingEventDef?.layout?.bracket).toBe("single8");
  });

  it("a career created before it keeps its 16-team stop", () => {
    const start = takeoverFor("EU", "karmine-corp", 9100);
    delete start.competition.club!.opening;
    const save = toStopWeek(start);
    expect(save.competition.club!.series!.EU!.fields["1"]).toHaveLength(16);
    expect(save.pendingEventDef?.layout).toBeUndefined();
  });
});
