"use client";

/**
 * Road to Worlds — the career store (v1.5).
 *
 * A THIN Zustand shell over src/store/careerFlow.ts: every action delegates
 * to a flow function (which calls pure engine code) and persists the result.
 * Three save slots under one key; additive migrate from day one (a career is
 * a 20-hour save — never a destructive reset like the run store's).
 *
 * Persistence: rocket-draft:career:v1 · { slots, activeSlot } only.
 * v0.2 bumped the persist version to 2 (day clock + gear ladder + mail);
 * v0.3 bumps to 3 (scrim scheduling/log, transfer wire, negotiation):
 * migrateSaveToV3 upgrades each slot in place — never a reset. v2.0 (R40)
 * chains migrateSaveToV4 (the weekend calendar) WITHOUT a persist bump: it is
 * gated by each save's own `saveVersion` (4) and runs on every rehydrate.
 * rc.30 chains migrateSaveToV5 the same way (saveVersion 5: the one-time
 * world repair and the week's committed direct-8 seeding).
 * AppShell's leave-run clearing NEVER touches this store (design §11).
 *
 * v0.3 session-only state (never persisted): `autoAdvance` (the FIFA-style
 * autoplay switch — a component in the career layout drives the day ticks)
 * and `toasts` (popup queue mirrored from newly created mail + high-priority
 * news after each action).
 */

import { acceptJobOfferFlow, acknowledgeMandateFlow, chooseBoardPackageFlow, chooseBoardUpgradeFlow, declineJobOfferFlow, type BoardUpgradeOption } from "./boardFlow";
import type { PackageId } from "@/engine/career/boardTypes";
import { answerLockerTalkFlow, lockerRoomAfter } from "./lockerRoomFlow"; // v2.3 LOCKER
import { answerMediaOfferFlow, mediaDaysAfter } from "./mediaDaysFlow"; // v2.3 MEDIA
import { decisionMailAfter } from "./decisionInbox"; // rc4 F3: each decision also arrives as mail
import { setPrepFocusFlow, setTeamTalkFlow } from "./clubPrepFlow"; // club-prep
import type { TalkAnswer } from "@/engine/career/lockerRoom"; // v2.3 LOCKER
import { postToFeedFlow } from "./fanFeedFlow"; // v2.3 UI
import type { FanTone } from "@/engine/career/fanFeedTypes"; // v2.3 UI
import { create } from "zustand";
import { asCareerSwitch, CAREER_PERSIST_KEY, onLocalCareerReplaced } from "@/lib/localOwner";
import { careerAchievementById } from "@/data/career/achievements";
import {
  EMPTY_ACHIEVEMENT_MEMORY,
  evaluateCareerAchievements,
  careerCosmeticMarks,
  marksMissingFrom,
  withProfileMarks,
  worldsWonOnAfter,
  type CareerAchievementMemory,
} from "@/engine/career/achievements";
import { useProfileStore } from "@/store/profileStore";
import { careerXpBetween } from "@/engine/career/careerXp";
import { isCareerReplay } from "@/engine/career/rewardFrontier";
import { skipUnchangedWrites } from "./careerPersist";
import { persist } from "zustand/middleware";
import { CAREER_SAVE, CAREER_SEASONS } from "@/config/balance";
import { seasonLabelFor, weekOfDay } from "@/engine/career/calendar";
import { repTierOf } from "@/engine/career/economy";
import { deriveSeed, streams } from "@/engine/career/seeds";
import { LINEUP_SEATS, userStarsFor } from "@/engine/career/worldSim";
import type {
  CareerSave,
  CareerSlotMeta,
  CoachState,
  ScrimLogEntry,
  SundayBriefingChoice,
  TrainingMode,
  TrainingPackage,
  StaffId,
  MatchdayMode,
  MatchdayStopAt,
  MatchView,
} from "@/engine/career/types";
import type { KickoffPlan, PlayStyleId, SeriesPlan } from "@/engine/types";
import type { PrepFocus, TeamTalk } from "@/engine/career/clubPrep"; // club-prep
import { createRng, randomSeed } from "@/lib/rng";
import {
  dismissFollowFlow,
  followSundayFlow,
  openFollowFlow,
  startSundayFlow,
  type SpectatorMode,
} from "./careerSunday";
import {
  acceptBidFlow,
  acceptCreditOfferFlow,
  acknowledgeMoneyNoticeFlow,
  advanceDayFlow,
  advanceToNextStopFlow,
  isSkipStop,
  buyGearFlow,
  buyScoutReportFlow,
  cancelScrimFlow,
  chooseSponsorFlow,
  continueEventToNextDayFlow,
  continueInfiniteFlow,
  createCareerSave,
  declineBidFlow,
  delistPlayerFlow,
  listPlayerFlow,
  proposeTradeFlow,
  withdrawTradeFlow,
  sendFeeOfferFlow, // rc4 F4
  withdrawFeeOfferFlow, // rc4 F4
  acceptFeeCounterFlow, // rc4 F4
  declineUnofficial,
  endCareer,
  finishEvent,
  fireCoachFlow,
  renewCoachFlow,
  hireCoachFlow,
  CURRENT_SAVE_VERSION,
  migrateSaveToV5,
  payBankLoanFlow,
  payDebtFlow,
  resolveInsertFlow,
  releasePlayerFlow,
  renewPlayerFlow,
  runBootcampFlow,
  runScrimFlow,
  scheduleScrimFlow,
  setPsychologistFlow,
  setStaffFlow,
  setStartersFlow,
  setCommunityParticipantsFlow,
  skipShortSquadEventFlow,
  takeBankLoanFlow,
  spendAlertFlow,
  signPlayerFlow,
  simEventToEnd,
  simRestOfEventFlow,
  startChampionshipSundayFlow,
  startEvent,
  stepEventRound,
  syncSquadRoles,
  setMatchdayModeFlow,
  setUserSeriesPlanFlow,
  playUserSeriesGameFlow,
  userSeriesTimeoutFlow,
  userSeriesAdjustFlow,
  userSeriesSubFlow,
  delegateUserSeriesFlow,
  playUserSeriesNextFlow, // rc9 MATCHDAY
  setMatchdayLevelFlow, // rc9 MATCHDAY
  continueUserSeriesFlow, // rc4 F2
  setMatchViewFlow, // v2.2.16 the match viewer
  type MatchdayLevel, // rc9 MATCHDAY
  type CreateCareerInput,
  setClubSeriesEntryFlow, // rc.3 club era pyramid
} from "./careerFlow";
import {
  continueToNextSeasonFlow,
  declineSponsorOffersFlow,
  decisionBeforeGameOf, // rc.5 (R437)
  parkDecisionFlow,
  reviewContractsFlow,
} from "./careerDecisions";
import { bootcampTierFor, type GearItemId } from "@/engine/career/economy";
import { careerAvailableKeys, seedCareerNew, toolboxNewKey } from "@/engine/career/careerNew";
import { markSeen } from "@/engine/newItems";
import {
  acknowledgeTrainingReportFlow,
  continueTrainingReportFlow,
  approveTrainingProposalFlow,
  keepBaseTrainingFlow,
  setCoachPlansFlow,
  setTrainingModeFlow,
  setTrainingPackageFlow,
  setTrainingRepeatFlow,
} from "./careerTraining";
import type { ContractOffer } from "@/engine/career/contract";
import {
  analyticsAllowed,
  anonymousId,
  noteCareerAdvance,
  takeCareerActivity,
  trackCareerPlayed,
  trackCareerRefusal,
  trackEvents,
  trackOnboardingStep,
  type TrackedEvent,
} from "@/lib/analytics";
import { careerCreatedEvent, careerEventsFor, careerIdOf, careerPlayedEvent, type CareerAction } from "./careerAnalytics";
import { quietWrites, reportingMigrate, reportMigration, reportSaveError } from "./persistStorage";
import { saveFailing } from "./saveHealth";
import { followOtherTabs, slotStorage } from "./slotStorage";
import { claimPendingReferral } from "@/lib/referral";

