/**
 * v2.3.0-rc.3 club prep (SPEC-PYRAMID §3, PREP-REPORT.md): the store side.
 * One EU partner takeover is played to its first league week; the Monday and
 * the eve of the match day are captured, and the actions, the training hooks
 * and the series hook are checked on those saves.
 */
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { CAREER_CLUB, CAREER_CLUB_PREP as CP, FEATURES } from "@/config/balance";
import { dayOfWeekOf } from "@/engine/career/calendar";
import { realOrgChoicesFor } from "@/engine/career/orgProfile";
import { sanitizePackage } from "@/engine/career/training";
import type { CareerSave, TrainingSession } from "@/engine/career/types";
import { buildWorldAtCreation, computeStars } from "@/engine/career/worldSim";
import { playArcCareer } from "./careerArcBot";
import {
  advanceDayFlow,
  createCareerSave,
  pendingUserSeriesOf,
  playUserSeriesGameFlow,
  setMatchdayModeFlow,
  startEvent,
  stepEventRound,
  userSeriesTeamsOf,
} from "./careerFlow";
import { setTrainingPackageFlow } from "./careerTraining";
import {
  bookBootcampFlow,
  clubPrepDevMult,
  clubPrepGrowth,
  clubPrepRound,
  clubPrepWeekOf,
  clubSeriesBriefOf,
  coachReadOf,
  prepDefOf,
  prepFocusOf,
  weekSessionsOf,
} from "./clubPrepFlow";

const flags = FEATURES as unknown as Record<string, boolean>;
const KEYS = ["clubEra", "realOrgStart", "matchdayStyles", "matchdayDecisions"];
const before: Record<string, boolean> = {};
let mon: CareerSave;
let eve: CareerSave;
/** The manager's own week, from the next session on. */
const week = (save: CareerSave, sessions: TrainingSession[]) => setTrainingPackageFlow(save, sanitizePackage({ week: sessions, workload: "normal", scrimLevel: "auto" })).save;

class Captured extends Error {}

beforeAll(() => {
  for (const k of KEYS) {
    before[k] = flags[k];
    flags[k] = true;
  }
  const seed = 4242;
  const era = CAREER_CLUB.fromSeasonIndex;
  const world = computeStars(buildWorldAtCreation(seed, era), { seasonIndex: era, careerSeed: seed, difficulty: "normal" });
  const pick = realOrgChoicesFor("EU", { careerSeed: seed, seasonIndex: era, difficulty: "normal", world }).find((o) => o.ref === "team-heretics")!;
  const start = createCareerSave(
    {
      identity: { orgName: pick.name, abbrev: "ORG", managerName: "Bot", country: pick.country, region: "EU", crestId: "shield", colors: { primary: "#f97316", secondary: "#fff" }, buffType: "offense" },
      difficulty: "normal",
      rosterKey: "balanced",
      realOrgRef: pick.ref,
      startSeasonIndex: era,
    },
    seed,
  );
  try {
    playArcCareer({
      region: "EU", difficulty: "normal", policy: "tuned", seed, seasons: 1, startFrom: start, budgetMs: 600_000,
      onDay: (save) => {
        const at = prepDefOf(save);
        if (!at || at.event.kind !== "league" || save.activeEvent) return;
        if (!mon && dayOfWeekOf(save.clock.day) === 1) mon = structuredClone(save);
        if (mon && save.clock.day === at.def.day - 1 && at.def.id === mon.pendingEventDef?.id) {
          eve = structuredClone(save);
          throw new Captured();
        }
      },
    });
  } catch (e) {
    if (!(e instanceof Captured)) throw e;
  }
}, 600_000);

afterAll(() => {
  for (const k of KEYS) flags[k] = before[k];
});

