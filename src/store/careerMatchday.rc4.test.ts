/**
 * rc4 F2 (R375–R376): the managed day always moves forward. Driven the way the
 * series room drives it — a series opens on its plan, its games are played one
 * at a time (or skipped to the coach at any moment), and the end's Continue is
 * ONE write (`continueUserSeriesFlow`) that lands on the next series' plan, the
 * day's stop or the event's end — every series opens on its plan (no game
 * played), its round comes after the last one, nothing comes back, and the
 * event is the one the classic step-by-step drive plays with the same answers.
 * Reloads (a JSON round trip of the save) at every step change nothing.
 */
import { afterEach, describe, expect, it } from "vitest";
import { FEATURES } from "@/config/balance";
import { qualifierDefsForWeek, regionalForQualifier } from "@/engine/career/calendar";
import type { CareerEventDef, CareerSave } from "@/engine/career/types";
import { isSeriesOver } from "@/engine/match";
import type { SeriesPlan } from "@/engine/types";
import {
  continueEventToNextDayFlow,
  continueUserSeriesFlow,
  createCareerSave,
  delegateUserSeriesFlow,
  isEventPaused,
  pendingUserSeriesOf,
  playUserSeriesNextFlow,
  setMatchdayLevelFlow,
  setUserSeriesPlanFlow,
  simEventToEnd,
  simRestOfEventFlow,
  startChampionshipSundayFlow,
  startEvent,
  stepEventRound,
  userSeriesDueOf,
  userSeriesTeamsOf,
  type CreateCareerInput,
} from "./careerFlow";
import { majorLobbyForTests } from "./careerMajorLobbyForTests";

const features = FEATURES as { matchdayStyles: boolean; matchdayDecisions: boolean };
const initial = { ...features };
afterEach(() => {
  features.matchdayStyles = initial.matchdayStyles;
  features.matchdayDecisions = initial.matchdayDecisions;
});
function on() {
  features.matchdayStyles = true;
  features.matchdayDecisions = true;
}

const INPUT: CreateCareerInput = {
  identity: {
    orgName: "Flow Test",
    abbrev: "FLW",
    managerName: "Bot",
    country: "BR",
    region: "EU",
    crestId: "shield",
    colors: { primary: "#f97316", secondary: "#fde68a" },
    buffType: "consistency",
  },
  difficulty: "normal",
  rosterKey: "balanced",
};

function onDay(save: CareerSave, def: CareerEventDef): CareerSave {
  const next = structuredClone(save);
  next.clock.day = def.day;
  next.pendingEventDef = def;
  next.unofficialOffer = null;
  next.pendingInsert = null;
  next.activeEvent = null;
  next.sponsorOffers = null;
  next.pendingOffers = [];
  next.pendingUnavailability = null;
  return next;
}

const base = createCareerSave(INPUT, 73_301);
const qualifier = qualifierDefsForWeek(0, 4).find((d) => d.region === "EU")!;
const regional = regionalForQualifier(qualifier)!;

/** A Manage event started from its lobby (watched, custom at every series). */
function managed(def: CareerEventDef, from: CareerSave = base, strong = false): CareerSave {
  const at = onDay(from, def);
  if (strong) for (const p of at.squad) p.overall = 99;
  return setMatchdayLevelFlow(startEvent(at, true), "manage");
}

/** Every series of the event, scorelines and game scores (the result, not the story). */
function digest(save: CareerSave): string {
  const t = save.activeEvent!.tournament;
  const rounds = [...t.swiss.rounds.map((r) => r.series), ...(t.playoffs?.rounds ?? []).map((r) => r.series)];
  return rounds
    .map((series) => series.map((x) => `${x.teamAId}-${x.teamBId}:${x.score.join("")}:${x.games.map((g) => g.score.join("")).join(".")}`).join(","))
    .join("|");
}

/** A round key's place in the event: the stage, then the round. */
const order = (key: string) => (key.startsWith("sw:") ? 0 : 1000) + Number(key.slice(3));