/** A popup toast mirrored from a new mail/news item (session-only). */
export interface CareerToast {
  id: string;
  source: "mail" | "news" | "achievement";
  beatId?: string;
  titleKey: string;
  params?: Record<string, string | number>;
  linkTo?: string;
}

const TOASTS_PER_ACTION = 3;
const TOAST_QUEUE_CAP = 5;

/** rc.3 (front C, R354): a flow refusal keyed by its family ("clubPrep:locked"), so generic keys stay unambiguous. */
function scopedError<R extends { save: CareerSave; error?: string }>(result: R, family: "clubPrep" | "clubSeries"): R {
  return result.error ? { ...result, error: `${family}:${result.error}` } : result;
}

/** Numeric tail of a mail/news id ("m:412" → 412). */
function seqOf(id: string): number {
  const n = Number(id.slice(id.indexOf(":") + 1));
  return Number.isFinite(n) ? n : 0;
}

/** New popup-worthy items created after `prevSeq` (newest first, capped). */
function collectToasts(save: CareerSave, prevSeq: number): CareerToast[] {
  const out: CareerToast[] = [];
  for (const m of save.mail) {
    if (seqOf(m.id) <= prevSeq) break; // newest-first list
    out.push({ id: m.id, source: "mail", titleKey: m.titleKey, params: m.params, linkTo: m.linkTo ?? "/news" });
  }
  for (const n of save.news) {
    if (seqOf(n.id) <= prevSeq) break;
    if (n.priority < 2) continue;
    if (out.some((t) => t.titleKey === n.titleKey)) continue; // mail twin exists
    out.push({ id: n.id, source: "news", titleKey: n.titleKey, params: n.params, beatId: n.beatId });
  }
  return out.slice(0, TOASTS_PER_ACTION);
}

interface CareerStoreState {
  slots: (CareerSave | null)[];
  activeSlot: number | null;
  /** Last action error (copy key suffix) — cleared on the next action. */
  lastError: string | null;
  /** v0.3 FIFA-style autoplay switch (session-only; driven by CareerAutopilot). */
  autoAdvance: boolean;
  /**
   * v2.3.0: a "Skip to" in progress (session-only; driven by CareerAutopilot):
   * the days play one by one at CAREER_PLAYBACK.skipDayMs, so each day's news
   * and breaking stories reach the player, until `isSkipStop` (from `fromDay`).
   */
  skipRun: { seasonIndex: number; fromDay: number } | null;
  /** v2.3.0: a breaking story or an unlock is on screen (CareerAnnouncement): a skip waits for it to close. */
  announcing: boolean;
  /** Practice broadcast is session-only; the recorded result never re-simulates. */
  scrimPlayback: ScrimLogEntry | null;
  finishScrimPlayback: (id: string) => void;
  /**
   * v2.0 (R32): permanent career achievements — across saves, never reset
   * by a season. Unlock dates by id + the difficulties Worlds was won on.
   */
  achievements: CareerAchievementMemory;
  /** v0.3 popup queue (session-only). */
  toasts: CareerToast[];

  createCareer: (slot: number, input: CreateCareerInput, customSeed?: number) => void;
  selectSlot: (slot: number) => void;
  deleteSlot: (slot: number) => void;
  /** v2.0.26: put a save that came from OUTSIDE the play loop into a slot (the
   *  account copy, an imported file). It goes through the same migrations and
   *  repairs as a save loaded from storage. False = the game cannot load it, and
   *  the slot is untouched. The active slot does not change. */
  adoptSave: (slot: number, raw: CareerSave) => boolean;

  advanceDay: () => void;
  setCommunityParticipants: (ids: string[]) => void;
  /** The batched Advance in one write (bots, tests). The HQ's "Skip to" is `startSkip`. */
  advanceToNextStop: () => void;
  /** v2.3.0: start a "Skip to" (the autoplay stops); the autopilot plays it day by day. */
  startSkip: () => void;
  /** v2.3.0: stop a skip where it is. */
  stopSkip: () => void;
  /** v2.3.0: one day of the skip (the autopilot's tick); the skip ends at its stop or a refused day. */
  stepSkip: () => void;
  setAnnouncing: (on: boolean) => void;
  /**
   * v2.0 (R40): a Major/Worlds paused after its Saturday Swiss → Championship
   * Sunday (one day; no-op unless `isEventPaused`). `advanceDay` /
   * `advanceToNextStop` also move a paused Saturday on — this names the intent.
   */
  continueEventToNextDay: () => void;
  /**
   * rc.36 (SUN-01, R88): HQ's "Start Sunday" — the Saturday-evening stop's
   * answer: the briefing (omitted = the default) and exactly one day on; a
   * spectator's `mode` (watch / results / skip) for the playoffs it is out of.
   */
  startSunday: (choice?: SundayBriefingChoice | null, mode?: SpectatorMode) => void;
  /** rc.36 (SUN-03): the eliminated Saturday's answer for Sunday's regional (watch / results / skip). */
  followSunday: (choice: SpectatorMode) => void;
  /** rc.36 (SUN-03): opens the followed event in /career/follow. */
  openFollow: (view: "watch" | "results") => void;
  /** rc.36 (SUN-03): hides the followed event from HQ. */
  dismissFollow: () => void;
  /**
   * rc.3 (club era, SPEC-PYRAMID §2.3): the user's Regional Series choice for a
   * stop — a non-partner enters (default) or withdraws; a partner accepts or
   * declines (default) an invitation. Open until the stop week's Friday;
   * refusals land in `lastError` (careerFlow `ClubSeriesEntryBlock`).
   */
  setClubSeriesEntry: (stop: number, enter: boolean) => void;
  setAutoAdvance: (on: boolean) => void;
  dismissToast: (id: string) => void;

