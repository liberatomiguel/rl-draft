/**
 * Player Career: the only door the store calls. The week, the weekend, the
 * calendar turning. Every function takes a draft save and changes it. Pure.
 */

import { PC_AGING, PC_CALENDAR, PC_TEAM, PC_TIME, PRIORITIES, STANCES, type ActivityId, type MechId, type PriorityId, type StanceId, PC_LAB } from "@/config/playerCareer";
import type { BlockLog, IdleStop, LiveGame, PlayerSave } from "./types";
import { ageAt, weekInfo } from "./calendar";
import { bookSeries, openWeekend, playEventAuto, starts, weekendOf } from "./events";
import { checkCards, retire } from "./legacy";
import { payWeek } from "./life";
import { closeGame, playGameAuto, playSeriesAuto, seriesOver } from "./match";
import { expireOffers, leaveTeam, makeOffers, reviewSeat } from "./offers";
import { checkRoad } from "./road";
import { endSeason } from "./season";
import { rollStory } from "./story";
import { activityOpen, mechLevel, restWeek, runBlock, type Played } from "./week";
import { checkAsks } from "./asks";
import { news } from "./news";

const LAST = PC_TIME.steps - 1;

/** One block, or the weekend. Does nothing outside the week. */
export function advance(s: PlayerSave): BlockLog | null {
  if (s.phase !== "week") return null;
  if (s.clock.step < LAST) {
    const i = s.clock.step;
    const log = runBlock(s, s.plan.blocks[i], `${s.clock.s}:${s.clock.w}:${i}`);
    s.log.push(log);
    s.clock.step += 1;
    checkRoad(s);
    return log;
  }
  if (!openWeekend(s)) closeWeek(s);
  return null;
}

/** A block he lives himself: what he picked for today, and how it went. */
export function playBlock(s: PlayerSave, a: ActivityId, played: Played): BlockLog | null {
  if (s.phase !== "week" || s.clock.step >= LAST || !activityOpen(s, a)) return null;
  const log = runBlock(s, a, `${s.clock.s}:${s.clock.w}:${s.clock.step}`, played);
  s.log.push(log);
  s.clock.step += 1;
  checkRoad(s);
  checkAsks(s);
  return log;
}

/** The rest of the week, up to the user's event when there is one. */
export function playWeek(s: PlayerSave): void {
  const { w } = s.clock;
  const season = s.clock.s;
  while (s.phase === "week" && s.clock.w === w && s.clock.s === season) advance(s);
}

/** Sunday night. */
export function closeWeek(s: PlayerSave): void {
  payWeek(s);
  restWeek(s);
  checkCards(s);
  checkAsks(s);
  s.lastLog = s.log;
  s.log = [];
  s.clock.step = 0;
  // The cup he picked, or the weekend at home, was for that weekend.
  s.plan.weekend = "auto";
  if (s.clock.w >= PC_TIME.weeks) {
    checkRoad(s);
    endSeason(s);
    return;
  }
  s.clock.w += 1;
  if ((PC_CALENDAR.splitStart as readonly number[]).includes(s.clock.w)) s.table.split = {};
  arrive(s);
  rollStory(s);
  checkRoad(s);
  checkAsks(s);
}

/** Monday: the market and the phone. */
export function arrive(s: PlayerSave): void {
  expireOffers(s);
  if (weekInfo(s.clock.w).window) reviewSeat(s);
  const early = s.clock.s === 0 && !s.team && s.me.peakMmr < PC_TEAM.firstTrioMmr && s.clock.w < PC_TEAM.firstTrioWeek;
  if (!early && (weekInfo(s.clock.w).window || !s.team)) makeOffers(s);
}