/** A plan far from the coach's: all in, marking their playmaker. */
const bold = (s: CareerSave): SeriesPlan => {
  const us = pendingUserSeriesOf(s)!;
  const { teamA, teamB } = userSeriesTeamsOf(s)!;
  const opp = us.userSide === "a" ? teamB : teamA;
  return { kickoff: "aggressive", ...(opp.playmakerIndex !== undefined ? { mark: opp.playmakerIndex } : {}) };
};

interface Script {
  /** Skip to the result after this many games of the n-th series (0 = from the plan); null = play it out. */
  skipAfter?: (n: number) => number | null;
  plan?: (s: CareerSave) => SeriesPlan;
  /** A reload (JSON round trip of the save) after every write. */
  reload?: boolean;
}

/**
 * The series room's path through the day: the due series opens on its plan,
 * the games one at a time (or the coach from any moment), then the end's
 * Continue. Stops at the day's stop (paused) or the event's end; returns the
 * round keys of the series met, in order.
 */
function manageDay(start: CareerSave, script: Script = {}): { save: CareerSave; keys: string[] } {
  const rt = (x: CareerSave) => (script.reload ? (JSON.parse(JSON.stringify(x)) as CareerSave) : x);
  let s = start;
  const keys: string[] = [];
  for (let guard = 0; guard < 200; guard++) {
    if (s.activeEvent!.tournament.stage === "finished" || isEventPaused(s)) break;
    const us = pendingUserSeriesOf(s);
    if (!us) {
      // The event screen: a due series opens at once (R376), never a round played around it.
      expect(userSeriesDueOf(s)).toBe(true);
      const opened = stepEventRound(s);
      expect(digest(opened)).toBe(digest(s));
      s = rt(opened);
      continue;
    }
    // A series always opens on its plan, in a round after the last one.
    expect(us.state.games).toHaveLength(0);
    expect(userSeriesDueOf(s)).toBe(false);
    if (keys.length > 0) expect(order(us.roundKey)).toBeGreaterThan(order(keys[keys.length - 1]));
    keys.push(us.roundKey);
    const skipAt = script.skipAfter?.(keys.length - 1) ?? null;
    if (script.plan) s = rt(setUserSeriesPlanFlow(s, script.plan(s)));
    if (skipAt === 0) s = rt(delegateUserSeriesFlow(s));
    while (!isSeriesOver(pendingUserSeriesOf(s)!.state)) {
      s = rt(playUserSeriesNextFlow(s));
      if (skipAt !== null && pendingUserSeriesOf(s)!.state.games.length >= skipAt && !isSeriesOver(pendingUserSeriesOf(s)!.state)) {
        s = rt(delegateUserSeriesFlow(s));
      }
    }
    // The end's Continue: one write, forward.
    const next = continueUserSeriesFlow(s);
    expect(next).not.toBe(s);
    s = rt(next);
    const after = pendingUserSeriesOf(s);
    if (after) {
      expect(after.roundKey).not.toBe(us.roundKey);
      expect(after.state.games).toHaveLength(0);
    } else {
      // Read as a plain string: the loop's opening check narrows the stage, and TS keeps that past the writes above.
      const stage: string = s.activeEvent!.tournament.stage;
      expect(stage === "finished" || isEventPaused(s)).toBe(true);
    }
  }
  return { save: s, keys };
}

/** rc9's classic drive: one round per step, the series answered between steps. Stops at the pause. */
function stepDrive(start: CareerSave, script: Script = {}): CareerSave {
  let s = start;
  let n = 0;
  for (let guard = 0; guard < 400; guard++) {
    if (s.activeEvent!.tournament.stage === "finished" || isEventPaused(s)) break;
    const pending = pendingUserSeriesOf(s);
    if (pending && !isSeriesOver(pending.state)) {
      const skipAt = script.skipAfter?.(n) ?? null;
      n += 1;
      if (script.plan) s = setUserSeriesPlanFlow(s, script.plan(s));
      if (skipAt === 0) s = delegateUserSeriesFlow(s);
      while (!isSeriesOver(pendingUserSeriesOf(s)!.state)) {
        s = playUserSeriesNextFlow(s);
        if (skipAt !== null && pendingUserSeriesOf(s)!.state.games.length >= skipAt && !isSeriesOver(pendingUserSeriesOf(s)!.state)) {
          s = delegateUserSeriesFlow(s);
        }
      }
    } else {
      s = stepEventRound(s);
    }
  }
  return s;
}