  enterEvent: (watch: boolean) => void;
  /**
   * v2.0 (R40): the Championship Sunday title card's CTA — marks the intro
   * seen, re-picks watch / instant for the playoffs and (instant) sims them to
   * the finish, in one write. No-op unless it is Championship Sunday before
   * the first playoff round. Never changes a result.
   */
  startChampionshipSunday: (watch: boolean) => void;
  playEventRound: () => void;
  simEvent: () => void;
  /** v2.3.13 (R452): from inside a played event, the coach plays the rest of the day. */
  simRestOfEvent: () => void;
  /** v2.1 Matchday slice 3: the career setting (quick / custom, and where custom stops). */
  setMatchdayMode: (mode: MatchdayMode, stopAt?: MatchdayStopAt) => void;
  /** Slice 3, the paused user series: the pre-series plan (before game 1). */
  setSeriesPlan: (plan: SeriesPlan) => void;
  /** Slice 3: plays the next game of the paused series (then `playEventRound` continues the event). */
  playSeriesGame: () => void;
  /** Slice 3, the break: the timeout (one per series). */
  seriesTimeout: () => void;
  /** Slice 3, the break: another style (null = the natural one) or kickoff. */
  seriesAdjust: (change: { style?: PlayStyleId | null; kickoff?: KickoffPlan }) => void;
  /** Slice 3, the break: the reserve in for a starter (one per series). */
  seriesSub: (outId: string, inId: string) => void;
  /** Slice 3: "leave it to the coach" for the rest of the paused series. */
  delegateSeries: () => void;
  // rc9 MATCHDAY: the next game with the coach's break calls first; the one matchday setting.
  playSeriesNext: () => void;
  setMatchdayLevel: (level: MatchdayLevel) => void;
  /** rc4 F2 (R375): Continue at a managed series' end: on to the next series' plan, the day's stop or the event's end, in one write. */
  continueSeries: () => void;
  /** v2.3.0-rc.3 club prep (SPEC-PYRAMID §3.1): the week's focus (null = the coach's pick); "sharpen" takes a style. */
  setPrepFocus: (focus: PrepFocus | null, style?: PlayStyleId) => void;
  /** v2.3.0-rc.3 club prep (§3.4): the team talk for this week's event (null = the coach's pick, per series). */
  setTeamTalk: (talk: TeamTalk | null) => void;
  /** v2.2.16: how the user's series are watched (FEATURES.matchViewer). */
  setMatchView: (view: MatchView) => void;
  /** v2.2.4: the match viewer skips the goal replays. */
  setSkipReplays: (on: boolean) => void;
  completeEvent: () => void;
  passUnofficial: () => void;
  /** Accept this week's unofficial invite when auto-enter is off. */
  acceptUnofficial: () => void;

  /** Run a scrim now — optionally vs a chosen shortlist opponent. */
  runScrim: (oppRef?: string) => void;
  /** v0.3: book a scrim ahead (shows on the calendar, runs on arrival). */
  scheduleScrim: (day: number, oppRef: string) => void;
  cancelScrim: (day: number) => void;

  /**
   * ECO-03 (R47): sign at the player's normal value; he takes an open seat in
   * the starting three, else the reserve slot. A full squad names who leaves
   * (`releaseId`), released in the same operation. rc.33 (ECO-10/11): `offer`
   * is the weekly wage and prize share the talk settled (omitted = his ask).
   */
  signPlayer: (
    playerId: string,
    opts: { lengthSeasons: 1 | 2 | 3; offer?: ContractOffer; releaseId?: string },
  ) => void;
  releasePlayer: (playerId: string) => void;
  renewPlayer: (playerId: string, lengthSeasons: 1 | 2 | 3, offer?: ContractOffer) => void;
  /** Also answers an agreed or countered trade (R135): the id is the proposal's. */
  acceptBid: (offerId: string) => void;
  declineBid: (offerId: string) => void;
  /** R135 (ECO-06): list a squad player at an asking fee (or re-price him). */
  listPlayer: (playerId: string, ask: number) => void;
  delistPlayer: (playerId: string) => void;
  /** R135 (ECO-06): propose one of the squad for an AI org's player. */
  proposeTrade: (giveId: string, takeId: string, opts: { lengthSeasons: 1 | 2 | 3; cash: number }) => void;
  withdrawTrade: (proposalId: string) => void;
  /** rc4 F4 (R397): offer a fee for a player under contract; his org answers in days. */
  sendFeeOffer: (playerId: string, fee: number) => void;
  /** rc4 F4: withdraw a fee offer, or walk away from an agreed or countered one. */
  withdrawFeeOffer: (offerId: string) => void;
  /** rc4 F4 (R399): take the org's counter (his terms come next, in the Market). */
  acceptFeeCounter: (offerId: string) => void;

  setStarters: (ids: [string, string, string]) => void;
  /**
   * rc.34 (DEV-03): the period's training package ("I set it" / "Adjust"; null
   * = the base) — it replaces rc.33's weekly drill and per-card focus /
   * intensity. The rest: the delegation mode, "repeat", and the coach's
   * waiting proposal (approve or keep the base).
   */
  setTrainingPackage: (pkg: TrainingPackage | null) => void;
  setTrainingMode: (mode: TrainingMode) => void;
  setTrainingRepeat: (on: boolean) => void;
  approveTrainingProposal: () => void;
  keepBaseTraining: () => void;
  /** rc.35 (front T): the cycle results modal was seen (never shows that report again). */
  acknowledgeTrainingReport: () => void;
  continueTrainingReport: () => void;
  /** rc.36 (front T2): the hired coach plans and starts each cycle (on) or only recommends (off). */
  setTrainingCoachPlans: (on: boolean) => void;
  /** v2.0 (R33): answer the pending mid-week insert. */
  resolveInsert: (key: "a" | "b") => void;

  buyGear: (itemId: GearItemId) => void;
  setPsychologist: (on: boolean) => void;
  /** rc.45 (R120): retain or release a support-staff role. */
  setStaff: (id: StaffId, on: boolean) => void;
  runBootcamp: () => void;
  buyScoutReport: (playerId: string) => void;
  hireCoach: (coach: CoachState) => void;
  fireCoach: () => void;
  /** v2.0 (C1): renew the coach for 1–3 seasons at what he asks (coachContractOf) — as a player is renewed. */
  renewCoach: (lengthSeasons: 1 | 2 | 3) => void;
  chooseSponsor: (sponsorId: string) => void;
  /** v0.3: manual pay-down of the emergency loan (rc.33: the Backer's debt). */
  payDebt: (amount: number) => void;
  /**
   * rc.34: the money notice the career shell's modal shows (careerFlow.moneyNoticeOf)
   * is read — removed from the save's queue (the head when `id` is omitted). Allowed
   * on an ended career: the notice that explains the end is acknowledged there.
   */
  acknowledgeMoneyNotice: (id?: string) => void;
  /** v2.0 bank loan (R21). */
  takeBankLoan: (principal: number) => void;
  /** rc.37 F2: take the bank's loan a money notice offered, at its amount (acknowledges the notice). */
  acceptCreditOffer: (noticeId: string) => void;
  payBankLoan: (amount: number) => void;

  /** rc.34 (UX-06b): refused ("decisionPending") while the contract review or a bid still holds. */
  continueToNextSeason: () => void;
  continueInfinite: () => void;
  retireCareer: () => void;

  /** rc.34 (UX-01a, decision 1-B): "Later" on a bid or the sponsor offers, until their deadline day. */
  parkDecision: (id: string) => void;
  /** rc.34: the sponsor offers' "not now" (they come back at the next split boundary). */
  declineSponsorOffers: () => void;
  /** rc.34 (UX-06b): the explicit review before the rollover — let the expiring contracts end. */
  reviewContracts: () => void;
  /** v2.2 board front: the season's package, a job offer, turning an approach down (store/boardFlow). */
  chooseBoardPackage: (id: PackageId) => void;
  /** v2.2 MANDATE: an established org's season mandate read (the season starts on it). */
  acknowledgeMandate: () => void;
  acceptJobOffer: (id: string) => void;
  declineJobOffer: () => void;
  chooseBoardUpgrade: (id: BoardUpgradeOption["id"]) => void;
  /** rc.34 (Miguel, 31/10): a short squad sits this regional out (the hold's third answer). */
  skipShortSquadEvent: () => void;
  /** rc.34 (UX-06): the manager OPENED these "New" items (engine/career/careerNew keys). */
  markCareerSeen: (keys: readonly string[]) => void;
  /** rc.34 (UX-06a): HQ's unlock modal announced these toolbox keys (once per novelty). */
  markCareerAnnounced: (keys: readonly string[]) => void;

