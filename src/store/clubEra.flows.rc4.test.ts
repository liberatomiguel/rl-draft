/**
 * Club era rc.4 (front F1, docs/club-era/RC4-SPEC.md §F1.7): the event flows,
 * played the HQ way. Four runs of the 2027 season from a takeover — an EU
 * partner and an NA open club, each once with every series tilted the user's way (the win
 * path: London, the Opens, the Cup to its final, the Finale) and once against
 * it (the loss path: out of London on Saturday, the Cup's first round, every
 * league round lost). Each day that holds an event or a weekend stop is
 * checked: an eliminated side never plays again in that event; a lower-bracket
 * drop or a league loss is never called an elimination; the evening stop
 * exists only before a two-day event's second day and names that day from the
 * calendar; preparation never names a stage the event lacks; the HQ card says
 * a single series is a match.
 */
import { writeFileSync } from "node:fs";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { CAREER_CLUB, FEATURES } from "@/config/balance";
import { CAREER_EN } from "@/content/copy.career.en";
import { TOURNAMENT_UI } from "@/content/copy.en";
import { clubEventDef, dateOfDay, isTwoDayEvent, playoffsDayFor } from "@/engine/career/calendar";
import { realOrgChoicesFor } from "@/engine/career/orgProfile";
import { championshipBucketsAhead } from "@/engine/career/sunday";
import type { CareerEventDef, CareerSave, MailItem } from "@/engine/career/types";
import { buildWorldAtCreation, computeStars } from "@/engine/career/worldSim";
import { isLayoutBracket, lossEliminates } from "@/engine/eventLayouts";
import { atPlayoffsStart } from "@/engine/tournament";
import type { PlayoffRoundName, Region, TournamentState } from "@/engine/types";
import { userSeriesStatus } from "@/components/career/event/eventPlayback";
import { formatLineOf } from "@/components/career/event/WeekendPlan";
import { isSundaySpectator } from "@/components/career/event/weekendView";
import { eventDayViewOf, openFinalsOf } from "@/components/career/hub/eventDayView";
import { resolveMail } from "@/components/career/news/newsText";
import { playArcCareer } from "./careerArcBot";
import { pendingDecisionsOf } from "./careerDecisions";
import { createCareerSave, declineBidFlow, finishEvent, isChampionshipSunday, isEventPaused, resolveInsertFlow, simEventToEnd, startChampionshipSundayFlow, startEvent } from "./careerFlow";
import { playsDayTwo, sundayAheadOf, startSundayFlow } from "./careerSunday";
import { approveTrainingProposalFlow } from "./careerTraining";

const C = CAREER_EN;
const ERA: number = CAREER_CLUB.fromSeasonIndex;
const flags = FEATURES as unknown as Record<string, boolean>;
const ON = ["clubEra", "realOrgStart", "board", "worldLife", "lockerRoom", "mediaDays", "fanFeed", "endlessVariety", "eventFormats", "matchdayStyles", "matchdayDecisions", "matchdayBoxScore"];
const before: Record<string, boolean> = {};
beforeAll(() => {
  for (const k of ON) {
    before[k] = flags[k];
    flags[k] = true;
  }
});
afterAll(() => {
  for (const k of ON) flags[k] = before[k];
});

