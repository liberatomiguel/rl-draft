/**
 * Club era (stage B, B1): every window / split / date helper outside the store
 * reads the season's calendar model. In a club season each one agrees with
 * `windowIndexOf(week, "club")`, the reading `processDayArrival` runs the
 * window news, the window-close report and the market on (R288). Plus the
 * club readings stage B added: names from copy (B1.7), the funnel names
 * (B1.8), the season-goal menu (B1.4) and the sponsor tries (B1.3).
 */
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { CAREER_CALENDAR, CAREER_CLUB, FEATURES } from "@/config/balance";
import { clubEventNameOf, clubSeasonStagesOf, clubStageAt, clubTakeoverStatusOf, eventNameOf, localEventName, localFeedPost } from "@/components/career/clubEraUi";
import { clubEventNameFor, clubRefOfEventName, firstDayOfWeek } from "@/engine/career/calendar";
import { clockLabel, daysUntilWindowCloses } from "@/components/career/careerUi";
import { CAREER_EN } from "@/content/copy.career.en";
import { CAREER_PT } from "@/content/copy.career.pt";
import {
  clubEventDef,
  clubEventIdFor,
  clubLeagueRoundsFor,
  clubLeagueWeekOf,
  clubRefOfEventId,
  dateOfDay,
  isWindowLastWeekStart,
  seasonModelOf,
  weekOfDay,
  windowIndexOf,
} from "@/engine/career/calendar";
import { freezeOnNow } from "@/engine/career/established";
import { stayDeadlineFrom } from "@/engine/career/lockerRoom";
import { movedThisWindowIds, resaleLocked } from "@/engine/career/market";
import { realOrgChoicesFor } from "@/engine/career/orgProfile";
import { contractTriesOf, slotOf } from "@/engine/career/sponsorDeals";
import { listingBlockFor } from "@/engine/career/transferList";
import type { CareerSave, ClubEventRef, ClubSeasonState } from "@/engine/career/types";
import { london2027SeedOf } from "@/engine/career/clubEra";
import { clubOpenerOf } from "@/components/career/hub/ClubOpenerCard";
import { buildWorldAtCreation, computeStars } from "@/engine/career/worldSim";
import type { Region } from "@/engine/types";
import { clubFunnelNameOf } from "./careerAnalytics";
import { clubGoalInputOf, clubTrebleOf, createCareerSave } from "./careerFlow";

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

const ERA = CAREER_CLUB.fromSeasonIndex;
const DAYS = CAREER_CALENDAR.weeksPerSeason * CAREER_CALENDAR.daysPerWeek;

function takeover(region: Region, seed: number, last = true): CareerSave {
  const world = computeStars(buildWorldAtCreation(seed, ERA), { seasonIndex: ERA, careerSeed: seed, difficulty: "normal" });
  const list = realOrgChoicesFor(region, { careerSeed: seed, seasonIndex: ERA, difficulty: "normal", world });
  const pick = last ? list[list.length - 1] : list[0];
  return createCareerSave(
    {
      identity: { orgName: pick.name, abbrev: "ORG", managerName: "Bot", country: pick.country, region, crestId: "shield", colors: { primary: "#f97316", secondary: "#fff" }, buffType: "offense" },
      difficulty: "normal",
      rosterKey: "balanced",
      realOrgRef: pick.ref,
      startSeasonIndex: ERA,
    },
    seed,
  );
}