  markFlag: (flag: string) => void;
  markNewsRead: () => void;
  markMailRead: (mailId: string) => void;
  markAllMailRead: () => void;
  answerLockerTalk: (talkId: string, answer: TalkAnswer) => void; // v2.3 LOCKER
  postToFeed: (tone: FanTone | "skip") => void; // v2.3 UI

  answerMediaOffer: (offerId: string, accept: boolean) => void; // v2.3 MEDIA
  clearError: () => void;
}

/** The stamp of a write: the clock, but always past the previous stamp. The
 *  cloud save (v2.0.26) tells "changed since the last sync" by this number, and
 *  a clock can repeat (a browser that rounds it) or step back. */
function nextStamp(prev: CareerSave | null | undefined): number {
  return Math.max(Date.now(), (prev?.lastPlayedAt ?? 0) + 1);
}

/** v2.1.0-dev.4 (soft lock): the store refused what the player asked for — `career_action_refused`, once per session and reason. */
function trackRefusal(save: CareerSave | null | undefined, reason: string): void {
  try {
    if (!save || !analyticsAllowed()) return;
    trackCareerRefusal(careerIdOf(save), reason);
  } catch {
    // analytics must never break gameplay
  }
}

function emptySlots(): (CareerSave | null)[] {
  return Array.from({ length: CAREER_SAVE.maxSlots }, () => null);
}

/** Has the user finished a series in the event in progress? */
function playedUserSeries(save: CareerSave): boolean {
  const t = save.activeEvent?.tournament;
  if (!t) return false;
  return [...t.swiss.rounds, ...(t.playoffs?.rounds ?? [])].some((r) => r.series.some((x) => x.teamAId === "user" || x.teamBId === "user"));
}

/**
 * OBS-01 (#145): send the career events this write produced — read off the
 * save before the action and the save just written (`careerAnalytics.ts`).
 * Production only, and never throws into gameplay.
 */
function trackCareerWrite(prev: CareerSave, next: CareerSave, action?: CareerAction): void {
  let events: TrackedEvent[];
  try {
    if (!analyticsAllowed()) return;
    events = careerEventsFor(prev, next, action);
  } catch {
    return; // analytics must never break a save
  }
  // 2.0: the first tournament of the batch carries the tab visits and the day
  // advances since the previous one (counters, never events of their own).
  const first = events.find((e) => e.name === "career_event_completed");
  if (first?.name === "career_event_completed") {
    Object.assign(first.props, takeCareerActivity());
    trackOnboardingStep("career_first_event");
  }
  trackEvents(events);
  // v2.1.3: the first-session stretch, once per device and only before its first event.
  if (next.clock.day !== prev.clock.day && next.clock.seasonIndex === prev.clock.seasonIndex) {
    trackOnboardingStep("career_first_advance", "career_first_event");
  }
  const lobbyToday = (s: CareerSave) => !s.activeEvent && s.pendingEventDef?.day === s.clock.day;
  if (lobbyToday(next) && !lobbyToday(prev)) trackOnboardingStep("career_first_lobby", "career_first_event");
  if (playedUserSeries(next) && !playedUserSeries(prev)) trackOnboardingStep("career_first_series", "career_first_event");
  // 2.1: the career's daily-active line (sent once per device per UTC day).
  if (next.clock.day !== prev.clock.day || next.clock.seasonIndex !== prev.clock.seasonIndex) {
    try {
      trackCareerPlayed(careerPlayedEvent(next));
    } catch {
      // analytics must never break a save
    }
  }
}

/** 2.0 analytics: how long an advance took on this device (`quality_slow_advance`, the advance counters). */
function timed(kind: "day" | "stop", run: () => void): void {
  const clock = typeof performance !== "undefined" ? performance : Date;
  const started = clock.now();
  run();
  noteCareerAdvance(kind, clock.now() - started);
}

/** v2.0 (C1): the profile XP one career write earned (careerXp.careerXpBetween) — granted once, never throws into gameplay. */
function grantCareerXp(prev: CareerSave, next: CareerSave): void {
  try {
    const gain = careerXpBetween(prev, next);
    if (gain.total > 0) useProfileStore.getState().grantXp(gain.total);
  } catch {
    // XP must never break a save
  }
}

type PersistedCareer = Pick<CareerStoreState, "slots" | "activeSlot" | "achievements">;
const careerSlots = slotStorage<PersistedCareer>("career", () => readCareerSlots());
/** Set while this tab reads slots another tab wrote (see `readCareerSlots`). */
let openHere: { slot: number | null; careerId: string | null } | null = null;

