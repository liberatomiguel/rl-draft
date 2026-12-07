/**
 * Club era rc.4 (front F1, docs/club-era/RC4-SPEC.md §F1.1): the flow map.
 * Off by default. RC4_FLOWMAP=1 (optional RC4_FLOWMAP_OUT=<file>) plays a
 * season of each setup day by day the way the HQ does (the event is entered
 * from the HQ card, simmed on the event screen, completed; the Saturday
 * evening stop is started from HQ) and logs, per day that holds something:
 * the date and weekday, the HQ card's kind, title, stage, CTA and its options,
 * the prep focus and talk, the user's series of the day, alive / out per
 * event, and the result wording. RC4_FLOWMAP_SETUPS=a,b picks setups;
 * RC4_FLOWMAP_START=<file> continues a stored save (a founded club in 2027).
 */
import { readFileSync, writeFileSync } from "node:fs";
import { afterAll, beforeAll, describe, it } from "vitest";
import { CAREER_CLUB, FEATURES } from "@/config/balance";
import { CAREER_EN } from "@/content/copy.career.en";
import { dateOfDay, dayOfWeekOf, weekOfDay } from "@/engine/career/calendar";
import { realOrgChoicesFor } from "@/engine/career/orgProfile";
import type { CareerEventDef, CareerSave } from "@/engine/career/types";
import { buildWorldAtCreation, computeStars } from "@/engine/career/worldSim";
import type { Region, TournamentState } from "@/engine/types";
import { atPlayoffsStart } from "@/engine/tournament";
import { TOURNAMENT_UI } from "@/content/copy.en";
import { championshipBucketsAhead } from "@/engine/career/sunday";
import { eventNameOf } from "@/components/career/clubEraUi";
import { userSeedOf, userSundaySideOf, weekendRoleOf } from "@/components/career/event/weekendView";
import { eventDayViewOf, userEventRecordOf } from "@/components/career/hub/eventDayView";
import { playArcCareer } from "./careerArcBot";
import { pendingDecisionsOf } from "./careerDecisions";
import {
  createCareerSave,
  declineBidFlow,
  eventDayPhaseOf,
  finishEvent,
  isChampionshipSunday,
  isEventPaused,
  resolveInsertFlow,
  simEventToEnd,
  startChampionshipSundayFlow,
  startEvent,
} from "./careerFlow";
import { sundayAheadOf, startSundayFlow } from "./careerSunday";
import { approveTrainingProposalFlow } from "./careerTraining";
import { clubPrepWeekOf } from "./clubPrepFlow";

const RUN = process.env.RC4_FLOWMAP === "1";
const OUT = process.env.RC4_FLOWMAP_OUT ?? "";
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

