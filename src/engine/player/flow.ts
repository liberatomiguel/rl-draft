/**
 * Player Career: the only door the store calls. The week, the weekend, the
 * calendar turning. Every function takes a draft save and changes it. Pure.
 */

import { PC_AGING, PC_CALENDAR, PC_ENERGY, PC_TIME, type CupId, type Gameplan } from "@/config/playerCareer";
import type { Block, BlockLog, EventState, SessionKind, SkipStop, PlayerSave } from "./types";
import { checkAmbition } from "./ambitions";
import { checkAsks } from "./asks";
import { ageAt, weekInfo, weekNo } from "./calendar";
import { checkPath } from "./chapters";
import { rollChat, rollGuide } from "./chat";
import { settlePosts } from "./social";
import { answerTrials, callTrial, closeTrial } from "./early";
import { topPlace } from "./board";
import { bookSeries, openWeekend, playEventAuto, starts, firstDuel, weekendOf, type SmallCup } from "./events";
import { overallOf } from "./growth";
import { checkCards, retire } from "./legacy";
import { payWeek, rollDeals } from "./life";
import { playSeriesAuto, playSeriesGame, seriesOver } from "./match";
import { callClub, callIndie, callPartner, expireOffers, leaveTeam, makeOffers, reviewSeat } from "./offers";
import { news } from "./news";
import { restRun } from "./idle";
import { round2 } from "./rand";
import { peakRank, rankFrom } from "./ranked";
import { note } from "./records";
import { closeTryout, radar, tryoutLock } from "./scouts";
import { endSeason } from "./season";
import { mmrNow, newSession, noteGames, playNext, settleSession, type SessionOpts } from "./session";
import { press } from "./press";
import { settleReels } from "./studio";
import { rollStory, settleStoryGame, storyOf } from "./story";
import { activityOpen, autoBlock, beforeOf, closeBlock, outBlock, planWeek, restWeek, runBlock } from "./week";

const LAST = PC_TIME.steps - 1;

function afterBlock(s: PlayerSave, log: BlockLog): void {
  s.log.push(log);
  s.clock.step += 1;
  settleReels(s);
  callPartner(s);
  checkAsks(s);
  checkPath(s);
  rollGuide(s);
}

/** A weekend with nothing on it is not a step of the player's. */
function quietWeekend(s: PlayerSave): void {
  if (s.phase === "week" && s.clock.step === LAST && weekendOf(s).kind === null) advance(s);
}

/** One block of the routine, or the weekend. Does nothing outside the week. */
export function advance(s: PlayerSave): BlockLog | null {
  if (s.phase !== "week") return null;
  if (s.clock.step < LAST) {
    const log = autoBlock(s, s.plan.blocks[s.clock.step]);
    afterBlock(s, log);
    return log;
  }
  if (!openWeekend(s)) closeWeek(s);
  return null;
}

/** What a press of the button did, for the week to move on screen. */
export interface RoutineStep {
  /** The step it began on (3: the weekend), and what was done there; null at the weekend. */
  step: number;
  log: BlockLog | null;
  /** Weeks that went by: at 1 the week it closed is `lastLog`. */
  weeks: number;
  /** What waits for him now, if anything does. */
  stop: SkipStop | null;
}

/** The routine's block, from the home screen: a quiet weekend goes by with it. */
export function runRoutine(s: PlayerSave): RoutineStep | null {
  if (s.phase !== "week") return null;
  const { step } = s.clock;
  const from = weekNo(s.clock.s, s.clock.w);
  const known = seenBy(s);
  s.done = null;
  const log = advance(s);
  quietWeekend(s);
  return { step, log, weeks: weekNo(s.clock.s, s.clock.w) - from, stop: stopAt(s, known) };
}

const canPlay = (s: PlayerSave, b: Block): boolean => s.phase === "week" && s.clock.step < LAST && activityOpen(s, b.a);