describe("club prep — the store", () => {
  it("captured a league week (the Monday and the eve of the match day)", () => {
    expect(mon).toBeDefined();
    expect(eve).toBeDefined();
    expect(mon.clubPrep?.bootcampCost).toBeUndefined();
  });

  it("R471: the training week is what prepares the match — a study session, a rest day, or nothing", () => {
    // A Monday that trained nothing for the match (the coach may have studied it).
    const monday = structuredClone(mon);
    monday.training!.weekLog!.ran[0] = "develop";
    const study = week(monday, ["develop", "study", "style", "plays", "develop"]);
    expect(prepFocusOf(study)).toMatchObject({ focus: "study" });
    expect(clubPrepWeekOf(study)).toMatchObject({ kind: "league", focus: "study", dossier: "full" });
    const rest = week(monday, ["develop", "rest", "style", "plays", "develop"]);
    expect(prepFocusOf(rest)).toMatchObject({ focus: "rest" });
    const plain = week(monday, ["develop", "scrim", "style", "plays", "develop"]);
    expect(prepFocusOf(plain)).toMatchObject({ focus: "train" });
    expect(clubPrepWeekOf(plain)!.dossier).toBe("basic");
    expect([1, 2, 3]).toContain(clubPrepWeekOf(plain)!.weight);
    expect(clubPrepWeekOf(plain)!.stakes?.label).toBeDefined();
    // Neither scales the week's growth: they cost the day they take.
    for (const s of [study, rest, plain]) expect(clubPrepDevMult(s)).toBe(1);
    const same = { moraleFactors: {} };
    expect(clubPrepGrowth(study, same)).toBe(same);
  });

  it("R471: a session put on a day already gone does not count for this week's match", () => {
    const from = eve.clock.day;
    const late = week(eve, ["study", "study", "study", "study", "study"]);
    const before = weekSessionsOf(eve, eve.pendingEventDef!.day);
    const after = weekSessionsOf(late, eve.pendingEventDef!.day);
    const ran = eve.training!.weekLog!.ran.filter(Boolean).length;
    expect(ran).toBeGreaterThan(0);
    expect(after.slice(0, ran)).toEqual(before.slice(0, ran));
    // Today's own session has run too: nothing of the new week is left before the match unless a weekday is.
    expect(after.slice(ran).every((s) => s === "study")).toBe(true);
    expect(late.clock.day).toBe(from);
  });

  it("a bootcamp before a LAN: Monday only, charged once, chemistry, final for the week", () => {
    expect(bookBootcampFlow(mon).error).toBe("notAllowed"); // a league week has no LAN
    const lan = structuredClone(mon);
    const def = lan.pendingEventDef!;
    lan.pendingEventDef = { ...def, club: { ...def.club!, kind: "london" } as typeof def.club };
    const r = bookBootcampFlow(lan);
    expect(r.error).toBeUndefined();
    const cost = r.save.clubPrep!.bootcampCost!;
    expect(cost).toBeGreaterThan(0);
    expect(r.save.finances.balance).toBe(lan.finances.balance - cost);
    expect(r.save.squad[0].splitsTogether).toBeCloseTo(lan.squad[0].splitsTogether + CP.bootcampChemistry);
    expect(prepFocusOf(r.save)).toMatchObject({ focus: "bootcamp" });
    expect(clubPrepDevMult(r.save)).toBe(CP.devMult.bootcamp);
    const id = r.save.squad[0].id;
    expect(clubPrepGrowth(r.save, { moraleFactors: { [id]: 1.1 } }).moraleFactors[id]).toBeCloseTo(1.1 * CP.devMult.bootcamp);
    expect(bookBootcampFlow(r.save).error).toBe("booked");
    const tuesday = structuredClone(lan);
    tuesday.clock.day += 1;
    expect(bookBootcampFlow(tuesday).error).toBe("locked");
    const broke = structuredClone(lan);
    broke.finances.balance = -1e9;
    expect(bookBootcampFlow(broke).error).toBe("funds");
  });

  it("the series: both sides prepared, the brief and the coach's read", () => {
    const studied = structuredClone(eve);
    studied.training!.weekLog!.ran = studied.training!.weekLog!.ran.map((s, i) => (i === 0 ? "study" : s === "study" || s === "rest" ? "develop" : s));
    // A talk saved before R472 (the team talk went) is not read.
    Object.assign((studied.clubPrep ??= { seasonIndex: studied.clock.seasonIndex, week: 0 }), { talk: "fire", talkEventId: studied.pendingEventDef!.id });
    let save = advanceDayFlow(studied);
    expect(save.clock.day).toBe(save.pendingEventDef?.day);
    save = startEvent(setMatchdayModeFlow(save, "custom", "every"), true);
    const t = save.activeEvent!.tournament;
    const prepared = clubPrepRound(save, t);
    const user = prepared.teams.user;
    const oppId = Object.keys(prepared.teams).find((id) => id !== "user" && prepared.teams[id].prep);
    expect(user.prep).toMatchObject({ study: CP.studyBonus });
    expect(user.prep?.meter).toBeUndefined();
    expect(oppId).toBeDefined();
    expect(t.teams.user.prep).toBeUndefined();
    const brief = clubSeriesBriefOf(save)!;
    expect(brief.dossier.level).toBe("full");
    expect(brief).toMatchObject({ focus: "study" });

    let guard = 0;
    while (!pendingUserSeriesOf(save) && guard++ < 20) save = stepEventRound(save);
    const us = pendingUserSeriesOf(save)!;
    expect(us).toBeDefined();
    const meter = us.userSide === "a" ? us.state.matchday!.momentumA : us.state.matchday!.momentumB;
    expect(meter).toBe(0);
    const teams = userSeriesTeamsOf(save)!;
    expect((us.userSide === "a" ? teams.teamA : teams.teamB).prep?.study).toBe(CP.studyBonus);
    const played = playUserSeriesGameFlow(save);
    expect(pendingUserSeriesOf(played)!.state.games).toHaveLength(1);
    expect(coachReadOf(played).length).toBeLessThanOrEqual(2);
    expect(coachReadOf(save)).toEqual([]);
  });

  it("outside the club scope every hook hands its input back", () => {
    flags.clubEra = false;
    try {
      expect(prepFocusOf(mon)).toBeNull();
      expect(bookBootcampFlow(mon)).toEqual({ save: mon, error: "noPrepWeek" });
      const same = { moraleFactors: {} };
      expect(clubPrepGrowth(mon, same)).toBe(same);
      const t = { teams: {} } as unknown as Parameters<typeof clubPrepRound>[1];
      expect(clubPrepRound(mon, t)).toBe(t);
      expect(clubPrepWeekOf(mon)).toBeNull();
    } finally {
      flags.clubEra = true;
    }
  });
});