/** Why time would stop here for a player who is not looking, or null. `heard`: he is looking at the offers already. */
export function stopAt(s: PlayerSave, heard = false): IdleStop | null {
  if (s.phase === "review") return "season";
  if (s.phase === "event") return "official";
  if (s.phase === "retired") return "end";
  if (s.clock.step < LAST) return null;
  if (!heard && s.offers.some((o) => o.w <= s.clock.w)) return "offer";
  const next = weekendOf(s);
  if (next.official) return next.bench && !starts(s) ? null : "official";
  return next.kind === "finals" || next.kind === "invite" ? "cup" : null;
}

/** Weeks at a tap: on until something needs him, at most `max` weeks. The amateur cups are played on the coach's calls. */
export function skipAhead(s: PlayerSave, max: number): { weeks: number; stop: IdleStop } {
  const from = s.clock.s * PC_TIME.weeks + s.clock.w;
  const weeks = () => s.clock.s * PC_TIME.weeks + s.clock.w - from;
  const had = s.offers.map((o) => o.id).join();
  for (let i = 0; i < max * PC_TIME.steps + 1; i++) {
    // From a standstill the offers on screen are no reason to stop again: a second tap lets them go.
    const stop = stopAt(s, i === 0);
    if (stop) return { weeks: weeks(), stop };
    if (weeks() >= max) break;
    advance(s);
    if (s.phase === "event") finishAuto(s);
    if (s.offers.length && s.offers.map((o) => o.id).join() !== had) return { weeks: weeks(), stop: "offer" };
  }
  return { weeks: weeks(), stop: "limit" };
}

// ---- the event --------------------------------------------------------------

/** After anything that may have ended the event: on to the next week. The report stays up. */
function afterEvent(s: PlayerSave): void {
  if (s.phase !== "week" || !s.event?.done) return;
  closeWeek(s);
}

/** A game watched to its end. */
export function commitGame(s: PlayerSave, g: LiveGame, plan: { stance: StanceId; prio: PriorityId }): void {
  if (s.phase !== "event" || !s.series || !g.over || g.no !== s.series.games.length + 1) return;
  if (!STANCES.includes(plan.stance) || !PRIORITIES.includes(plan.prio)) return;
  closeGame(s, g, plan);
  s.series.plan = { ...plan };
}

/** One game on his plan, without watching. */
export function simGame(s: PlayerSave): void {
  if (s.phase !== "event" || !s.series || seriesOver(s.series)) return;
  const plan = { ...s.series.plan };
  closeGame(s, playGameAuto(s, plan), plan);
}

export function simSeries(s: PlayerSave): void {
  if (s.phase === "event" && s.series) playSeriesAuto(s);
}

/** Leave a finished series behind: to the next one, or out of the event. */
export function endSeries(s: PlayerSave): void {
  if (s.phase !== "event" || !s.series || !seriesOver(s.series)) return;
  bookSeries(s);
  checkRoad(s);
  afterEvent(s);
}

/** The rest of the event on the coach's calls. */
export function finishAuto(s: PlayerSave): void {
  if (s.phase !== "event") return;
  playEventAuto(s);
  checkRoad(s);
  afterEvent(s);
}

export function dismissReport(s: PlayerSave): void {
  s.report = null;
  if (s.event?.done) s.event = null;
  checkAsks(s);
  s.seriesLog = s.phase === "event" ? s.seriesLog : [];
}

// ---- his own calls ----------------------------------------------------------

export function setLoadout(s: PlayerSave, list: readonly MechId[]): void {
  s.me.loadout = [...new Set(list)].filter((id) => mechLevel(s, id) > 0).slice(0, PC_LAB.slots);
}

export function quitTeam(s: PlayerSave): void {
  if (!s.team || s.team.kind === "org" || s.phase !== "week") return;
  news(s, "left", { team: s.team.name });
  leaveTeam(s);
}

export const canRetire = (s: PlayerSave): boolean => s.phase === "review" && ageAt(s.clock.s) >= PC_AGING.retireFrom;

export function retireNow(s: PlayerSave): void {
  if (canRetire(s)) retire(s);
}