/** A block he does himself, away from the games. `perf`: how the drill went (0 to 1); null: a programme he knows, without playing it. */
export function playBlock(s: PlayerSave, b: Block, perf: number | null = 0): boolean {
  if (!canPlay(s, b) || b.a === "ranked" || b.a === "scrim") return false;
  const before = beforeOf(s, overallOf(s.me.attrs));
  restRun(s);
  const log = s.me.out > 0 ? outBlock(s) : runBlock(s, b, b.a === "train" ? (perf ?? undefined) : undefined);
  s.done = { kind: log.a === "train" || log.a === "team" || log.a === "content" || log.a === "camp" ? log.a : "rest", log, before, ...(perf === null ? { sim: true as const } : {}) };
  afterBlock(s, log);
  quietWeekend(s);
  return true;
}

// ---- games in a row ---------------------------------------------------------

/** The game his friend called him for: the first thing he does, or never. */
export const canPlayFriend = (s: PlayerSave): boolean => s.friend?.talk === "hello" && s.clock.s === 0 && s.clock.w === 1 && s.clock.step === 0 && s.log.length === 0 && s.done === null && !s.known.act.length;

/** Sit down for a ranked night, the team's scrims or a day with a club. */
export function openSession(s: PlayerSave, kind: SessionKind, opts: SessionOpts = {}): boolean {
  if (s.phase !== "week" || s.clock.step >= LAST || s.me.out > 0) return false;
  if (kind === "scrim" && !s.team) return false;
  if ((kind === "friend" && !canPlayFriend(s)) || (kind === "trial" && !s.invite)) return false;
  if (kind === "tryout") {
    const x = radar(s).find((r) => r.org.ref === opts.org);
    if (!x || tryoutLock(s, x)) return false;
  }
  s.done = null;
  restRun(s);
  s.session = newSession(s, kind, opts);
  s.sessionFrom = { peak: peakRank(s), mmr: s.me.q[s.session.q].mmr, all: mmrNow(s), ...beforeOf(s, overallOf(s.me.attrs)) };
  s.phase = "session";
  return true;
}

/** An answer that is a game: it opens on the stage, and the event waits for how it ends (PC134). */
export function playStory(s: PlayerSave, choice: number): boolean {
  const now = s.story.pending;
  const g = now ? storyOf(now.id)?.choices[choice]?.game : undefined;
  return now && g ? openSession(s, "story", { story: { id: now.id, choice, g, p: { ...now.p } } }) : false;
}

/** His plan for the next game: the ones already played stand. */
export function setPlan(s: PlayerSave, plan: Gameplan): void {
  if (s.phase === "session" && s.session) s.session.plan = { ...plan };
  else if (s.phase === "event" && s.series) s.series.plan = { ...plan };
}

export function sessionGame(s: PlayerSave): void {
  if (s.phase === "session" && s.session) playNext(s, s.session);
}

/** The next game of the night goes on the 3D stage, and the rest goes by as results again. */
export function takeStage(s: PlayerSave, on: boolean): void {
  const x = s.session;
  if (s.phase !== "session" || !x) return;
  x.staged = true;
  if (on) x.stage = x.games.length + 1;
  else delete x.stage;
}

