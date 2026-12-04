/**
 * v2.3.0-rc.3 club prep (SPEC-PYRAMID §3, PREP-REPORT.md): the store side.
 * One EU partner takeover is played to its first league week; the Monday and
 * the eve of the match day are captured, and the actions, the training hooks
 * and the series hook are checked on those saves.
 */
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { CAREER_CLUB, CAREER_CLUB_PREP as CP, CAREER_PLAN, FEATURES } from "@/config/balance";
import { dayOfWeekOf } from "@/engine/career/calendar";
import { realOrgChoicesFor } from "@/engine/career/orgProfile";
import type { CareerSave } from "@/engine/career/types";
import type { PackageEffect } from "@/engine/career/training";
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
import {
  clubPrepDevMult,
  clubPrepEffect,
  clubPrepGrowth,
  clubPrepRound,
  clubPrepWeekOf,
  clubSeriesBriefOf,
  coachReadOf,
  prepDefOf,
  prepFocusOf,
  setPrepFocusFlow,
  setTeamTalkFlow,
} from "./clubPrepFlow";

const flags = FEATURES as unknown as Record<string, boolean>;
const KEYS = ["clubEra", "realOrgStart", "matchdayStyles", "matchdayDecisions"];
const before: Record<string, boolean> = {};
let mon: CareerSave;
let eve: CareerSave;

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
    expect(mon.clubPrep?.focus).toBeUndefined();
  });

  it("the coach's focus until the player picks; the focus actions and their errors", () => {
    const coach = prepFocusOf(mon)!;
    expect(coach.byCoach).toBe(true);
    expect(["study", "train"]).toContain(coach.focus);
    const study = setPrepFocusFlow(mon, "study");
    expect(study.error).toBeUndefined();
    expect(study.save.clubPrep).toMatchObject({ seasonIndex: mon.clock.seasonIndex, focus: "study" });
    expect(prepFocusOf(study.save)).toMatchObject({ focus: "study", byCoach: false });
    expect(clubPrepDevMult(study.save)).toBe(CP.devMult.study);
    expect(setPrepFocusFlow(mon, "bootcamp").error).toBe("notAllowed");
    expect(setPrepFocusFlow(mon, "sharpen").error).toBe("noStyle");
    expect(setPrepFocusFlow(mon, "sharpen", "counter").save.clubPrep).toMatchObject({ focus: "sharpen", style: "counter" });
    expect(setPrepFocusFlow(study.save, null).save.clubPrep?.focus).toBeUndefined();
    const view = clubPrepWeekOf(study.save)!;
    expect(view).toMatchObject({ kind: "league", focus: "study", dossier: "full", canChange: true });
    expect(view.stakes?.label).toBeDefined();
    expect([1, 2, 3]).toContain(view.weight);
  });

  it("the dev multiplier and rest's load go through the training hooks", () => {
    const study = setPrepFocusFlow(mon, "study").save;
    const id = study.squad[0].id;
    const g = clubPrepGrowth(study, { moraleFactors: { [id]: 1.1 } });
    expect(g.moraleFactors[id]).toBeCloseTo(1.1 * CP.devMult.study);
    const rest = setPrepFocusFlow(mon, "rest").save;
    const fx = { wearPerWeek: 1 } as PackageEffect;
    expect(clubPrepEffect(rest, fx).wearPerWeek).toBe(CAREER_PLAN.workloads.light.wearPerWeek);
    expect(clubPrepEffect(study, fx)).toBe(fx);
    const train = setPrepFocusFlow(mon, "train").save;
    const same = { moraleFactors: {} };
    expect(clubPrepGrowth(train, same)).toBe(same);
  });

  it("a bootcamp before a LAN: Monday only, charged once, chemistry, final for the week", () => {
    const lan = structuredClone(mon);
    const def = lan.pendingEventDef!;
    lan.pendingEventDef = { ...def, club: { ...def.club!, kind: "london" } as typeof def.club };
    const r = setPrepFocusFlow(lan, "bootcamp");
    expect(r.error).toBeUndefined();
    const cost = r.save.clubPrep!.bootcampCost!;
    expect(cost).toBeGreaterThan(0);
    expect(r.save.finances.balance).toBe(lan.finances.balance - cost);
    expect(r.save.squad[0].splitsTogether).toBeCloseTo(lan.squad[0].splitsTogether + CP.bootcampChemistry);
    expect(setPrepFocusFlow(r.save, "rest").error).toBe("booked");
    const broke = structuredClone(lan);
    broke.finances.balance = -1e9;
    expect(setPrepFocusFlow(broke, "bootcamp").error).toBe("funds");
  });

  it("the player's talk is stored for the event", () => {
    const r = setTeamTalkFlow(mon, "fire");
    expect(r.save.clubPrep).toMatchObject({ talk: "fire", talkEventId: mon.pendingEventDef!.id });
    expect(setTeamTalkFlow(r.save, null).save.clubPrep?.talk).toBeUndefined();
  });

  it("the series: both sides prepared, the meter opens at the talk's level, the brief and the coach's read", () => {
    let save = setTeamTalkFlow(setPrepFocusFlow(eve, "study").save, "fire").save;
    save = advanceDayFlow(save);
    expect(save.clock.day).toBe(save.pendingEventDef?.day);
    // The match day locks the focus.
    expect(setPrepFocusFlow(save, "rest").error).toBe("locked");
    save = startEvent(setMatchdayModeFlow(save, "custom", "every"), true);
    const t = save.activeEvent!.tournament;
    const prepared = clubPrepRound(save, t);
    const user = prepared.teams.user;
    const oppId = Object.keys(prepared.teams).find((id) => id !== "user" && prepared.teams[id].prep);
    expect(user.prep).toMatchObject({ study: CP.studyBonus, meter: CP.fireMeter, fire: true });
    expect(oppId).toBeDefined();
    expect(t.teams.user.prep).toBeUndefined();
    const brief = clubSeriesBriefOf(save)!;
    expect(brief.dossier.level).toBe("full");
    expect(brief).toMatchObject({ talk: "fire", talkByCoach: false, focus: "study" });

    let guard = 0;
    while (!pendingUserSeriesOf(save) && guard++ < 20) save = stepEventRound(save);
    const us = pendingUserSeriesOf(save)!;
    expect(us).toBeDefined();
    const meter = us.userSide === "a" ? us.state.matchday!.momentumA : us.state.matchday!.momentumB;
    expect(meter).toBe(CP.fireMeter);
    const teams = userSeriesTeamsOf(save)!;
    expect((us.userSide === "a" ? teams.teamA : teams.teamB).prep?.fire).toBe(true);
    // A talk change before game 1 re-reads the meter; after game 1 it is locked.
    const calm = setTeamTalkFlow(save, "calm").save;
    const us2 = pendingUserSeriesOf(calm)!;
    expect(us2.userSide === "a" ? us2.state.matchday!.momentumA : us2.state.matchday!.momentumB).toBe(0);
    const played = playUserSeriesGameFlow(save);
    expect(pendingUserSeriesOf(played)!.state.games).toHaveLength(1);
    expect(setTeamTalkFlow(played, "calm").error).toBe("locked");
    expect(coachReadOf(played).length).toBeLessThanOrEqual(2);
    expect(coachReadOf(save)).toEqual([]);
  });

  it("outside the club scope every hook hands its input back", () => {
    flags.clubEra = false;
    try {
      expect(prepFocusOf(mon)).toBeNull();
      expect(setPrepFocusFlow(mon, "study")).toEqual({ save: mon, error: "noPrepWeek" });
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