export const useCareerStore = create<CareerStoreState>()(
  persist(
    (set, get) => {
      /** Apply a flow mutation to the active save and persist it. */
      /**
       * v2.0 (R32): after any flow, unlock the career achievements the save
       * now satisfies — permanent memory here, a toast, Season XP + the
       * cosmetic mark on the profile.
       */
      const settleAchievements = (save: CareerSave): { memory: CareerAchievementMemory; toasts: CareerToast[] } => {
        // rc.36 (UX-05, #155): the profile's marks are unlocked too (another device, an older
        // store) — they join silently, so nothing is ever granted twice.
        const profileFacts = useProfileStore.getState();
        const cosmeticMarks = careerCosmeticMarks(save).filter(id => !(profileFacts.careerMarks ?? []).includes(id));
        if (cosmeticMarks.length) profileFacts.addCareerMarks(cosmeticMarks);
        const memory = withProfileMarks(
          get().achievements ?? EMPTY_ACHIEVEMENT_MEMORY,
          useProfileStore.getState().careerMarks ?? [],
          Date.now(),
        );
        const worldsWonOn = worldsWonOnAfter(save, memory);
        const probe = { ...memory, worldsWonOn };
        const fresh = evaluateCareerAchievements(save, probe);
        if (fresh.length === 0 && worldsWonOn === memory.worldsWonOn) return { memory, toasts: [] };
        const now = Date.now();
        const unlocked = { ...memory.unlocked };
        const toasts: CareerToast[] = [];
        let xp = 0;
        for (const id of fresh) {
          unlocked[id] = now;
          xp += careerAchievementById.get(id)?.xp ?? 0;
          toasts.push({ id: `ach:${id}:${now}`, source: "achievement", titleKey: id, linkTo: "/career/club" });
        }
        if (fresh.length > 0) {
          const profile = useProfileStore.getState();
          profile.addCareerMarks(fresh);
          if (xp > 0) profile.grantXp(xp);
        }
        return { memory: { unlocked, worldsWonOn }, toasts };
      };

      /**
       * ECO-02 (R46): an ended career is closed — the ONE guard every action
       * that changes the career passes (money, roster, staff, events, the
       * clock): on an ended save it is refused with "blocked" and the save is
       * left untouched. Only what the end still needs opts out
       * (`allowEnded`): retiring (the legacy screen) and the viewing state
       * (read marks, seen flags).
       */
      const refuseEnded = (): boolean => {
        const { slots, activeSlot } = get();
        if (activeSlot === null || slots[activeSlot]?.phase !== "ended") return false;
        set({ lastError: "blocked" });
        trackRefusal(slots[activeSlot], "blocked");
        return true;
      };

      /**
       * v2.0 (P1): a flow that throws must never be a dead button. Flows work on
       * a copy, so the save is untouched: the error is surfaced (`lastError`
       * "actionFailed", the autoplay stops) and reported once per session.
       * The launch-wave soft lock was exactly this — `fieldForEvent` threw
       * inside the day's arrival and "Advance" silently did nothing.
       */
      const guarded = <T,>(run: () => T): { ok: true; value: T } | { ok: false } => {
        try {
          return { ok: true, value: run() };
        } catch (error) {
          console.error("[career] action failed; the save was left untouched", error);
          try {
            reportSaveError("career", "action");
          } catch {
            /* reporting must never throw into gameplay */
          }
          set({ lastError: "actionFailed", autoAdvance: false });
          const { slots, activeSlot } = get();
          trackRefusal(activeSlot === null ? null : slots[activeSlot], "actionFailed");
          return { ok: false };
        }
      };

      const withSave = (
        fn: (save: CareerSave) => CareerSave,
        opts?: { allowEnded?: boolean; track?: CareerAction },
      ): void => {
        const { slots, activeSlot } = get();
        if (activeSlot === null || !slots[activeSlot]) return;
        if (!opts?.allowEnded && refuseEnded()) return;
        const prevSave = slots[activeSlot]!;
        const prevSeq = slots[activeSlot]!.seq ?? 0;
        const prevWorlds = slots[activeSlot]!.stats.titlesWorlds ?? 0;
        const ran = guarded(() => fn(slots[activeSlot]!));
        if (!ran.ok) return;
        const next = ran.value;
        // v2.0 (P1): a flow that refuses hands the SAME save back (a held clock, a paused event,
        // a lobby that cannot start). Nothing changed: no new slots array, so no re-render of
        // every career screen, no achievement pass and no rewrite of every slot to localStorage.
        if (next === prevSave) {
          if (get().lastError !== null) set({ lastError: null });
          return;
        }
        lockerRoomAfter(prevSave, next); // v2.3 LOCKER
        mediaDaysAfter(prevSave, next); // v2.3 MEDIA
        decisionMailAfter(prevSave, next); // rc4 F3
        // rc.34 (UX-06, #154's recipe): the first write that adds a "New" key seeds the save's state.
        const seeded = next !== prevSave ? seedCareerNew(prevSave, next) : undefined;
        if (seeded) next.newItems = seeded;
        // v2.2.5 (#370): a write that starts behind this career's reward frontier
        // replays ground already paid (an older save file / copy): it pays nothing.
        const replay = isCareerReplay(prevSave, useProfileStore.getState().careerFrontier);
        if (!replay) {
          // rc.4: Worlds titles feed the profile's cross-save + season counters
          // (World Champion / Dynasty badges). Read before the flow mutates.
          const worldsWon = (next.stats.titlesWorlds ?? 0) - prevWorlds;
          if (worldsWon > 0) useProfileStore.getState().addCareerWorlds(worldsWon);
          // v2.0 (C1): the career pays profile XP (series, events, titles, seasons) — never rating.
          grantCareerXp(prevSave, next);
        }
        useProfileStore.getState().advanceCareerFrontier(next);
        next.lastPlayedAt = nextStamp(prevSave);
        const nextSlots = [...slots];
        nextSlots[activeSlot] = next;
        const fresh = collectToasts(next, prevSeq);
        const ach = settleAchievements(next);
        set((state) => ({
          slots: nextSlots,
          scrimPlayback: next.scrimLog.find((e) => e.day === next.clock.day && e.seasonIndex === next.clock.seasonIndex && !prevSave.scrimLog.some((p) => p.id === e.id)) ?? state.scrimPlayback,
          lastError: null,
          achievements: ach.memory,
          toasts:
            fresh.length + ach.toasts.length > 0
              ? [...ach.toasts, ...fresh, ...state.toasts].slice(0, TOAST_QUEUE_CAP)
              : state.toasts,
        }));
        trackCareerWrite(prevSave, next, opts?.track);
      };

      /**
       * Flow functions returning { save, error } surface errors to the UI.
       * The returned save persists EVEN on error — v0.3 negotiation rejections
       * mutate bookkeeping (the agent hardens) and must stick.
       */
      const withResult = (
        fn: (save: CareerSave) => { save: CareerSave; error?: string },
        track?: CareerAction,
      ): void => {
        const { slots, activeSlot } = get();
        if (activeSlot === null || !slots[activeSlot]) return;
        if (refuseEnded()) return;
        const prevSave = slots[activeSlot]!;
        const prevSeq = slots[activeSlot]!.seq ?? 0;
        // rc.37 F2 (package 4): a one-off spend that brings the floor within reach raises its notice at once.
        const ran = guarded(() => {
          const out = fn(slots[activeSlot]!);
          return { error: out.error, save: spendAlertFlow(prevSave, out.save) };
        });
        if (!ran.ok) return;
        const { error, save } = ran.value;
        const changed = save !== slots[activeSlot];
        if (changed) lockerRoomAfter(prevSave, save); // v2.3 LOCKER
        if (changed) mediaDaysAfter(prevSave, save); // v2.3 MEDIA
        if (changed) decisionMailAfter(prevSave, save); // rc4 F3
        // v2.0 (C1): the career pays profile XP (series, events, titles, seasons) — never rating.
        if (changed) grantCareerXp(prevSave, save);
        if (changed) save.lastPlayedAt = nextStamp(prevSave);
        // rc.34 (UX-06, #154's recipe): the first write that adds a "New" key seeds the save's state.
        const seeded = changed ? seedCareerNew(prevSave, save) : undefined;
        if (seeded) save.newItems = seeded;
        const nextSlots = changed ? [...slots] : slots;
        if (changed) nextSlots[activeSlot] = save;
        const fresh = changed ? collectToasts(save, prevSeq) : [];
        const ach = changed ? settleAchievements(save) : { memory: get().achievements, toasts: [] };
        set((state) => ({
          slots: nextSlots,
          scrimPlayback: save.scrimLog.find((e) => e.day === save.clock.day && e.seasonIndex === save.clock.seasonIndex && !prevSave.scrimLog.some((p) => p.id === e.id)) ?? state.scrimPlayback,
          lastError: error ?? null,
          achievements: ach.memory,
          toasts:
            fresh.length + ach.toasts.length > 0
              ? [...ach.toasts, ...fresh, ...state.toasts].slice(0, TOAST_QUEUE_CAP)
              : state.toasts,
        }));
        if (changed) trackCareerWrite(prevSave, save, track);
        if (error) trackRefusal(save, error);
      };

      return {
        slots: emptySlots(),
        activeSlot: null,
        lastError: null,
        autoAdvance: false,
        skipRun: null,
        announcing: false,
        scrimPlayback: null,
        finishScrimPlayback: (id) => set((state) => state.scrimPlayback?.id === id ? { scrimPlayback: null } : {}),
        achievements: EMPTY_ACHIEVEMENT_MEMORY,
        toasts: [],

        createCareer: (slot, input, customSeed) => {
          const seed = (customSeed ?? randomSeed()) >>> 0;
          const save = createCareerSave(input, seed);
          save.careerId = anonymousId("c"); // OBS-01: the anonymous analytics id
          save.lastPlayedAt = Date.now();
          const slots = [...get().slots];
          slots[slot] = save;
          set({ slots, activeSlot: slot, lastError: null, autoAdvance: false, skipRun: null, scrimPlayback: null, toasts: [] });
          trackEvents([careerCreatedEvent(save, input.rosterKey, slot)]);
          trackOnboardingStep("career_created");
        },

        selectSlot: (slot) => {
          if (get().slots[slot]) set({ activeSlot: slot, autoAdvance: false, skipRun: null, scrimPlayback: null, toasts: [] });
        },

        deleteSlot: (slot) => {
          const slots = [...get().slots];
          slots[slot] = null;
          const active = get().activeSlot === slot ? null : get().activeSlot;
          set({ slots, activeSlot: active });
        },

        adoptSave: (slot, raw) => {
          if (!Number.isInteger(slot) || slot < 0 || slot >= get().slots.length) return false;
          try {
            // A copy: the migrations upgrade in place, and the caller's object
            // (a parsed file, a decoded payload) must stay as it was read.
            const upgraded = migrateSaveToV5(JSON.parse(JSON.stringify(raw)));
            if (!upgraded || upgraded.saveVersion > CURRENT_SAVE_VERSION) return false;
            syncSquadRoles(upgraded);
            slotMetaFor([upgraded]); // read it the way the saves list does: throws on a broken save
            const before = get().slots;
            const slots = [...before];
            slots[slot] = upgraded;
            set({ slots, lastError: null, autoAdvance: false, skipRun: null, scrimPlayback: null, toasts: [] });
            // #400: no room for it. A copy that would be gone on the next load is not adopted.
            if (saveFailing("career")) {
              set({ slots: before });
              return false;
            }
            return true;
          } catch {
            return false;
          }
        },

        advanceDay: () => { if (!get().scrimPlayback) timed("day", () => withSave(advanceDayFlow)); },
        advanceToNextStop: () => { set({ scrimPlayback: null }); timed("stop", () => withSave(advanceToNextStopFlow)); set({ scrimPlayback: null }); },
        startSkip: () => {
          const save = selectActiveSave(get());
          if (!save || save.phase !== "running") return;
          set({ skipRun: { seasonIndex: save.clock.seasonIndex, fromDay: save.clock.day }, autoAdvance: false, scrimPlayback: null });
        },
        stopSkip: () => { if (get().skipRun) set({ skipRun: null }); },
        stepSkip: () => {
          const run = get().skipRun;
          const before = selectActiveSave(get());
          if (!run || !before || before.phase !== "running" || before.clock.seasonIndex !== run.seasonIndex) {
            set({ skipRun: null });
            return;
          }
          // A skip does not stop to watch the week's scrims (the batched Advance never played them).
          set({ scrimPlayback: null });
          timed("day", () => withSave(advanceDayFlow));
          const after = selectActiveSave(get());
          const moved = Boolean(after) && after !== before && after!.clock.day !== before.clock.day;
          set({ scrimPlayback: null, ...(!moved || isSkipStop(after!, run.fromDay) ? { skipRun: null } : {}) });
        },
        setAnnouncing: (on) => { if (get().announcing !== on) set({ announcing: on }); },
        continueEventToNextDay: () => withSave(continueEventToNextDayFlow),
        startSunday: (choice, mode) => withResult((s) => startSundayFlow(s, choice, mode)),
        followSunday: (choice) => withResult((s) => followSundayFlow(s, choice)),
        openFollow: (view) => withResult((s) => openFollowFlow(s, view)),
        dismissFollow: () => withResult(dismissFollowFlow),
        // rc.3 (front C): the refusals carry their family, so the error text can say why (hubShared.errorTextFor).
        setClubSeriesEntry: (stop, enter) => withResult((s) => scopedError(setClubSeriesEntryFlow(s, stop, enter), "clubSeries")),
        // The autoplay and a skip never run together.
        setAutoAdvance: (on) => set(on ? { autoAdvance: true, skipRun: null } : { autoAdvance: false }),
        dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

        // rc.5 (R437): a decision due today is answered first; the start waits for it.
        enterEvent: (watch) => withSave((s) => (decisionBeforeGameOf(s) ? s : startEvent(s, watch))),
        setCommunityParticipants: (ids) => withResult((s) => setCommunityParticipantsFlow(s, ids)),
        startChampionshipSunday: (watch) => withSave((s) => (decisionBeforeGameOf(s) ? s : startChampionshipSundayFlow(s, watch))),
        playEventRound: () => withSave(stepEventRound),
        simEvent: () => withSave(simEventToEnd),
        simRestOfEvent: () => withSave(simRestOfEventFlow),
        setMatchdayMode: (mode, stopAt) => withSave((s) => setMatchdayModeFlow(s, mode, stopAt)),
        setSeriesPlan: (plan) => withSave((s) => setUserSeriesPlanFlow(s, plan)),
        playSeriesGame: () => withSave(playUserSeriesGameFlow),
        seriesTimeout: () => withSave(userSeriesTimeoutFlow),
        seriesAdjust: (change) => withSave((s) => userSeriesAdjustFlow(s, change)),
        seriesSub: (outId, inId) => withSave((s) => userSeriesSubFlow(s, outId, inId)),
        delegateSeries: () => withSave(delegateUserSeriesFlow),
        // rc9 MATCHDAY
        playSeriesNext: () => withSave(playUserSeriesNextFlow),
        setMatchdayLevel: (level) => withSave((s) => setMatchdayLevelFlow(s, level)),
        continueSeries: () => withSave(continueUserSeriesFlow), // rc4 F2
        setPrepFocus: (focus, style) => withResult((s) => scopedError(setPrepFocusFlow(s, focus, style), "clubPrep")), // club-prep
        setTeamTalk: (talk) => withResult((s) => scopedError(setTeamTalkFlow(s, talk), "clubPrep")), // club-prep
        setMatchView: (view) => withSave((s) => setMatchViewFlow(s, view)),
        setSkipReplays: (on) => withSave((s) => ((s.prefs.skipReplays ?? false) === on ? s : { ...s, prefs: { ...s.prefs, skipReplays: on } })),
        completeEvent: () => {
          withSave(finishEvent);
          // v2.2 share kit: a browser that came through a friend's link counts once it plays.
          void claimPendingReferral("career");
        },
        passUnofficial: () => withSave(declineUnofficial),
        acceptUnofficial: () =>
          withSave((s) => {
            if (!s.unofficialOffer || s.pendingEventDef) return s;
            const next = structuredClone(s);
            next.pendingEventDef = next.unofficialOffer;
            return next;
          }),

        runScrim: (oppRef) => withResult((s) => runScrimFlow(s, oppRef)),
        scheduleScrim: (day, oppRef) => withResult((s) => scheduleScrimFlow(s, day, oppRef)),
        cancelScrim: (day) => withResult((s) => cancelScrimFlow(s, day)),

        signPlayer: (playerId, opts) =>
          withResult((s) => signPlayerFlow(s, playerId, opts), { kind: "sign", playerId }),
        releasePlayer: (playerId) =>
          withResult((s) => releasePlayerFlow(s, playerId), { kind: "release", playerId }),
        renewPlayer: (playerId, lengthSeasons, offer) =>
          withResult((s) => renewPlayerFlow(s, playerId, lengthSeasons, offer), { kind: "renew", playerId }),
        acceptBid: (offerId) => withResult((s) => acceptBidFlow(s, offerId), { kind: "sell", offerId }),
        declineBid: (offerId) => withSave((s) => declineBidFlow(s, offerId)),
        listPlayer: (playerId, ask) => withResult((s) => listPlayerFlow(s, playerId, ask)),
        delistPlayer: (playerId) => withSave((s) => delistPlayerFlow(s, playerId)),
        proposeTrade: (giveId, takeId, opts) => withResult((s) => proposeTradeFlow(s, giveId, takeId, opts)),
        withdrawTrade: (proposalId) => withSave((s) => withdrawTradeFlow(s, proposalId)),
        sendFeeOffer: (playerId, fee) => withResult((s) => sendFeeOfferFlow(s, playerId, fee)), // rc4 F4
        withdrawFeeOffer: (offerId) => withSave((s) => withdrawFeeOfferFlow(s, offerId)), // rc4 F4
        acceptFeeCounter: (offerId) => withResult((s) => acceptFeeCounterFlow(s, offerId)), // rc4 F4

        setStarters: (ids) => withResult((s) => setStartersFlow(s, ids)),
        setTrainingPackage: (pkg) => withResult((s) => setTrainingPackageFlow(s, pkg)),
        setTrainingMode: (mode) => withResult((s) => setTrainingModeFlow(s, mode)),
        setTrainingRepeat: (on) => withResult((s) => setTrainingRepeatFlow(s, on)),
        approveTrainingProposal: () => withResult(approveTrainingProposalFlow),
        keepBaseTraining: () => withResult(keepBaseTrainingFlow),
        acknowledgeTrainingReport: () => withResult(acknowledgeTrainingReportFlow),
        continueTrainingReport: () => withResult(continueTrainingReportFlow),
        setTrainingCoachPlans: (on) => withResult((s) => setCoachPlansFlow(s, on)),
        resolveInsert: (key) => withResult((s) => resolveInsertFlow(s, key)),

        // rc.34 (UX-06a): buying opens the item — its "New" mark clears.
        buyGear: (itemId) => {
          withResult((s) => buyGearFlow(s, itemId));
          if (!get().lastError) get().markCareerSeen([toolboxNewKey(itemId)]);
        },
        setPsychologist: (on) => {
          withResult((s) => setPsychologistFlow(s, on), { kind: "staff", staffId: "psychologist" });
          if (on && !get().lastError) get().markCareerSeen([toolboxNewKey("psych")]);
        },
        setStaff: (id, on) => {
          withResult((s) => setStaffFlow(s, id, on), { kind: "staff", staffId: id });
        },
        runBootcamp: () => {
          const before = selectActiveSave(get());
          withResult(runBootcampFlow);
          const tier = before ? bootcampTierFor(before.reputation) : 0;
          if (tier > 0 && !get().lastError) get().markCareerSeen([toolboxNewKey(tier === 2 ? "bootcamp2" : "bootcamp1")]);
        },
        buyScoutReport: (playerId) =>
          withResult((s) => buyScoutReportFlow(s, playerId)),
        hireCoach: (coach) => withResult((s) => hireCoachFlow(s, coach), { kind: "hireCoach" }),
        fireCoach: () => withResult(fireCoachFlow, { kind: "fireCoach" }),
        renewCoach: (lengthSeasons) => withResult((s) => renewCoachFlow(s, lengthSeasons), { kind: "renewCoach" }),
        chooseSponsor: (sponsorId) =>
          withResult((s) => chooseSponsorFlow(s, sponsorId), { kind: "chooseSponsor" }),
        payDebt: (amount) => withResult((s) => payDebtFlow(s, amount)),
        acknowledgeMoneyNotice: (id) => withSave((s) => acknowledgeMoneyNoticeFlow(s, id), { allowEnded: true }),
        takeBankLoan: (principal) => withResult((s) => takeBankLoanFlow(s, principal)),
        acceptCreditOffer: (noticeId) => withResult((s) => acceptCreditOfferFlow(s, noticeId)),
        payBankLoan: (amount) => withResult((s) => payBankLoanFlow(s, amount)),

        // rc.34 (UX-06b): the rollover waits for the contract review (and any bid on its last day).
        continueToNextSeason: () => withResult(continueToNextSeasonFlow),
        continueInfinite: () => withSave(continueInfiniteFlow),
        parkDecision: (id) => withResult((s) => parkDecisionFlow(s, id)),
        declineSponsorOffers: () => withResult(declineSponsorOffersFlow),
        reviewContracts: () => withResult(reviewContractsFlow),
        chooseBoardPackage: (id) => withResult((s) => chooseBoardPackageFlow(s, id)),
        acknowledgeMandate: () => withResult(acknowledgeMandateFlow),
        acceptJobOffer: (id) => withResult((s) => acceptJobOfferFlow(s, id)),
        declineJobOffer: () => withResult(declineJobOfferFlow),
        chooseBoardUpgrade: (id) => withResult((s) => chooseBoardUpgradeFlow(s, id)),
        skipShortSquadEvent: () => withResult(skipShortSquadEventFlow),
        // rc.34 (UX-06): a light write — only the save's seen state moves (no flow, no toasts).
        markCareerSeen: (keys) => {
          const { slots, activeSlot } = get();
          const save = activeSlot === null ? null : slots[activeSlot];
          if (!save || keys.length === 0) return;
          const next = markSeen(save.newItems, keys, careerAvailableKeys(save));
          if (next === save.newItems) return;
          const nextSlots = [...slots];
          nextSlots[activeSlot!] = { ...save, newItems: next };
          set({ slots: nextSlots });
        },
        markCareerAnnounced: (keys) => {
          const { slots, activeSlot } = get();
          const save = activeSlot === null ? null : slots[activeSlot];
          if (!save || keys.length === 0) return;
          const known = new Set(save.newAnnounced ?? []);
          const fresh = keys.filter((k) => !known.has(k));
          if (fresh.length === 0) return;
          const nextSlots = [...slots];
          nextSlots[activeSlot!] = { ...save, newAnnounced: [...known, ...fresh] };
          set({ slots: nextSlots });
        },
        // ECO-02 (R46): the end flow and the viewing state pass the closed-career guard.
        retireCareer: () =>
          withSave(
            (s) => {
              const next = structuredClone(s);
              endCareer(next, "retired");
              return next;
            },
            { allowEnded: true },
          ),

        markFlag: (flag) =>
          withSave(
            (s) => {
              const next = structuredClone(s);
              next.flags[flag] = true;
              return next;
            },
            { allowEnded: true },
          ),
        markNewsRead: () =>
          withSave(
            (s) => {
              const next = structuredClone(s);
              for (const n of next.news) n.read = true;
              return next;
            },
            { allowEnded: true },
          ),
        answerLockerTalk: (talkId, answer) => withResult((s) => answerLockerTalkFlow(s, talkId, answer)), // v2.3 LOCKER
        postToFeed: (tone) => withSave((s) => postToFeedFlow(s, tone)), // v2.3 UI

        answerMediaOffer: (offerId, accept) => withResult((s) => answerMediaOfferFlow(s, offerId, accept)), // v2.3 MEDIA
        markMailRead: (mailId) =>
          withSave(
            (s) => {
              const next = structuredClone(s);
              const item = next.mail.find((m) => m.id === mailId);
              if (item) item.read = true;
              return next;
            },
            { allowEnded: true },
          ),
        markAllMailRead: () =>
          withSave(
            (s) => {
              const next = structuredClone(s);
              for (const m of next.mail) m.read = true;
              return next;
            },
            { allowEnded: true },
          ),
        clearError: () => set({ lastError: null }),
      };
    },
    {
      name: "rocket-draft:career:v1",
      version: 3,
      // v2.0 (C1): a `set` that changed nothing persisted (a toast, an error, the scrim playback) no longer rewrites every slot.
      storage: quietWrites("career", skipUnchangedWrites(careerSlots, ["slots", "activeSlot", "achievements"])),
      // ADDITIVE migrate, forever: upgrade each slot in place — new versions
      // add defaults for new fields per slot instead of resetting saves.
      migrate: reportingMigrate("career", 3, (persisted) => {
        const state = persisted as CareerStoreState;
        if (state?.slots) {
          state.slots = state.slots.map((slot) => (slot ? migrateSaveToV5(slot) : null));
        }
        return state;
      }),
      partialize: (state) => ({
        slots: state.slots,
        activeSlot: state.activeSlot,
        achievements: state.achievements,
      }),
      // v2.3.11 (#400): slots read again because another tab wrote them. This tab keeps the career it has open.
      merge: (persisted, current) => {
        const next = { ...current, ...(persisted as Partial<CareerStoreState> | undefined) };
        if (!openHere) return next;
        const same = openHere.slot !== null && next.slots[openHere.slot] && careerIdOf(next.slots[openHere.slot]!) === openHere.careerId;
        return { ...next, activeSlot: same ? openHere.slot : null, autoAdvance: false, skipRun: null, scrimPlayback: null };
      },
      // Load-time self-heal: repair any save whose starterIds drifted out of
      // sync with the squad (the release-crash bug) and make sure the latest
      // migration ran even if zustand skipped `migrate` (same version).
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        // v2.0 (R32): additive — older stores carry no achievement memory.
        if (!state.achievements || typeof state.achievements !== "object") {
          state.achievements = EMPTY_ACHIEVEMENT_MEMORY;
        } else {
          state.achievements = {
            unlocked: state.achievements.unlocked ?? {},
            worldsWonOn: state.achievements.worldsWonOn ?? {},
          };
        }
        // rc.36 (UX-05, #155): one record — the profile's marks join the memory and the
        // memory's ids join the marks (the general list reads them), silently both ways.
        try {
          const profile = useProfileStore.getState();
          for (const slot of state.slots ?? []) {
            if (!slot) continue;
            const marks = careerCosmeticMarks(slot).filter(id => !(useProfileStore.getState().careerMarks ?? []).includes(id));
            if (marks.length) profile.addCareerMarks(marks);
          }
          state.achievements = withProfileMarks(state.achievements, profile.careerMarks ?? [], Date.now());
          const missing = marksMissingFrom(state.achievements, profile.careerMarks ?? []);
          if (missing.length > 0) profile.addCareerMarks(missing);
        } catch {
          /* never block hydration on the mirror */
        }
        if (!state.slots) return;
        state.slots = state.slots.map((slot) => {
          if (!slot) return null;
          // OBS-01: read before the migration, which upgrades the slot in place.
          const fromVersion = slot.saveVersion ?? 1;
          try {
            const upgraded = migrateSaveToV5(slot) ?? slot;
            syncSquadRoles(upgraded);
            if (upgraded.saveVersion > fromVersion) {
              reportMigration("career", fromVersion, upgraded.saveVersion, `career:${careerIdOf(upgraded)}`);
            }
            return upgraded;
          } catch {
            /* never block hydration on a repair */
            return slot;
          }
        });
      },
    },
  ),
);