/** The night is over: all its games, or the ones he played before getting up. */
export function endSession(s: PlayerSave): void {
  const x = s.session;
  const from = s.sessionFrom;
  if (s.phase !== "session" || !x || !from) return;
  s.phase = "week";
  s.session = null;
  s.sessionFrom = null;
  // Nothing played, nothing spent; a club's day cannot be left halfway.
  if (!x.games.length) return;
  if (x.kind === "tryout" || x.kind === "trial") while (x.games.length < x.total) playNext(s, x);
  noteGames(s, x);
  const was = { ...mmrNow(s), ...(from.all ?? { [x.q]: from.mmr }) };
  const { log, done } = settleSession(s, x, from.peak, was);
  if (x.kind === "ranked") for (const q of [x.q, ...(x.also ?? [])]) rankFrom(s, q, was[q]);
  const b: Block = x.kind === "scrim" ? { a: "scrim" } : { a: "ranked", q: x.q };
  // The friend's game is before the first day.
  if (x.kind === "friend") {
    s.done = { kind: x.kind, log, before: { ovr: from.ovr, attrs: from.attrs }, ...done, won: done.games![0].score[0] > done.games![0].score[1] };
    if (s.friend) s.friend.talk = "after";
    return;
  }
  // A game inside an event: what it costs and brings is the event's.
  if (x.kind === "story") {
    while (x.games.length < x.total) playNext(s, x);
    const won = x.games.filter((g) => g.line.score[0] > g.line.score[1]).length * 2 > x.games.length;
    s.done = { kind: x.kind, log, before: { ovr: from.ovr, attrs: from.attrs }, ...done, won, story: x.story!.id };
    settleStoryGame(s, x.story!.choice, won);
    return;
  }
  if (x.kind === "tryout" || x.kind === "trial") {
    const cost = PC_ENERGY[x.kind];
    s.me.energy = round2(Math.max(0, s.me.energy - cost));
    log.energy = -cost;
  } else closeBlock(s, b, log, x.games.length);
  s.done = { kind: x.kind, log, before: { ovr: from.ovr, attrs: from.attrs }, ...done };
  if (x.kind === "tryout") s.done.won = closeTryout(s, x.org!, done.rating ?? 0);
  if (x.kind === "trial") {
    s.done.team = s.invite!.team;
    closeTrial(s, done.rating ?? 0);
  }
  afterBlock(s, log);
  quietWeekend(s);
}

/** The rest of the night without watching. */
export function simSession(s: PlayerSave): void {
  if (s.phase !== "session" || !s.session) return;
  const unseen = !s.session.games.length && (s.session.kind === "ranked" || s.session.kind === "scrim");
  while (s.session.games.length < s.session.total) playNext(s, s.session);
  endSession(s);
  if (unseen && s.done) s.done.sim = true;
}

// ---- the week ---------------------------------------------------------------

/** Sunday night. */
export function closeWeek(s: PlayerSave): void {
  settlePosts(s);
  payWeek(s);
  restWeek(s);
  checkCards(s);
  checkAsks(s);
  const best = topPlace(s);
  if (best) note(s, "rank", best.place, best.q);
  if (s.clock.w % 2 === 0) s.curve.push([weekNo(s.clock.s, s.clock.w), Math.round(overallOf(s.me.attrs) * 10) / 10]);
  s.lastLog = s.log;
  s.log = [];
  s.clock.step = 0;
  // The cup he picked, or the weekend at home, was for that weekend.
  s.plan.weekend = "auto";
  if (s.clock.w >= PC_TIME.weeks) {
    checkPath(s);
    endSeason(s);
    return;
  }
  checkAmbition(s);
  s.clock.w += 1;
  settleReels(s);
  if ((PC_CALENDAR.splitStart as readonly number[]).includes(s.clock.w)) s.table.split = {};
  press(s);
  arrive(s);
  rollStory(s);
  rollChat(s);
  planWeek(s);
  if (s.path.ch >= 4) rollDeals(s);
  checkAsks(s);
  checkPath(s);
  rollGuide(s);
}

/** Monday: the market and the phone. */
export function arrive(s: PlayerSave): void {
  expireOffers(s);
  if (weekInfo(s.clock.w, s.clock.s).window) reviewSeat(s);
  if (weekInfo(s.clock.w, s.clock.s).window || !s.team) makeOffers(s);
  callIndie(s);
  callClub(s);
  answerTrials(s);
  callPartner(s);
  callTrial(s);
}

/** What is on his desk already: no reason to stop for it again. */
interface Seen {
  offers: string[];
  meet: boolean;
  deal: boolean;
}
export const seenBy = (s: PlayerSave): Seen => ({ offers: s.offers.map((o) => o.id), meet: s.meet !== null, deal: s.deals.offers.length > 0 });

