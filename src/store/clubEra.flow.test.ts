/**
 * Club era (SPEC-ENGINE §3, §5): the store plays a club season end to end.
 * A takeover at 2027 (era 6) starts on the club calendar's W1 (12/10/2026),
 * hears the recap and the announcement, plays the Club Championship (Opens,
 * London, the leagues, the Challenger playoffs, the Finale) and rolls into
 * 2028 on the club model again (R272 partners).
 *
 * Default: one EU partner takeover, one season. CLUB_FLOW=1 adds a non-partner
 * takeover (the Opens path) and a second season.
 */
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { CAREER_CLUB, FEATURES } from "@/config/balance";
import { dateOfDay, seasonModelOf } from "@/engine/career/calendar";
import { clubLeaderboard, tableComplete } from "@/engine/career/clubEra";
import { realOrgChoicesFor } from "@/engine/career/orgProfile";
import type { CareerDifficulty, CareerSave, ClubSeasonState } from "@/engine/career/types";
import type { Region } from "@/engine/types";
import { buildWorldAtCreation, computeStars } from "@/engine/career/worldSim";
import { playArcCareer } from "./careerArcBot";
import { createCareerSave } from "./careerFlow";

const FULL = process.env.CLUB_FLOW === "1";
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

function takeover(region: Region, ref: string | null, seed: number, difficulty: CareerDifficulty = "normal"): CareerSave {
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

function playClub(start: CareerSave, region: Region, seed: number, seasons: number) {
  const ends: { club: ClubSeasonState; save: CareerSave }[] = [];
  const news: string[] = [];
  const career = playArcCareer({
    region,
    difficulty: "normal",
    policy: "tuned",
    seed,
    seasons,
    startFrom: start,
    budgetMs: 1_800_000,
    onDay: (save) => {
      if (save.clock.seasonIndex === CAREER_CLUB.fromSeasonIndex && save.clock.day <= 4) {
        for (const n of save.news) news.push(`${n.day}:${n.titleKey}`);
      }
    },
    onSeason: (moment, save) => {
      if (moment === "end" && save.competition.club) ends.push({ club: save.competition.club, save });
    },
  });
  return { career, ends, news };
}

function checkSeason(club: ClubSeasonState, save: CareerSave): void {
  const s = club.seasonIndex;
  expect(seasonModelOf(save, s)).toBe("club");
  expect(Object.keys(club.kickoffChampions).sort()).toEqual(["EU", "MENA", "NA", "SAM"]);
  expect(club.londonSlots).toHaveLength(24);
  expect(new Set(club.londonSlots).size).toBe(24);
  expect(Object.keys(club.londonPlacements ?? {})).toHaveLength(24);
  expect(club.londonWinnerRegion).not.toBeNull();
  for (const r of Object.keys(CAREER_CLUB.leagueSize) as Region[]) {
    const size = CAREER_CLUB.leagueSize[r];
    expect(club.league[r]).toHaveLength(size);
    expect(club.challenger[r]).toHaveLength(size);
    expect(tableComplete(club.tables[`league:${r}`])).toBe(true);
    expect(tableComplete(club.tables[`chal:${r}`])).toBe(true);
    expect(club.challengerChampions[r]).toBeTruthy();
  }
  expect(club.finaleRefs).toHaveLength(16);
  expect(Object.keys(club.finalePlacements ?? {})).toHaveLength(16);
  expect(club.leaderboardPaid).toBe(true);
  expect(clubLeaderboard(club)).toHaveLength(20);
  const ids = save.eventResults.map((r) => r.eventId);
  expect(ids).toContain(`${s}:club:finale`);
  expect(ids.some((id) => id.includes(":r1") && !id.includes(":club:"))).toBe(false);
  // No Season Points in a club season.
  expect(Object.values(save.competition.seasonPoints).every((t) => Object.keys(t).length === 0)).toBe(true);
}

describe("club era: the store plays a club season", () => {
  it("an EU partner takeover: W1 is 12/10/2026, the Club Championship runs end to end", () => {
    const seed = 9100;
    const start = takeover("EU", "team-heretics", seed);
    expect(start.clubEraFrom).toBe(CAREER_CLUB.fromSeasonIndex);
    const d = dateOfDay(start.clock.seasonIndex, 1, seasonModelOf(start));
    expect(`${d.y}-${String(d.m).padStart(2, "0")}-${String(d.d).padStart(2, "0")}`).toBe(CAREER_CLUB.firstStartDate);
    const { career, ends, news } = playClub(start, "EU", seed, FULL ? 2 : 1);
    expect(career.softlock).toBeNull();
    expect(news).toContain("1:clubRecap2026");
    expect(news).toContain("3:clubAnnounce");
    expect(ends.length).toBeGreaterThanOrEqual(1);
    const { club, save } = ends[0];
    expect(club.partners.EU).toContain("user");
    expect(club.londonSlots).toContain("user");
    checkSeason(club, save);
    // R275 is the founded club's story end: a takeover that starts in 2027 has no Final Whistle.
    expect(save.end.reason).not.toBe("timeline_complete");
    // The user's own season: London and the league were the user's events.
    const mine = save.eventResults.filter((r) => r.userPlacement);
    expect(mine.some((r) => r.eventId === `${club.seasonIndex}:club:london`)).toBe(true);
    expect(mine.filter((r) => r.eventId.includes(":club:league:EU:")).length).toBe(CAREER_CLUB.leagueSize.EU - 1);
    if (FULL) {
      expect(ends).toHaveLength(2);
      const next = ends[1].club;
      checkSeason(next, ends[1].save);
      // R272: last season's four Kick-Off champions are partners now.
      const prevKo = Object.values(club.kickoffChampions);
      const partners = Object.values(next.partners).flat();
      expect(partners).toHaveLength(20);
      for (const ko of prevKo) if (!ko.startsWith("local:")) expect(partners).toContain(ko);
    }
  }, 600_000);

  it("R274: a save already in 2027 on the classic calendar finishes it classic and enters the club era at the rollover", () => {
    const seed = 777;
    flags.clubEra = false;
    const old = takeover("NA", null, seed);
    flags.clubEra = true;
    expect(old.clubEraFrom).toBeUndefined();
    expect(seasonModelOf(old)).toBe("classic");
    const { career, ends } = playClub(old, "NA", seed, 2);
    expect(career.softlock).toBeNull();
    // 2027 stayed classic: no club state, a Worlds; 2028 is a club season.
    const s6 = career.seasons.find((x) => x.seasonIndex === CAREER_CLUB.fromSeasonIndex);
    expect(s6).toBeDefined();
    expect(ends).toHaveLength(1);
    const { club, save } = ends[0];
    expect(club.seasonIndex).toBe(CAREER_CLUB.fromSeasonIndex + 1);
    expect(save.clubEraFrom).toBe(CAREER_CLUB.fromSeasonIndex + 1);
    checkSeason(club, save);
    expect(save.history.some((h) => h.seasonIndex === CAREER_CLUB.fromSeasonIndex && h.worldsChampionRef)).toBe(true);
  }, 600_000);

  it.runIf(FULL)("a non-partner takeover plays the Opens", () => {
    const seed = 4242;
    const start = takeover("NA", null, seed);
    const { career, ends } = playClub(start, "NA", seed, 1);
    expect(career.softlock).toBeNull();
    const { club, save } = ends[0];
    expect(club.partners.NA).not.toContain("user");
    const open = club.opens[`${club.seasonIndex}:club:kopen:NA`];
    expect(open.gate).toBeDefined();
    checkSeason(club, save);
  }, 600_000);
});