const C = CAREER_EN;
const DOW = ["", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function takeover(region: Region, ref: string | null, seed: number, startSeasonIndex = ERA): CareerSave {
  const world = computeStars(buildWorldAtCreation(seed, startSeasonIndex), { seasonIndex: startSeasonIndex, careerSeed: seed, difficulty: "normal" });
  const list = realOrgChoicesFor(region, { careerSeed: seed, seasonIndex: startSeasonIndex, difficulty: "normal", world });
  const pick = (ref ? list.find((o) => o.ref === ref) : list[list.length - 1])!;
  return createCareerSave(
    {
      identity: { orgName: pick.name, abbrev: "ORG", managerName: "Bot", country: pick.country, region, crestId: "shield", colors: { primary: "#f97316", secondary: "#fff" }, buffType: "offense" },
      difficulty: "normal",
      rosterKey: "balanced",
      realOrgRef: pick.ref,
      startSeasonIndex,
    },
    seed,
  );
}

const dateText = (save: CareerSave, day: number) => {
  const d = dateOfDay(save.clock.seasonIndex, day, save);
  return `${DOW[d.dow]} ${String(d.d).padStart(2, "0")}/${String(d.m).padStart(2, "0")}`;
};

/** The user's series in a tournament, as "round:opp:W|L". */
function userSeriesOf(t: TournamentState): string[] {
  const out: string[] = [];
  t.swiss.rounds.forEach((r, i) => {
    for (const s of r.series) {
      if (s.teamAId !== "user" && s.teamBId !== "user") continue;
      out.push(`sw${i + 1}:${s.teamAId === "user" ? s.teamBId : s.teamAId}:${s.winnerTeamId === "user" ? "W" : "L"}`);
    }
  });
  for (const r of t.playoffs?.rounds ?? []) {
    for (const s of r.series) {
      if (s.teamAId !== "user" && s.teamBId !== "user") continue;
      out.push(`${r.name}:${s.teamAId === "user" ? s.teamBId : s.teamAId}:${s.winnerTeamId === "user" ? "W" : "L"}`);
    }
  }
  return out;
}

/** What the HQ decision block shows now (DecisionBlock's event / sunday views, in English). */
function hqCardOf(save: CareerSave): string {
  const queue = pendingDecisionsOf(save);
  const top = queue.find((d) => !d.parked) ?? null;
  if (!top) return "-";
  const today = save.clock.day;
  if (top.kind === "event") {
    const ev = save.activeEvent?.def ?? save.pendingEventDef;
    if (!ev) return "event(?)";
    const phase = eventDayPhaseOf(save);
    const role = weekendRoleOf(ev, today);
    const stage =
      phase === "paused"
        ? ev.layout ? C.event.formats.stageComplete[ev.layout.stage] : C.event.swissComplete
        : role === "championshipSunday"
          ? C.event.championshipSunday
          : role === "swissDay"
            ? ev.layout ? C.event.formats.stage[ev.layout.stage] : C.event.swissStage
            : "";
    const cta = phase === "paused" ? C.event.continueToSunday : ev.teamSize ? C.event.watch : C.hub.continue;
    // rc4 F1 (after): the HQ card's own day view (NowEvent): shape, mark, stage, opponent, record, button.
    const v = eventDayViewOf(save, C, TOURNAMENT_UI.roundNames, ev, today);
    const card = `card=${v.shape}${v.brand ? `/${v.brand}` : ""}${v.stage ? ` dayStage="${v.stage}"` : ""}${v.opponent ? ` vs=${v.opponent.ref}` : ""}${v.record ? ` rec=${v.record.wins}-${v.record.losses}` : ""}${v.out ? " out" : ""}${v.stakes ? ` stakes="${v.stakes}"` : ""}`;
    return `event[${phase}/${role}] "${eventNameOf(C, ev)}"${stage ? ` stage="${stage}"` : ""} ${card} cta="${v.cta ?? cta}"`;
  }
  if (top.kind === "sunday") {
    const ahead = sundayAheadOf(save);
    if (!ahead) return "sunday(?)";
    const t = save.activeEvent?.def.id === ahead.def.id ? save.activeEvent.tournament : null;
    const dow = dateOfDay(save.clock.seasonIndex, ahead.sundayDay, save).dow;
    if (ahead.kind === "championship" && !ahead.playing) {
      return `sunday[out] "${C.rc4Flows.outTitle(eventNameOf(C, ahead.def), dow)}" cta="${C.rc4Flows.watchDay(dow)} | ${C.rc4Flows.resultsOnly} | ${C.rc4Flows.skipIt}" (${dateText(save, ahead.sundayDay)})`;
    }
    const championship = ahead.kind === "championship";
    const seed = t ? userSeedOf(t) : null;
    const rec = t?.layout?.stage === "none" ? userEventRecordOf(t) : null;
    const side = t?.layout ? userSundaySideOf(t) : null;
    const badge = championship && seed !== null ? (side ? `Seed #${seed} · ${side}${rec ? ` · ${rec.wins}-${rec.losses}` : ""}` : `Seed #${seed}`) : C.sunday.qualifiedLine;
    const briefing = save.coach
      ? (["keep", "recover", "prepare"] as const).map((c) => (championship ? C.sunday.championshipBriefing[c] : C.sunday.briefing[c])).join("/")
      : "-";
    const buckets = championship && t?.playoffs ? ` rounds=${championshipBucketsAhead(t.playoffs.format, t.playoffs.rounds.length).join("/")}` : "";
    return `sunday[${ahead.kind}${ahead.playing ? "" : ",spectator"}] "${championship ? C.event.championshipSunday : eventNameOf(C, ahead.def)}" badge="${badge}" briefing=[${briefing}]${buckets} cta="${C.rc4Flows.startDay(dow)}" for ${dateText(save, ahead.sundayDay)}`;
  }
  return top.kind;
}

function prepOf(save: CareerSave): string {
  const p = clubPrepWeekOf(save);
  if (!p) return "";
  return ` prep[${p.kind}${p.multiOpponent ? ",multi" : ""}] focus=${p.focus}${p.byCoach ? "(coach)" : ""} talk=${p.talk ?? "coach"} w${p.weight}${p.stakes ? ` stake=${p.stakes.label}` : ""}`;
}

interface EventTrace {
  name: string;
  series: string[];
  outDay: number | null;
  afterOut: string[];
}

function runSetup(label: string, start: CareerSave, region: Region, seed: number, lines: string[]): void {
  const traces = new Map<string, EventTrace>();
  const traceOf = (def: CareerEventDef) => {
    let t = traces.get(def.id);
    if (!t) {
      t = { name: eventNameOf(C, def), series: [], outDay: null, afterOut: [] };
      traces.set(def.id, t);
    }
    return t;
  };
  const note = (save: CareerSave, text: string) => {
    const day = save.clock.day;
    lines.push(`${label} W${String(weekOfDay(day)).padStart(2, "0")} d${String(day).padStart(3, "0")} ${dateText(save, day)} | ${text}`);
  };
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
  /** The user's day, played the HQ way. */
  const playDay = (input: CareerSave): CareerSave => {
    let save = input;
    for (let step = 0; step < 10; step++) {
      const queue = pendingDecisionsOf(save);
      const top = queue.find((d) => !d.parked) ?? null;
      if (!top || (top.kind !== "event" && top.kind !== "sunday")) {
        const p = prepOf(save);
        if (p && dayOfWeekOf(save.clock.day) === 1) note(save, `monday${p}`);
        return save;
      }
      note(save, `HQ ${hqCardOf(save)}${prepOf(save)}`);
      if (top.kind === "sunday") {
        const ahead = sundayAheadOf(save)!;
        let res = startSundayFlow(save, null, "watch");
        if (res.error === "decisionPending") res = startSundayFlow(resolveHolds(save), null, "watch");
        if (res.error) {
          note(save, `  startSunday refused: ${res.error}`);
          return save;
        }
        note(res.save, `  started ${ahead.kind} for ${eventNameOf(C, ahead.def)} (playing=${ahead.playing})`);
        save = res.save;
        continue;
      }
      // "event": enter it (lobby), or open Championship Sunday, then the event screen's sim.
      const def = save.activeEvent?.def ?? save.pendingEventDef!;
      const tr = traceOf(def);
      const seen = save.activeEvent ? userSeriesOf(save.activeEvent.tournament).length : 0;
      if (!save.activeEvent) save = startEvent(save, true);
      if (!save.activeEvent) {
        note(save, `  could not start ${def.id}`);
        return save;
      }
      if (isChampionshipSunday(save) && atPlayoffsStart(save.activeEvent.tournament)) save = startChampionshipSundayFlow(save, false);
      else save = simEventToEnd(save);
      const ev = save.activeEvent!;
      const now = userSeriesOf(ev.tournament);
      const fresh = now.slice(seen);
      if (tr.outDay !== null && fresh.length) tr.afterOut.push(...fresh);
      tr.series.push(...fresh.map((s) => `${s}@d${save.clock.day}`));
      const out = ev.tournament.userEliminated || (ev.tournament.stage === "finished" && ev.tournament.playoffs?.championTeamId !== "user");
      if (out && tr.outDay === null && ev.tournament.userEliminated) tr.outDay = save.clock.day;
      if (isEventPaused(save)) {
        const seed = userSeedOf(ev.tournament);
        const verdict = seed !== null ? C.event.throughToSunday : ev.tournament.layout ? C.event.formats.eliminatedIn[ev.tournament.layout.stage] : C.event.eliminatedInSwiss;
        note(save, `  played ${fresh.join(" ") || "nothing"} -> paused, panel="${verdict}" userEliminated=${ev.tournament.userEliminated}`);
        // The HQ's evening stop comes next (the "sunday" decision), answered the HQ way.
        continue;
      }
      if (ev.tournament.stage === "finished") {
        save = finishEvent(save);
        const r = save.eventResults.find((x) => x.eventId === def.id);
        note(save, `  played ${fresh.join(" ") || "nothing"} -> finished placement=${r?.userPlacement ?? "-"}${tr.afterOut.length ? ` AFTER-OUT=${tr.afterOut.join(" ")}` : ""}`);
        continue;
      }
      note(save, `  played ${fresh.join(" ") || "nothing"} -> stage=${ev.tournament.stage} (waiting)`);
      return save;
    }
    return save;
  };
  lines.push(`${label} START season=${start.clock.seasonIndex} day=${start.clock.day} phase=${start.phase} org=${start.identity.orgName}`);
  const arc = playArcCareer({
    region,
    difficulty: "normal",
    policy: "tuned",
    seed,
    seasons: 1,
    startFrom: start,
    budgetMs: 1_800_000,
    lockerDay: playDay,
    onDay: (save) => {
      // What the bot played itself (a short squad's day, an unofficial cup it entered after the HQ pass).
      const last = save.eventResults[save.eventResults.length - 1];
      if (last && last.seasonIndex === save.clock.seasonIndex && last.userPlacement && !traces.has(last.eventId) && last.week === weekOfDay(save.clock.day)) {
        traces.set(last.eventId, { name: last.name, series: [], outDay: null, afterOut: [] });
        note(save, `  (bot) ${last.eventId} placement=${last.userPlacement}`);
      }
      const top = pendingDecisionsOf(save).find((d) => !d.parked) ?? null;
      if (top && (top.kind === "sunday" || top.kind === "follow")) note(save, `evening HQ ${hqCardOf(save)}`);
    },
  });
  lines.push(`${label} END softlock=${arc.softlock ?? "-"} ended=${arc.ended ?? "-"} seasons=${arc.seasons.length}`);
  for (const [id, t] of traces) lines.push(`${label} TRACE ${id} "${t.name}" series=${t.series.join(" ") || "-"} out=${t.outDay ?? "-"}${t.afterOut.length ? ` AFTER-OUT=${t.afterOut.join(" ")}` : ""}`);
}

const SETUPS: Record<string, () => { save: CareerSave; region: Region; seed: number }> = {
  euPartner: () => ({ save: takeover("EU", "karmine-corp", 9100), region: "EU", seed: 9100 }),
  naPartner: () => ({ save: takeover("NA", "nrg-esports", 9150), region: "NA", seed: 9150 }),
  naOpen: () => ({ save: takeover("NA", null, 9200), region: "NA", seed: 9200 }),
  samOpen: () => ({ save: takeover("SAM", null, 9300), region: "SAM", seed: 9300 }),
  samPartner: () => ({ save: takeover("SAM", "furia", 9500), region: "SAM", seed: 9500 }),
  ssaPartner: () => ({ save: takeover("SSA", "pioneers-ssa", 9600), region: "SSA", seed: 9600 }),
  apacPartner: () => ({ save: takeover("APAC", "wolves-esports", 9700), region: "APAC", seed: 9700 }),
  classic2026: () => ({ save: takeover("EU", "karmine-corp", 9400, ERA - 1), region: "EU", seed: 9400 }),
};

describe.runIf(RUN)("club era rc.4 flow map", () => {
  it("logs the flows", () => {
    const lines: string[] = [];
    const pick = (process.env.RC4_FLOWMAP_SETUPS ?? "euPartner,naOpen").split(",");
    if (process.env.RC4_FLOWMAP_START) {
      const save = JSON.parse(readFileSync(process.env.RC4_FLOWMAP_START, "utf8")) as CareerSave;
      runSetup("founded", save, save.identity.region, save.careerSeed, lines);
    }
    for (const k of pick) {
      const s = SETUPS[k]?.();
      if (!s) continue;
      runSetup(k, s.save, s.region, s.seed, lines);
    }
    const text = lines.join("\n");
    if (OUT) writeFileSync(OUT, text);
    console.log(text);
  }, 3_600_000);
});