/** Why time would stop here for a player who is not looking, or null. */
export function stopAt(s: PlayerSave, seen: Seen = { offers: [], meet: false, deal: false }): SkipStop | null {
  if (s.phase === "review") return "season";
  if (s.phase === "event" || s.phase === "session") return "official";
  if (s.phase === "retired") return "end";
  if (s.path.fresh) return "chapter";
  if (s.meet && !seen.meet) return "meet";
  if (s.story.pending || s.invite) return "story";
  if (s.offers.some((o) => !seen.offers.includes(o.id))) return "offer";
  if (s.deals.offers.length && !seen.deal) return "deal";
  // The 1v1 his first chapter waits for is his to play.
  if (firstDuel(s)) return "cup";
  if (s.clock.step < LAST) return null;
  const next = weekendOf(s);
  if (next.official) return next.bench && !starts(s) ? null : "official";
  return next.kind ? "cup" : null;
}

/** On with the routine until something needs him, at most `max` weeks. */
export function skipAhead(s: PlayerSave, max: number): { weeks: number; stop: SkipStop } {
  const from = weekNo(s.clock.s, s.clock.w);
  const weeks = () => weekNo(s.clock.s, s.clock.w) - from;
  s.done = null;
  const seen = seenBy(s);
  for (let i = 0; i < max * PC_TIME.steps + 1; i++) {
    const stop = stopAt(s, seen);
    if (stop) return { weeks: weeks(), stop };
    if (weeks() >= max) break;
    advance(s);
  }
  return { weeks: weeks(), stop: "limit" };
}

// ---- the event --------------------------------------------------------------

/** A cup on a weeknight took the place of that block: the week goes on. */
function closeSide(s: PlayerSave, ev: EventState): void {
  afterBlock(s, { a: "ranked", cup: ev.kind as CupId, place: s.report?.place, g: {}, energy: -PC_ENERGY[ev.kind as SmallCup], mood: 0 });
}

/** After anything that may have ended the event: on to the next week. The report stays up. */
function afterEvent(s: PlayerSave): void {
  checkPath(s);
  if (s.phase !== "week" || !s.event?.done) return;
  if (s.event.side) closeSide(s, s.event);
  else closeWeek(s);
}

/** The next game of the series, on the plan he has set. */
export function seriesGame(s: PlayerSave): void {
  if (s.phase === "event" && s.series) playSeriesGame(s);
}

export function simSeries(s: PlayerSave): void {
  if (s.phase === "event" && s.series) playSeriesAuto(s, false);
}

/** Leave a finished series behind: to the next one, or out of the event. */
export function endSeries(s: PlayerSave): void {
  if (s.phase !== "event" || !s.series || !seriesOver(s.series)) return;
  const plan = { ...s.series.plan };
  bookSeries(s);
  // The way he was playing goes on into the next series.
  if (s.series) s.series.plan = plan;
  afterEvent(s);
}

/** The rest of the event on the coach's calls. */
export function finishAuto(s: PlayerSave): void {
  if (s.phase !== "event") return;
  playEventAuto(s);
  afterEvent(s);
}

/** The opening of the chapter has been read. */
export function openChapter(s: PlayerSave): void {
  s.path.fresh = null;
}

export function dismissReport(s: PlayerSave): void {
  s.report = null;
  if (s.event?.done) s.event = null;
  checkAsks(s);
  s.seriesLog = s.phase === "event" ? s.seriesLog : [];
}

// ---- his own calls ----------------------------------------------------------

export function quitTeam(s: PlayerSave): void {
  if (!s.team || s.team.kind === "org" || s.phase !== "week") return;
  news(s, "left", { team: s.team.name });
  leaveTeam(s);
  planWeek(s);
}

export const canRetire = (s: PlayerSave): boolean => s.phase === "review" && ageAt(s.clock.s) >= PC_AGING.retireFrom;

export function retireNow(s: PlayerSave): void {
  if (canRetire(s)) retire(s);
}