describe("club era B1.1/B1.2: the helpers read the season's model", () => {
  it("a 2027 save plays the club model, and the club windows differ from the classic ones", () => {
    const save = takeover("EU", 41);
    expect(save.clubEraFrom).toBe(ERA);
    expect(seasonModelOf(save)).toBe("club");
    let differ = 0;
    for (let w = 1; w <= CAREER_CALENDAR.weeksPerSeason; w++) if (windowIndexOf(w, "club") !== windowIndexOf(w, "classic")) differ += 1;
    expect(differ).toBeGreaterThan(0);
  });

  it("every day of a club season: each helper agrees with windowIndexOf(week, 'club')", () => {
    const save = takeover("EU", 42);
    const player = { ...save.squad[0], joinedSeason: ERA - 1, signedDay: undefined };
    for (let day = 1; day <= DAYS; day++) {
      const s = { ...save, clock: { ...save.clock, day } } as CareerSave;
      const week = weekOfDay(day);
      const idx = windowIndexOf(week, "club");
      const open = idx !== null;
      const at = `day ${day} (W${week})`;
      expect(clockLabel(s).windowOpen, at).toBe(open);
      expect(daysUntilWindowCloses(s) !== null, at).toBe(open);
      const block = listingBlockFor({ player, listed: [], seasonIndex: ERA, startSeasonIndex: save.startSeasonIndex, day, clubEraFrom: save.clubEraFrom });
      expect(block === "windowClosed", at).toBe(!open);
      // The board's freeze holds in the window it was set for, on the club calendar.
      if (open) {
        expect(freezeOnNow({ clock: s.clock, clubEraFrom: ERA, board: { freeze: { seasonIndex: ERA, windowIdx: idx } } as never }), at).toBe(true);
        // A stay talk's deadline is the club window's close (on or after today).
        const dl = stayDeadlineFrom({ seasonIndex: ERA, day }, ERA);
        expect(dl.seasonIndex, at).toBe(ERA);
        expect(weekOfDay(dl.day) >= week && windowIndexOf(weekOfDay(dl.day), "club") === idx, at).toBe(true);
        // A move logged today counts in this club window.
        const log = [{ playerId: "p", seasonIndex: ERA, day, kind: "aiMove" }] as never;
        expect(movedThisWindowIds(log, ERA, idx, ERA).has("p"), at).toBe(true);
      }
      // The autopilot's "last window week" Monday is a club window week.
      if (isWindowLastWeekStart(day, "club")) expect(open, at).toBe(true);
    }
  });

  it("resale lock and dates read the model too", () => {
    // A player signed in a club window is locked through that club window only.
    const lw = [...Array(CAREER_CALENDAR.weeksPerSeason).keys()].map((i) => i + 1).find((w) => windowIndexOf(w, "club") !== null)!;
    const signedDay = (lw - 1) * 7 + 1;
    const p = { id: "x", joinedSeason: ERA, signedDay };
    expect(resaleLocked(p, ERA, signedDay, ERA)).toBe(true);
    // R288: the club date of day 1 is not the classic one (the club season starts in October).
    const club = dateOfDay(ERA, 1, { clubEraFrom: ERA });
    const classic = dateOfDay(ERA, 1, { clubEraFrom: undefined });
    expect(classic).toEqual(dateOfDay(ERA, 1, "classic"));
    expect(club).toEqual(dateOfDay(ERA, 1, "club"));
    expect(club).not.toEqual(classic);
  });
});

describe("club era B1.7: club event names from copy", () => {
  const refs: ClubEventRef[] = [
    { kind: "kopen", region: "EU", phase: "swiss", group: 2 },
    { kind: "kopen", region: "NA", phase: "finals" },
    { kind: "lopen", region: "SAM", phase: "swiss", group: 1 },
    { kind: "league", region: "EU", round: 3 },
    { kind: "chal", region: "MENA", round: 7 },
    { kind: "chalpo", region: "OCE" },
    { kind: "london" },
    { kind: "finale" },
  ];
  it("clubRefOfEventId inverts clubEventIdFor", () => {
    for (const ref of refs) {
      const id = clubEventIdFor(ERA, ref);
      const back = clubRefOfEventId(id);
      expect(back, id).not.toBeNull();
      expect(back!.kind).toBe(ref.kind);
      if (ref.region) expect(back!.region).toBe(ref.region);
      if (ref.round) expect(back!.round).toBe(ref.round);
      if (ref.phase) expect(back!.phase).toBe(ref.phase);
      if (ref.group) expect(back!.group).toBe(ref.group);
    }
    expect(clubRefOfEventId("6:EU:regional:2")).toBeNull();
    expect(clubRefOfEventId("league:EU")).toEqual({ kind: "league", region: "EU" });
  });
  it("names come from EN and PT copy, never the engine string", () => {
    expect(clubEventNameOf(CAREER_EN, { kind: "league", region: "EU", round: 3 })).toBe("EU Club League · Round 3");
    expect(clubEventNameOf(CAREER_PT, { kind: "league", region: "EU", round: 3 })).toBe("Club League EU · Rodada 3");
    expect(clubEventNameOf(CAREER_PT, { kind: "london" })).toBe("Club Kick-Off de Londres");
    const def = clubEventDef(ERA, { kind: "kopen", region: "EU", phase: "swiss", group: 1 });
    expect(eventNameOf(CAREER_PT, def)).toBe("Kick-Off Open EU · Suíço 1");
    expect(eventNameOf(CAREER_EN, { name: "Classic", id: "6:EU:regional:1" })).toBe("Classic");
    for (const ref of refs) {
      expect(clubEventNameOf(CAREER_EN, ref).length).toBeGreaterThan(4);
      expect(clubEventNameOf(CAREER_PT, ref).length).toBeGreaterThan(4);
    }
  });
  it("B1.8: club events carry their own funnel names", () => {
    expect(refs.map(clubFunnelNameOf)).toEqual([
      "kopen_swiss",
      "kopen_finals",
      "lopen_swiss",
      "league_matchday",
      "chal_matchday",
      "chalpo",
      "london",
      "finale",
    ]);
  });
});