// v2.0.29 (DESIGN-DECISIONS #170): the slots belong to the account that owns
// the device. When the account changes, `lib/localOwner` moves the stored slots
// and this tab's copy follows: the new owner's slots from storage, or none.
onLocalCareerReplaced(() => {
  asCareerSwitch(() => {
    const { name, storage } = useCareerStore.persist.getOptions();
    const saved = name && storage ? storage.getItem(name) : null;
    if (saved) return useCareerStore.persist.rehydrate();
    forgetCareers();
    return undefined;
  });
});

function forgetCareers(): void {
  useCareerStore.setState({
    slots: emptySlots(),
    activeSlot: null,
    achievements: EMPTY_ACHIEVEMENT_MEMORY,
    toasts: [],
    lastError: null,
    autoAdvance: false,
    skipRun: null,
    scrimPlayback: null,
  });
}

/** Read the slots again, keeping the career this tab has open. */
function readCareerSlots(): void {
  asCareerSwitch(() => {
    const { slots, activeSlot } = useCareerStore.getState();
    const open = activeSlot === null ? null : slots[activeSlot];
    openHere = { slot: activeSlot, careerId: open ? careerIdOf(open) : null };
    try {
      return useCareerStore.persist.rehydrate();
    } finally {
      openHere = null;
    }
  });
}