describe("rc4 F2: the managed day always moves forward (R375)", () => {
  it("a regional (Swiss then the bracket): plan → games → end → the next plan, the same event as the step drive", () => {
    on();
    const start = managed(regional);
    const { save, keys } = manageDay(start);
    expect(save.activeEvent!.tournament.stage).toBe("finished");
    expect(keys.length).toBeGreaterThanOrEqual(3);
    expect(digest(save)).toBe(digest(stepDrive(start)));
    expect(save.activeEvent!.rngState).toBe(stepDrive(start).activeEvent!.rngState);
    // The player's own plan too.
    expect(digest(manageDay(start, { plan: bold }).save)).toBe(digest(stepDrive(start, { plan: bold })));
  });

  it("skip to the result from every moment (the plan, after each game): the same event, still forward", () => {
    on();
    const start = managed(regional);
    const watched = digest(manageDay(start).save);
    for (const k of [0, 1, 2]) {
      const { save, keys } = manageDay(start, { skipAfter: () => k });
      expect(save.activeEvent!.tournament.stage).toBe("finished");
      expect(keys.length).toBeGreaterThanOrEqual(3);
      // The coach's plan either way: watched or skipped, the same games (rc9 R240).
      expect(digest(save)).toBe(watched);
    }
    // Mixed: the first series skipped from the plan, the second after one game, the rest played.
    const mixed = manageDay(start, { plan: bold, skipAfter: (n) => (n === 0 ? 0 : n === 1 ? 1 : null) });
    expect(digest(mixed.save)).toBe(digest(stepDrive(start, { plan: bold, skipAfter: (n) => (n === 0 ? 0 : n === 1 ? 1 : null) })));
  });

  it("a reload after every write (plan, each game, each end, each continue) plays the same day", () => {
    on();
    const start = managed(regional);
    const plain = manageDay(start, { plan: bold });
    const reloaded = manageDay(start, { plan: bold, reload: true });
    expect(reloaded.keys).toEqual(plain.keys);
    expect(digest(reloaded.save)).toBe(digest(plain.save));
  });

  it("the qualifier (Swiss only): the last series' Continue lands on the day's result", () => {
    on();
    for (const strong of [false, true]) {
      const { save, keys } = manageDay(managed(qualifier, base, strong));
      expect(save.activeEvent!.tournament.stage).toBe("finished");
      expect(pendingUserSeriesOf(save)).toBeNull();
      expect(keys.every((k) => k.startsWith("sw:"))).toBe(true);
      expect(keys.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("a single tie (a league matchday or a Cup tie): one plan, one end, then the event's result", () => {
    on();
    const tie: CareerEventDef = { ...regional, layout: { stage: "none", bracket: "round" } };
    const start = managed(tie);
    expect(userSeriesDueOf(start)).toBe(true);
    const { save, keys } = manageDay(start);
    expect(keys).toEqual(["po:0"]);
    expect(save.activeEvent!.tournament.stage).toBe("finished");
    expect(digest(save)).toBe(digest(stepDrive(start)));
  });

  it("a Major: Saturday's last Continue lands on the pause; Sunday opens its first series on its plan", { timeout: 120_000 }, () => {
    on();
    const lobby = majorLobbyForTests();
    for (const p of lobby.squad) p.overall = 99;
    const start = setMatchdayLevelFlow(startEvent(lobby, true), "manage");
    const sat = manageDay(start);
    expect(isEventPaused(sat.save)).toBe(true);
    expect(pendingUserSeriesOf(sat.save)).toBeNull();
    expect(digest(sat.save)).toBe(digest(stepDrive(start)));
    // Championship Sunday: one day on, the title card, then the room.
    const sunday = startChampionshipSundayFlow(continueEventToNextDayFlow(sat.save), true);
    expect(sunday.clock.day).toBe(sat.save.clock.day + 1);
    expect(userSeriesDueOf(sunday)).toBe(true);
    const sun = manageDay(sunday);
    expect(sun.save.activeEvent!.tournament.stage).toBe("finished");
    expect(sun.keys.every((k) => k.startsWith("po:"))).toBe(true);
    expect(order(sun.keys[0])).toBeGreaterThan(order(sat.keys[sat.keys.length - 1]));
    expect(digest(sun.save)).toBe(digest(stepDrive(sunday)));
  });
});

describe("rc4 F2: continue and due refuse what is not theirs (R375–R376)", () => {
  it("continue is the SAME save without a finished series: none open, one not over", () => {
    on();
    const start = managed(regional);
    expect(continueUserSeriesFlow(start)).toBe(start);
    const opened = stepEventRound(start);
    expect(pendingUserSeriesOf(opened)).not.toBeNull();
    expect(continueUserSeriesFlow(opened)).toBe(opened);
    const one = playUserSeriesNextFlow(opened);
    expect(isSeriesOver(pendingUserSeriesOf(one)!.state)).toBe(false);
    expect(continueUserSeriesFlow(one)).toBe(one);
  });

  it("due: at a managed day's start only; never while a series is open, in Watch or Result, or once finished", () => {
    on();
    const start = managed(regional);
    expect(userSeriesDueOf(start)).toBe(true);
    expect(userSeriesDueOf(stepEventRound(start))).toBe(false);
    const watch = setMatchdayLevelFlow(startEvent(onDay(base, regional), true), "watch");
    expect(userSeriesDueOf(watch)).toBe(false);
    const instant = setMatchdayLevelFlow(startEvent(onDay(base, regional), false), "manage");
    expect(userSeriesDueOf(instant)).toBe(false);
    expect(userSeriesDueOf(manageDay(start).save)).toBe(false);
  });

  it("switched to Watch mid-series (the coach plays it out): continue is the classic one step", () => {
    on();
    const opened = stepEventRound(managed(regional));
    const one = playUserSeriesNextFlow(setUserSeriesPlanFlow(opened, bold(opened)));
    const watch = setMatchdayLevelFlow(one, "watch");
    expect(isSeriesOver(pendingUserSeriesOf(watch)!.state)).toBe(true);
    const next = continueUserSeriesFlow(watch);
    expect(next).toEqual(stepEventRound(watch));
    expect(pendingUserSeriesOf(next)).toBeNull();
  });
});

describe("the way out of a played event (v2.3.13, R452)", () => {
  it("from the first plan, ends exactly where the instant result does", () => {
    on();
    const out = simRestOfEventFlow(stepEventRound(managed(qualifier)));
    expect(out.activeEvent!.tournament.stage).toBe("finished");
    expect(out.activeEvent!.userSeries ?? null).toBeNull();
    const instant = simEventToEnd(setMatchdayLevelFlow(startEvent(onDay(base, qualifier), false), "manage"));
    expect(digest(out)).toBe(digest(instant));
  });

  it("keeps the games already played of the series it leaves", () => {
    on();
    const plan = stepEventRound(managed(qualifier));
    const mid = playUserSeriesNextFlow(setUserSeriesPlanFlow(plan, bold(plan)));
    const first = pendingUserSeriesOf(mid)!;
    expect(first.state.games).toHaveLength(1);
    const out = simRestOfEventFlow(mid);
    expect(out.activeEvent!.tournament.stage).toBe("finished");
    const series = out.activeEvent!.tournament.swiss.rounds[0].series.find(
      (x) => x.teamAId === first.state.teamAId && x.teamBId === first.state.teamBId,
    )!;
    expect(series.games[0].score).toEqual(first.state.games[0].score);
  });

  it("stops at Saturday's end of a two-day event, and Sunday asks again", () => {
    on();
    const out = simRestOfEventFlow(stepEventRound(managed(regional, base, true)));
    expect(isEventPaused(out) || out.activeEvent!.tournament.stage === "finished").toBe(true);
    expect(simRestOfEventFlow(out)).toBe(out);
  });

  it("does nothing without an event", () => {
    expect(simRestOfEventFlow(base)).toBe(base);
  });
});