describe("club era B1.3/B1.4/B1.5: goals, sponsors, achievements on the club calendar", () => {
  it("the season goal menu is the club one, with chances in (0, 1]", () => {
    const save = takeover("EU", 43);
    const club = clubGoalInputOf(save);
    expect(club?.region).toBe("EU");
    const plan = save.seasonGoals?.plan;
    expect(plan).toBeTruthy();
    expect(plan!.target.club).toBeTruthy();
    expect(plan!.stretch.club).toBeTruthy();
    // The weakest EU org's stretch (London or the Finale) may round to 0; the target never does.
    expect(plan!.target.chance).toBeGreaterThan(0);
    for (const g of [plan!.target, plan!.stretch]) expect(g.chance).toBeLessThanOrEqual(1);
  });

  it("a club contract counts league matchdays as its regional tries", () => {
    const ctx = { from: ERA, region: "EU" as Region, partner: false };
    const tries = contractTriesOf({ seasonIndex: ERA, day: 1 }, slotOf(ERA, 3), ctx);
    expect(tries.club).toBe(true);
    expect(tries.regionals).toBe(clubLeagueRoundsFor("EU"));
    // Late in the season, only the matchdays still ahead count.
    const lateWeek = clubLeagueWeekOf(clubLeagueRoundsFor("EU"));
    const late = contractTriesOf({ seasonIndex: ERA, day: (lateWeek - 1) * 7 + 1 }, slotOf(ERA, 3), ctx);
    expect(late.regionals).toBeLessThan(tries.regionals);
    // A classic season's contract keeps the classic tries.
    const classic = contractTriesOf({ seasonIndex: ERA - 1, day: 1 }, slotOf(ERA - 1, 3), null);
    expect(classic.club).toBeUndefined();
  });

  it("no treble without London, the league and the Finale", () => {
    expect(clubTrebleOf(takeover("NA", 44))).toBe(false);
  });
});

describe("club era B2: the opening cards (recap, invites)", () => {
  it("2027 London seeds follow the real bracket: waiting seeds 1-8, round-one pairs 17-s / 16+s", () => {
    const club = { seasonIndex: ERA, previous: null, replaced: { "team-heretics": "user" } } as unknown as ClubSeasonState;
    expect(london2027SeedOf(club, "team-falcons")).toBe(1);
    expect(london2027SeedOf(club, "user")).toBe(19);
    expect(london2027SeedOf(club, "team-heretics")).toBeNull();
    const refs = [...CAREER_CLUB.london2027.waiting, ...CAREER_CLUB.london2027.round1.flat()].filter((r) => !r.startsWith("@"));
    const seeds = refs.map((r) => london2027SeedOf({ ...club, replaced: {} } as ClubSeasonState, r));
    expect(seeds.every((s) => s !== null && s >= 1 && s <= 24)).toBe(true);
    expect(new Set(seeds).size).toBe(seeds.length);
    expect(london2027SeedOf({ ...club, seasonIndex: ERA + 1 } as ClubSeasonState, "team-falcons")).toBeNull();
  });

  it("HQ shows the recap before the invites week, then the invites until the org's first event", () => {
    const save = takeover("EU", 21, false);
    const C = CAREER_CLUB.calendar;
    save.clock.day = 1;
    expect(clubOpenerOf(save)?.kind).toBe("recap");
    save.clock.day = (C.invitesWeek - 1) * CAREER_CALENDAR.daysPerWeek + 1;
    const partner = clubGoalInputOf(save)?.partner ?? false;
    expect(clubOpenerOf(save)).toEqual({ kind: "invites", partner });
    save.clock.day = (C.londonWeek - 1) * CAREER_CALENDAR.daysPerWeek + 1;
    if (partner) expect(clubOpenerOf(save)).toBeNull();
  });
});