/**
 * v2.3.11 (#400): take over what another tab of the game wrote. Without it a tab
 * left open kept its old copy of every career, wrote it over the newer one on its
 * next click and could send it to the account. Runs as the other tab writes, when
 * this one comes back, and before every step of the account sync. While this tab
 * cannot save, its copy is the only one with the latest days: it stays.
 */
export function followCareerStorage(): void {
  if (saveFailing("career")) return;
  const change = careerSlots?.changedElsewhere(CAREER_PERSIST_KEY);
  if (change === "written") readCareerSlots();
  else if (change === "removed") asCareerSwitch(forgetCareers); // signed out there: the careers were moved aside
}
followOtherTabs(CAREER_PERSIST_KEY, followCareerStorage);

// ---------------------------------------------------------------------------
// Read-side selectors (cheap, derived — never persisted)
// ---------------------------------------------------------------------------

export function selectActiveSave(state: CareerStoreState): CareerSave | null {
  return state.activeSlot === null ? null : state.slots[state.activeSlot];
}

/**
 * A slot card's data: the engine's meta plus, rc.6 (UI-A), the real org an
 * established career runs (its logo on the card). Derived at render, never
 * persisted (the persist contract is untouched).
 */
export type CareerSlotView = CareerSlotMeta & { realOrgRef?: string; seasonIndex: number };