function takeover(region: Region, ref: string | null, seed: number): CareerSave {
  const world = computeStars(buildWorldAtCreation(seed, ERA), { seasonIndex: ERA, careerSeed: seed, difficulty: "normal" });
  const list = realOrgChoicesFor(region, { careerSeed: seed, seasonIndex: ERA, difficulty: "normal", world });
  const pick = (ref ? list.find((o) => o.ref === ref) : list[list.length - 1])!;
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

interface UserSeries {
  stage: "swiss" | "playoffs";
  round: PlayoffRoundName | null;
  won: boolean;
}

function userSeriesOf(t: TournamentState): UserSeries[] {
  const out: UserSeries[] = [];
  const mine = (s: { teamAId: string; teamBId: string }) => s.teamAId === "user" || s.teamBId === "user";
  for (const r of t.swiss.rounds) for (const s of r.series) if (mine(s)) out.push({ stage: "swiss", round: null, won: s.winnerTeamId === "user" });
  for (const r of t.playoffs?.rounds ?? []) for (const s of r.series) if (mine(s)) out.push({ stage: "playoffs", round: r.name, won: s.winnerTeamId === "user" });
  return out;
}

/** Every other side of the bracket weaker (the win path) or stronger (the loss path) than the user. */
function tilt(save: CareerSave, edge: number): CareerSave {
  const ev = save.activeEvent;
  if (!ev) return save;
  for (const [id, team] of Object.entries(ev.tournament.teams)) {
    if (id === "user") continue;
    ev.tournament.teams[id] = { ...team, rating: { ...team.rating, total: team.rating.total - edge } };
  }
  return save;
}

interface FlowLog {
  /** event id → kind, the user's series and whether they were out before a later series. */
  events: Map<string, { kind: string; series: UserSeries[]; outAt: number | null; afterOut: number }>;
  problems: string[];
  sundayStops: { eventId: string; kind: string; playing: boolean; dow: number; spectatorNext: boolean | null }[];
  londonSaturdayOut: { seedsHadUser: boolean; playsDayTwo: boolean } | null;
  singleDayCards: { stage: string | null; cta: string | null; kind: string }[];
}

const KIND = (def: CareerEventDef) => def.club?.kind ?? (def.tier === "t2" || def.tier === "t3" ? "unofficial" : def.tier);

/**
 * RC4_F1_DUMP=<dir> (off by default): the first save at each HQ moment, in the
 * career store's persisted shape, for the screen shots (loaded into localStorage).
 */
const DUMP = process.env.RC4_F1_DUMP ?? "";
const dumped = new Set<string>();
function dump(key: string, save: CareerSave): void {
  if (!DUMP || dumped.has(key)) return;
  dumped.add(key);
  const state = { slots: [save, null, null], activeSlot: 0, achievements: { unlocked: {}, worldsWonOn: {} } };
  writeFileSync(`${DUMP}/f1-${key}.json`, JSON.stringify({ state, version: 3 }));
}

function playSeason(label: string, start: CareerSave, region: Region, seed: number, edge: number): FlowLog {
  const log: FlowLog = { events: new Map(), problems: [], sundayStops: [], londonSaturdayOut: null, singleDayCards: [] };
  const problem = (save: CareerSave, text: string) => log.problems.push(`d${save.clock.day}: ${text}`);
  const resolveHolds = (input: CareerSave): CareerSave => {
    let save = input;
    for (const d of pendingDecisionsOf(save)) {
      if (!d.holds) continue;
      if (d.kind === "insert" && save.pendingInsert) save = resolveInsertFlow(save, "a").save;
      else if (d.kind === "training") save = approveTrainingProposalFlow(save).save;
      else if (d.kind === "bid") save = declineBidFlow(save, d.id);
    }
    return save;
  };
  const check = (save: CareerSave, def: CareerEventDef) => {
    // The format line and the HQ card's stage never name what the event lacks.
    const line = formatLineOf(C, def);
    if (def.club && /Sunday's/.test(line)) problem(save, `${def.id} format line names Sunday's regional: ${line}`);
    const view = eventDayViewOf(save, C, TOURNAMENT_UI.roundNames, def, save.clock.day);
    const noSwiss = def.format === "single" || (def.layout && def.layout.stage !== "swiss" && def.layout.stage !== "gsl8" && def.layout.stage !== "groups4");
    if (noSwiss && view.stage && /Swiss/.test(view.stage)) problem(save, `${def.id} stage says Swiss: ${view.stage}`);
    if (view.shape === "single") log.singleDayCards.push({ stage: view.stage, cta: view.cta, kind: KIND(def) });
    if (view.cta && /day$/.test(view.cta)) {
      const named = C.rc4Flows.continueToDay(dateOfDay(save.clock.seasonIndex, playoffsDayFor(def), save).dow);
      if (view.cta !== named) problem(save, `${def.id} CTA ${view.cta} is not the calendar's day (${named})`);
    }
  };
  const playDay = (input: CareerSave): CareerSave => {
    let save = input;
    for (let step = 0; step < 10; step++) {
      const top = pendingDecisionsOf(save).find((d) => !d.parked) ?? null;
      if (!top || (top.kind !== "event" && top.kind !== "sunday")) return save;
      if (top.kind === "sunday") {
        const ahead = sundayAheadOf(save);
        if (!ahead) {
          problem(save, "sunday decision without a Sunday ahead");
          return save;
        }
        // R361: the evening stop is a two-day event's, the night before its second day.
        if (ahead.kind !== "championship" || !isTwoDayEvent(ahead.def) || ahead.sundayDay !== save.clock.day + 1 || ahead.def.club?.kind === "cup" || ahead.def.club?.kind === "league") {
          problem(save, `evening stop for ${ahead.def.id} (${ahead.kind}) on day ${save.clock.day}`);
        }
        const t = save.activeEvent?.tournament ?? null;
        dump(`${label}-sunday-${ahead.playing ? "playing" : "out"}-${ahead.def.club?.kind ?? ahead.def.tier}`, save);
        if (t?.layout?.bracket === "double24" && t.userEliminated && !log.londonSaturdayOut) {
          log.londonSaturdayOut = { seedsHadUser: t.playoffs?.seeds.includes("user") ?? false, playsDayTwo: playsDayTwo(t) };
        }
        if (t?.playoffs && ahead.playing) {
          const buckets = championshipBucketsAhead(t.playoffs.format, t.playoffs.rounds.length);
          if (t.layout?.bracket === "double24" && buckets.includes("quarters")) problem(save, "London's Sunday briefing offers a quarterfinal");
        }
        let res = startSundayFlow(save, null, "watch");
        if (res.error === "decisionPending") res = startSundayFlow(resolveHolds(save), null, "watch");
        if (res.error) {
          problem(save, `startSunday refused: ${res.error}`);
          return save;
        }
        log.sundayStops.push({
          eventId: ahead.def.id,
          kind: ahead.kind,
          playing: ahead.playing,
          dow: dateOfDay(save.clock.seasonIndex, ahead.sundayDay, save).dow,
          spectatorNext: res.save.activeEvent ? isSundaySpectator(res.save) : null,
        });
        save = res.save;
        continue;
      }
      const def = save.activeEvent?.def ?? save.pendingEventDef!;
      if (!save.activeEvent) {
        dump(`${label}-event-${KIND(def)}`, save);
        // Later in the season too: a league round once its table has started, a Cup tie past its first rounds.
        const late = def.club?.kind === "cup" ? 3 : 4;
        if ((def.club?.round ?? 0) >= late) dump(`${label}-event-${KIND(def)}-late`, save);
      }
      check(save, def);
      const rec = log.events.get(def.id) ?? { kind: KIND(def), series: [], outAt: null, afterOut: 0 };
      log.events.set(def.id, rec);
      const seen = save.activeEvent ? userSeriesOf(save.activeEvent.tournament).length : 0;
      if (!save.activeEvent) {
        save = startEvent(save, true);
        if (!save.activeEvent) {
          problem(save, `could not start ${def.id}`);
          return save;
        }
        save = tilt(save, edge);
      }
      if (isChampionshipSunday(save) && atPlayoffsStart(save.activeEvent!.tournament)) save = startChampionshipSundayFlow(save, false);
      else save = simEventToEnd(save);
      const t = save.activeEvent!.tournament;
      const fresh = userSeriesOf(t).slice(seen);
      if (rec.outAt !== null) rec.afterOut += fresh.length;
      rec.series.push(...fresh);
      if (t.userEliminated && rec.outAt === null) rec.outAt = save.clock.day;
      // Saturday evening of a two-day event: the HQ's evening stop comes next (the "sunday" decision above).
      if (isEventPaused(save)) continue;
      if (t.stage === "finished") {
        save = finishEvent(save);
        continue;
      }
      return save;
    }
    return save;
  };
  playArcCareer({ region, difficulty: "normal", policy: "tuned", seed, seasons: 1, startFrom: start, budgetMs: 240_000, lockerDay: playDay });
  return log;
}

/** The status line a user series gets (eventPlayback.userSeriesStatus) with the event's own context. */
function statusOf(def: { club?: CareerEventDef["club"] }, t: TournamentState | null, s: UserSeries): ReturnType<typeof userSeriesStatus> {
  const clubDay = def.club?.kind === "league" || def.club?.kind === "chal" ? "league" : def.club?.kind === "cup" ? "cup" : null;
  return userSeriesStatus(
    { order: 0, stage: s.stage, stageIndex: 0, key: "x", name: s.round, roundNo: 1, series: [] } as never,
    { teamAId: "user", teamBId: "opp", winnerTeamId: s.won ? "user" : "opp", score: [0, 0], games: [] } as never,
    { swissWinsAfter: 0, swissLossesAfter: 0, winsToAdvance: 3, lossesToEliminate: 3, playoffFormat: t?.playoffs?.format ?? null, clubDay },
  );
}

describe("club era rc.4 flows (F1): played the HQ way, a win path and a loss path", () => {
  const runs: Record<string, FlowLog> = {};
  const run = (key: string, region: Region, ref: string | null, seed: number, edge: number) => {
    runs[key] ??= playSeason(key, takeover(region, ref, seed), region, seed, edge);
    return runs[key];
  };

  for (const [key, region, ref, seed, edge] of [
    ["euWin", "EU", "karmine-corp", 9100, 40],
    ["euLoss", "EU", "karmine-corp", 9100, -40],
    ["naOpenWin", "NA", null, 9200, 40],
    ["naOpenLoss", "NA", null, 9200, -40],
  ] as const) {
    it(`${key}: no series after elimination, no stray evening stop, no stage the event lacks`, () => {
      const log = run(key, region, ref, seed, edge);
      expect(log.problems).toEqual([]);
      for (const [id, e] of log.events) {
        expect(e.afterOut, `${id}: series after the user was out`).toBe(0);
      }
      // Every evening stop is a two-day event's, the night before a Sunday on the calendar.
      for (const stop of log.sundayStops) {
        expect(stop.dow, stop.eventId).toBe(7);
        expect(C.rc4Flows.startDay(stop.dow)).toBe("Start Sunday");
        if (stop.spectatorNext !== null) expect(stop.spectatorNext, stop.eventId).toBe(!stop.playing);
      }
      // A single-series day reads as a match: a plain stage, the match button.
      for (const card of log.singleDayCards) {
        expect(card.stage ?? "", card.kind).toMatch(/^(League round \d+|Challenger round \d+|Cup · .+)$/);
        if (card.cta) expect(card.cta).toBe(C.rc4Flows.toMatch);
      }
    }, 300_000);
  }

  it("the win path: London, the Cup and its final, the league; a lower-bracket move is never an elimination", () => {
    const log = run("euWin", "EU", "karmine-corp", 9100, 40);
    const kinds = new Map<string, { w: number; l: number }>();
    for (const e of log.events.values()) {
      const k = kinds.get(e.kind) ?? { w: 0, l: 0 };
      for (const s of e.series) {
        if (s.won) k.w += 1;
        else k.l += 1;
      }
      kinds.set(e.kind, k);
    }
    expect(kinds.get("london")?.w ?? 0).toBeGreaterThan(0);
    expect(kinds.get("cup")?.w ?? 0).toBeGreaterThan(0);
    expect(kinds.get("league")?.w ?? 0).toBeGreaterThan(0);
    // A league round won is a table result: no "through", no "champions".
    expect(statusOf({ club: { kind: "league", region: "EU", round: 3 } }, null, { stage: "playoffs", round: "matchday", won: true })).toBeNull();
    expect(statusOf({ club: { kind: "cup", region: "EU", round: 2 } }, null, { stage: "playoffs", round: "matchday", won: true })).toBe("advancing");
  }, 300_000);

  it("the loss path: out of London on Saturday is out (no Sunday as a player), a league loss is not an elimination", () => {
    const log = run("euLoss", "EU", "karmine-corp", 9100, -40);
    // Miguel's Kick-Off report: the side knocked out on Saturday was still a bracket seed and read as playing.
    expect(log.londonSaturdayOut, "the loss path reaches London's Saturday evening out").not.toBeNull();
    expect(log.londonSaturdayOut!.seedsHadUser).toBe(true);
    expect(log.londonSaturdayOut!.playsDayTwo).toBe(false);
    const london = log.sundayStops.find((s) => s.eventId.endsWith(":club:london"));
    expect(london?.playing).toBe(false);
    expect(london?.spectatorNext).toBe(true);
    const leagueLosses = [...log.events.values()].filter((e) => e.kind === "league").flatMap((e) => e.series.filter((s) => !s.won));
    expect(leagueLosses.length).toBeGreaterThan(0);
    for (const s of leagueLosses) expect(statusOf({ club: { kind: "league", region: "EU", round: 1 } }, null, s)).toBeNull();
    const cupLoss = [...log.events.values()].find((e) => e.kind === "cup" && e.series.some((s) => !s.won));
    expect(cupLoss, "the loss path goes out of the Cup").toBeTruthy();
    expect(statusOf({ club: { kind: "cup", region: "EU", round: 1 } }, null, { stage: "playoffs", round: "matchday", won: false })).toBe("eliminated");
  }, 300_000);

  it("a move to the lower bracket is never an elimination, the bracket's own last loss is", () => {
    expect(isLayoutBracket("double24")).toBe(true);
    let upperLosses = 0;
    for (const log of [run("euWin", "EU", "karmine-corp", 9100, 40), run("euLoss", "EU", "karmine-corp", 9100, -40)]) {
      for (const [id, e] of log.events) {
        if (e.kind !== "london") continue;
        for (const s of e.series) {
          if (s.won || !s.round) continue;
          const status = statusOf({}, { playoffs: { format: "double24" } } as TournamentState, s);
          // An upper-bracket loss drops the side to the lower bracket: no status, never "Out of the event".
          if (s.round.startsWith("ub_")) {
            upperLosses += 1;
            expect(status, `${id} ${s.round}`).toBeNull();
            expect(lossEliminates("double24", s.round)).toBe(false);
          } else {
            expect(status, `${id} ${s.round}`).toBe("eliminated");
          }
        }
      }
    }
    expect(upperLosses, "the loss path drops to London's lower bracket at least once").toBeGreaterThan(0);
  }, 300_000);

  it("the NA open club: the Kick-Off Open's Swiss names its finals, the Series stops and the Opens play through", () => {
    const win = run("naOpenWin", "NA", null, 9200, 40);
    const loss = run("naOpenLoss", "NA", null, 9200, -40);
    const kindsOf = (log: FlowLog) => new Set([...log.events.values()].filter((e) => e.series.length).map((e) => e.kind));
    expect(kindsOf(win).has("kopen")).toBe(true);
    expect(kindsOf(loss).has("kopen")).toBe(true);
    expect(kindsOf(win).has("series") || kindsOf(loss).has("series")).toBe(true);
    // The Swiss group's line names the Open's finals and its day, never "Sunday's Regional".
    const group = clubEventDef(ERA, { kind: "kopen", region: "NA", phase: "swiss", group: 1 });
    const line = formatLineOf(C, group);
    expect(line).toContain("NA Kick-Off Open finals");
    expect(line).not.toContain("Sunday");
    // Its verdict and its result mail say the same (the classic qualifier's say "Sunday").
    const finals = openFinalsOf(C, group);
    expect(finals?.name).toBe("NA Kick-Off Open");
    expect(openFinalsOf(C, clubEventDef(ERA, { kind: "kopen", region: "NA", phase: "finals" }))).toBeNull();
    const mailOf = (placement: string) =>
      resolveMail(
        { id: "m", seasonIndex: ERA, day: group.day, kind: "result", titleKey: "resultUser", params: { event: group.name, placement, tier: "qualifier", org: "ORG", eventId: group.id }, fromKey: "board", read: false } as unknown as MailItem,
        C,
      );
    expect(mailOf("top8").title).toBe("NA Kick-Off Open · Swiss 1: through to the finals");
    expect(mailOf("swiss_exit").title).toBe("NA Kick-Off Open · Swiss 1: out in the Swiss");
    for (const placement of ["top8", "swiss_exit"]) expect(mailOf(placement).message).not.toMatch(/Sunday/);
  }, 300_000);
});