describe("club era B2: the takeover pick's 2027 status", () => {
  it("a real partner shows its London seed; every other org starts at its region's Open", () => {
    const P = CAREER_CLUB.partners2027 as Partial<Record<Region, readonly string[]>>;
    const eu = P.EU?.[0];
    if (eu) expect(clubTakeoverStatusOf(ERA, "EU", eu)?.kind).toBe("partner");
    expect(clubTakeoverStatusOf(ERA, "SAM", "team-falcons-not-a-partner")?.kind).toBe(CAREER_CLUB.kickoffRegions.includes("SAM") ? "kopen" : "lopen");
    expect(clubTakeoverStatusOf(ERA, "OCE", "nobody")?.kind).toBe(CAREER_CLUB.kickoffRegions.includes("OCE") ? "kopen" : "lopen");
    expect(clubTakeoverStatusOf(ERA - 1, "EU", eu ?? "x")).toBeNull();
    const seeds = Object.entries(P).flatMap(([r, refs]) =>
      (refs ?? []).map((ref) => {
        const s = clubTakeoverStatusOf(ERA, r as Region, ref);
        return s?.kind === "partner" ? s.seed : null;
      }),
    );
    expect(seeds.every((s) => s !== null)).toBe(true);
  });
});

describe("club era: stored names and the clock read in the reader's language", () => {
  it("a club event's English name maps back to its ref; feed slots re-name it in PT; classic names stay", () => {
    const refs: ClubEventRef[] = [
      { kind: "league", region: "EU", round: 3 },
      { kind: "kopen", region: "NA", phase: "swiss", group: 2 },
      { kind: "london" },
      { kind: "finale" },
      { kind: "chalpo", region: "SAM" },
    ] as ClubEventRef[];
    for (const ref of refs) {
      const name = clubEventNameFor(ref);
      expect(clubEventNameFor(clubRefOfEventName(name)!)).toBe(name);
      expect(localEventName(CAREER_PT, name)).toBe(clubEventNameOf(CAREER_PT, ref));
    }
    expect(clubRefOfEventName("EU Regional 1")).toBeNull();
    expect(localEventName(CAREER_PT, "EU Regional 1")).toBe("EU Regional 1");
    const post = localFeedPost(CAREER_PT, { slots: { event: "EU Club League · Round 3", org: "X" } });
    expect(post.slots.event).toBe(clubEventNameOf(CAREER_PT, { kind: "league", region: "EU", round: 3 } as ClubEventRef));
  });

  it("the stage a club season is in (the top bar's line in place of the split)", () => {
    const s = CAREER_CLUB.fromSeasonIndex;
    expect(clubStageAt(s, 1)).toBeNull();
    const stages = clubSeasonStagesOf(s);
    for (const st of stages) expect(clubStageAt(s, st.fromDay)).toBe(st.key);
    // rc4 integration: a stage is the label from the Monday of its week to its last day, and not after
    // (a Cup tie in the weeks after London is not "London").
    for (const st of stages) expect(clubStageAt(s, firstDayOfWeek(weekOfDay(st.fromDay))), st.key).toBe(st.key);
    for (const [a, b] of stages.slice(0, -1).map((st, i) => [st, stages[i + 1]] as const)) {
      if (firstDayOfWeek(weekOfDay(b.fromDay)) > a.toDay + 1) expect(clubStageAt(s, a.toDay + 1), `${a.key} -> ${b.key}`).toBeNull();
    }
    expect(stages.some((st, i) => i > 0 && firstDayOfWeek(weekOfDay(st.fromDay)) > stages[i - 1].toDay + 1)).toBe(true);
  });
});