/** Slot cards for the saves picker — rendered without hydrating full saves. */
export function slotMetaFor(slots: (CareerSave | null)[]): (CareerSlotView | null)[] {
  return slots.map((save, slot) => {
    if (!save) return null;
    const starters = save.squad.filter((p) => save.starterIds.includes(p.id));
    // RTW-05 (rc.33): three seats, an empty one counts 0.
    const avg = starters.reduce((s, p) => s + p.overall, 0) / LINEUP_SEATS;
    return {
      slot,
      orgName: save.identity.orgName,
      abbrev: save.identity.abbrev,
      crestId: save.identity.crestId,
      colors: save.identity.colors,
      ...(save.identity.realOrgRef ? { realOrgRef: save.identity.realOrgRef } : {}),
      seasonIndex: save.clock.seasonIndex,
      managerName: save.identity.managerName,
      region: save.identity.region,
      difficulty: save.difficulty,
      seasonLabel: seasonLabelFor(save.clock.seasonIndex),
      week: weekOfDay(save.clock.day),
      day: save.clock.day,
      balance: save.finances.balance,
      reputation: save.reputation,
      stars: userStarsFor({
        userRating: avg,
        world: save.world,
        repTier: repTierOf(save.reputation),
      }),
      champion: save.stats.titlesWorlds > 0,
      // ECO-02 (R46): an insolvency (or retirement) in the endless era archives too.
      ended: save.phase === "ended" || (save.end.ended && !save.end.infinite),
      lastPlayedAt: save.lastPlayedAt,
    };
  });
}

/** Deterministic per-event seed helper for UI-side derived flavor. */
export function eventSeedFor(save: CareerSave, eventId: string): number {
  return deriveSeed(save.careerSeed, `evt:${eventId}`);
}

export { seasonLabelFor, CAREER_SEASONS, createRng, streams };
