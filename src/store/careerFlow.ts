/**
 * Road to Worlds — the DAY machine (store-layer orchestration, v0.2).
 *
 * Pure-ish helpers that advance a CareerSave through the season one day at a
 * time: every function takes a save, works on a structuredClone draft, calls
 * PURE engine functions (src/engine/career/*) with derived seed streams, and
 * returns the new save. No React, no storage — the Zustand store
 * (careerStore.ts) is a thin shell over these.
 *
 * Day-arrival order (v0.2 day clock over the design §7 week grid):
 *  - MONDAY: split-start bookkeeping → scripted beats → transfer window (AI
 *    market + incoming bids) / offer expiry → major/worlds field resolution →
 *    upcoming-event commit (lobby opens on its matchday) + random-event roll →
 *    unofficial offer → split-boundary payday → contract telegraphs.
 *  - MON-FRI: the daily training tick (skipped on committed event weeks).
 *  - v2.0 (R40) THE WEEKEND — every event resolves on its own day, and an
 *    event the user is not playing resolves headlessly on its LAST day
 *    (`eventEndDayFor`); the user's committed event waits in the lobby
 *    (Advance stops there):
 *      regional week  SAT the qualifiers (Swiss only)   SUN the regionals
 *      Major / Worlds SAT lobby + Swiss stage           SUN the playoffs
 *      open week      SAT unofficial cups               SUN rest
 *    A two-day event the user plays PAUSES after its Swiss on Saturday
 *    (`isEventPaused`): the clock may then move to Sunday, where its
 *    playoffs play and `finishEvent` runs once.
 * Seed streams stay WEEK-keyed (each fires once per week) — the day clock
 * changes when things surface, never how they roll.
 */

import { boardOnCreate, boardOnDayArrival, boardOnEventResult, boardOnSeasonReview, boardOnSeasonStart, boardOnSplitBoundary, boardSeatAtRollover, boardHiringFrozen, settleOpening } from "./boardFlow";
import { emptyCompetition as emptyCompetitionState } from "@/engine/career/competition";
import {
  CAREER_MATCHDAY,
  FEATURES,
  CAREER_CALENDAR,
  CAREER_CANCELLED_WORLDS,
  CAREER_CLUB,
  CAREER_ERA,
  CAREER_COACH_MARKET,
  CAREER_CHEMISTRY,
  CAREER_DYNASTY,
  CAREER_CONTRACT,
  CAREER_DEV,
  CAREER_GEAR,
  CAREER_HQ,
  CAREER_LOAN,
  CAREER_NEGOTIATION,
  CAREER_PAYROLL,
  CAREER_QUALIFIER,
  CAREER_REP,
  CAREER_SALARY,
  CAREER_SAVE,
  CAREER_SCOUT,
  CAREER_SCRIM,
  CAREER_SEASONS,
  CAREER_SEASON_GOAL,
  CAREER_SPONSOR,
  CAREER_SUB,
  CAREER_SUNDAY,
  CAREER_TRAINING,
  CAREER_TRANSFER,
  CAREER_UNLOCKS,
  CAREER_LADDER,
  CAREER_NEWS,
  CAREER_UNOFFICIAL,
  CAREER_WORLD,
  CAREER_STAFF,
} from "@/config/balance";
import { SITE } from "@/config/site";
import { coachProfileOf, prioritizeScrimVariety } from "@/engine/career/training";
import { coachRenewalTermsFor } from "@/engine/career/renewal";
import { CAREER_BEATS } from "@/data/career/beats";
import { playerNameBankFor } from "@/data/career/names";
import { deliverMail, deliverNews, repairCommunicationsOnLoad } from "@/engine/career/communications";
import {
  rocketStreetBerths,
  rocketStreetCupPreview,
  rocketStreetResultStory,
  rocketStreetRookieClass,
  rocketStreetWindowWrap,
} from "@/engine/career/rocketStreet";
import { communityParticipantsFor, communityTeamFor } from "@/engine/career/community";
import { lockerMatchBonusOf, regionFavouriteOf } from "@/engine/career/lockerRoom"; // rc9 LOCKER, rc4 F5
import { statsFromView as communityStats } from "@/engine/career/development";
import { RESCUE_PARTNER_BRAND } from "@/data/career/sponsors";
import {
  asSwissOnly,
  atPlayoffsStart,
  inSaturdayBracket,
  initFieldTournament,
  playNextRound,
  upcomingUserPairing,
  userHasPendingSeries,
} from "@/engine/tournament";
import { finishSeries, isSeriesOver, type UserSeriesResolver } from "@/engine/match";
import { buildSeriesBoxScore, foldSeasonStats } from "@/engine/career/boxScore";
import { coachPlanFor, coachQualityOf } from "@/engine/career/matchday";
import { clubPrepEventDone, clubPrepRound } from "./clubPrepFlow"; // club-prep
import { coachAdaptsOf, repairGamePlanOnLoad, seedGamePlanOn } from "./gamePlanFlow";
import {
  adjustSeriesPlan,
  autoUserSeries,
  callTimeout,
  openUserSeries,
  playOutWithCoach,
  playUserGame,
  playUserNext, // rc9 MATCHDAY
  setSeriesPlan,
  type SeriesControl,
  type SeriesAdjust,
} from "@/engine/career/matchdaySeries";
import { createRng } from "@/lib/rng";
import {
  DAYS_PER_SEASON,
  dayOfWeekOf,
  eventDayFor,
  eventEndDayFor,
  dateOfDay,
  firstDayOfWeek,
  isTwoDayEvent,
  isWindowStartWeek,
  isWindowLastWeekStart, // v2.3 SKIP
  isWindowWeek,
  officialEventDefsForWeek,
  worldsCancelledIn,
  clubEventDef,
  clubCupRoundsOf,
  clubPyramidOf,
  clubSeriesStopOfWeek,
  seasonModelFor,
  seasonModelOf,
  splitBoundaryWeeks,
  splitStartWeeks,
  playoffsDayFor,
  qualifierDayFor,
  qualifierDefsForWeek,
  regionalDayFor,
  regionalForQualifier,
  seasonIdFor,
  seasonLabelFor,
  seasonSchedule,
  splitEndDayFor,
  splitOfWeek,
  unofficialOfferFor,
  weekAt,
  weekOfDay,
  windowCloseDayFor,
  windowIndexOf,
} from "@/engine/career/calendar";
import { careerSeasonOf, clampStartEra, retirementTableOf, startSeasonOf } from "@/engine/career/era";
import {
  compileEventResult,
  applyResultToStandings,
  hasChampion,
  legacyGradeFor,
  majorFieldFor,
  placementOf,
  rankByPoints,
  seasonGoalsFor,
  seasonGradeFor,
  stabilityAssess,
  worldsFieldFor,
} from "@/engine/career/careerResults";
import {
  ageOf,
  applyMatchXp,
  becomesCoachOnRetirement,
  CURRENT_BAND_MODEL,
  isCompetitiveAge,
  fieldQualityFor,
  playerViewById,
  seasonYear,
  signsForFinalSeason,
  squadPotentialBand,
  squadRollover,
  trainWeek,
  trainingProjection,
  type DrillEffect,
  growthCtxOf,
  growthModelOf,
  userSeriesPlayed,
} from "@/engine/career/development";
import { coachHireRefusalFor } from "@/engine/career/ladder";
import { capitalRefusalOf, establishedOf, gateRepOf, signCapOf, signableFor } from "@/engine/career/established";
// rc9 org (R220, R221, R225): the established org's catalogue names, the inherited deal's renewal, the load repair.
import { orgItemOfFounded } from "@/engine/career/orgCatalogue";
import { renewInheritedBrand } from "@/engine/career/sponsorDeals";
import { repairEstablishedOnLoad } from "./orgFlow";
import {
  initialTrainingState,
  noteSeriesXp,
  noteUnavailable,
  onCoachChanged,
  onSquadJoined,
  repairTrainingOnLoad,
  runPackageScrims,
  runTrainingSession,
  simulateScrimSeries,
  trainingDayStart,
  trainingSeasonEnd,
  wearUnavailabilityAddOf,
} from "./careerTraining";
import { insertById } from "@/data/career/inserts";
import { insertDowFor, rollInsertFor } from "@/engine/career/inserts";
import { repairWeekendState, sundayEdgeFor, withUserEdge } from "@/engine/career/sunday";
import { followRecordOf, repairFollowState } from "@/engine/career/follow";
import {
  applyPrize,
  applyTransferIncome,
  backerLineFor,
  balanceAfterMondays,
  bankLoanRefusal,
  bootcampCostFor,
  bootcampTierFor,
  breachOutcomeOf,
  canSettleLoan,
  computeSalaryAsk,
  foundingWagesFor,
  deadlineWeeksFor,
  debtPaymentFor,
  emergencyLoansLeftOf,
  emergencyLoansOf,
  eventRepKindFor,
  foundingPartnerActive,
  foundingPartnerBaseFor,
  foundingPartnerEnds,
  gearItemById,
  gearNextItem,
  gearPriceFor,
  gearTrainingBonus,
  insertMoneyFor,
  investorJoinsNext,
  investorShareFor,
  loanBreachesOf,
  marketValueFor,
  maxLoansFor,
  mondayAfter,
  mondayBalancesFromLedger,
  mondaysToBreach,
  nextPaydayFor,
  payBankLoanDown,
  payLoanDown,
  payrollProjection,
  pushLedger,
  coachWageFor,
  quantize,
  recordMondayBalance,
  repGainFor,
  repLossFloor,
  repTierOf,
  rescuePartnerLastPayday,
  rescuePartnerWeeklyOf,
  runwayShortened,
  runwayWeeks,
  scoutReportCostFor,
  severanceFor,
  startingBudgetFor,
  t3RepKeyFor,
  takeBankLoan,
  unlocksFor,
  weeklyOf,
  weeklyPayroll,
  weeklyStatement,
  weeklyWageBill,
  weeksToDeadline,
  type BackerLine,
  type BreachOutcome,
  type GearItemId,
  type NetRun,
  type WeeklyStatement,
  staffOn,
} from "@/engine/career/economy";
import {
  aiWindowMoves,
  askPackageFor,
  coachCandidatesFor as marketCoachCandidates,
  contractedSplitsRemaining,
  askInputOf,
  incomingBidForDay,
  movedThisWindowIds,
  resaleLocked,
  listingFor,
  valueInputOf,
  userBidsBlocked,
  type AskPackage,
  overallDeltaForMove, // rc4 F4 (R404)
  openingHeadlinesOf, // rc4 F4 (R405)
  openingLockedIds, // rc4 F4 (R406)
  realOffseasonMovesInto, // rc4 F4 (R405)
} from "@/engine/career/market";
import {
  buyBackLocked,
  clampListingAsk,
  listingAskBounds,
  listingAnswerDayFor,
  listingAnswerFor,
  listingBlockFor,
  listingValueOf,
  shortTenure,
  tradeAnswerDayFor,
  tradeCreditFor,
  tradeOutlookFor,
  tradeVerdictFor,
  // rc4 F4 (R397–R403): the fee offer.
  clampFeeOffer,
  feeOfferAnswerDayFor,
  feeOfferDaysFor,
  feeOfferBounds,
  feeOfferOutlookFor,
  feeOfferReserveFor,
  feeOfferResolveDayFor,
  feeOfferVerdictFor,
  type FeeOfferOutlook,
} from "@/engine/career/transferList";
import { renewalTermsFor, type RenewalTerms, type RenewalTitles } from "@/engine/career/renewal";
// rc.33 (ECO-10/11): the contract's prize share and the wage talk.
import {
  contractMinWageFor,
  countedRefusals,
  negotiationAnswerFor,
  negotiationFlexFor,
  negotiationRollFor,
  prizeShareAskFor,
  prizeShareOfPodium,
  type ContractOffer,
  type NegotiationAnswer,
} from "@/engine/career/contract";
import { presetPrefs } from "@/engine/career/difficulty";
import { ACH_FLAGS, sameStarters } from "@/engine/career/achievements";
import { isLocalRef, localRegionOf, localSceneRefs, localTeamName, localPlayerNames } from "@/engine/career/localScene";
import {
  applyClubResult,
  clubFieldRefsFor,
  clubLeaderboard,
  clubLeaderboardPrize,
  clubMatchFee,
  CLUB_PARTNER_SHARE_REF,
  clubShareInstallment,
  clubShareWeeks,
  clubTableEndPrize,
  clubTableKey,
  clubTablePrize,
  clubUserStatus,
  emptyTable,
  finaleRefsFor,
  initClubSeason,
  isClubEventId,
  isClubRoundId,
  leagueSeatsFor,
  london2027SeedOf,
  londonSlotsFor,
  directLeagueSeatsOf,
  openEntrantsFor,
  openKeyFor,
  openStateFor,
  runOpenGate,
  sortTable,
  summarizeClubSeason,
  swapClubRefs,
  tableComplete,
} from "@/engine/career/clubEra";
import {
  cupBigSideOf,
  cupEntrantsFor,
  cupFirstDraw,
  cupOpenDraw,
  cupRoundToDraw,
  cupTiesOf,
  emptyCup,
  emptySeries,
  isClubSeriesId,
  openingKnockoutFor,
  pyramidCandidatesOf,
  seriesEligible,
  seriesFieldFor,
  seriesFinalsRefsFor,
  seriesOpensSeedsFor,
  seriesPartnerStop,
  seriesStandingsOf,
  seriesUserIn,
  withClubOpening,
} from "@/engine/career/clubPyramid";
import { recordHonor } from "@/engine/career/honors";
import type { CareerHeir } from "@/engine/career/heir";
import { deepRunKeyFor, newcomerRepKindOf } from "@/engine/career/reputation";
// rc.34 (ECO-04/05, SPONSOR-CONTRACT): the deals, their goals, fines and the other-income cap.
import {
  absDayOf,
  fineFor,
  fineScheduleFor,
  firstSlotFrom,
  goalForSlot,
  goalProgressOf,
  goalSplitLabelOf,
  goalsOfDeal,
  isContractGoal,
  isAfter,
  offerTierFor,
  cappedSeasonFine,
  safestSponsorOfferOf,
  seasonGoalMetOf,
  seasonGoalModelFor,
  sponsorAccessFor,
  sponsorFreeBootcampsOf,
  sponsorLadderLevelOf,
  pickGoal,
  settleDayOf,
  type SponsorClubCtx,
  shortfallOf,
  slotOf,
  slotSeason,
  slotSplit,
  slotsOfDeal,
  sponsorDecisionFor,
  teamLevelFor,
  type CareerDay,
  type GoalProgress,
  type TeamLevel,
} from "@/engine/career/sponsorDeals";
import { fieldDrawFor, seasonGoalReputationAfter, seasonGoalMetAtReview, seasonGoalPlanFor, type FieldDraw } from "@/engine/career/seasonGoals";
import { beatModeFor } from "@/engine/career/beats";
import { derivedFloat, deriveSeed, seriesSeed, streams } from "@/engine/career/seeds";
import {
  agePassAndIntake,
  bestTrioRatingFor,
  buildWorldAtCreation,
  buildWorldAtTakeover,
  committedSeedingFor,
  computeStars,
  datasetOrgName,
  fieldForEvent,
  localTeamFor,
  orgTeamFor,
  LINEUP_SEATS,
  localSeedRowsFor,
  localAnchorFor,
  localSceneSeasonRating,
  localTeamTarget,
  orgRelocations,
  realOrgIntake,
  regionalSeedingFor,
  repairLegacyWorld,
  simulateAiEvent,
  starterRosterOffers,
  userTeamFor,
  type StarterOffer,
  worldGrowthWeek,
} from "@/engine/career/worldSim";
import {
  localCapsFor,
  orgLifecycle,
  promoteReserves,
  eliteRenewalPass,
  scoutingPass,
  stackCandidatesFrom,
  userCoachRollover,
  worldLifeOn,
  coachLifeOn, // rc9 ENDGAME
  coachLifecycle, // rc9 ENDGAME
  marketCoachRetiredBy, // rc9 ENDGAME
  marketCoachAge, // rc9 ENDGAME
} from "@/engine/career/worldLife";
import type { SagaDraft } from "@/engine/sagas/types";
import { prizeOf, sagaDay, sagaOnCreate, sagaOnTitle, sagaRollover, sagaSeasonSet, sagaSigningBlock, sagaWorldAt } from "./sagaFlow";
import { endlessEliteBonus, endlessGenerationNews, endlessOffer, endlessProjectBid, endlessRollover, legendNameOf, withEndlessDraw } from "./endlessFlow";
import type {
  CareerDifficulty,
  CareerEventDef,
  CareerIdentity,
  CareerPlayerView,
  CareerPrefs,
  MatchdayMode,
  MatchdayStopAt,
  MatchView,
  UserSeriesSave,
  CareerSave,
  CoachState,
  CompactEventResult,
  ClubOpenState,
  ClubSeasonState,
  DrillId,
  TrainingMode,
  MailItem,
  ManagementStyle,
  MondayBalance,
  MoneyNotice,
  MoneyNoticeKind,
  NewsItem,
  PotentialBand,
  ScrimLogEntry,
  SeasonRecord,
  SeasonTitleCount,
  SponsorGoal,
  SponsorState,
  SponsorTerms,
  SquadPlayer,
  ListedPlayer,
  TradeProposal,
  FeeOffer, // rc4 F4
  TransferLogEntry,
  TransferOffer,
  StaffId,
} from "@/engine/career/types";
import type { Placement, Region, SeriesPlan, TournamentState, TournamentTeam } from "@/engine/types";
// rc.34 (UX-01a): the one decision list every clock path reads (a cycle by
// design: careerDecisions reads squadHoldFor / isEventPaused from here, and
// both sides only call each other inside functions).
import { clockHoldOf, rolloverHoldOf } from "./careerDecisions";
// rc.37 F2 (finances and crisis): the front's own imports, kept apart from the blocks above.
import {
  CAREER_AGE,
  CAREER_BANK,
  CAREER_CREDIT_OFFER,
  CAREER_EMERGENCY_SALE,
  CAREER_SEASON_OUTLOOK,
  CAREER_SPEND_ALERT,
} from "@/config/balance";
import {
  absWeekOf,
  bankInstalmentsLeft,
  creditOfferFor,
  spendRiskFor,
  type CreditOffer,
} from "@/engine/career/economy";
import { peakAgeOf, retirementChanceFor } from "@/engine/career/development";
import { emergencyOfferForDay, emergencyValueOf } from "@/engine/career/emergencySale";
import { noteFinishedTournament } from "./careerAnalytics";
import { proHooks } from "./proHooks";
import { recordFeedSeries, repairFanFeedOnLoad } from "./fanFeedFlow"; // v2.3 FEED, rc9 STORIES

// ---------------------------------------------------------------------------
// Small shared helpers
// ---------------------------------------------------------------------------

function clone(save: CareerSave): CareerSave {
  return structuredClone(save);
}

export function nameOfRef(save: CareerSave, ref: string): string {
  if (ref === "user") return save.identity.orgName;
  // rc.33 (RTW-03): an org that left the world keeps its name in old results and the wire.
  return save.world.orgs[ref]?.name ?? (isLocalRef(ref) ? localTeamName(ref, save.careerSeed, save.world.nameBankVersion) : (legendNameOf(ref) ?? datasetOrgName(ref) ?? ref));
}

/**
 * Squad invariant (v0.1 fix): `starterIds` must always hold exactly three ids
 * that are ON the squad, and every player's `role` must match (in-lineup =
 * starter, else sub). Called after EVERY squad mutation, and by the store's
 * load-time self-heal — a stale starter id was crashing userTeamFor and
 * corrupting saves on the next write.
 */
export function syncSquadRoles(save: CareerSave): void {
  const ids = new Set(save.squad.map((p) => p.id));
  const starters: string[] = [];
  for (const id of save.starterIds) {
    if (ids.has(id) && !starters.includes(id)) starters.push(id);
  }
  for (const p of save.squad) {
    if (starters.length >= 3) break;
    if (!starters.includes(p.id)) starters.push(p.id);
  }
  save.starterIds = [starters[0] ?? "", starters[1] ?? "", starters[2] ?? ""] as [
    string,
    string,
    string,
  ];
  const starterSet = new Set(starters);
  for (const p of save.squad) {
    p.role = starterSet.has(p.id) ? "starter" : "sub";
  }
}

export function regionOfRef(save: CareerSave, ref: string): Region {
  if (ref === "user") return save.identity.region;
  // RTW-01 (R49): a local side's home is in its ref — its Major points bank
  // into ITS region's season table (it fell back to the user's region).
  return save.world.orgs[ref]?.region ?? localRegionOf(ref) ?? save.identity.region;
}

function nextSeq(save: CareerSave): number {
  save.seq = (save.seq ?? 0) + 1;
  return save.seq;
}

function pushNews(
  save: CareerSave,
  item: Omit<NewsItem, "id" | "seasonIndex" | "week" | "day" | "read">,
): void {
  deliverNews(save, item);
}

/** R133: a story of the regional partner's desk, when it has one (engine/career/rocketStreet). */
function pushDeskStory(save: CareerSave, story: Omit<NewsItem, "id" | "seasonIndex" | "week" | "day" | "read"> | null): void {
  if (story) deliverNews(save, story);
}

/** R133: the region's sides in an announced Major / Worlds field, as the desk reports them. */
function pushDeskBerths(save: CareerSave, fieldRefs: readonly string[], def: CareerEventDef | undefined): void {
  if (!def) return;
  pushDeskStory(
    save,
    rocketStreetBerths({
      careerSeed: save.careerSeed,
      userRegion: save.identity.region,
      eventId: def.id,
      eventName: def.name,
      names: fieldRefs.filter((ref) => regionOfRef(save, ref) === save.identity.region).map((ref) => nameOfRef(save, ref)),
    }),
  );
}

/** v0.2 Inbox: actionable mail addressed to the manager. */
function pushMail(
  save: CareerSave,
  item: Omit<MailItem, "id" | "seasonIndex" | "day" | "read">,
): void {
  deliverMail(save, item);
}

/** v0.3: append to the transfer wire (ring buffer, newest first). */
/**
 * rc.35 (front C): an AI org signed him in the current window — the user's
 * offer waits for the next one (the Market reads it to lock his tile).
 */
export function justSignedElsewhere(save: CareerSave, playerId: string): boolean {
  const w = windowIndexOf(weekOfDay(save.clock.day), seasonModelOf(save));
  if (w === null) return false;
  if (save.squad.some((p) => p.id === playerId)) return false;
  // rc4 F4 (R406): the opening season's real movers too (kept apart from the wire's 150-line ring).
  if (openingLockedIds(save.openingLocks, save.clock.seasonIndex, w).includes(playerId)) return true;
  return movedThisWindowIds(save.transferLog, save.clock.seasonIndex, w, save.clubEraFrom).has(playerId);
}

/** rc4 F4 (R405): the season whose real off-season moves open its first window (the club era's first, 2027). */
function openingMovesSeason(save: CareerSave, seasonIndex: number): boolean {
  const L = CAREER_WORLD.lateIntake;
  return CAREER_TRANSFER.openingMoves.enabled && L.enabled && seasonIndex === L.atSeasonIndex && seasonIndex >= startSeasonOf(save);
}

/**
 * rc4 F4 (R405–R406): a career that starts in the opening season (a 2027
 * takeover) opens its window with the real 2026 → 2027 moves: every mover
 * "Just signed" until the winter window, set here before day one's AI pass
 * reads it. The world was built at the 2027 lineups, so nothing moves: the
 * lock here, the wire and the feed after the pass (`announceOpeningMoves`). A
 * founded club (always born in season 0) reaching 2027 gets the same lock
 * from day one's AI pass, whose anchor pass makes those moves.
 */
function seedOpeningMoves(save: CareerSave): void {
  const seasonIndex = save.clock.seasonIndex;
  if (!openingMovesSeason(save, seasonIndex)) return;
  const moves = realOffseasonMovesInto(seasonIndex);
  if (moves.length === 0) return;
  save.openingLocks = { seasonIndex, untilWindow: CAREER_TRANSFER.openingMoves.lockUntilWindow, ids: moves.map((m) => m.playerId) };
}

/**
 * rc4 F4 (R405): after day one's arrival, so they lead: the moves on the wire
 * (on top of the AI's day-one fills, best first) and in the feed (the count,
 * then three headlines: the user's org's moves, his region's, the rest). The
 * user's own org reads as "user" on either side.
 */
function announceOpeningMoves(save: CareerSave): void {
  if (!save.openingLocks || save.openingLocks.seasonIndex !== save.clock.seasonIndex) return;
  const moves = realOffseasonMovesInto(save.clock.seasonIndex);
  const own = save.identity.realOrgRef;
  const refOf = (orgId: string) => (orgId === own ? "user" : orgId);
  // The wire lists newest first: the weakest goes in first, so the best reads at the top.
  for (const m of [...moves].reverse()) {
    logTransfer(save, { playerId: m.playerId, playerName: m.name, fromRef: refOf(m.fromOrgId), toRef: refOf(m.toOrgId), fee: 0, kind: "fee", region: m.region });
  }
  const name = (orgId: string) => nameOfRef(save, refOf(orgId));
  if (moves.length > 3) pushNews(save, { type: "transfer", priority: 1, titleKey: "openingMoves", params: { n: moves.length } });
  for (const m of openingHeadlinesOf(moves, save.identity.region, own, 3).reverse()) {
    pushNews(save, { type: "transfer", priority: 2, titleKey: "openingMove", params: { player: m.name, from: name(m.fromOrgId), to: name(m.toOrgId) } });
  }
}

function logTransfer(
  save: CareerSave,
  entry: Omit<TransferLogEntry, "id" | "seasonIndex" | "day">,
): void {
  save.transferLog.unshift({
    id: `t:${nextSeq(save)}`,
    seasonIndex: save.clock.seasonIndex,
    day: save.clock.day,
    ...entry,
  });
  if (save.transferLog.length > CAREER_SAVE.transferLogCap) {
    save.transferLog.length = CAREER_SAVE.transferLogCap;
  }
}

function gainRep(save: CareerSave, kind: keyof typeof CAREER_REP.gains): void {
  const before = save.reputation;
  save.reputation = Math.min(100, save.reputation + repGainFor(kind, save.reputation));
  announceUnlockCrossings(save, before);
}

function loseRep(save: CareerSave, amount: number, reasonKey: string): void {
  const floor = repLossFloor(save.reputation, highestSponsorTierEarned(save));
  const next = Math.max(floor, save.reputation - amount);
  if (next < save.reputation) {
    save.reputation = next;
    pushNews(save, { type: "rep", priority: 2, titleKey: reasonKey, params: { org: save.identity.orgName } });
  }
}

function highestSponsorTierEarned(save: CareerSave): number {
  const gates = CAREER_SPONSOR.tiers.filter((t) => save.reputation >= t.repGate);
  return gates.length ? gates[gates.length - 1].tier : 0;
}

function announceUnlockCrossings(save: CareerSave, repBefore: number): void {
  const crossings: [number, string][] = [
    ...CAREER_GEAR.items.map((i): [number, string] => [i.repGate, i.id]),
    [CAREER_GEAR.bootcamp[0].repGate, "bootcamp1"],
    [CAREER_GEAR.bootcamp[1].repGate, "bootcamp2"],
    [CAREER_GEAR.psychologistRep, "psychologist"],
    ...CAREER_STAFF.order.map((id): [number, string] => [CAREER_STAFF.roles[id].repGate, id]),
    [CAREER_UNLOCKS.coachRep, "coach"],
    [CAREER_LADDER.exProCoachRep, "exProCoach"],
    ...CAREER_LADDER.sponsorRep.map((g, i): [number, string] => [g, `sponsors${i + 1}`]),
    [CAREER_UNLOCKS.t2InvitationalRep, "t2"],
    [CAREER_UNLOCKS.relocationRep, "relocation"],
  ];
  // rc.6 (ORGMODE E1): an established org has nothing to unlock but the sponsor levels (they scale).
  const established = establishedOf(save);
  for (const [gate, key] of crossings) {
    // rc9 org (R220): nothing unlocks at an established org, sponsor levels included (its tier mail says what changed).
    if (established) continue;
    if (repBefore < gate && save.reputation >= gate) {
      pushNews(save, { type: "org", priority: 2, titleKey: "unlock", params: { name: key } });
      pushMail(save, {
        kind: "unlock",
        titleKey: "unlock",
        bodyKey: "unlock",
        params: { name: key },
        fromKey: "board",
        linkTo: key === "coach" || key === "exProCoach" ? "/career/market#coaches" : key.startsWith("sponsors") ? "/career/finances" : "/career#career-progression",
      });
    }
  }
}

/** v2.0 (C1): the Worlds cancellation, on the wire once a season (the flag survives the news cap). */
function announceWorldsCancelled(save: CareerSave): void {
  const flag = `worldsCancelled:${save.clock.seasonIndex}`;
  if (save.flags[flag]) return;
  save.flags[flag] = true;
  pushNews(save, { type: "milestone", priority: 3, titleKey: "worldsCancelled", headline: true });
}

function isInfinite(save: CareerSave): boolean {
  return save.clock.seasonIndex >= CAREER_SEASONS.length;
}

/** R49: the season's first regional week (W4) — the local scene's anchor freezes on its Monday. */
const FIRST_REGIONAL_WEEK =
  Array.from({ length: CAREER_CALENDAR.weeksPerSeason }, (_, i) => i + 1).find(
    (w) => weekAt(w).kind === "regional",
  ) ?? 1;

/**
 * rc.30 (direct-8): the user's seeding rating — the team rating HQ and the
 * squad screen show (the fielded trio with chemistry, coach and gear), on the
 * scale of the orgs' stored intrinsic ratings it is ranked against. It
 * replaced the starters' plain average, which sat on another scale.
 */
export function userSeedRatingFor(save: CareerSave): number {
  return userTeamFor({
    identity: save.identity,
    squad: save.squad,
    starterIds: save.starterIds,
    coach: save.coach,
    gear: save.finances.gear,
    bootcampSharp: save.finances.bootcampSharp,
    seasonIndex: save.clock.seasonIndex,
    careerSeed: save.careerSeed,
    difficulty: save.difficulty,
    fx: save.world.fx,
    unavailablePlayerId: null,
  }).team.rating.total;
}

/**
 * RTW-01 (R49): what the user's region's local scene is rated around — the
 * squad's best trio (worldSim.bestTrioRatingFor: userTeamFor's own team
 * rating with chemistry, coach and gear), never the lineup the user fields
 * nor the bootcamp edge. Frozen on the season's first regional Monday
 * (`competition.localAnchor`), so a lineup swap or an armed bootcamp on the
 * eve of the freeze cannot soften the season's local sides.
 */
export function localAnchorRatingFor(save: CareerSave): number {
  return bestTrioRatingFor({
    identity: save.identity,
    squad: save.squad,
    coach: save.coach,
    gear: save.finances.gear,
    seasonIndex: save.clock.seasonIndex,
    careerSeed: save.careerSeed,
    difficulty: save.difficulty,
    fx: save.world.fx,
  });
}

/**
 * Today's seeding of the user's region: stored fields + the user's current
 * team rating. R49: local sides holding split points race for the direct 8 too.
 */
function liveUserSeeding(save: CareerSave): { direct: string[]; rest: string[] } {
  const region = save.identity.region;
  return regionalSeedingFor({
    orgs: Object.values(save.world.orgs).filter((o) => o.region === region),
    splitPoints: save.competition.splitPoints[region] ?? {},
    user: { rating: userSeedRatingFor(save), prestige: repTierOf(save.reputation) },
    locals: localSeedRowsFor({
      world: save.world,
      competition: save.competition,
      region,
      careerSeed: save.careerSeed,
    }),
  });
}

/**
 * v2.0 (R30): the user's regional seeding for `week` of the current season
 * (default: the week holding the clock) — split points → prestige → rating,
 * the rule the engine fields with. rc.30 (direct-8): a regional week's
 * Monday commits it (`competition.weekSeeding`) and that decision answers
 * for the rest of the week; any other week previews it live.
 */
export function userSeedingFor(
  save: CareerSave,
  week: number = weekOfDay(save.clock.day),
): { direct: string[]; rest: string[] } {
  return (
    committedSeedingFor(save.competition, {
      region: save.identity.region,
      seasonIndex: save.clock.seasonIndex,
      week,
    }) ?? liveUserSeeding(save)
  );
}

/** True when the user holds one of the split's direct regional slots on `week` (default: this week). */
export function userIsDirect(save: CareerSave, week?: number): boolean {
  return userSeedingFor(save, week).direct.includes("user");
}

/** The user's own result for an event, when they played it (and it is still on file). */
function userResultFor(save: CareerSave, eventId: string): CompactEventResult | null {
  return save.eventResults.find((r) => r.eventId === eventId && r.userPlacement) ?? null;
}

/**
 * v2.0 (R30): may the user play this regional? Direct, or through the
 * qualifier (R40: Saturday → Sunday's regional); a regional whose qualifier
 * was played without the user making it is off. Regionals without qualifier
 * data (pre-2.0 saves mid-season) stay open, as before.
 * R40 review: the week's commit and results outrank today's seeding — a
 * committed, in-progress or played regional is the user's, and a qualifier
 * the user PLAYED decides (through → yes, out → no) even if the seeding has
 * drifted across the direct-8 line since (the flow resolves it the same way).
 */
export function regionalUserEligible(save: CareerSave, def: CareerEventDef): boolean {
  if (def.club) return clubUserIn(save, def);
  if (def.tier !== "regional" || def.region !== save.identity.region) return false;
  if (isUsersOwnEvent(save, def) || userResultFor(save, def.id)) return true;
  const q = qualifierDefsForWeek(def.seasonIndex, def.week).find((d) => d.region === def.region);
  const played = q ? userResultFor(save, q.id) : null;
  if (played) return played.userPlacement !== "swiss_exit";
  if (userIsDirect(save, def.week)) return true;
  const qualified = save.competition.qualifiedRefs?.[def.region];
  if (!qualified || qualified.eventId !== def.id) return true;
  return qualified.refs.includes("user");
}

/**
 * v2.0 (R40): is this own-region qualifier the user's? For the week holding
 * the clock (and earlier weeks) the commit decides — the qualifier committed
 * on Monday (outside the direct 8), in progress or played — never today's
 * seeding: a user committed direct who drifts out of the 8 still plays
 * Sunday, while Saturday's qualifier resolves without them. Future weeks
 * preview with today's seeding (outside the direct 8 → the qualifier).
 */
export function userOwnsQualifier(save: CareerSave, def: CareerEventDef): boolean {
  if (def.club) return clubUserIn(save, def);
  if (def.tier !== "qualifier" || def.region !== save.identity.region) return false;
  if (isUsersOwnEvent(save, def) || userResultFor(save, def.id)) return true;
  const committed =
    def.seasonIndex < save.clock.seasonIndex ||
    (def.seasonIndex === save.clock.seasonIndex && def.week <= weekOfDay(save.clock.day));
  return !committed && !userIsDirect(save, def.week);
}

/**
 * v2.0 (R40): the user-relevant event occupying `day` — committed, in
 * progress or scheduled (the agenda / calendar / next-stop source):
 *  - the own-region qualifier on Saturday (`userOwnsQualifier`: this week's
 *    commit or result; future weeks preview a user outside the direct 8 of
 *    the CURRENT split standings — the honest preview);
 *  - the own regional on Sunday, until a played qualifier rules the user out
 *    (`regionalUserEligible`);
 *  - a Major / Worlds on BOTH weekend days — `def.day` (Saturday, Swiss) and
 *    `playoffsDayFor(def)` (Sunday, Championship Sunday) — spectators too.
 * Compare `day` with `def.day` / `playoffsDayFor(def)` to tell the phase.
 * rc.30 (SEAM-1): an event the user already PLAYED never lands on a day ahead
 * of the clock — a save from before rc.28 played its qualifier midweek (or
 * its regional, or a whole Major, on Saturday), and the re-timed weekend day
 * still to come is not a stop.
 */
export function userEventDefOnDay(save: CareerSave, day: number): CareerEventDef | null {
  const playedAhead = (def: CareerEventDef) => day > save.clock.day && userResultFor(save, def.id) !== null;
  const covers = (def: CareerEventDef) =>
    (day === def.day || day === eventEndDayFor(def)) && !playedAhead(def);
  const active = save.activeEvent?.def;
  if (active && covers(active)) return active;
  const pending = save.pendingEventDef;
  if (pending && covers(pending)) return pending;
  const invite = save.unofficialOffer;
  if (invite && covers(invite)) return invite;
  const playedCup = save.eventResults.find((r) => r.seasonIndex === save.clock.seasonIndex && (r.tier === "t2" || r.tier === "t3") && r.userPlacement !== undefined && eventDayFor(r.week) === day);
  if (playedCup && day <= save.clock.day) return { id: playedCup.eventId, tier: playedCup.tier, name: playedCup.name, seasonIndex: playedCup.seasonIndex, week: playedCup.week, day, split: playedCup.split, format: "single" };
  const week = weekOfDay(day);
  const seasonIndex = save.clock.seasonIndex;
  const model = seasonModelOf(save);
  // The user's committed / in-progress event lands only on its OWN day(s)
  // (matched above) — a pre-R40 event still running keeps the day it really
  // started, and never shows again on the re-timed weekend day.
  if (day === qualifierDayFor(week)) {
    const q = qualifierDefsForWeek(seasonIndex, week, model).find((d) => d.region === save.identity.region);
    if (q && !isUsersOwnEvent(save, q) && !playedAhead(q) && userOwnsQualifier(save, q)) return q;
  }
  for (const def of officialEventDefsForWeek(seasonIndex, week, model, clubPyramidOf(save))) {
    if (!covers(def) || isUsersOwnEvent(save, def)) continue;
    // Club era: only a club event whose field holds the user is the user's.
    if (def.club) {
      if (clubFieldRefsFor(def, save.competition.club)?.includes("user")) return withClubOpening(def, save.competition.club);
      continue;
    }
    if (def.tier === "regional") {
      if (def.region !== save.identity.region) continue;
      return def;
    }
    return def;
  }
  const cup = endlessOffer(save, unofficialOfferFor(seasonIndex, week, { userTeamRating: approxUserRating(save), rep: save.reputation, t3EntriesThisSplit: save.t3EntriesThisSplit, careerSeed: save.careerSeed, region: save.identity.region }, model), approxUserRating(save));
  if (cup && day >= save.clock.day && day === cup.day && !save.eventResults.some(r => r.eventId === cup.id) && !save.flags[`unofficialPassed:${cup.id}`]) return cup;
  return null;
}

/**
 * Club era (stage B): is the user in this club event? Its own committed or
 * played event, or a drawn field that holds the user. Club defs reuse the
 * classic tiers (R278), so every tier-keyed "is the user in it" read asks
 * this first.
 */
export function clubUserIn(save: CareerSave, def: CareerEventDef): boolean {
  if (isUsersOwnEvent(save, def) || userResultFor(save, def.id)) return true;
  return clubFieldRefsFor(def, save.competition.club)?.includes("user") ?? false;
}

function userQualifiedFor(save: CareerSave, def: CareerEventDef): boolean {
  if (def.club) return clubUserIn(save, def);
  if (def.tier === "regional") return regionalUserEligible(save, def);
  if (def.tier === "qualifier") return def.region === save.identity.region && !userIsDirect(save, def.week);
  if (def.tier === "major") return save.competition.majorFieldRefs?.includes("user") ?? false;
  if (def.tier === "worlds") return save.competition.worldsFieldRefs?.includes("user") ?? false;
  return true; // unofficials are invitations
}

// ---------------------------------------------------------------------------
// rc.32 money reads (ECONOMY-CONTRACT M1 / M3 / M4 — provisional): ONE source
// for the Monday funnel, the screens, the bot and the probe
// ---------------------------------------------------------------------------

/** The founding partner's base this split (0 = none, ended or switched off). */
export function foundingPartnerPerSplitOf(save: CareerSave): number {
  return foundingPartnerBaseFor(save.foundingPartner, save.clock.seasonIndex);
}

/** The weekly statement of THIS save — what the next Monday books (economy.weeklyStatement). */
export function weeklyStatementOf(save: CareerSave): WeeklyStatement {
  return weeklyStatement({
    squadSalaries: save.squad.map((p) => ({ name: p.name, amount: p.salaryPerSplit })),
    coachSalary: save.coach?.salaryPerSplit ?? null,
    sponsor: save.sponsor,
    rep: save.reputation,
    gear: save.finances.gear,
    bankLoan: save.finances.bankLoan ?? null,
    seasonIndex: save.clock.seasonIndex,
    foundingPartnerPerSplit: foundingPartnerPerSplitOf(save),
    rescuePartner: save.finances.rescuePartner ?? null,
    sponsorFines: save.finances.sponsorFines ?? null,
  });
}

/**
 * What the next Monday below the floor does on this save — the bank's
 * emergency loan ("rescue": a new loan, or a top-up of the one owed) or the
 * end of the career (rc.34: only CAREER_LOAN.breachesToEnd or the top-up
 * cap; rc.33: Easy's third breach, Normal's second, Hard's first). Every
 * warning that names the next breach picks its text by this.
 */
export function nextBreachOutcomeOf(save: CareerSave): BreachOutcome {
  return breachOutcomeOf(save.finances, save.difficulty);
}

/**
 * rc.34: the emergency loan as every screen shows it (null = nothing owed) —
 * what is owed and was lent, the deadline Monday (as a day on the calendar)
 * and the Mondays left to it, the top-ups against the cap, and whether the
 * books cover the debt on the deadline Monday. rc.34 review: "covered" is
 * the bank's own test (`canSettleLoan`, the overdraft counting) on the
 * books PROJECTED to that Monday — today's balance plus the weekly net of
 * every Monday left (`balanceAfterMondays`, the runway's projection) — not
 * today's balance (a known −$3,060 a week ended a career "covered" $12k short).
 */
export interface EmergencyLoanView {
  remaining: number;
  lent: number | null;
  /** The deadline Monday (null = no deadline: an older save before its repair, or deadlineWeeks null). */
  deadline: { seasonIndex: number; week: number; day: number } | null;
  /** Mondays from today's week to the deadline's (0 = this week). */
  weeksLeft: number | null;
  topUps: number;
  maxTopUps: number | null;
  /** The balance projected to the deadline Monday, its payroll booked (today's balance without a deadline). */
  projected: number;
  /** What the projection misses by (0 = covered): the debt less what the books can pay down to the floor. */
  gap: number;
  covered: boolean;
}

export function emergencyLoanViewOf(save: CareerSave): EmergencyLoanView | null {
  const loan = save.finances.loan;
  if (!loan) return null;
  const now = { seasonIndex: save.clock.seasonIndex, week: weekOfDay(save.clock.day) };
  const weeksLeft = weeksToDeadline(loan, now);
  const cover = loanCoverOf(save, weeksLeft);
  return {
    remaining: loan.remaining,
    lent: loan.lent ?? null,
    deadline: loan.deadline ? { ...loan.deadline, day: firstDayOfWeek(loan.deadline.week) } : null,
    weeksLeft,
    topUps: loan.topUps ?? 0,
    maxTopUps: CAREER_LOAN.emergency.maxTopUps,
    ...cover,
  };
}

/**
 * rc.34 review: the books on the deadline Monday at this pace and the bank's
 * test on them — every remaining Monday's net (the investor only for its
 * run), the floor on today's wage bill (`canSettleLoan`).
 */
function loanCoverOf(save: CareerSave, weeksLeft: number | null): { projected: number; gap: number; covered: boolean } {
  const owed = save.finances.loan?.remaining ?? 0;
  const projected = balanceAfterMondays(save.finances.balance, weeklyStatementOf(save).net, Math.max(0, weeksLeft ?? 0), partnerRunOf(save));
  const floor = backerLineOf(save).floor;
  return {
    projected,
    gap: Math.max(0, owed + floor - projected),
    covered: canSettleLoan(projected, owed, floor),
  };
}

// ---------------------------------------------------------------------------
// rc.34 (Miguel, 31/10): the money notices — "communicate it better with a
// modal that says what is happening". The flow queues one at each money
// event that changes the stakes; the career shell shows the oldest in a
// modal on whatever screen is open; acknowledging it removes it. The batched
// Advance stops on the day one is raised and the autoplay pauses while one
// is pending. Integration note (front G's decision queue): the queue reads
// `moneyNoticeOf(save)` → { id, kind, params } | null and answers with
// `acknowledgeMoneyNoticeFlow(save, id)`; `params` are raw numbers and
// flags (money unformatted), the copy is `career.moneyNotice.<kind>`.
// ---------------------------------------------------------------------------

/** The oldest money notice not yet acknowledged (null = none). */
export function moneyNoticeOf(save: CareerSave): MoneyNotice | null {
  return save.moneyNotices?.find(n => n.kind !== "creditOffer" && n.kind !== "spendRisk") ?? null;
}

/** Acknowledge a money notice (the head when `id` is omitted); a no-op for an unknown id. */
export function acknowledgeMoneyNoticeFlow(input: CareerSave, id?: string): CareerSave {
  const queue = input.moneyNotices ?? [];
  const target = id ?? moneyNoticeOf(input)?.id;
  if (!target || !queue.some((n) => n.id === target)) return input;
  const save = clone(input);
  save.moneyNotices = queue.filter((n) => n.id !== target);
  return save;
}

/** Queue a money notice for today (one per kind and day: a re-raise replaces it). */
function pushMoneyNotice(save: CareerSave, kind: MoneyNoticeKind, params: Record<string, string | number>): void {
  const { seasonIndex, day } = save.clock;
  const id = `${kind}:${seasonIndex}:${day}`;
  const queue = (save.moneyNotices ?? []).filter((n) => n.id !== id && !((kind === "creditOffer" || kind === "spendRisk") && n.kind === kind));
  queue.push({ id, kind, seasonIndex, day, params });
  save.moneyNotices = queue;
}

/** Was a money notice raised today (the batched Advance and the autoplay stop on it)? */
export function moneyNoticeRaisedToday(save: CareerSave): boolean {
  return (save.moneyNotices ?? []).some(
    (n) => n.kind !== "creditOffer" && n.kind !== "spendRisk" && n.seasonIndex === save.clock.seasonIndex && n.day === save.clock.day,
  );
}

/** rc.33 review: the rescue partner's remaining run — the part of the weekly net that stops (economy.NetRun). */
function partnerRunOf(save: CareerSave): NetRun | null {
  const rp = save.finances.rescuePartner ?? null;
  const weekly = rescuePartnerWeeklyOf(rp);
  return rp && weekly > 0 ? { weekly, mondays: rp.mondaysLeft } : null;
}

/**
 * rc.33 review: the runway every screen shows (HQ's cash-tight card, the
 * Finances runway) and the Monday warnings read — the weeks the balance
 * covers at next Monday's net (`weeklyStatementOf`), the rescue partner's
 * help counted only on its remaining Mondays.
 */
export function runwayWeeksOf(save: CareerSave, net: number = weeklyStatementOf(save).net): number | null {
  return runwayWeeks(save.finances.balance, net, partnerRunOf(save));
}

/**
 * rc.33 (UX-07; HQ-CONTRACT decision 4-A): the Monday balances this save
 * recorded, oldest first — the Finances chart reads it, and phase 2's HQ
 * will. Season boundaries are where `s` changes; `f` is the Backer's floor
 * that Monday (absent on Mondays an older save's ledger seeded).
 */
export function mondayBalancesOf(save: CareerSave): MondayBalance[] {
  return save.finances.balanceRing ?? [];
}

/** Keep recorded Mondays intact; append today's actual cash for immediate UI feedback. */
export function balanceHistoryOf(save: CareerSave): MondayBalance[] {
  const ring = mondayBalancesOf(save);
  return [...ring, { s: save.clock.seasonIndex, w: weekOfDay(save.clock.day), d: save.clock.day, b: save.finances.balance, f: backerLineOf(save).floor }];
}

/** Last money operation. A prize and its mandatory deductions are one settlement. */
export function latestMoneyChangeOf(save: CareerSave): { amount: number; label?: string } | null {
  const ledger = save.finances.ledger;
  const last = ledger.at(-1);
  if (!last) return null;
  let amount = last.amount;
  if (last.kind === "playerShare" || last.kind === "loanGarnish") {
    for (let i = ledger.length - 2; i >= 0; i--) {
      const e = ledger[i];
      if (e.seasonIndex !== last.seasonIndex || e.week !== last.week || e.day !== last.day || e.refName !== last.refName) break;
      if (!["prize", "playerShare", "loanGarnish"].includes(e.kind)) break;
      amount += e.amount;
      if (e.kind === "prize") break;
    }
  }
  return amount === 0 ? null : { amount, label: last.refName };
}

/** The Backer's floor and rescue target on this save's wage bill (economy.backerLineFor). */
export function backerLineOf(save: CareerSave): BackerLine {
  return backerLineFor(
    weeklyWageBill(
      save.squad.map((p) => p.salaryPerSplit),
      save.coach?.salaryPerSplit ?? null,
    ),
    save.clock.seasonIndex,
  );
}

/** Has the org ever signed a real sponsor deal (the founding partner's end condition)? */
function realDealSigned(save: CareerSave): boolean {
  return Boolean(save.flags[ACH_FLAGS.sponsorSigned]) || save.sponsor !== null;
}

/**
 * M4 (rc.32): while the emergency loan (then the Backer) is owed, would this
 * decision shorten the runway? `upfront` = its one-off cost, `weeklyCost` =
 * the weekly cost it adds (negative = a saving). False when the lock is off
 * (CAREER_LOAN.lockCommitments — off since rc.34, Miguel 31/10) or nothing
 * is owed.
 *
 * Measured to the Backer's floor (the next breach), not to $0: the books
 * spend most of an open Backer in the overdraft between $0 and the floor,
 * where a runway to $0 reads 0 weeks before and after any commitment (rc.32
 * review: the lock was off exactly when it mattered).
 */
export function backerLocks(save: CareerSave, upfront: number, weeklyCost: number): boolean {
  if (!CAREER_LOAN.lockCommitments || !save.finances.loan) return false;
  const net = weeklyStatementOf(save).net;
  const floor = backerLineOf(save).floor;
  // Exact weeks of burn left above the floor (null = not burning): whole
  // weeks would let a small commitment through without moving the count.
  const room = (balance: number, weeklyNet: number): number | null =>
    weeklyNet >= 0 ? null : (balance - floor) / -weeklyNet;
  return runwayShortened(room(save.finances.balance, net), room(save.finances.balance - upfront, net - weeklyCost));
}

/**
 * M3 (decision 3-A — provisional): the founding partner, sized on the wage
 * bill per split right now (squad + coach) in this season's money. Called on
 * the founding day and by the load backfill; announced once in the inbox.
 */
function openFoundingPartner(save: CareerSave): void {
  const wageBillPerSplit = save.squad.reduce((n, p) => n + p.salaryPerSplit, save.coach?.salaryPerSplit ?? 0);
  save.foundingPartner = { wageBillPerSplit, sizedSeason: save.clock.seasonIndex };
  pushMail(save, {
    kind: "sponsor",
    titleKey: "foundingPartner",
    bodyKey: "foundingPartner",
    params: {
      base: foundingPartnerPerSplitOf(save),
      pct: Math.round(CAREER_SPONSOR.founding.payrollShare * 100),
      through: seasonLabelFor(CAREER_SPONSOR.founding.throughSeasonIndex),
    },
    fromKey: "sponsor",
    linkTo: "/career/finances",
  });
}

/**
 * rc.34 (SPONSOR-CONTRACT S6, decision 5-A as adjusted to ECO-07/08): the
 * founding partner's end condition is met (past season index
 * `throughSeasonIndex` with a real deal) — it hands over over two splits
 * (CAREER_SPONSOR.founding.taper: ⅔, then ⅓, then it ends) instead of
 * stopping at once. An empty taper restores rc.33's cliff. Announced once,
 * with the dates of each step.
 */
function beginFoundingHandover(save: CareerSave): void {
  const fp = save.foundingPartner;
  if (!fp || fp.taperStep !== undefined) return;
  const taper = CAREER_SPONSOR.founding.taper;
  if (taper.length === 0) {
    closeFoundingPartner(save);
    return;
  }
  save.foundingPartner = { ...fp, taperStep: 1, taperDay: absDayOf(todayOf(save)) };
  const steps = handoverStepDaysFrom(todayOf(save), taper.length);
  pushMail(save, {
    kind: "sponsor",
    titleKey: "foundingHandover",
    bodyKey: "foundingHandover",
    params: {
      base: foundingPartnerPerSplitOf(save),
      first: Math.round((taper[0] ?? 0) * 100),
      second: Math.round((taper[1] ?? 0) * 100),
      stepWeek: steps[0] ? weekOfDay(steps[0].day) : 0,
      stepNextSeason: steps[0] && steps[0].seasonIndex > save.clock.seasonIndex ? 1 : 0,
      endWeek: steps[steps.length - 1] ? weekOfDay(steps[steps.length - 1].day) : 0,
      endNextSeason: steps[steps.length - 1] && steps[steps.length - 1].seasonIndex > save.clock.seasonIndex ? 1 : 0,
    },
    fromKey: "sponsor",
    linkTo: "/career/finances",
  });
}

/** rc.34 (S6): the split boundaries (W11 / W21 / W31 Mondays) the handover steps on, from `from`. */
export function handoverStepDaysFrom(from: CareerDay, steps: number): CareerDay[] {
  const out: CareerDay[] = [];
  let slot = slotOf(from.seasonIndex, 1);
  while (out.length < steps && slot < slotOf(from.seasonIndex + 3, 1)) {
    const day = settleDayOf(slot);
    if (isAfter(day, from)) out.push(day);
    slot += 1;
  }
  return out;
}

/** rc.34 review (S6): an rc.32 career's founding partner as a sponsor decision prints its handover. */
export interface FoundingHandoverView {
  /** Signing starts it (past season index `throughSeason`); false = it starts after that season, whatever is signed. */
  onSigning: boolean;
  /** The last season the partner pays in full (CAREER_SPONSOR.founding.throughSeasonIndex). */
  throughSeason: number;
  /** The taper's first two steps, in percent of its pay. */
  first: number;
  second: number;
  /** The Monday its first step is paid: the next one when signing starts it, else the first of season `throughSeason` + 1. */
  startsOn: CareerDay;
  /** The partner's weekly pay on that Monday — in full, and at its first step. */
  partnerWeekly: number;
  firstStepWeekly: number;
}

/**
 * rc.34 review (S6): the founding partner's handover as an offer reads it —
 * null without a partner, once its handover runs, or with rc.33's cliff
 * (`taper: []`). Signing starts it only past season index
 * `throughSeasonIndex` (economy.foundingPartnerEnds); before that the
 * partner pays in full through that season whatever is signed, and steps
 * back on the next season's first Monday (runWeeklyPayroll).
 */
export function foundingHandoverOf(save: CareerSave): FoundingHandoverView | null {
  const fp = save.foundingPartner;
  const taper = CAREER_SPONSOR.founding.taper;
  if (!fp || !foundingPartnerActive(fp) || fp.taperStep !== undefined || taper.length < 2) return null;
  if (foundingPartnerPerSplitOf(save) <= 0) return null;
  const through = CAREER_SPONSOR.founding.throughSeasonIndex;
  const onSigning = foundingPartnerEnds(fp, careerSeasonOf(save), true);
  const startsOn = onSigning ? nextPaydayFor(save.clock) : { seasonIndex: startSeasonOf(save) + through + 1, day: 1 };
  return {
    onSigning,
    throughSeason: through,
    first: Math.round((taper[0] ?? 0) * 100),
    second: Math.round((taper[1] ?? 0) * 100),
    startsOn,
    partnerWeekly: weeklyOf(foundingPartnerBaseFor(fp, startsOn.seasonIndex)),
    firstStepWeekly: weeklyOf(foundingPartnerBaseFor({ ...fp, taperStep: 1 }, startsOn.seasonIndex)),
  };
}

/**
 * rc.34 review (S6, "each real offer shows the net weekly change at the
 * handover"): the weekly guaranteed income the handover's first Monday adds
 * with this offer signed today — its weekly pay when it still pays that
 * Monday, less the partner's first step.
 */
export function handoverNetWeeklyOf(view: FoundingHandoverView, offer: SponsorState): number {
  const pays = offer.terms ? absDayOf(offer.terms.endsOn) >= absDayOf(view.startsOn) : true;
  const weekly = offer.terms?.weekly ?? weeklyOf(offer.basePerSplit);
  return (pays ? weekly : 0) - (view.partnerWeekly - view.firstStepWeekly);
}

/** rc.34 (S6): a split boundary moves the handover one step; past the last share it ends. */
function stepFoundingHandover(save: CareerSave): void {
  const fp = save.foundingPartner;
  if (!fp || fp.taperStep === undefined || fp.endedSeason !== undefined) return;
  // A step lasts at least to the next boundary after it began (one begun on a boundary Monday keeps it).
  const today = absDayOf(todayOf(save));
  if (fp.taperDay !== undefined && today <= fp.taperDay) return;
  const next = fp.taperStep + 1;
  if (next > CAREER_SPONSOR.founding.taper.length) closeFoundingPartner(save);
  else save.foundingPartner = { ...fp, taperStep: next, taperDay: today };
}

/** M3: the founding partner steps back (its end condition met) — a mail says so. */
function closeFoundingPartner(save: CareerSave): void {
  if (!save.foundingPartner) return;
  save.foundingPartner = { ...save.foundingPartner, endedSeason: save.clock.seasonIndex };
  pushMail(save, {
    kind: "sponsor",
    titleKey: "foundingPartnerEnds",
    bodyKey: "foundingPartnerEnds",
    params: {},
    fromKey: "sponsor",
    linkTo: "/career/finances",
  });
}

/** rc.32: a Blockbuster bid the user refused (declined or let expire) surcharges that deal's renewal. */
function stampBlockbusterRefusal(save: CareerSave, offer: TransferOffer): void {
  if (!offer.blockbuster || offer.direction !== "out") return;
  const player = save.squad.find((p) => p.id === offer.playerId);
  if (player) player.blockbusterRefusedUntil = player.contractEndSeason;
}

// ---------------------------------------------------------------------------
// Day arrival — the heart of Advance (v0.2 day clock)
// ---------------------------------------------------------------------------

export function processDayArrival(input: CareerSave): CareerSave {
  const save = clone(input);
  boardOnDayArrival(save); // v2.2 board front: the season's offer once the squad has three players
  sagaDay(save);
  const { seasonIndex, day } = save.clock;
  const week = weekOfDay(day);
  const dow = dayOfWeekOf(day);
  // Club era (R269/R274): the season's calendar model (classic, or club from save.clubEraFrom).
  const model = seasonModelOf(save);
  const cal = weekAt(week, model);
  clubSeasonOpeningNews(save);

  // rc.34 (DEV-03): a new training period files the last one's summary and
  // opens this one (the package by the mode; "approve" holds the day for the
  // coach's proposal) — first, so the summary reads the squad as it ended.
  trainingDayStart(save);
  // rc.34 (UX-01f, HQ decision 5-A): a split-long bootcamp's edge ends after
  // its last day (the Sunday before the split boundary, or the season's end).
  const campUntil = save.finances.bootcampUntil;
  if (campUntil && (seasonIndex > campUntil.seasonIndex || (seasonIndex === campUntil.seasonIndex && day > campUntil.day))) {
    save.finances.bootcampSharp = 0;
    save.finances.bootcampUntil = null;
    delete save.finances.bootcampFromSponsor;
  }

  // rc.34 review (Gate 3b): a fresh invite never holds the clock — not
  // accepted by its matchday, it is passed (gone the day after).
  const invite = save.unofficialOffer;
  if (
    invite &&
    save.pendingEventDef?.id !== invite.id &&
    (invite.seasonIndex < seasonIndex || (invite.seasonIndex === seasonIndex && invite.day < day))
  ) {
    save.unofficialOffer = null;
  }

  // =========================== MONDAY =====================================
  if (dow === 1) {
    save.scrimsThisWeek = 0;

    // --- 0. split START bookkeeping (weeks 3 / 13 / 23; club era 4 / 13 / 23) --
    const splitStart = splitStartWeeks(model).indexOf(week) + 1;
    if (splitStart > 0) {
      for (const region of Object.keys(save.competition.splitPoints) as Region[]) {
        save.competition.splitPoints[region] = {};
      }
      save.competition.majorFieldRefs = null;
      save.competition.squadAtSplitStart = save.squad.map((p) => p.id);
      // rc.51 (Day One): the starters registered as split 1 opens.
      if (splitStart === 1) save.dayOne = { seasonIndex: save.clock.seasonIndex, starterIds: [...save.starterIds], broken: false };
      save.competition.newFacesThisSplit = [];
      save.competition.stabilityTierApplied = 0;
      save.t3EntriesThisSplit = 0;
      if (save.sponsor) {
        save.sponsor.progress = 0;
        save.sponsor.hitThisSplit = false;
      }
      // rc.34 (ECO-04): a running deal's goal for the split starting today.
      setSponsorGoalForSplit(save, slotOf(seasonIndex, splitStart as 1 | 2 | 3));
    }

    // --- 0a. rc.32 (M3): the founding partner opens on the founding day —
    //     rc.33 (ECO-07): none any more (`founding.enabled` false records null).
    if (careerSeasonOf(save, seasonIndex) === 0 && day === 1 && save.foundingPartner === undefined) {
      if (CAREER_SPONSOR.founding.enabled) openFoundingPartner(save);
      else save.foundingPartner = null;
    }

    // --- 0a2. rc.34 review: a split boundary (weeks 11 / 21 / 31) settles
    //     BEFORE the payroll — its sponsor objective bonus is that Monday's
    //     income, so the emergency loan's deadline and the floor check (0b)
    //     see it (they ran first, and ended careers the bonus would have
    //     covered). The turnover and the next sponsor offers ride along: no
    //     step between here and the old step 5 reads the turnover; the offers
    //     read the reputation before W31's Worlds-field gain (a career that
    //     crosses the first-offer gate on that very gain hears a split later).
    // v2.0 (C1): Season X's Worlds is called off early in split 3 — the bombshell, once.
    if (worldsCancelledIn(seasonIndex) && week === CAREER_CANCELLED_WORLDS.announceWeek) announceWorldsCancelled(save);
    if (splitBoundaryWeeks(model).includes(week)) {
      runSplitBoundary(save);
      if (save.phase === "ended") return capNews(save);
    }

    // --- 0b. v2.0 WEEKLY PAYROLL (R20) — every Monday but the founding day --
    //     rc.33 (UX-07): every Monday's closing books go in the balance ring
    //     (the founding day records the start budget), once per Monday.
    if (!(careerSeasonOf(save, seasonIndex) === 0 && week === 1)) {
      runWeeklyPayroll(save);
      if (save.phase === "ended") return capNews(save);
    } else {
      save.finances = recordMondayBalance(save.finances, { seasonIndex, week }, backerLineOf(save).floor);
    }

    // --- 0c. DEV-01 (rc.32): the AI world develops one week (model 2 only;
    //     rc.31's model grows it at the rollover) ----------------------------
    save.world = worldGrowthWeek(save.world, {
      seasonIndex,
      week,
      careerSeed: save.careerSeed,
      userSquadIds: save.squad.map((p) => p.id),
    });
    // v2.1 M1 (R139): a scouted reserve starts once he is better than the weakest starter.
    if (worldLifeOn(seasonIndex)) save.world = promoteReserves(save.world, { careerSeed: save.careerSeed, seasonIndex }).world;

    // --- 1. scripted beats --------------------------------------------------
    if (!isInfinite(save)) {
      for (const beat of CAREER_BEATS) {
        if (beat.trigger.seasonIndex !== seasonIndex || beat.trigger.week !== week) continue;
        if (save.firedBeatIds.includes(beat.id)) continue;
        save.firedBeatIds.push(beat.id);
        // rc.36 (UX-03, R87): a beat the save contradicts (or real history only) files as archive — no effect.
        const mode = beatModeFor(beat, {
          world: save.world,
          careerSeed: save.careerSeed,
          seasonIndex,
          squadIds: save.squad.map((p) => p.id),
          results: save.eventResults,
          userRegion: save.identity.region,
        });
        if (mode === "archive") {
          pushNews(save, { type: "beat", priority: CAREER_NEWS.archivePriority, titleKey: "beatArchive", beatId: beat.id });
          continue;
        }
        const targetOnSquad =
          beat.requiresPlayerFree && save.squad.some((p) => p.id === beat.requiresPlayerFree);
        // ECO-03b (ROADMAP, R47): the career's first window is bid-free — a
        // Blockbuster for a user-owned target there reads as preempted instead.
        // rc.35 (front C): so is a target the user signed in this window.
        // rc.37 (F1): or in the window before it — the resale lock (`resaleLocked`).
        const signedNow = save.squad.some(
          (p) => p.id === beat.requiresPlayerFree && resaleLocked(p, seasonIndex, day, save.clubEraFrom),
        );
        const bidFree = userBidsBlocked(seasonIndex, windowIndexOf(week, model), startSeasonOf(save)) || signedNow;
        if (targetOnSquad && beat.degradeToOffer && beat.requiresPlayerFree && !bidFree) {
          // Degrade into a Blockbuster incoming bid for the user-owned target.
          const player = save.squad.find((p) => p.id === beat.requiresPlayerFree)!;
          const fee = quantize(
            marketValueFor(valueInputOf(player, save.careerSeed, seasonIndex, growthModelOf(save.world))) *
              CAREER_TRANSFER.blockbusterFeeMult,
          );
          const toOrg = beat.effect?.forceTransfer.toOrgRef;
          save.pendingOffers.push({
            id: `bid:${beat.id}`,
            direction: "out",
            playerId: player.id,
            playerName: player.name,
            fee,
            salaryPerSplit: 0,
            lengthSeasons: 2,
            role: "starter",
            otherRef: toOrg,
            status: "pending",
            resolveSeason: seasonIndex,
            resolveDay: Math.min(DAYS_PER_SEASON, day + 2 * CAREER_CALENDAR.daysPerWeek),
            factors: [],
            blockbuster: true,
          });
          pushNews(save, { type: "beat", priority: 3, titleKey: "beat", beatId: beat.id });
          // rc.32 (Miguel, 30/10): the mail explains the bid — the scripted
          // moment behind it, the fee multiple, the renewal cost of refusing.
          pushMail(save, {
            kind: "offer",
            titleKey: "blockbusterBid",
            bodyKey: "blockbusterBid",
            params: {
              player: player.name,
              org: toOrg ? nameOfRef(save, toOrg) : "?",
              fee,
              mult: CAREER_TRANSFER.blockbusterFeeMult,
              pct: Math.round((CAREER_SALARY.blockbusterRefusalRenewalMult - 1) * 100),
            },
            fromKey: "agent",
            linkTo: "/career/market",
          });
        } else if (targetOnSquad) {
          pushNews(save, { type: "beat", priority: 3, titleKey: "beatPreempted", beatId: beat.id });
        } else {
          if (beat.effect?.forceTransfer && beat.requiresPlayerFree) {
            const { playerId, toOrgRef } = beat.effect.forceTransfer;
            const view = playerViewById(playerId, {
              careerSeed: save.careerSeed,
              seasonIndex,
              world: save.world,
            });
            forceTransferInWorld(save, playerId, toOrgRef);
            if (view) {
              logTransfer(save, {
                playerId,
                playerName: view.name,
                fromRef: null,
                toRef: toOrgRef,
                fee: 0,
                kind: "beat",
                region: regionOfRef(save, toOrgRef),
              });
            }
          }
          pushNews(save, { type: "beat", priority: 3, titleKey: "beat", beatId: beat.id });
        }
      }
    }

    // --- 2. transfer window: AI market + incoming bids ----------------------
    const windowIdx = windowIndexOf(week, model);
    if (windowIdx !== null) {
      if (isWindowStartWeek(week, model)) {
        pushNews(save, { type: "window", priority: 1, titleKey: "windowOpen" });
        // v0.3: per-window incoming-bid bookkeeping resets on open.
        save.bidsThisWindow = 0;
        save.lastBidDay = -99;
      }
      // v2.3 SKIP (R200): the last week begins; one notice per window.
      if (isWindowLastWeekStart(day, model)) pushNews(save, { type: "window", priority: 1, titleKey: "windowClosing", params: { n: windowCloseDayFor(windowIdx, model) - day } });
      const { world, transfers } = aiWindowMoves(save.world, {
        seasonIndex,
        windowIdx,
        week,
        careerSeed: save.careerSeed,
        userSquadIds: save.squad.map((p) => p.id),
        isPreseason: windowIdx === 0,
        infinite: isInfinite(save),
        lockedIds: [
          ...movedThisWindowIds(save.transferLog, seasonIndex, windowIdx, save.clubEraFrom),
          // rc4 F4 (R406, R401): the opening season's real movers, and the players the user has a fee offer for.
          ...openingLockedIds(save.openingLocks, seasonIndex, windowIdx),
          ...(save.feeOffers ?? []).filter((o) => o.seasonIndex === seasonIndex).map((o) => o.playerId),
        ],
      });
      save.world = world;
      // rc4 F4 (R406): a founded world reaching the opening season locks its day-one movers like a takeover's.
      if (windowIdx === 0 && day === 1 && !save.openingLocks && openingMovesSeason(save, seasonIndex)) {
        const ids = transfers.filter((t) => t.toRef !== null).map((t) => t.playerId);
        if (ids.length > 0) save.openingLocks = { seasonIndex, untilWindow: CAREER_TRANSFER.openingMoves.lockUntilWindow, ids };
      }
      // v0.3: every AI move lands on the transfer wire (HQ window panel).
      for (const t of transfers) {
        logTransfer(save, {
          playerId: t.playerId,
          playerName: t.playerName,
          fromRef: t.fromRef,
          toRef: t.toRef,
          fee: t.fee,
          kind: t.fromRef ? "fee" : "fa",
          region: regionOfRef(save, t.toRef),
        });
      }
      const shown = transfers.slice(0, 3);
      for (const t of shown) {
        pushNews(save, {
          type: "transfer",
          priority: 1,
          titleKey: t.fromRef ? "transferFee" : "transferFa",
          params: {
            player: t.playerName,
            from: t.fromRef ? nameOfRef(save, t.fromRef) : "",
            to: nameOfRef(save, t.toRef),
            fee: t.fee,
          },
        });
      }
      if (transfers.length > shown.length) {
        pushNews(save, {
          type: "transfer",
          priority: 0,
          titleKey: "digest",
          params: { n: transfers.length - shown.length },
        });
      }
    }

    // --- 2b. v0.3 window-close report (first Monday after a window shuts) --
    if (windowIndexOf(week, model) === null && week >= 2 && windowIndexOf(week - 1, model) !== null) {
      emitWindowReport(save, week - 1);
    }

    // --- 3. field announcements (major week / worlds window Monday) --------
    //     Club era: the club business of the Monday instead (engine/career/clubEra).
    if (model === "club") clubMonday(save, week);
    if (model === "classic" && cal.kind === "major" && !save.competition.majorFieldRefs) {
      save.competition.majorFieldRefs = majorFieldFor(save.competition, save.careerSeed);
      pushDeskBerths(save, save.competition.majorFieldRefs, officialEventDefsForWeek(seasonIndex, week)[0]);
      if (save.competition.majorFieldRefs.includes("user")) {
        gainRep(save, "majorQualify");
        // rc.51 (Passport Stamped): the berth itself counts, played or not.
        save.flags[ACH_FLAGS.majorBerth] = true;
        if (save.sponsor?.objectiveKind === "majorQualify" && !save.sponsor.terms) save.sponsor.hitThisSplit = true;
        // rc.34: a Major goal is reached the day the field is announced.
        checkSponsorGoals(save);
        pushNews(save, { type: "milestone", priority: 2, titleKey: "qualifiedMajor" });
      } else {
        pushNews(save, { type: "milestone", priority: 2, titleKey: "missedMajor" });
        if (save.reputation >= CAREER_REP.lossMajorMissAtRep) {
          loseRep(save, CAREER_REP.lossMajorMiss, "repDown");
        }
      }
    }
    if (model === "classic" && week === CAREER_CALENDAR.worldsWindowWeek && !save.competition.worldsFieldRefs) {
      save.competition.worldsFieldRefs = worldsFieldFor(save.competition, save.careerSeed);
      // R133: no story in a season with no Worlds (its week has no event).
      pushDeskBerths(save, save.competition.worldsFieldRefs, officialEventDefsForWeek(seasonIndex, CAREER_CALENDAR.worldsWeek)[0]);
      if (worldsCancelledIn(seasonIndex)) {
        // v2.0 (C1): Season X — the field is the final table, but there is no
        // event: no reputation moves on it. The news came early in split 3
        // (announceWorldsCancelled); a save loaded past that week hears it here.
        announceWorldsCancelled(save);
      } else if (save.competition.worldsFieldRefs.includes("user")) {
        gainRep(save, "worldsQualify");
        save.stats.worldsQualified += 1;
        pushNews(save, { type: "milestone", priority: 3, titleKey: "qualifiedWorlds" });
      } else {
        pushNews(save, { type: "milestone", priority: 2, titleKey: "missedWorlds" });
        if (save.reputation >= CAREER_REP.lossWorldsMissAtRep) {
          loseRep(save, CAREER_REP.lossWorldsMiss, "repDown");
        }
      }
    }

    // --- 4. this week's user event commit + unofficial offer ---------------
    save.pendingEventDef = null;
    save.unofficialOffer = null;

    const defs = officialEventDefsForWeek(seasonIndex, week, model, clubPyramidOf(save));
    // v2.0 (R30 → R40): on a regional week, a user outside the direct 8 plays
    // the SATURDAY qualifier first — Sunday's regional only lands if they get
    // through. A direct user commits straight to the Sunday regional.
    const qualifier = qualifierDefsForWeek(seasonIndex, week, model).find(
      (q) => q.region === save.identity.region,
    );
    // RTW-01 (R49): the user's region's local scene is rated around the
    // squad's best trio as it stands on the season's first regional Monday,
    // for the whole season (the Saturday qualifier, Sunday, a Major, Worlds,
    // the cups) — the lineup fielded and an armed bootcamp never move it. A
    // save from before rc.31 freezes it on its next Monday.
    // RTW-05 (rc.33): never on a short squad (its empty seat rates 0) — the
    // freeze waits for the first regional Monday with three players.
    if (!save.competition.localAnchor && week >= FIRST_REGIONAL_WEEK && !squadIsShort(save)) {
      const live = localAnchorRatingFor(save);
      const origin = save.competition.localOrigin ?? { region: save.identity.region, rating: live, seasonIndex };
      save.competition.localOrigin = origin;
      save.competition.localAnchor = { region: save.identity.region, rating: localSceneSeasonRating(live, origin, seasonIndex) };
    }
    // rc.30 (direct-8): the week's seeding is decided ONCE, here, and stored —
    // Saturday, Sunday, the lobby and HQ read this decision, never a re-seed.
    if (qualifier) {
      const seeding = liveUserSeeding(save);
      save.competition.weekSeeding = { seasonIndex, week, region: save.identity.region, ...seeding };
    }
    if (model === "club") {
      // Club era: the week's club event whose field holds the user (a partner, a league seat, an Open).
      const def = clubUserEventFor(save, week);
      if (def) {
        save.pendingEventDef = def;
        rollUnavailability(save, def);
      }
    } else if (qualifier && !userIsDirect(save)) {
      save.pendingEventDef = qualifier;
      rollUnavailability(save, qualifier);
    } else {
      for (const def of defs) {
        const isUsers =
          userQualifiedFor(save, def) &&
          (def.tier !== "regional" || def.region === save.identity.region);
        if (isUsers) {
          save.pendingEventDef = def;
          rollUnavailability(save, def);
        }
      }
    }

    if (!save.pendingEventDef && (cal.kind === "open" || cal.kind === "preseason" || model === "club")) {
      const userRating = approxUserRating(save);
      const offer = endlessOffer(save, unofficialOfferFor(seasonIndex, week, {
        userTeamRating: userRating,
        rep: save.reputation,
        t3EntriesThisSplit: save.t3EntriesThisSplit,
        careerSeed: save.careerSeed, region: save.identity.region,
      }, model), userRating);
      if (offer) {
        save.unofficialOffer = offer;
        // R133: the partner's championship week opens with the desk's build-up.
        pushDeskStory(
          save,
          rocketStreetCupPreview({ careerSeed: save.careerSeed, userRegion: save.identity.region, def: offer, orgName: save.identity.orgName }),
        );
        if (save.prefs.autoEnterUnofficials) {
          save.pendingEventDef = offer;
        }
      }
    }

    // --- 5. split boundary: moved to 0a2 (rc.34 review — before the payroll) --

    // --- 6. contract-expiry telegraph (final contract season, week 23) -----
    if (week === 23) {
      for (const p of save.squad) {
        if (p.contractEndSeason === seasonIndex) {
          pushNews(save, {
            type: "org",
            priority: 2,
            titleKey: "contractExpiring",
            params: { player: p.name },
          });
          pushMail(save, {
            kind: "contract",
            titleKey: "contractExpiring",
            bodyKey: "contractExpiring",
            params: { player: p.name },
            fromKey: "agent",
            linkTo: "/career/squad",
          });
        }
      }
    }

    // --- 6b. rc.34 (UX-06b): the reminders before a player can leave — who
    //     is still out of contract and the weeks left (CAREER_HQ). -----------
    if (CAREER_HQ.contractReminderWeeks.includes(week)) {
      const leaving = save.squad.filter((p) => p.contractEndSeason === seasonIndex);
      if (leaving.length > 0) {
        const weeks = CAREER_CALENDAR.weeksPerSeason - week + 1;
        const players = leaving.map((p) => p.name).join(", ");
        pushNews(save, { type: "org", priority: 2, titleKey: "contractReminder", params: { players, n: leaving.length, weeks } });
        pushMail(save, {
          kind: "contract",
          titleKey: "contractReminder",
          bodyKey: "contractReminder",
          params: { players, n: leaving.length, weeks },
          fromKey: "agent",
          linkTo: "/career/squad",
        });
      }
    }
  }

  // ============ EVERY DAY: the emergency loan's projection (rc.34 review) ===
  // Inside the last weeks before its deadline the bank re-reads "covered" (a
  // Monday's payroll and warnings already booked above).
  watchLoanCover(save);

  // ============ WINDOW DAYS: incoming-bid roll (v0.3, any day) =============
  const dayWindowIdx = windowIndexOf(week, model);
  if (dayWindowIdx !== null && save.phase === "running" && save.squad.length > 0) {
    const bid = endlessProjectBid(save, day, dayWindowIdx) ?? incomingBidForDay({
      world: save.world,
      squad: save.squad,
      seasonIndex,
      startSeasonIndex: startSeasonOf(save),
      windowIdx: dayWindowIdx,
      day,
      careerSeed: save.careerSeed,
      rep: save.reputation,
      bidsThisWindow: save.bidsThisWindow ?? 0,
      lastBidDay: save.lastBidDay ?? -99,
      pendingTargetIds: save.pendingOffers
        .filter((o) => o.status === "pending" && o.direction === "out")
        .map((o) => o.playerId),
      clubEraFrom: save.clubEraFrom,
    });
    if (bid) {
      save.bidsThisWindow = (save.bidsThisWindow ?? 0) + 1;
      save.lastBidDay = day;
      save.pendingOffers.push(bid);
      pushNews(save, {
        type: "transfer",
        priority: 2,
        titleKey: "incomingBid",
        params: { player: bid.playerName, org: bid.otherRef ? nameOfRef(save, bid.otherRef) : "?" },
      });
      pushMail(save, {
        kind: "offer",
        titleKey: "incomingBid",
        bodyKey: "incomingBid",
        params: {
          player: bid.playerName,
          org: bid.otherRef ? nameOfRef(save, bid.otherRef) : "?",
          fee: bid.fee,
        },
        fromKey: "agent",
        linkTo: "/career/market",
      });
    }
  }

  // ============ EVERY DAY: R135 — the transfer list and proposed trades =====
  rollTransferList(save, dayWindowIdx);
  rollTradeProposals(save, dayWindowIdx);
  rollFeeOffers(save); // rc4 F4 (R398): the orgs' answers to the user's fee offers

  // ============ EVERY DAY: rc.37 F2 — the emergency sale (cash negative) ===
  rollEmergencySale(save);

  // ==================== EVERY DAY: offer expiry ============================
  // rc.34 (ECO-04): an unsigned sponsor decision lapses after its deadline.
  lapseSponsorOffers(save);
  const beforeCount = save.pendingOffers.length;
  for (const offer of save.pendingOffers) {
    if (
      offer.status === "pending" &&
      offer.direction === "out" &&
      (save.clock.seasonIndex > offer.resolveSeason ||
        (save.clock.seasonIndex === offer.resolveSeason && day > offer.resolveDay))
    ) {
      offer.status = "expired";
      // rc.32: letting a Blockbuster lapse refuses it (the renewal surcharge).
      stampBlockbusterRefusal(save, offer);
    }
  }
  if (beforeCount > 0) {
    save.pendingOffers = save.pendingOffers.filter((o) => o.status === "pending");
  }
  // R135: a listing whose offer lapsed, or whose player left, ends with it.
  pruneTransferBusiness(save);

  // ==================== MON-FRI: scheduled scrims (v0.3) ===================
  if (save.phase === "running" && !save.activeEvent && save.scheduledScrims.length > 0) {
    const due = save.scheduledScrims.filter((s) => s.day === day);
    for (const s of due) {
      // RTW-05 (rc.33 review): a squad under three never scrims — the booking
      // is called off, and the feed says so.
      if (rosterIsShort(save)) {
        pushNews(save, {
          type: "training",
          priority: 2,
          titleKey: "scrimSkipped",
          params: { opponent: save.world.orgs[s.oppRef]?.name ?? "?" },
        });
        continue;
      }
      performScrim(save, s.oppRef);
    }
    save.scheduledScrims = save.scheduledScrims.filter((s) => s.day > day);
  }

  // ==================== MON-FRI: daily training tick =======================
  // v0.3: committed-event weeks are match-prep weeks — they now train at
  // matchPrepShare instead of freezing entirely (playing a weak-field event
  // must never develop players SLOWER than skipping it).
  // rc.34 (DEV-03): the session runs the period's package (or DEV-01's base),
  // once per day (`plan.lastSessionDay`), then the package's scrim of the
  // day (Tue / Wed / Thu, never a matchday). A proposal waiting for the
  // manager holds today's session until it is answered.
  // Club era rc.3 (SPEC-PYRAMID §2.2): a Regional Cup tie on a weekday costs that day's session.
  if (dow <= CAREER_TRAINING.trainingDaysPerWeek && !clubMatchdayToday(save)) {
    runTrainingSession(save);
    runPackageScrims(save);
  }

  // ==================== TUE–THU (v2.0 R33: the weekly insert) ===============
  // One roll per week on the week's insert day; a card the player never
  // answers simply expires when its day passes (no penalty, no nag).
  if (save.pendingInsert && save.pendingInsert.day < day) save.pendingInsert = null;
  if (
    save.phase === "running" &&
    !save.pendingInsert &&
    dow === insertDowFor(save, week) &&
    !save.flags[`insertRolled:${seasonIndex}:${week}`]
  ) {
    save.flags[`insertRolled:${seasonIndex}:${week}`] = true;
    const def = rollInsertFor(save, week);
    if (def) {
      save.pendingInsert = { id: def.id, day };
      save.insertsSeen = [...(save.insertsSeen ?? []), def.id].slice(-12);
    }
  }

  // ============ THE WEEKEND (v2.0 R40: every event on its own day) ==========
  // SATURDAY of a regional week: every AI qualifier resolves (Swiss only); the
  // user's own — outside the direct 8 — waits in the lobby.
  if (day === qualifierDayFor(week)) {
    for (const q of qualifierDefsForWeek(seasonIndex, week, model)) {
      if (isUsersOwnEvent(save, q)) continue;
      resolveAiEvent(save, q);
    }
  }
  // An official event the user is not playing resolves on its LAST day: the
  // regionals on SUNDAY, an AI-only Major/Worlds on SUNDAY as well (its
  // champion and news land on Championship Sunday). The user's own regional
  // (direct or qualified), Major or Worlds waits in the lobby / is in progress.
  for (const def of officialEventDefsForWeek(seasonIndex, week, model, clubPyramidOf(save))) {
    if (day !== eventEndDayFor(def) || isUsersOwnEvent(save, def)) continue;
    // Club era: an event with no field yet (defensive — every draw is on its Monday) waits.
    if (def.club && !clubFieldRefsFor(def, save.competition.club)) continue;
    resolveAiEvent(save, withClubOpening(def, save.competition.club));
    // An unattended Worlds still closes the season (watch-party digest →
    // straight to the review; design §7 spectator weeks) — on the season's
    // last day (W32 Sunday = DAYS_PER_SEASON).
    if (def.tier === "worlds") {
      const worldsResult = save.eventResults.find((r) => r.eventId === def.id) ?? null;
      enterSeasonReview(save, worldsResult);
      return capNews(save);
    }
  }
  // v2.0 (C1): a season with no Worlds (Season X) closes on its last day all
  // the same — straight to the review, no champion.
  if (
    worldsCancelledIn(seasonIndex) &&
    day === DAYS_PER_SEASON &&
    save.phase !== "seasonReview" &&
    save.phase !== "ended" &&
    !save.activeEvent &&
    save.pendingEventDef?.tier !== "worlds"
  ) {
    enterSeasonReview(save, null);
    return capNews(save);
  }

  return capNews(save);
}

/**
 * v2.0 (R40): the user's OWN instance of an event — committed (lobby) or in
 * progress. The commit (Monday, or Saturday's qualifier → Sunday's regional)
 * is the authority: today's seeding never re-decides whose event it is.
 */
function isUsersOwnEvent(save: CareerSave, def: CareerEventDef): boolean {
  return save.pendingEventDef?.id === def.id || save.activeEvent?.def.id === def.id;
}

function capNews(save: CareerSave): CareerSave {
  if (save.news.length > CAREER_SAVE.newsCap) save.news.length = CAREER_SAVE.newsCap;
  return save;
}

/**
 * The starters' plain average overall — the unofficial-offer and scrim
 * matchmaking read (DEV-03 rebuilds scrims). Never the direct-8 seeding:
 * that is `userSeedRatingFor` (rc.30).
 */
function approxUserRating(save: CareerSave): number {
  const starters = save.squad.filter((p) => save.starterIds.includes(p.id));
  // RTW-05 (rc.33): three seats, an empty one counts 0.
  return starters.reduce((s, p) => s + p.overall, 0) / LINEUP_SEATS;
}

function rollUnavailability(save: CareerSave, def: CareerEventDef): void {
  const { seasonIndex, day } = save.clock;
  const week = weekOfDay(day);
  const model = seasonModelOf(save);
  // v2.3.0: a club week outside a split (the Regional Series stops of W2-W3, the W10-W12 window)
  // belongs to the split that follows it, so the first season's split-1 guard covers W2-W3 too.
  let split = splitOfWeek(week, model);
  for (let w = week + 1; model === "club" && split === null && w <= week + 4; w++) split = splitOfWeek(w, model);
  split ??= 3;
  // Novice guard + one-per-split cap.
  if (careerSeasonOf(save, seasonIndex) === 0 && split === 1) return;
  const usedKey = `unav:${seasonIndex}:${split}`;
  if (save.flags[usedKey]) return;
  if (def.tier === "t3" || def.tier === "t2") return; // officials only
  const rng = createRng(deriveSeed(save.careerSeed, streams.random(seasonIndex, week)));
  // rc.34 (DEV-03 decision 6-A): the period's projected wear raises the
  // telegraphed risk (shown before approval, ≤ CAREER_PLAN.wear.chanceMax) —
  // it replaces rc.33's +1 point per heavy-intensity starter.
  const chance =
    CAREER_WORLD.unavailabilityChancePerWeek * CAREER_WORLD.unavailabilityEventMult +
    wearUnavailabilityAddOf(save);
  if (!rng.chance(chance)) return;
  const starters = save.squad.filter((p) => save.starterIds.includes(p.id));
  if (starters.length < LINEUP_SEATS) return;
  // RTW-05 (rc.33): a reserve covers the ruled-out starter. rc.39 F6 (R103):
  // without one the starter is ruled out all the same and the lineup is short
  // for this event (squadIsShort) — except in a career's first season(s), and
  // under "immune" (rc.38: with no reserve nobody is ruled out).
  const hasReserve = save.squad.some((p) => !save.starterIds.includes(p.id));
  if (
    !hasReserve &&
    (CAREER_WORLD.unavailabilityWithoutReserve !== "short" || careerSeasonOf(save, seasonIndex) < CAREER_WORLD.unavailabilityNoReserveGraceSeasons)
  ) {
    return;
  }
  const victim = rng.pick(starters);
  save.flags[usedKey] = true;
  save.pendingUnavailability = { playerId: victim.id, eventId: def.id, reason: createRng(deriveSeed(save.careerSeed, streams.random(seasonIndex, week))).chance(CAREER_WORLD.unavailabilityChancePerWeek * CAREER_WORLD.unavailabilityEventMult) ? "illness" : "fatigue" };
  noteUnavailable(save, victim.id);
  pushNews(save, {
    type: "org",
    priority: 2,
    titleKey: "unavailable",
    params: { player: victim.name, event: def.name, ...(def.club ? { eventId: def.id } : {}) },
  });
  // v0.3: this is exactly the kind of thing that must land on your desk.
  pushMail(save, {
    kind: "club",
    titleKey: "unavailable",
    bodyKey: hasReserve ? "unavailable" : "unavailableNoReserve",
    params: { player: victim.name, event: def.name, ...(def.club ? { eventId: def.id } : {}) },
    fromKey: "staff",
    linkTo: "/career/squad",
  });
}

function resolveAiEvent(save: CareerSave, def: CareerEventDef): void {
  // v2.0 (R40): idempotent — an event already on file (a legacy save that
  // resolved it under the pre-R40 weekday layout, e.g. a midweek (day 3)
  // qualifier or a Saturday regional) is never simulated twice: no double
  // points or news.
  if (save.eventResults.some((r) => r.eventId === def.id)) return;
  // R40 review: the user's own-region qualifier resolves without them only
  // when they hold a direct seat in Sunday's regional (the week's commit) —
  // seed the region with the user in it, so the org the user displaced from
  // the direct 8 plays Saturday instead of missing both events.
  const regional = def.tier === "qualifier" ? regionalForQualifier(def) : null;
  // rc.30: the week's committed seeding (competition.weekSeeding) already
  // holds the user's row; this one only serves a week without it.
  const userSeedRow =
    regional && def.region === save.identity.region && isUsersOwnEvent(save, regional)
      ? { rating: userSeedRatingFor(save), prestige: repTierOf(save.reputation) }
      : null;
  const state = simulateAiEvent(def, {
    world: save.world,
    competition: save.competition,
    careerSeed: save.careerSeed,
    difficulty: save.difficulty,
    userSeedRow,
  });
  proHooks.onAiEvent?.(def, state);
  const result = compileEventResult(def, state, {
    difficulty: save.difficulty,
    fieldQuality: 1,
    nameOf: (id) => nameOfRef(save, id),
    pays: (n) => prizeOf(save, n),
  });
  ingestResult(save, result);
  ingestClubEvent(save, def, result, state);
  // rc.36 (SUN-03, R88): an event the user is out of — their own regional, a
  // Major / Worlds — is kept compact so HQ can offer it (watch / results / skip).
  // Club era: a league matchday or an Open is not a followed event (London and the Finale are).
  if (((def.tier === "regional" && def.region === save.identity.region && !def.club) || def.tier === "major" || def.tier === "worlds")) {
    const q = def.region ? save.competition.qualifiedRefs?.[def.region] : undefined;
    const lostQualifier = save.eventResults.some(
      (r) =>
        r.tier === "qualifier" &&
        r.region === def.region &&
        r.seasonIndex === def.seasonIndex &&
        r.week === def.week &&
        r.userPlacement === "swiss_exit",
    );
    const record = followRecordOf(def, state, {
      reason: def.tier === "regional" && lostQualifier ? "eliminated" : "notQualified",
      qualifiedIds: q && q.eventId === def.id ? q.refs : [],
    });
    // The eliminated Saturday's answer (store/careerSunday.followSundayFlow).
    const asked = save.weekend?.eventId === def.id ? save.weekend.follow : undefined;
    if (asked === "watch" || asked === "results") record.view = asked;
    if (asked === "skip") record.dismissed = true;
    save.followEvent = record;
  }
  if (def.tier === "major" || def.tier === "worlds") {
    pushNews(save, {
      type: "result",
      priority: 1,
      titleKey: "seasonChampion",
      params: { org: nameOfRef(save, result.championRef), event: def.name, ...(def.club ? { eventId: def.id } : {}) },
    });
  }
}

/**
 * Surface sponsor offers once the org has earned some standing (no day-1
 * sponsorship, v0.1 adjustment). Called at split boundaries and rollover.
 */
/**
 * rc.6 (ORGMODE R168): an established org opens its sponsor desk on day one,
 * at its own standing (the split boundary's three-offer decision, no
 * reputation gate). Called once the board's season plan is accepted (so the
 * plan comes first), at creation when there is no board, and never when a
 * deal or a decision is already on the desk. Mutates.
 */
export function openEstablishedSponsorDesk(save: CareerSave): void {
  if (!establishedOf(save) || save.phase === "ended" || save.sponsor) return;
  if (save.sponsorOffers && save.sponsorOffers.length > 0) return;
  offerSponsorDecision(save, false);
}

function maybeOfferSponsors(save: CareerSave): void {
  if (save.sponsor) return;
  if (save.sponsorOffers && save.sponsorOffers.length > 0) return;
  if (save.reputation < CAREER_SPONSOR.firstOfferRepGate) return;
  offerSponsorDecision(save, false);
}

// ---------------------------------------------------------------------------
// rc.34 (ECO-04, SPONSOR-CONTRACT; Gate 3a 30/10: 1–5 A, 6-B, 7-A): deals
// ---------------------------------------------------------------------------

/** The day on the save's clock. */
function todayOf(save: CareerSave): CareerDay {
  return { seasonIndex: save.clock.seasonIndex, day: save.clock.day };
}

/**
 * rc.34 (S2): the team's level the sponsor goals are built from — its seed
 * rating (the one R45's direct-8 seeding reads) ranked among its region's
 * AI orgs, and against the expected Major field (sponsorDeals.teamLevelFor).
 */
export function sponsorLevelOf(save: CareerSave): TeamLevel {
  return teamLevelFor({
    region: save.identity.region,
    userRating: save.squad.length > 0 ? userSeedRatingFor(save) : 0,
    difficulty: save.difficulty,
    orgs: Object.values(save.world.orgs).map((o) => ({ region: o.region, rating: o.rating ?? 70 + o.prestige * 6 })),
  });
}

/**
 * rc.34 (S4, decision 3-A): a sponsor decision on the desk — three offers,
 * one per profile, at the best tier the reputation allows (one lower when
 * `demote`: a Steady deal that ran out of patience), priced in today's
 * money, each with its first split's goal; the inbox says until when.
 * rc.34 review: the demotion is recorded on the offers and, by its first
 * split, on the save (`sponsorDemotedSlot`): another decision for that
 * split — the rollover's, after a Worlds-window renewal was declined — is
 * one tier lower too, so declining never gets around 7-A.
 * rc.36 (front S2, CAREER_SPONSOR.fines.seasonCapScope "season"): the deal
 * that just ended hands its season's fine tally (`finedSeason`) to the
 * offers, so the next deal of the same season shares one cap.
 */
function offerSponsorDecision(
  save: CareerSave,
  demote: boolean,
  finedSeason?: { s: number; amount: number },
): void {
  const today = todayOf(save);
  const firstSlot = firstSlotFrom(today);
  const demoted = demote || save.sponsorDemotedSlot === firstSlot;
  const offers = sponsorDecisionFor({
    tier: offerTierFor(save.reputation, demoted),
    today,
    careerSeed: save.careerSeed,
    difficulty: save.difficulty,
    level: sponsorLevelOf(save),
    demoted,
    // rc.35 (front S): the ladder's sponsor access (front P's ladder will hand its own level in here).
    // rc.45 (R120): a brand manager in post lifts what the decision is worth.
    access: ((a) => (staffOn(save.finances.gear, "brand") ? { ...a, valueMult: a.valueMult * CAREER_STAFF.roles.brand.sponsorValueMult } : a))(
      sponsorAccessFor(sponsorLadderLevelOf(save.reputation)),
    ),
    club: sponsorClubCtxOf(save),
    // rc4 F5 (R420): the level premium is for the owner's club, whose sponsor is its guaranteed income;
    // a board-funded org's budget is the board's grant.
    levelPremium: !establishedOf(save),
  });
  if (CAREER_SPONSOR.fines.seasonCapScope === "season" && finedSeason && finedSeason.s === today.seasonIndex) {
    for (const o of offers) if (o.terms) o.terms.finedSeason = { ...finedSeason };
  }
  save.sponsorOffers = offers;
  if (demoted) save.sponsorDemotedSlot = firstSlot;
  else delete save.sponsorDemotedSlot;
  const by = offers[0]?.terms?.decideBy;
  pushMail(save, {
    kind: "sponsor",
    titleKey: "sponsorOffers",
    bodyKey: "sponsorDecision",
    params: {
      n: offers.length,
      tier: offers[0]?.tier ?? 1,
      byWeek: by ? weekOfDay(by.day) : 0,
      demoted: demoted ? 1 : 0,
      // rc.36 (front S2): the deadline rule the mail names.
      auto: CAREER_SPONSOR.deadlineRule === "signSafest" ? 1 : 0,
    },
    fromKey: "sponsor",
    linkTo: "/career/finances",
  });
}

/**
 * rc.35 (front S): the season goal from the sponsors' level model — the
 * target a Balanced deal would set for one split (reached in any split),
 * the stretch a Bold one's (sponsorDeals.seasonGoalModelFor).
 */
function attachSeasonGoalModel(save: CareerSave, seasonIndex: number): void {
  if (!save.seasonGoals || save.squad.length === 0) return;
  const { target, stretch } = seasonGoalModelFor(sponsorLevelOf(save), seasonIndex);
  const strip = (g: SponsorGoal) => {
    const out: { kind: SponsorGoal["kind"]; count: number; place?: number; word: SponsorGoal["word"] } = {
      kind: g.kind,
      count: g.count,
      word: g.word,
    };
    if (g.place !== undefined) out.place = g.place;
    return out;
  };
  save.seasonGoals.model = { target: strip(target), stretch: strip(stretch) };
}

/**
 * rc.36 (UX-02, R87): the season's goal, set once at the season's start —
 * the squad's level against its region (the sponsors' model), the career's
 * stage, its runway and loan, and last season's target (`lastMet`). Never
 * recomputed: results only fill its progress (seasonGoals.seasonGoalsViewOf).
 * CAREER_SEASON_GOAL.rule "anySplit" keeps rc.35's split model instead.
 */
function attachSeasonGoal(save: CareerSave, seasonIndex: number, lastMet: boolean | null): void {
  if (!save.seasonGoals || save.squad.length === 0) return;
  if (CAREER_SEASON_GOAL.rule === "anySplit") {
    attachSeasonGoalModel(save, seasonIndex);
    return;
  }
  save.seasonGoals.plan = seasonGoalPlanFor({
    level: sponsorLevelOf(save),
    cup: fieldDrawOf(save),
    seasonIndex,
    rep: save.reputation,
    hasHistory: save.history.length > 0,
    lastTargetMet: lastMet,
    runwayWeeks: runwayWeeksOf(save),
    loanOwed: (save.finances.loan?.remaining ?? 0) > 0,
    club: clubGoalInputOf(save),
  });
  save.seasonGoals.stretchMet = null;
}

/**
 * rc.36 (UX-02): the squad against the lower end of its region — its Community
 * Cup draw and the Saturday qualifier's line — from the ratings `sponsorLevelOf` reads.
 */
export function fieldDrawOf(save: CareerSave): FieldDraw {
  return fieldDrawFor({
    region: save.identity.region,
    userRating: save.squad.length > 0 ? userSeedRatingFor(save) : 0,
    difficulty: save.difficulty,
    orgs: Object.values(save.world.orgs).map((o) => ({ region: o.region, rating: o.rating ?? 70 + o.prestige * 6 })),
  });
}

/** rc.34 (ECO-04): a sponsor decision on the desk, as HQ's queue and the cards read it. */
export interface SponsorDecisionView {
  /** Stable for the decision's life: "sponsor:{season}:{day it was offered}". */
  id: string;
  /** The last day (of the current season) to sign — the offers lapse the day after. */
  deadline: number;
  /** The same deadline on the career clock (a decision never outlives its season). */
  deadlineOn: CareerDay;
  /** Steady, Balanced, Bold — the comparison's order. */
  offers: SponsorState[];
}

/**
 * rc.34 (ECO-04): the sponsor decision on the desk — the offers and the last
 * day to sign them (they lapse after it). HQ's decision queue (UX-01, front
 * G's `DECISION_SOURCES.sponsor`: "Later" is allowed up to `deadline`,
 * Miguel's 1-B), the offer cards and Finances read this one function. Null
 * when no offer is pending or the career is over.
 */
export function sponsorDecisionOf(save: CareerSave): SponsorDecisionView | null {
  if (save.phase === "ended" || !save.sponsorOffers || save.sponsorOffers.length === 0) return null;
  const terms = save.sponsorOffers[0].terms;
  const by = terms?.decideBy ?? { seasonIndex: save.clock.seasonIndex, day: DAYS_PER_SEASON };
  const from = terms?.offeredOn ?? { seasonIndex: save.clock.seasonIndex, day: 0 };
  return {
    id: `sponsor:${from.seasonIndex}:${from.day}`,
    deadline: by.day,
    deadlineOn: { ...by },
    offers: save.sponsorOffers,
  };
}

/**
 * rc.34: an unsigned decision lapses the day after its deadline — the inbox
 * says when the next one comes. rc.36 (front S2): with "No deal for now"
 * gone, the deadline day holds the clock (CAREER_SPONSOR.deadlineRule
 * "hold"), so only a path past the hold lands here; under "signSafest" the
 * safest offer is signed instead (`safestSponsorOfferOf`) and mailed.
 */
function lapseSponsorOffers(save: CareerSave): void {
  const by = save.sponsorOffers?.[0]?.terms?.decideBy;
  if (!by || !isAfter(todayOf(save), by)) return;
  const safest = CAREER_SPONSOR.deadlineRule === "signSafest" ? safestSponsorOfferOf(save.sponsorOffers ?? []) : null;
  if (safest) {
    signSponsorOfferInPlace(save, safest.sponsorId);
    pushMail(save, {
      kind: "sponsor",
      titleKey: "sponsorAutoSigned",
      bodyKey: "sponsorAutoSigned",
      params: { name: safest.sponsorId },
      fromKey: "sponsor",
      linkTo: "/career/finances",
    });
    return;
  }
  save.sponsorOffers = null;
  pushMail(save, {
    kind: "sponsor",
    titleKey: "sponsorLapsed",
    bodyKey: "sponsorLapsed",
    params: {},
    fromKey: "sponsor",
    linkTo: "/career/finances",
  });
}

/**
 * rc.34 (ECO-04): how far a sponsor goal is on this save — the one reading
 * the Monday settlement, the offer card and the Finances desk share
 * (sponsorDeals.goalProgressOf on the season's results and the announced
 * Major field).
 */
export function sponsorGoalProgressOf(save: CareerSave, goal: SponsorGoal): GoalProgress {
  const carried = isContractGoal(goal) ? save.sponsor?.terms?.carriedResults : undefined;
  return goalProgressOf(goal, {
    results: carried?.length ? [...carried, ...save.eventResults] : save.eventResults,
    inMajorField: inMajorFieldOf(save, goal.slot),
    fieldSlot: majorFieldSlotOf(save),
  });
}

/**
 * v2.0.34 (player survey, 18/11): the rollover empties `eventResults`, and a
 * contract goal signed mid-season lost every result of its first season, so
 * its progress read as reset and its count (sized for the whole deal) could
 * no longer be reached. The user's own results go with the deal instead,
 * without their placement tables; `goalProgressOf` keeps only those inside
 * the goal's window.
 */
function carrySponsorResults(save: CareerSave): void {
  const terms = save.sponsor?.terms;
  if (!terms) return;
  // A reached goal keeps its rows too: the deal card still reads its progress.
  if (!terms.goals.some((g) => isContractGoal(g))) {
    delete terms.carriedResults;
    return;
  }
  const own = save.eventResults.filter((r) => r.userPlacement !== undefined).map((r) => ({ ...r, rows: [] }));
  terms.carriedResults = [...(terms.carriedResults ?? []), ...own];
}

/** v2.0 (C1): the split whose announced Major field the user is in right now (a contract goal counts it). */
function majorFieldSlotOf(save: CareerSave): number | undefined {
  const week = weekOfDay(save.clock.day);
  const club = clubFieldSlotOf(save);
  if (club !== null) return club ?? undefined;
  const fieldSplit = week < 3 ? 0 : week < 13 ? 1 : week < 23 ? 2 : 3;
  if (fieldSplit === 0 || !(save.competition.majorFieldRefs?.includes("user") ?? false)) return undefined;
  return slotOf(save.clock.seasonIndex, fieldSplit as 1 | 2 | 3);
}

/**
 * Club era (stage B, B1.3): the sponsor slot whose "Major" field holds the
 * user right now — London's bracket until London is played (split 1), the
 * Club Finale field from its announcement (split 3); undefined when neither.
 * Null in a classic season (the classic reading applies).
 */
function clubFieldSlotOf(save: CareerSave): number | undefined | null {
  if (seasonModelOf(save) !== "club") return null;
  const club = save.competition.club;
  const s = save.clock.seasonIndex;
  if (!club || club.seasonIndex !== s) return undefined;
  const week = weekOfDay(save.clock.day);
  if (week <= CAREER_CLUB.calendar.londonWeek && club.londonSlots?.includes("user")) return slotOf(s, 1);
  if (club.finaleRefs?.includes("user")) return slotOf(s, 3);
  return undefined;
}

/**
 * Club era (stage B, B1.5, R298): the club season's treble — London won, the
 * Club League table won (the league, not the Challenger League) and the Club
 * Finale won (read at the Finale win). The club reading of "Regional Dynasty".
 */
export function clubTrebleOf(save: CareerSave): boolean {
  const club = save.competition.club;
  if (!club || club.seasonIndex !== save.clock.seasonIndex) return false;
  const league = club.tables[clubTableKey("league", save.identity.region)];
  const leagueWon = Boolean(league && tableComplete(league) && sortTable(league)[0]?.ref === "user");
  return club.londonPlacements?.user === "champion" && leagueWon;
}

/** Club era (B1.3): the sponsor model's club reading, for a decision made in a club season (null otherwise). */
function sponsorClubCtxOf(save: CareerSave): SponsorClubCtx | null {
  const g = clubGoalInputOf(save);
  return g && save.clubEraFrom !== undefined
    ? { from: save.clubEraFrom, region: g.region, partner: g.partner, ...(clubPyramidOf(save) ? { pyramidFrom: save.clubPyramidFrom } : {}) }
    : null;
}

/** Is the user in the announced Major field of this split (the field resets at each split's first Monday)? */
function inMajorFieldOf(save: CareerSave, slot: number): boolean {
  const week = weekOfDay(save.clock.day);
  const club = clubFieldSlotOf(save);
  if (club !== null) return club === slot;
  const fieldSplit = week < 3 ? 0 : week < 13 ? 1 : week < 23 ? 2 : 3;
  return (
    slotSeason(slot) === save.clock.seasonIndex &&
    slotSplit(slot) === fieldSplit &&
    (save.competition.majorFieldRefs?.includes("user") ?? false)
  );
}

/**
 * rc.34 (S1/S2): a goal of the running deal reached — its bonus is paid that
 * day, and a Bold deal's milestone payment with the first one. Run after
 * every event the user finishes, on the Monday the Major field is announced
 * and before a split settles.
 */
function checkSponsorGoals(save: CareerSave): void {
  const s = save.sponsor;
  if (!s?.terms) return;
  const { seasonIndex, day } = save.clock;
  const week = weekOfDay(day);
  for (const goal of s.terms.goals) {
    if (goal.hitOn || goal.missed !== undefined) continue;
    const progress = sponsorGoalProgressOf(save, goal);
    if (!progress.hit) continue;
    goal.hitOn = { seasonIndex, day };
    save.finances = pushLedger(save.finances, { seasonIndex, week, day, kind: "sponsorBonus", amount: s.bonus, refName: s.sponsorId });
    let milestone = 0;
    if (s.terms.fixedKind === "milestone" && !s.terms.fixedPaid && s.terms.fixed > 0) {
      milestone = s.terms.fixed;
      s.terms.fixedPaid = true;
      save.finances = pushLedger(save.finances, { seasonIndex, week, day, kind: "sponsorMilestone", amount: milestone, refName: s.sponsorId });
    }
    pushNews(save, { type: "org", priority: 2, titleKey: "objectiveHit", params: { name: s.sponsorId } });
    pushMail(save, {
      kind: "sponsor",
      titleKey: "sponsorGoalHit",
      bodyKey: "sponsorGoalHit",
      params: { name: s.sponsorId, bonus: s.bonus, milestone, profile: s.terms.profile, ...goalParamsOf(goal) },
      fromKey: "sponsor",
      linkTo: "/career/finances",
    });
  }
}

/** A goal as mail params (the copy words it: sponsorGoalEn / Pt). */
function goalParamsOf(goal: SponsorGoal): Record<string, string | number> {
  return {
    goalKind: goal.kind,
    goalCount: goal.count,
    goalPlace: goal.place ?? 0,
    // v2.0 (C1): 0 = a contract goal ("during the deal"), worded without a split.
    goalSplit: goalSplitLabelOf(goal),
    // rc.3: 2 = a goal set on the pyramid (worded with the Cup and the Series).
    ...(goal.clubRegion ? { goalClub: goal.clubPyramid ? 2 : 1 } : {}),
    word: goal.word,
    // The estimate it was set at (the harness scores the words on it; the copy never prints a percentage).
    chance: goal.chance,
  };
}

/**
 * rc.34 (S2): on a split's first Monday, the running deal's goal for it, at
 * the deal's word, from the team's level today (the first split's goal came
 * with the offer). Announced in the inbox.
 */
function setSponsorGoalForSplit(save: CareerSave, slot: number): void {
  const s = save.sponsor;
  if (!s?.terms || !slotsOfDeal(s.terms).includes(slot) || goalForSlot(s.terms, slot)) return;
  const goal = pickGoal(s.terms.word, sponsorLevelOf(save), slot);
  s.terms.goals = [...s.terms.goals, goal];
  pushMail(save, {
    kind: "sponsor",
    titleKey: "sponsorGoalSet",
    bodyKey: "sponsorGoalSet",
    params: { name: s.sponsorId, bonus: s.bonus, fine: s.terms.fineShare > 0 ? fineFor(s.terms, s.bonus, 1) : 0, ...goalParamsOf(goal) },
    fromKey: "sponsor",
    linkTo: "/career/finances",
  });
}

/**
 * rc.34 (S1–S3): a split boundary for an rc.34 deal — its goal for the split
 * that ends here settles (a miss costs a fine on a Balanced or Bold deal,
 * never on Easy, spread over the next Mondays; or a patience miss on a
 * Steady deal: one consequence per miss, 7-A), then the deal ends if this
 * was its last split and the next decision is offered (one tier lower after
 * a Steady deal ran out of patience).
 */
function settleSponsorSplit(save: CareerSave, slot: number): void {
  const s = save.sponsor;
  if (!s?.terms) return;
  checkSponsorGoals(save);
  const goal = goalForSlot(s.terms, slot);
  // v2.0 (C1): a contract goal runs to the deal's end — a split boundary inside the deal settles nothing.
  const running = goal !== null && isContractGoal(goal) && absDayOf(todayOf(save)) < absDayOf(s.terms.endsOn);
  if (goal && !running && !goal.hitOn && goal.missed === undefined) {
    const progress = sponsorGoalProgressOf(save, goal);
    const shortfall = shortfallOf(progress);
    goal.missed = shortfall;
    // rc.35 (front S): a season's fines never pass fines.seasonCapWeeks weeks of the deal's pay.
    const capped = cappedSeasonFine(s.terms, save.clock.seasonIndex, fineFor(s.terms, s.bonus, shortfall));
    const fine = capped.fine;
    if (fine > 0) s.terms.finedSeason = capped.finedSeason;
    const schedule = fineScheduleFor(s.sponsorId, fine);
    if (schedule) {
      // The settling Monday books none: the first instalment is the next Monday's.
      const from = { seasonIndex: save.clock.seasonIndex, day: save.clock.day + 1 };
      save.finances.sponsorFines = [...(save.finances.sponsorFines ?? []), { ...schedule, from }];
    }
    if (s.terms.profile === "steady") {
      // v2.0 (C1): one goal a deal — the patience it costs scales with the shortfall (a full miss spends it all).
      s.missedCount += isContractGoal(goal)
        ? Math.max(1, Math.round(shortfall * CAREER_SPONSOR.patienceMisses))
        : 1;
    }
    pushNews(save, { type: "org", priority: 2, titleKey: "objectiveMissed", params: { name: s.sponsorId } });
    pushMail(save, {
      kind: "sponsor",
      titleKey: "sponsorGoalMissed",
      bodyKey: "sponsorGoalMissed",
      params: {
        name: s.sponsorId,
        fine,
        perMonday: schedule?.perMonday ?? 0,
        mondays: schedule ? Math.ceil(fine / schedule.perMonday) : 0,
        done: progress.done,
        target: progress.target,
        steady: s.terms.profile === "steady" ? 1 : 0,
        profile: s.terms.profile,
        misses: s.missedCount,
        patience: CAREER_SPONSOR.patienceMisses,
        ...goalParamsOf(goal),
      },
      fromKey: "sponsor",
      linkTo: "/career/finances",
    });
  }
  if (absDayOf(todayOf(save)) < absDayOf(s.terms.endsOn)) return;
  const demote = s.terms.profile === "steady" && s.missedCount >= CAREER_SPONSOR.patienceMisses;
  save.sponsor = null;
  pushNews(save, { type: "org", priority: 2, titleKey: "sponsorEnded", params: { name: s.sponsorId } });
  pushMail(save, {
    kind: "sponsor",
    titleKey: "sponsorEnded",
    bodyKey: "sponsorEnded",
    params: { name: s.sponsorId, hits: s.terms.goals.filter((g) => g.hitOn).length, goals: goalsOfDeal(s.terms), demoted: demote ? 1 : 0 },
    fromKey: "sponsor",
    linkTo: "/career/finances",
  });
  offerSponsorDecision(save, demote, s.terms.finedSeason);
  renewInheritedBrand(save.sponsorOffers, s); // rc9 org (R221): an inherited deal's end is its renewal
}

function ingestResult(save: CareerSave, result: CompactEventResult): void {
  if (result.tier === "major" || result.tier === "worlds") {
    const ids = result.championRef === "user" ? save.activeEvent?.fieldedIds ?? save.starterIds : save.world.orgs[result.championRef]?.playerIds ?? [];
    const players = isLocalRef(result.championRef)
      ? localPlayerNames(result.championRef, save.careerSeed, save.world.nameBankVersion).map((name, i) => ({ id: `${result.championRef}:${i}`, name }))
      : ids.map(id => { const p = save.squad.find(p => p.id === id) ?? playerViewById(id, { careerSeed: save.careerSeed, seasonIndex: save.clock.seasonIndex, world: save.world }); return { id, name: p?.name ?? id }; });
    recordHonor(save, result, players);
  }
  // Club era: no Season Points — the club state takes the result (ingestClubEvent).
  if (!isClubEventId(result.eventId)) {
    save.competition = applyResultToStandings(save.competition, result, (ref) =>
      regionOfRef(save, ref),
    );
  }
  save.eventResults.push(result);
  boardOnEventResult(save, result, save.activeEvent?.fieldedIds ?? save.starterIds); // v2.2 MANDATE: a prospect's events
  // R133: the regional partner desk reports its championship and its region's regionals.
  pushDeskStory(save, rocketStreetResultStory({ careerSeed: save.careerSeed, userRegion: save.identity.region, result }));
  if (save.eventResults.length > CAREER_SAVE.eventResultsCap) {
    // R40 review: the oldest rows go first — but never the user's OWN results
    // of the running season: the season review counts its Majors and titles
    // from this list (a season files ~130 results, mostly AI qualifiers and
    // regionals, so a plain FIFO dropped the split-1 Major before Worlds).
    const season = save.clock.seasonIndex;
    let excess = save.eventResults.length - CAREER_SAVE.eventResultsCap;
    save.eventResults = save.eventResults.filter((r) => {
      if (excess <= 0 || (r.seasonIndex === season && r.userPlacement)) return true;
      excess -= 1;
      return false;
    });
  }
}

/**
 * v2.0 (R27): the drill in force this week.
 * @deprecated rc.34 (DEV-03): the weekly drill retired into the package's
 * squad focus (`careerTraining`, TRAINING-CONTRACT §8 step 2) — always null;
 * kept so older callers compile.
 */
export function activeDrillFor(_save: CareerSave): DrillEffect | null {
  void _save;
  return null;
}

/**
 * v2.0 (R27): choose this week's team drill.
 * @deprecated rc.34 (DEV-03): the drill retired into the package — a no-op
 * (an older save's drill expires with its week).
 */
export function setDrillFlow(input: CareerSave, _id: DrillId | null): CareerSave {
  void _id;
  return input;
}

/**
 * v0.3 window-close report: the first Monday after a window shuts mails a
 * digest of the market — volume, the biggest fees, where they landed — and
 * prunes that window's negotiation bookkeeping.
 */
function emitWindowReport(save: CareerSave, lastWindowWeek: number): void {
  const windowIdx = windowIndexOf(lastWindowWeek, seasonModelOf(save));
  if (windowIdx === null) return;
  const closeDay = lastWindowWeek * CAREER_CALENDAR.daysPerWeek;
  // rc4 F4 (R410): the window's own first week (a club window runs three weeks: the fixed two
  // missed its first, the opening season's real moves and day one's AI pass included).
  let firstWeek = lastWindowWeek;
  while (firstWeek > 1 && windowIndexOf(firstWeek - 1, seasonModelOf(save)) === windowIdx) firstWeek -= 1;
  const fromDay = (firstWeek - 1) * CAREER_CALENDAR.daysPerWeek;
  const moves = save.transferLog.filter(
    (t) => t.seasonIndex === save.clock.seasonIndex && t.day > fromDay && t.day <= closeDay,
  );
  // Prune the closed window's negotiation counters regardless of volume.
  const suffix = `:${save.clock.seasonIndex}:w${windowIdx}`;
  for (const k of Object.keys(save.negotiationTries ?? {})) {
    if (k.endsWith(suffix)) delete save.negotiationTries[k];
  }
  if (moves.length === 0) return;
  // R133: the regional partner desk wraps its own region's window.
  pushDeskStory(
    save,
    rocketStreetWindowWrap({
      careerSeed: save.careerSeed,
      userRegion: save.identity.region,
      seasonIndex: save.clock.seasonIndex,
      windowIdx,
      moves,
      nameOf: (ref) => nameOfRef(save, ref),
    }),
  );
  const top = [...moves].sort((a, b) => b.fee - a.fee).slice(0, 3);
  const line = (t: TransferLogEntry | undefined) =>
    t ? `${t.playerName} → ${t.toRef ? nameOfRef(save, t.toRef) : "FA"}` : "";
  pushNews(save, {
    type: "window",
    priority: 2,
    titleKey: "windowReport",
    params: { n: moves.length },
  });
  pushMail(save, {
    kind: "club",
    titleKey: "windowReport",
    bodyKey: "windowReport",
    params: {
      n: moves.length,
      p1: line(top[0]),
      f1: top[0]?.fee ?? 0,
      p2: line(top[1]),
      f2: top[1]?.fee ?? 0,
      p3: line(top[2]),
      f3: top[2]?.fee ?? 0,
    },
    fromKey: "league",
    linkTo: "/career",
  });
}

/**
 * v2.0 (R20): the Monday money funnel. Books the weekly statement through
 * economy.weeklyPayroll, then owns the consequences: Backer rescue news,
 * insolvency (career end), bank loan cleared, and the runway warning when
 * the balance covers only CAREER_PAYROLL.runwayWarnWeeks more Mondays.
 * rc.32: the founding partner's end condition (M3) and the weekly warnings
 * with the projected breach (M4). rc.33: the breaches by difficulty and the
 * rescue partner in the rescue mail (ECO-07/08 — no restructuring), and the
 * Monday's closing books in the balance ring (UX-07).
 */
function runWeeklyPayroll(save: CareerSave): void {
  const { seasonIndex, day } = save.clock;
  const week = weekOfDay(day);
  // rc.32 (M3): past season index throughSeasonIndex with a real deal signed, the founding partner steps back.
  // rc.34 (S6): over two splits, not at once (beginFoundingHandover).
  if (foundingPartnerEnds(save.foundingPartner, careerSeasonOf(save, seasonIndex), realDealSigned(save))) beginFoundingHandover(save);
  const payroll = weeklyPayroll({
    fin: save.finances,
    squadSalaries: save.squad.map((p) => ({ name: p.name, amount: p.salaryPerSplit })),
    coachSalary: save.coach?.salaryPerSplit ?? null,
    sponsor: save.sponsor,
    rep: save.reputation,
    gear: save.finances.gear,
    seasonIndex,
    week,
    day,
    difficulty: save.difficulty,
    foundingPartnerPerSplit: foundingPartnerPerSplitOf(save),
  });
  save.finances = recordMondayBalance(payroll.fin, { seasonIndex, week }, payroll.line.floor);
  if (payroll.bankCleared) {
    save.flags[ACH_FLAGS.bankCleared] = true;
    pushNews(save, { type: "org", priority: 2, titleKey: "bankCleared" });
    pushMail(save, {
      kind: "finance",
      titleKey: "bankCleared",
      bodyKey: "bankCleared",
      params: {},
      fromKey: "bank",
      linkTo: "/career/finances",
    });
  }
  // rc.34 (Miguel, 31/10): the deadline Monday — the balance covered the debt, the bank took it.
  if (payroll.collected > 0) {
    // rc.34 review: with what the next breach does — a new loan, or the end once the career had its last.
    const params = { collected: payroll.collected, balance: save.finances.balance, ...nextBreachParamsOf(save) };
    pushNews(save, { type: "org", priority: 2, titleKey: "loanCollected" });
    pushMail(save, {
      kind: "finance",
      titleKey: "loanCollected",
      bodyKey: "loanCollected",
      params,
      fromKey: "bank",
      linkTo: "/career/finances",
    });
    pushMoneyNotice(save, "deadlineCollected", params);
  }
  if (payroll.rescued) {
    // rc.34 (Miguel, 31/10): the bank's emergency loan — a new one (its
    // deadline, the investor on the career's first) or a top-up of the one
    // owed. One set of params feeds the mail and the modal notice.
    const kind = payroll.topUp ? "emergencyTopUp" : "emergencyLoan";
    const params = loanEventParams(save, payroll.granted, payroll.line, payroll.rescuePartner);
    pushNews(save, { type: "org", priority: 3, titleKey: kind });
    pushMail(save, { kind: "finance", titleKey: kind, bodyKey: kind, params, fromKey: "bank", linkTo: "/career/finances" });
    pushMoneyNotice(save, payroll.topUp ? "loanTopUp" : "loanOpened", params);
  }
  if (payroll.insolvent) {
    // rc.34: why it ended (the deadline unpaid, or a breach the bank would not cover), for the
    // season screen and the notice — read before endCareer closes the books.
    const loan = save.finances.loan;
    const params: Record<string, string | number> = {
      cause: payroll.endCause ?? "breach",
      owed: loan?.remaining ?? 0,
      balance: save.finances.balance,
      topUps: loan?.topUps ?? 0,
      maxTopUps: CAREER_LOAN.emergency.maxTopUps ?? -1,
      // rc.34 review: the loans the career had against the cap (a breach past the last one).
      loans: emergencyLoansOf(save.finances),
      maxLoans: maxLoansFor(save.difficulty) ?? -1,
      ...deadlineParamsOf(save, loan?.deadline ?? null),
    };
    endCareer(save, "insolvency");
    save.end.moneyCause = payroll.endCause ?? "breach";
    pushNews(save, { type: "org", priority: 3, titleKey: "insolvency" });
    pushMoneyNotice(save, "careerEnded", params);
    return;
  }
  // rc.34: the deadline's warnings (CAREER_LOAN.emergency.warnWeeks: 8, then 4 Mondays before).
  warnDeadline(save);
  if (CAREER_PAYROLL.runwayWarnMode === "rc31") {
    const runway = runwayWeeks(save.finances.balance, payroll.statement.net);
    if (runway !== null && runway === CAREER_PAYROLL.runwayWarnWeeks && save.finances.balance > 0) {
      pushNews(save, {
        type: "org",
        priority: 2,
        titleKey: "cashWarning",
        params: { weeks: runway },
      });
      pushMail(save, {
        kind: "finance",
        titleKey: "cashWarning",
        bodyKey: "cashWarning",
        params: { weeks: runway, net: payroll.statement.net },
        fromKey: "accountant",
        linkTo: "/career/finances",
      });
    }
    return;
  }
  // rc.33: the runway on next Monday's statement — after a rescue partner's
  // run ends or starts, this week's booked net is no longer the burn ahead.
  warnRunway(save, weeklyStatementOf(save).net);
}

/**
 * rc.34: a deadline as the mails and the notice quote it — its week, its
 * season (absolute, for a calendar date) and how many seasons ahead (0 =
 * this one), and the loan's term on this difficulty. Empty without one.
 */
function deadlineParamsOf(
  save: CareerSave,
  deadline: { seasonIndex: number; week: number } | null,
): Record<string, number> {
  if (!deadline) return {};
  const term = deadlineWeeksFor(save.difficulty);
  return {
    dlWeek: deadline.week,
    dlSeason: deadline.seasonIndex,
    dlAhead: Math.max(0, deadline.seasonIndex - save.clock.seasonIndex),
    ...(term !== null ? { dlWeeks: term } : {}),
  };
}

/**
 * rc.34: what the next breach means, as every warning and notice quotes it —
 * `next` (breachOutcomeOf: "rescue" or "insolvent"), whether a loan is owed
 * (a rescue then tops it up, the deadline unchanged), whether the investor
 * would join (the career's first loan) and for how long, the loan's term
 * on this difficulty and the top-ups the bank still grants (-1 = no cap).
 * rc.34 review: the NEW loans the bank still opens in this career
 * (`loansLeft`, -1 = no cap) out of `maxLoans` (CAREER_LOAN.emergency.maxLoans).
 */
export function nextBreachParamsOf(save: CareerSave): Record<string, string | number> {
  const fin = save.finances;
  const cap = CAREER_LOAN.emergency.maxTopUps;
  const term = deadlineWeeksFor(save.difficulty);
  return {
    next: breachOutcomeOf(fin, save.difficulty),
    owing: fin.loan ? 1 : 0,
    nextPartner: investorJoinsNext(fin, save.difficulty) ? 1 : 0,
    partnerRun: CAREER_LOAN.investor.weeks,
    term: term ?? 0,
    topUpsLeft: fin.loan && cap !== null ? Math.max(0, cap - (fin.loan.topUps ?? 0)) : -1,
    loansLeft: emergencyLoansLeftOf(fin, save.difficulty) ?? -1,
    maxLoans: maxLoansFor(save.difficulty) ?? -1,
  };
}

/**
 * rc.34 (Miguel, 31/10): the params of a breach the bank covered — the mail
 * and the modal notice read the same ones: what it lent now and what is
 * owed in all, the balance it restored (and in weeks of wages), the
 * deadline, how the loan is repaid (prize and sale shares, Finances), the
 * investor if it came with it (who, how much a week, until when), the lock
 * (off since rc.34) and what the next breach would do.
 */
function loanEventParams(
  save: CareerSave,
  granted: number,
  line: BackerLine,
  partner: { weekly: number; mondaysLeft: number } | null,
): Record<string, string | number> {
  const loan = save.finances.loan;
  const last = partner ? rescuePartnerLastPayday(partner, save.clock) : null;
  return {
    lent: granted,
    owed: loan?.remaining ?? 0,
    rescueTo: line.rescueTo,
    floor: line.floor,
    weeks: CAREER_LOAN.sizing === "weeks" ? CAREER_LOAN.rescueToWeeks : 0,
    repayPct: Math.round((CAREER_LOAN.repayFactor - 1) * 100),
    garnishPct: Math.round(CAREER_LOAN.garnishRate[save.difficulty] * 100),
    salePct: Math.round(CAREER_LOAN.saleGarnishRate * 100),
    lock: CAREER_LOAN.lockCommitments ? 1 : 0,
    n: loanBreachesOf(save.finances),
    topUps: loan?.topUps ?? 0,
    ...deadlineParamsOf(save, loan?.deadline ?? null),
    partnerName: partner ? RESCUE_PARTNER_BRAND.name : "",
    partnerWeekly: partner?.weekly ?? 0,
    partnerWeeks: partner?.mondaysLeft ?? 0,
    partnerPct: Math.round((investorShareFor(save.difficulty) ?? 0) * 100),
    partnerUntilWeek: last ? weekOfDay(last.day) : 0,
    partnerNextSeason: last && last.seasonIndex > save.clock.seasonIndex ? 1 : 0,
    ...nextBreachParamsOf(save),
  };
}

/**
 * rc.34 (Miguel, 31/10): the bank's warnings before the emergency loan's
 * deadline — once at each CAREER_LOAN.emergency.warnWeeks level (8, then 4
 * Mondays before), a mail and the modal notice: what is owed, the balance
 * against it, the deadline and what happens on it. One a Monday: a level
 * passed in the same week as a lower one is folded into it.
 */
function warnDeadline(save: CareerSave): void {
  const loan = save.finances.loan;
  if (!loan?.deadline) return;
  const left = weeksToDeadline(loan, { seasonIndex: save.clock.seasonIndex, week: weekOfDay(save.clock.day) });
  if (left === null || left <= 0) return;
  const sent = loan.warned ?? [];
  const due = CAREER_LOAN.emergency.warnWeeks.filter((w) => left <= w && !sent.includes(w));
  if (due.length === 0) return;
  // rc.34 review: "covered" on the books projected to the deadline (the weekly burn counted),
  // and recorded — the daily watch (watchLoanCover) speaks only when it flips after this.
  const params = deadlineCoverParamsOf(save, left);
  save.finances = { ...save.finances, loan: { ...loan, warned: [...sent, ...due], covered: Number(params.covered) === 1 } };
  pushMail(save, {
    kind: "finance",
    titleKey: "loanDeadline",
    bodyKey: "loanDeadline",
    params,
    fromKey: "bank",
    linkTo: "/career/finances",
  });
  pushMoneyNotice(save, "deadlineWarning", params);
}

/**
 * rc.34 review: what the bank's deadline mails and notices quote — the debt,
 * today's balance, the books projected to the deadline Monday (`projected`,
 * the weekly net of every Monday left), whether that covers the debt
 * (`covered`, the bank's own test) and by how much it misses (`gap`), the
 * weekly net, the repayment shares and the deadline.
 */
function deadlineCoverParamsOf(save: CareerSave, weeksLeft: number): Record<string, string | number> {
  const loan = save.finances.loan!;
  const cover = loanCoverOf(save, weeksLeft);
  return {
    weeksLeft,
    owed: loan.remaining,
    balance: save.finances.balance,
    projected: cover.projected,
    covered: cover.covered ? 1 : 0,
    gap: cover.gap,
    net: weeklyStatementOf(save).net,
    garnishPct: Math.round(CAREER_LOAN.garnishRate[save.difficulty] * 100),
    salePct: Math.round(CAREER_LOAN.saleGarnishRate * 100),
    ...deadlineParamsOf(save, loan.deadline ?? null),
  };
}

/**
 * rc.34 review: inside CAREER_LOAN.emergency.slipWatchWeeks of the deadline
 * the bank re-reads the projection every day (processDayArrival, after the
 * Monday's warnings): the day "covered" flips to not covered — a late fee, a
 * purchase, a lost prize; nothing is locked while owing — it sends a mail
 * and the money notice (the batched Advance and the autoplay stop on it).
 * The state it compares with is the loan's `covered`, recorded by the last
 * warning or watch; a flip back to covered is recorded silently.
 */
function watchLoanCover(save: CareerSave): void {
  const loan = save.finances.loan;
  const window = CAREER_LOAN.emergency.slipWatchWeeks;
  if (save.phase !== "running" || !loan?.deadline || window <= 0) return;
  const left = weeksToDeadline(loan, { seasonIndex: save.clock.seasonIndex, week: weekOfDay(save.clock.day) });
  if (left === null || left <= 0 || left > window) return;
  const params = deadlineCoverParamsOf(save, left);
  const covered = Number(params.covered) === 1;
  if (loan.covered === covered) return;
  save.finances = { ...save.finances, loan: { ...loan, covered } };
  if (covered || loan.covered === undefined) return;
  pushMail(save, {
    kind: "finance",
    titleKey: "loanSlipped",
    bodyKey: "loanSlipped",
    params,
    fromKey: "bank",
    linkTo: "/career/finances",
  });
  pushMoneyNotice(save, "deadlineSlipped", params);
}

/** Save flags of the M4 warnings: the 8-week notice sent, the 4-week news line sent (this squeeze). */
const RUNWAY_NOTICE_FLAG = "runwayNotice";
const RUNWAY_WARNED_FLAG = "runwayWarned";

/**
 * rc.32 M4 (decision 4-B — provisional): the accountant's warnings, read on
 * the Monday just booked. At ≤ runwayWarnWeeks of runway (the overdraft
 * included): a mail every Monday (the news line once a squeeze); once, when
 * it first drops to ≤ runwayNoticeWeeks: a notice. Each quotes the projected
 * breach (the Monday the books would close below the Backer's floor at this
 * net) and what that breach would mean; the copy carries the recovery
 * checklist. A runway back above the notice level re-arms both.
 */
function warnRunway(save: CareerSave, net: number): void {
  const balance = save.finances.balance;
  // rc.33 review: the rescue partner pays only its remaining Mondays — the
  // runway and the breach are projected over them, then without its weekly.
  const run = partnerRunOf(save);
  const runway = runwayWeeksOf(save, net);
  if (runway === null || runway > CAREER_PAYROLL.runwayNoticeWeeks) {
    delete save.flags[RUNWAY_NOTICE_FLAG];
    delete save.flags[RUNWAY_WARNED_FLAG];
    return;
  }
  const line = backerLineOf(save);
  const mondays = mondaysToBreach(balance, net, line.floor, run) ?? 1;
  const breachWeek = weekOfDay(save.clock.day) + mondays;
  const nextSeason = breachWeek > CAREER_CALENDAR.weeksPerSeason;
  const params = {
    weeks: runway,
    net,
    burn: -net,
    mondays,
    breachWeek: nextSeason ? breachWeek - CAREER_CALENDAR.weeksPerSeason : breachWeek,
    nextSeason: nextSeason ? 1 : 0,
    floor: line.floor,
    ...nextBreachParamsOf(save),
    backer: save.finances.loan ? 1 : 0,
  };
  if (runway <= CAREER_PAYROLL.runwayWarnWeeks) {
    if (!save.flags[RUNWAY_WARNED_FLAG]) {
      save.flags[RUNWAY_WARNED_FLAG] = true;
      pushNews(save, { type: "org", priority: 2, titleKey: "cashWarning", params: { weeks: runway } });
    }
    pushMail(save, {
      kind: "finance",
      titleKey: "cashWarning",
      bodyKey: "cashWarning",
      params,
      fromKey: "accountant",
      linkTo: "/career/finances",
    });
  } else if (!save.flags[RUNWAY_NOTICE_FLAG]) {
    save.flags[RUNWAY_NOTICE_FLAG] = true;
    pushMail(save, {
      kind: "finance",
      titleKey: "cashNotice",
      bodyKey: "cashNotice",
      params,
      fromKey: "accountant",
      linkTo: "/career/finances",
    });
  }
  // rc.37 F2 package 2: at the warning level the bank puts its voluntary loan on the table.
  offerCreditOnRunway(save, runway, net);
}

function runSplitBoundary(save: CareerSave): void {
  const { seasonIndex, day } = save.clock;
  // Club era: the boundary's classic week (11 / 21 / 31), so every split-keyed rule reads the same split.
  const week = splitBoundaryWeeks()[splitBoundaryWeeks(seasonModelOf(save)).indexOf(weekOfDay(day))] ?? weekOfDay(day);
  boardOnSplitBoundary(save, week); // v2.2 board front (store/boardFlow)
  // rc.34 (S6): the founding partner's handover steps once a split.
  stepFoundingHandover(save);
  // v2.0 (C1): the coach's renewal notice, in his deal's last season.
  if (week === CAREER_COACH_MARKET.contract.noticeWeek) noticeCoachContract(save);
  // rc.34 (ECO-04): an rc.34 deal settles this split's goal (and may end).
  if (save.sponsor?.terms) {
    settleSponsorSplit(save, slotOf(seasonIndex, week === 11 ? 1 : week === 21 ? 2 : 3));
  } else if (save.sponsor) {
    // A deal from before rc.34: its objective, settled on its old rules.
    const s = save.sponsor;
    const hit =
      s.hitThisSplit ||
      (s.objectiveKind === "enterEvents" && s.progress >= CAREER_SPONSOR.enterEventsTarget);
    if (hit) {
      save.finances = pushLedger(save.finances, {
        seasonIndex,
        week,
        day,
        kind: "sponsorBonus",
        amount: s.bonus,
        refName: s.sponsorId,
      });
      pushNews(save, { type: "org", priority: 2, titleKey: "objectiveHit", params: { name: s.sponsorId } });
      pushMail(save, {
        kind: "sponsor",
        titleKey: "objectiveHit",
        bodyKey: "objectiveHit",
        params: { name: s.sponsorId, bonus: s.bonus },
        fromKey: "sponsor",
        linkTo: "/career/finances",
      });
    } else {
      s.missedCount += 1;
      pushNews(save, { type: "org", priority: 2, titleKey: "objectiveMissed", params: { name: s.sponsorId } });
      pushMail(save, {
        kind: "sponsor",
        titleKey: "objectiveMissed",
        bodyKey: "objectiveMissed",
        params: { name: s.sponsorId, misses: s.missedCount },
        fromKey: "sponsor",
        linkTo: "/career/finances",
      });
    }
  }

  // Split turnover: chemistry credit, scout narrowing, training accumulators,
  // bootcamp availability.
  for (const p of save.squad) {
    const credit = p.role === "sub" ? CAREER_SUB.chemistryCreditFactor : 1;
    p.splitsTogether += credit;
    p.scoutLevel = Math.min(3, p.scoutLevel + CAREER_SCOUT.autoRevealPerSplit) as 0 | 1 | 2 | 3;
    p.gainedThisSplit = 0;
  }
  save.finances.bootcampUsedThisSplit = false;
  // v2.0 (C1): the sponsor's free bootcamp starts by itself with the new split.
  startSponsorBootcamp(save);

  // Sponsor offers appear once the org has earned some standing.
  maybeOfferSponsors(save);
}

/**
 * rc.32 (integration review): a squad player going back into the world (a
 * sale, a release, an expired deal) must resolve there. Real players, world
 * fillers and rookies do by id; a FOUNDER's "fic:{region}:starterN" id comes
 * from no generator, so his record is kept in WorldState.formerSquad (and
 * any stale world delta cleared: the record is his overall as he leaves).
 */
function keepInWorld(save: CareerSave, player: SquadPlayer, seasonIndex = save.clock.seasonIndex): void {
  const ctx = { careerSeed: save.careerSeed, seasonIndex, world: save.world };
  if (save.world.formerSquad?.[player.id] === undefined && playerViewById(player.id, ctx) !== null) {
    // rc4 F4 (R404): he keeps the overall he had in the squad. The world read his
    // card (or base) plus a delta that stood still while he played for the user,
    // so Atomic, 84 in the squad, showed 93 at M80.
    const delta = overallDeltaForMove(player.id, player.overall, ctx);
    if (delta !== null) {
      save.world.overallDelta[player.id] = delta;
      save.world.version += 1;
    }
    return;
  }
  const { name, country, region, birthYear, archetype, overall, attrOffsets, potential, peakAge, declineRate } = player;
  save.world.formerSquad = {
    ...(save.world.formerSquad ?? {}),
    [player.id]: {
      name,
      ...(country !== undefined ? { country } : {}),
      region,
      birthYear,
      archetype,
      overall,
      attrOffsets: { ...attrOffsets },
      potential,
      peakAge,
      declineRate,
    },
  };
  delete save.world.overallDelta[player.id];
}

function forceTransferInWorld(save: CareerSave, playerId: string, toOrgRef: string): void {
  const world = save.world;
  const target = world.orgs[toOrgRef];
  if (!target) {
    // rc.33 (RTW-03): the buyer left the world since its bid (its seat went to
    // an entrant at the rollover) — the player lands in free agency, never nowhere.
    if (!world.freeAgentIds.includes(playerId) && !Object.values(world.orgs).some((o) => o.playerIds.includes(playerId))) {
      world.freeAgentIds.push(playerId);
      world.version += 1;
    }
    return;
  }
  // Pull from wherever the player currently is.
  for (const org of Object.values(world.orgs)) {
    const idx = org.playerIds.indexOf(playerId);
    if (idx >= 0) {
      const replacement = world.freeAgentIds.find((id) => {
        const v = playerViewById(id, { careerSeed: save.careerSeed, seasonIndex: save.clock.seasonIndex, world });
        return v?.region === org.region;
      });
      if (replacement) {
        org.playerIds[idx] = replacement;
        world.freeAgentIds = world.freeAgentIds.filter((id) => id !== replacement);
      }
    }
  }
  world.freeAgentIds = world.freeAgentIds.filter((id) => id !== playerId);
  // Displace the target org's weakest player to FA.
  const views = target.playerIds.map((id) =>
    playerViewById(id, { careerSeed: save.careerSeed, seasonIndex: save.clock.seasonIndex, world }),
  );
  let weakest = 0;
  for (let i = 1; i < views.length; i++) {
    if ((views[i]?.overall ?? 60) < (views[weakest]?.overall ?? 60)) weakest = i;
  }
  world.freeAgentIds.push(target.playerIds[weakest]);
  target.playerIds[weakest] = playerId;
  world.version += 1;
}

// ---------------------------------------------------------------------------
// Offers (market decisions resolved through the store)
// ---------------------------------------------------------------------------

/**
 * rc.30 (review): accepting a bid is a roster move — locked while an event is
 * in progress (its team froze at startEvent; a sold starter would still play
 * Sunday's playoffs for the user).
 */
export function acceptBidFlow(input: CareerSave, offerId: string): FlowResult {
  // R135: an agreed trade is answered through the same door as a bid (one "bid" decision kind).
  if (input.tradeProposals?.some((p) => p.id === offerId)) return acceptTradeFlow(input, offerId);
  // rc4 F4 (R399): a countered fee offer is taken here (its price); an agreed one goes on to his terms (the Market).
  const feeOffer = input.feeOffers?.find((o) => o.id === offerId);
  if (feeOffer) return feeOffer.status === "countered" ? acceptFeeCounterFlow(input, offerId) : { save: input, error: "feeOfferTerms" };
  if (input.activeEvent) return { save: input, error: "rosterLocked" };
  const offer = input.pendingOffers.find((o) => o.id === offerId);
  if (!offer) return { save: input, error: "unknown" };
  // ECO-03 (R47): a bid for a player no longer on the squad cannot complete —
  // say so and drop it, instead of "accepting" a sale that moves nothing.
  if (!input.squad.some((p) => p.id === offer.playerId)) {
    return { save: declineBidFlow(input, offerId), error: "unknown" };
  }
  return { save: resolveAcceptedBid(input, offer) };
}

export function resolveAcceptedBid(input: CareerSave, offer: TransferOffer): CareerSave {
  const save = clone(input);
  const player = save.squad.find((p) => p.id === offer.playerId);
  if (!player) return save;
  save.pendingOffers = save.pendingOffers.filter((o) => o.id !== offer.id);
  sellSquadPlayer(save, player, offer.fee, offer.otherRef ?? null);
  return save;
}

/**
 * ONE sale of a squad player (an accepted bid — ECO-03 / R47: atomic, fee +
 * wages + slot together): he leaves the squad (the lineup re-syncs), the
 * buying org takes him (or he lands in its world roster slot), the fee books
 * through applyTransferIncome (half to the Backer while it is owed — selling
 * pays the Backer), the wire logs it and every other bid for him is settled.
 * rc.33 (ECO-12): rc.32's listing offers, the late signing and the
 * restructuring's forced sale are gone; random AI bids are the only sales.
 */
function sellSquadPlayer(
  save: CareerSave,
  player: SquadPlayer,
  fee: number,
  toRef: string | null,
): { garnished: number } {
  save.squad = save.squad.filter((p) => p.id !== player.id);
  syncSquadRoles(save);
  // The buying org takes him (or he lands in their world roster slot).
  if (toRef) {
    keepInWorld(save, player);
    forceTransferInWorld(save, player.id, toRef);
  }
  // v0.3 debt-lock fix: while the Backer loan is active, half the sale
  // amortizes the debt (line-itemized) — selling finally pays the Backer.
  const { fin, garnished } = applyTransferIncome(save.finances, fee, {
    seasonIndex: save.clock.seasonIndex,
    week: weekOfDay(save.clock.day),
    day: save.clock.day,
    refName: player.name,
  });
  save.finances = fin;
  if (garnished > 0 && !save.finances.loan) announceDebtCleared(save);
  logTransfer(save, {
    playerId: player.id,
    playerName: player.name,
    fromRef: "user",
    toRef,
    fee,
    kind: "userOut",
    region: save.identity.region,
  });
  // ECO-03 (R47): the sale settles every bid for him — none is left to
  // "complete" later (a release drops them the same way).
  save.pendingOffers = save.pendingOffers.filter((o) => !(o.direction === "out" && o.playerId === player.id));
  dropTransferBusinessFor(save, player.id); // R135: his listing and any trade for him
  stampSoldOn(save, player.id);
  pushNews(save, {
    type: "transfer",
    priority: 2,
    titleKey: "userSold",
    params: {
      player: player.name,
      org: save.identity.orgName,
      to: toRef ? nameOfRef(save, toRef) : "?",
    },
  });
  return { garnished };
}

/**
 * The emergency loan (rc.33: the Backer's debt) is repaid in full — by a
 * payment from Finances, a sale's share or a prize's (rc.34: that one said
 * nothing before) — a news line and the bank's mail: the deadline is lifted.
 */
function announceDebtCleared(save: CareerSave): void {
  pushNews(save, { type: "org", priority: 2, titleKey: "debtCleared" });
  pushMail(save, {
    kind: "finance",
    titleKey: "debtCleared",
    bodyKey: "debtCleared",
    // rc.34 review: what the next breach does now — a new loan, or the end after the career's last.
    params: nextBreachParamsOf(save),
    fromKey: "bank",
    linkTo: "/career/finances",
  });
}

/**
 * v0.3: manual pay-down of the emergency loan (rc.33: the Backer's debt) from
 * the Finances screen — any amount, any time (clamped to the outstanding debt
 * and the available balance headroom); "Pay it all" settles it exactly.
 */
export function payDebtFlow(input: CareerSave, amount: number): FlowResult {
  if (input.phase === "ended") return { save: input, error: "blocked" }; // ECO-02: the books are closed
  const save = clone(input);
  if (!save.finances.loan) return { save: input, error: "none" };
  // ECO-02 (R46): settle the exact remainder when the request covers it.
  const pay = debtPaymentFor(save.finances.loan.remaining, amount);
  if (pay <= 0) return { save: input, error: "invalid" };
  // rc.34 review: the deadline's own rule (economy.canSettleLoan) — down to the floor, never past it.
  if (!canSettleLoan(save.finances.balance, pay, backerLineOf(save).floor)) return { save: input, error: "funds" };
  save.finances = payLoanDown(save.finances, pay, {
    seasonIndex: save.clock.seasonIndex,
    week: weekOfDay(save.clock.day),
    day: save.clock.day,
  });
  if (!save.finances.loan) announceDebtCleared(save);
  return { save: capNews(save) };
}

/**
 * v2.0 (R21): request a bank loan. Validation lives in economy.bankLoanRefusal
 * (one active loan, none while the Backer debt is open, min amount, rep-tier
 * limit); the principal lands immediately and instalments book every Monday.
 */
export function takeBankLoanFlow(input: CareerSave, principal: number): FlowResult {
  if (input.phase === "ended") return { save: input, error: "blocked" }; // ECO-02: no loan to a closed org
  const save = clone(input);
  const amount = quantize(principal);
  const refusal = bankLoanRefusal(save.finances, save.reputation, amount, save.clock.seasonIndex);
  if (refusal === "active") return { save: input, error: "bankActive" };
  if (refusal === "backer") return { save: input, error: "bankBacker" };
  if (refusal === "negative") return { save: input, error: "bankNegative" };
  if (refusal === "amount") return { save: input, error: "bankAmount" };
  if (refusal === "limit") return { save: input, error: "bankLimit" };
  save.finances = takeBankLoan(save.finances, amount, {
    seasonIndex: save.clock.seasonIndex,
    week: weekOfDay(save.clock.day),
    day: save.clock.day,
  });
  const loan = save.finances.bankLoan!;
  pushNews(save, { type: "org", priority: 1, titleKey: "bankLoan", params: { amount } });
  pushMail(save, {
    kind: "finance",
    titleKey: "bankLoan",
    bodyKey: "bankLoan",
    params: { amount, weekly: loan.weeklyPayment, total: loan.remaining },
    fromKey: "bank",
    linkTo: "/career/finances",
  });
  return { save: capNews(save) };
}

/**
 * v2.0 (R33): answer the pending insert. Effects are small and legible —
 * money (one ledger line), reputation, chemistry credit, bonus or lost
 * training-week equivalents for the squad.
 */
export function resolveInsertFlow(input: CareerSave, key: "a" | "b"): FlowResult {
  const save = clone(input);
  const pending = save.pendingInsert;
  if (!pending) return { save: input, error: "none" };
  const def = insertById.get(pending.id);
  if (!def) {
    save.pendingInsert = null;
    return { save };
  }
  const option = def.options.find((o) => o.key === key) ?? def.options[1];
  const fx = option.effects;
  const seasonIndex = save.clock.seasonIndex;
  const week = weekOfDay(save.clock.day);
  if (fx.money) {
    save.finances = pushLedger(save.finances, {
      seasonIndex,
      week,
      day: save.clock.day,
      kind: "insert",
      // rc.32 (M1): the catalogue is season-0 money, on the money index.
      amount: insertMoneyFor(fx.money, seasonIndex),
      refName: def.id,
    });
  }
  if (fx.rep && fx.rep > 0) {
    const before = save.reputation;
    save.reputation = Math.min(100, save.reputation + fx.rep);
    announceUnlockCrossings(save, before);
  }
  if (fx.rep && fx.rep < 0) loseRep(save, -fx.rep, "repDown");
  if (fx.chemistry) for (const p of save.squad) p.splitsTogether += fx.chemistry;
  if (fx.trainingWeeks) {
    const gearBonus = gearTrainingBonus(save.finances.gear);
    // rc.34 (DEV-03): an insert's training weeks run at DEV-01's base (no package boost, no drill).
    for (const p of save.squad) {
      const weeks = fx.trainingWeeks;
      if (weeks > 0) {
        const res = trainWeek(p, {
          seasonIndex,
          coachOverall: save.coach?.overall ?? null,
          gearBonus,
          trainingWeekBonus: false,
          splitGained: p.gainedThisSplit,
          seasonGained: p.gainedThisSeason,
          weeks,
          ...growthCtxOf(save),
        });
        Object.assign(p, res.player);
      } else {
        // A lost session: a small, capped step back (never below 60).
        const proj = trainingProjection(p, { seasonIndex, coachOverall: save.coach?.overall ?? null, gearBonus, trainingWeekBonus: false, ...growthCtxOf(save) });
        p.overall = Math.max(60, p.overall - proj.weeklyOverall * -weeks);
      }
    }
  }
  save.pendingInsert = null;
  pushNews(save, { type: "org", priority: 1, titleKey: "insertResolved", params: { insert: def.id } });
  return { save: capNews(save) };
}

/** v2.0 (R21): pay the bank loan down early, any amount from the balance. */
export function payBankLoanFlow(input: CareerSave, amount: number): FlowResult {
  if (input.phase === "ended") return { save: input, error: "blocked" }; // ECO-02: the books are closed
  const save = clone(input);
  if (!save.finances.bankLoan) return { save: input, error: "none" };
  // ECO-02 (R46): "pay it all" settles the exact remainder (no stub left).
  const pay = debtPaymentFor(save.finances.bankLoan.remaining, amount);
  if (pay <= 0) return { save: input, error: "invalid" };
  if (save.finances.balance - pay < backerLineOf(save).floor) return { save: input, error: "funds" };
  save.finances = payBankLoanDown(save.finances, pay, {
    seasonIndex: save.clock.seasonIndex,
    week: weekOfDay(save.clock.day),
    day: save.clock.day,
  });
  if (!save.finances.bankLoan) {
    save.flags[ACH_FLAGS.bankCleared] = true;
    pushNews(save, { type: "org", priority: 2, titleKey: "bankCleared" });
  }
  return { save: capNews(save) };
}

// ---------------------------------------------------------------------------
// rc.37 F2 — finances and crisis (ROADMAP-NEXT-2026-11-05 §3, F2): the bank's
// offer before the floor, the one-off spend alert, the emergency sale and the
// season-close outlook. The floor stays at −CAREER_LOAN.floorWeeks weeks.
// ---------------------------------------------------------------------------

/**
 * rc.37 F2 package 2: the bank's voluntary loan on this save's books right
 * now (economy.creditOfferFor, on next Monday's net and the investor's run;
 * null = the bank would not lend, or the books need nothing). The notices,
 * the bank's mail and Finances read this.
 */
export function creditOfferOf(save: CareerSave): CreditOffer | null {
  if (save.phase === "ended") return null;
  return creditOfferFor({
    fin: save.finances,
    rep: save.reputation,
    seasonIndex: save.clock.seasonIndex,
    weeklyNet: weeklyStatementOf(save).net,
    run: partnerRunOf(save),
  });
}

/** rc.37 F2: an offer's numbers as the notices and the mail quote them (money raw; `principal` is what accepting borrows). */
function creditOfferParams(save: CareerSave, offer: CreditOffer): Record<string, number> {
  return {
    principal: offer.principal,
    loanNet: offer.net,
    loanTotal: offer.total,
    loanWeekly: offer.weeklyPayment,
    loanTerm: offer.termWeeks,
    loanCovers: offer.coversMondays,
    loanCapped: offer.capped ? 1 : 0,
    loanPct: Math.round(CAREER_BANK.interestPct * 100),
    // The emergency loan it avoids: its interest and its term on this difficulty (0 = no deadline).
    emergencyPct: Math.round((CAREER_LOAN.repayFactor - 1) * 100),
    emergencyTerm: deadlineWeeksFor(save.difficulty) ?? 0,
  };
}

/** rc.37 F2: has CAREER_CREDIT_OFFER.cooldownWeeks passed since the bank's last offer? */
function creditOfferCooledDown(save: CareerSave): boolean {
  const at = save.finances.creditOfferAt;
  if (!at) return true;
  const now = absWeekOf({ seasonIndex: save.clock.seasonIndex, week: weekOfDay(save.clock.day) });
  return now - absWeekOf(at) >= CAREER_CREDIT_OFFER.cooldownWeeks;
}

function stampCreditOffer(save: CareerSave): void {
  save.finances = {
    ...save.finances,
    creditOfferAt: { seasonIndex: save.clock.seasonIndex, week: weekOfDay(save.clock.day) },
  };
}

/** rc.37 F2: the Monday breach the warnings quote — Mondays to it, its week (and whether it falls next season). */
function breachWhenParams(save: CareerSave, mondays: number): Record<string, number> {
  const breachWeek = weekOfDay(save.clock.day) + mondays;
  const nextSeason = breachWeek > CAREER_CALENDAR.weeksPerSeason;
  return {
    mondays,
    breachWeek: nextSeason ? breachWeek - CAREER_CALENDAR.weeksPerSeason : breachWeek,
    nextSeason: nextSeason ? 1 : 0,
  };
}

/**
 * rc.37 F2 package 2: the Monday the runway reaches CAREER_CREDIT_OFFER.
 * runwayWeeks (the accountant's warning level, read by warnRunway on the
 * books just booked), the bank offers its voluntary loan — a money notice
 * and its mail, once per cooldown, never while a loan of either kind runs.
 * The −8-week floor and the emergency loan are untouched.
 */
function offerCreditOnRunway(save: CareerSave, runway: number, net: number): void {
  if (!CAREER_CREDIT_OFFER.enabled || save.phase !== "running") return;
  if (runway > CAREER_CREDIT_OFFER.runwayWeeks || !creditOfferCooledDown(save)) return;
  const offer = creditOfferOf(save);
  if (!offer) return;
  const line = backerLineOf(save);
  const mondays = mondaysToBreach(save.finances.balance, net, line.floor, partnerRunOf(save)) ?? 1;
  const params = {
    weeks: runway,
    burn: -net,
    balance: save.finances.balance,
    floor: line.floor,
    ...breachWhenParams(save, mondays),
    ...creditOfferParams(save, offer),
    ...nextBreachParamsOf(save),
  };
  stampCreditOffer(save);
  // Retain the quoted offer for legacy acceptance; it never opens a modal or holds the clock.
  pushMoneyNotice(save, "creditOffer", params);
  pushMail(save, {
    kind: "finance",
    titleKey: "creditOffer",
    bodyKey: "creditOffer",
    params,
    fromKey: "bank",
    linkTo: "/career/finances",
  });
}

/**
 * rc.37 F2 package 4: after a player's action (the store's withResult runs
 * it on every result), a one-off spend that brought the projected breach
 * within CAREER_SPEND_ALERT.withinMondays raises the "spendRisk" notice at
 * once — before the Monday whose payroll would break the floor — with the
 * bank's offer when it lends (the offer's cooldown starts). Same day only:
 * an Advance's Monday is the runway warnings' job. Returns `next` untouched
 * when nothing is raised.
 */
export function spendAlertFlow(prev: CareerSave, next: CareerSave): CareerSave {
  if (!CAREER_SPEND_ALERT.enabled || next.phase !== "running") return next;
  if (prev.clock.seasonIndex !== next.clock.seasonIndex || prev.clock.day !== next.clock.day) return next;
  const spent = prev.finances.balance - next.finances.balance;
  if (spent <= 0) return next;
  const netBefore = weeklyStatementOf(prev).net;
  const netAfter = weeklyStatementOf(next).net;
  const floorAfter = backerLineOf(next).floor;
  const risk = spendRiskFor({
    balance: prev.finances.balance,
    weeklyNet: netBefore,
    floor: backerLineOf(prev).floor,
    upfront: spent,
    weeklyChange: netAfter - netBefore,
    floorAfter,
    run: partnerRunOf(next),
  });
  if (!risk.alert || risk.mondaysAfter === null) return next;
  const save = clone(next);
  const offer = creditOfferOf(save);
  const params: Record<string, string | number> = {
    spent,
    balance: save.finances.balance,
    floor: floorAfter,
    burn: -netAfter,
    ...breachWhenParams(save, risk.mondaysAfter),
    ...nextBreachParamsOf(save),
    offer: offer ? 1 : 0,
    ...(offer ? creditOfferParams(save, offer) : {}),
  };
  if (offer) stampCreditOffer(save);
  pushMoneyNotice(save, "spendRisk", params);
  pushMail(save, { kind: "finance", titleKey: offer ? "creditOffer" : "cashWarning", bodyKey: offer ? "creditOffer" : "cashWarning", params, fromKey: "bank", linkTo: "/career/finances" });
  return save;
}

/**
 * rc.37 F2: take the bank's loan a notice offered ("creditOffer", or a
 * "spendRisk" that carried an offer) at the amount it quoted — the bank's own
 * rules apply (takeBankLoanFlow); the notice is acknowledged either way.
 */
export function acceptCreditOfferFlow(input: CareerSave, noticeId: string): FlowResult {
  const notice = (input.moneyNotices ?? []).find((n) => n.id === noticeId);
  const principal = notice ? Number(notice.params.principal) : NaN;
  if (!notice || !(principal > 0)) return { save: input, error: "none" };
  const res = takeBankLoanFlow(input, principal);
  return { save: acknowledgeMoneyNoticeFlow(res.save, noticeId), error: res.error };
}

/**
 * rc.37 F2 package 3: today's emergency-sale offer (engine/career/
 * emergencySale.ts) — cash negative, any day, at most one pending; booked as
 * a plain out-offer flagged `emergency`, with a news line and the agent's
 * mail (who, the fee against his value, how long it stands). rc.37
 * integration: the resale lock is F1's `resaleLocked` (no offer for a player
 * signed in this window or the previous one) and the value is F1's one
 * valuation (`valueInputOf`, the career's growth model).
 */
function rollEmergencySale(save: CareerSave): void {
  if (save.phase !== "running" || save.squad.length === 0) return;
  const { seasonIndex, day } = save.clock;
  const growthModel = growthModelOf(save.world);
  const offer = emergencyOfferForDay({
    world: save.world,
    squad: save.squad,
    seasonIndex,
    day,
    careerSeed: save.careerSeed,
    balance: save.finances.balance,
    // No sale during a tournament: its days (pending today, or in progress) bring no offer.
    inEvent: Boolean(save.activeEvent) || save.pendingEventDef?.day === day,
    pending: save.pendingOffers,
    lastOffer: save.finances.emergencySaleAt ?? null,
    isLocked: (p) => resaleLocked(p, seasonIndex, day, save.clubEraFrom),
    growthModel,
    clubEraFrom: save.clubEraFrom,
  });
  if (!offer) return;
  save.pendingOffers.push(offer);
  save.finances = { ...save.finances, emergencySaleAt: { seasonIndex, day } };
  const player = save.squad.find((p) => p.id === offer.playerId);
  const value = player ? emergencyValueOf(player, seasonIndex, save.careerSeed, growthModel) : 0;
  const org = offer.otherRef ? nameOfRef(save, offer.otherRef) : "?";
  const params = {
    player: offer.playerName,
    org,
    fee: offer.fee,
    pct: value > 0 ? Math.round((offer.fee / value) * 100) : 0,
    days: CAREER_EMERGENCY_SALE.validDays,
    balance: save.finances.balance,
  };
  pushNews(save, { type: "transfer", priority: 2, titleKey: "emergencyBid", params: { player: offer.playerName, org } });
  pushMail(save, {
    kind: "offer",
    titleKey: "emergencyBid",
    bodyKey: "emergencyBid",
    params,
    fromKey: "agent",
    linkTo: "/career/market",
  });
}

/** rc.37 F2 package 4: one player the outlook names as a likely retirement (decision 8: the warning; no cheaper rebuild yet). */
export interface OutlookRetirement {
  playerId: string;
  name: string;
  /** "now": his final season was announced — he retires at this rollover. "likely" / "possible": the rollover may announce next season as his last. */
  when: "now" | "likely" | "possible";
}

/**
 * rc.37 F2 package 4: the season-close outlook — the consolidated view the
 * season review shows next to the contract review (live: a renewal moves it).
 */
export interface SeasonOutlook {
  /** The weekly wage bill (squad + coach) now, and next season's: deals that run into it (renewals included), the retiring and the expiring out. */
  payrollNow: number;
  payrollNext: number;
  /** Squad players whose deal ends with this season and is not renewed (they leave at the rollover). */
  leaving: string[];
  /** What is owed: the emergency loan, the bank loan, both. */
  debt: { emergency: number; bank: number; total: number };
  /** The emergency loan's deadline (null = none owed, or no deadline) and the Mondays to it from today. */
  deadline: { seasonIndex: number; week: number; weeksLeft: number } | null;
  /** The bank loan's Monday instalments still to book (0 = none). */
  bankInstalmentsLeft: number;
  /** The next important income: next season's first regional week, the Mondays to it, and the balance projected to its Monday at next season's net. */
  nextIncome: { week: number; mondays: number; balanceAtIt: number; weeklyNetNext: number };
  /** A sponsor deal is running and ends by the rollover (next season counts no base until a new one); false with no deal. */
  sponsorEnds: boolean;
  retirements: OutlookRetirement[];
}

export function seasonOutlookOf(save: CareerSave): SeasonOutlook {
  const s = save.clock.seasonIndex;
  const stays = save.squad.filter((p) => p.contractEndSeason > s && !p.finalSeasonAnnounced);
  const payrollNow = weeklyWageBill(save.squad.map((p) => p.salaryPerSplit), save.coach?.salaryPerSplit ?? null);
  const payrollNext = weeklyWageBill(stays.map((p) => p.salaryPerSplit), save.coach?.salaryPerSplit ?? null);
  const leaving = save.squad
    .filter((p) => p.contractEndSeason <= s && !p.finalSeasonAnnounced)
    .map((p) => p.name);
  const loan = save.finances.loan;
  const bank = save.finances.bankLoan ?? null;
  const emergency = loan?.remaining ?? 0;
  const weeksLeft = loan?.deadline ? weeksToDeadline(loan, { seasonIndex: s, week: weekOfDay(save.clock.day) }) : null;
  const statement = weeklyStatementOf(save);
  const terms = save.sponsor?.terms;
  // A deal that runs out by the rollover (no deal at all: nothing ends, and the statement carries no base).
  const sponsorEnds = Boolean(save.sponsor) && (terms ? terms.endsOn.seasonIndex <= s : false);
  // Next season's Monday net: this statement with next season's wage bill, and without the base when the deal ends.
  const weeklyNetNext =
    statement.net + (statement.payroll + statement.coach) - payrollNext - (sponsorEnds ? statement.sponsorBase : 0);
  const mondays = Math.max(0, CAREER_CALENDAR.weeksPerSeason - weekOfDay(save.clock.day)) + FIRST_REGIONAL_WEEK;
  const retirements: OutlookRetirement[] = [];
  for (const p of save.squad) {
    if (p.finalSeasonAnnounced) {
      retirements.push({ playerId: p.id, name: p.name, when: "now" });
      continue;
    }
    if (p.contractEndSeason <= s) continue; // leaving anyway
    const chance = retirementChanceFor(
      {
        age: ageOf(p.birthYear, s + 1),
        nextAge: ageOf(p.birthYear, s + 2),
        peakAge: peakAgeOf(p),
        overall: p.overall,
        starOverall: CAREER_AGE.retirementStarOverallSquad,
      },
      retirementTableOf(save.world),
    );
    if (chance <= 0) continue;
    retirements.push({
      playerId: p.id,
      name: p.name,
      when: chance >= CAREER_SEASON_OUTLOOK.likelyRetirementChance ? "likely" : "possible",
    });
  }
  return {
    payrollNow,
    payrollNext,
    leaving,
    debt: { emergency, bank: bank?.remaining ?? 0, total: emergency + (bank?.remaining ?? 0) },
    deadline: loan?.deadline && weeksLeft !== null ? { ...loan.deadline, weeksLeft } : null,
    bankInstalmentsLeft: bank ? bankInstalmentsLeft(bank) : 0,
    nextIncome: {
      week: FIRST_REGIONAL_WEEK,
      mondays,
      balanceAtIt: balanceAfterMondays(save.finances.balance, weeklyNetNext, mondays),
      weeklyNetNext,
    },
    sponsorEnds,
    retirements,
  };
}

// ---------------------------------------------------------------------------
// Event lifecycle
// ---------------------------------------------------------------------------

/**
 * The user team an event fields (startEvent's build: this event's ruled-out
 * player, the armed bootcamp edge). rc.29 (CAR-06): shared with the event
 * lobby, so the Community Cup field it lists is the one that plays.
 */
export function userTeamForEvent(
  save: CareerSave,
  def: CareerEventDef,
): ReturnType<typeof userTeamFor> {
  if (def.tier === "t3" && def.teamSize) {
    const fieldedIds = communityParticipantsFor(save, def);
    const members = fieldedIds.map(id => save.squad.find(p => p.id === id)!).map(p => ({ name: p.name, overall: p.overall, stats: communityStats(p), lineupId: `solo:${p.id}`, orgId: "user", region: p.region, country: p.country }));
    const team = communityTeamFor({ id: "user", name: save.identity.orgName, region: save.identity.region, isUser: true }, members, save.difficulty);
    return { team, fieldedIds, emptySeats: Math.max(0, def.teamSize - members.length), usedSubId: null };
  }
  const unavailable =
    save.pendingUnavailability?.eventId === def.id ? save.pendingUnavailability.playerId : null;
  const input = {
    identity: save.identity,
    squad: save.squad,
    starterIds: save.starterIds,
    coach: save.coach,
    gear: save.finances.gear,
    bootcampSharp: save.finances.bootcampSharp,
    seasonIndex: save.clock.seasonIndex,
    careerSeed: save.careerSeed,
    difficulty: save.difficulty,
    fx: save.world.fx,
    unavailablePlayerId: unavailable,
  };
  const built = userTeamFor(input);
  // rc9 LOCKER (R217): the fielded players' moods, a temporary bonus for this event (0 with the flag off).
  const moraleBonus = lockerMatchBonusFor(save, built.fieldedIds, built.team.rating.total); // rc4 F5: the rating it reads for the favourite
  const out = moraleBonus === 0 ? built : userTeamFor({ ...input, moraleBonus });
  // R451 (C1): a club season's opponents raise their game against a side far above them.
  const fp = seasonModelOf(save) === "club" ? CAREER_CLUB.favouritePressure[save.difficulty] : undefined;
  if (fp) out.team.favouritePressure = { ...fp };
  return out;
}

/** rc9 LOCKER (R217): the locker room's match bonus for a fielded trio (the save's first season damps the negative side). */
export function lockerMatchBonusFor(save: CareerSave, fieldedIds: readonly string[], userRating?: number): number {
  if (!FEATURES.lockerRoom || !save.lockerRoom) return 0;
  const ctx = {
    firstSeason: save.clock.seasonIndex === (save.startSeasonIndex ?? 0),
    dynasty: recentWorldsTitlesOf(save) > 0,
  };
  const bonus = lockerMatchBonusOf(save.lockerRoom, fieldedIds, ctx);
  // rc4 F5 (R418): the region's top-rated side gets no lift from its own good mood (it is the favourite of its events).
  if (bonus <= 0) return bonus;
  const rivals = Object.values(save.world.orgs).filter((o) => o.region === save.identity.region);
  if (!regionFavouriteOf(userRating ?? userSeedRatingFor(save), rivals)) return bonus;
  return lockerMatchBonusOf(save.lockerRoom, fieldedIds, { ...ctx, favourite: true });
}

/**
 * RTW-05 (rc.33): the squad player ruled out of `def` — only while a reserve
 * covers his seat (userTeamFor's rule: without one nobody is ruled out, and
 * he plays). The lobby and HQ read this, never the raw pending flag.
 */
export function ruledOutFor(save: CareerSave, def: Pick<CareerEventDef, "id">): SquadPlayer | null {
  const u = save.pendingUnavailability;
  if (!u || u.eventId !== def.id) return null;
  const player = save.squad.find((p) => p.id === u.playerId) ?? null;
  if (!player || !save.starterIds.includes(player.id)) return player;
  // rc.39 F6 (R103): under "short" he is out with or without a reserve (the lineup is then short).
  return reserveCovers(save, player.id) || CAREER_WORLD.unavailabilityWithoutReserve === "short" ? player : null;
}

/** A registered reserve who can take `playerId`'s seat (userTeamFor's rule). */
function reserveCovers(save: CareerSave, playerId: string): boolean {
  return save.squad.some((p) => p.role === "sub" && p.id !== playerId && !save.starterIds.includes(p.id));
}

/**
 * rc.39 F6 (R103): the starter ruled out of the committed event with no
 * reserve to take his seat — the lineup is short for that event. Null under
 * "immune", once a reserve signs, and for any event but the pending one (a
 * stale flag never holds the clock).
 */
export function uncoveredAbsenceOf(save: CareerSave): SquadPlayer | null {
  const u = save.pendingUnavailability;
  if (!u || CAREER_WORLD.unavailabilityWithoutReserve !== "short") return null;
  if (save.pendingEventDef?.id !== u.eventId && save.activeEvent?.def.id !== u.eventId) return null;
  const player = save.squad.find((p) => p.id === u.playerId) ?? null;
  if (!player || !save.starterIds.includes(player.id)) return null;
  return reserveCovers(save, player.id) ? null : player;
}

/**
 * RTW-05 (rc.33, Miguel 30/10: "no event with fewer than three players"):
 * the squad cannot field a full lineup. No event starts like this and no
 * stand-in exists any more — the user signs a third player first (a free
 * agent into the empty seat is signable at any time, `signingPlanFor`).
 */
export function squadIsShort(save: CareerSave): boolean {
  return rosterIsShort(save) || uncoveredAbsenceOf(save) !== null;
}

/** Fewer than three players under contract (the absence of a starter aside): no scrim either. */
export function rosterIsShort(save: CareerSave): boolean {
  return save.squad.length < LINEUP_SEATS;
}

/**
 * RTW-05 (rc.33): the user's committed event the clock is holding for — a
 * short squad never enters its matchday (Advance, the batched Advance and
 * the autoplay all stop on the eve), and on the matchday itself the event
 * cannot start. The hub shows it as a decision ("Sign a player"). Null when
 * nothing holds.
 */
export function squadHoldFor(save: CareerSave): CareerEventDef | null {
  if (save.phase !== "running" || save.activeEvent || !squadIsShort(save)) return null;
  const def = save.pendingEventDef;
  if (!def) return null;
  if (def.tier === "t3" && def.teamSize && save.squad.length >= def.teamSize) return null;
  return def.day === save.clock.day || def.day === save.clock.day + 1 ? def : null;
}

/**
 * rc.34 (Miguel's rc.33 playtest, 31/10: "with only two players you can't
 * even play the regionals — give me the option to skip each regional"): the
 * short squad's hold can be answered by sitting this regional out. Only a
 * regional week's event — the Sunday regional, or the Saturday qualifier
 * that leads to it — and only while the hold stands (a Community Cup keeps
 * its Pass; a Major / Worlds slot keeps the hold: sign first, R67).
 */
export function canSkipShortSquadEvent(save: CareerSave): boolean {
  const def = squadHoldFor(save);
  if (def === null) return false;
  // rc.39 F6 (R103): a starter ruled out with no reserve — the team does not enter, whatever the event.
  if (!rosterIsShort(save) && uncoveredAbsenceOf(save)) return true;
  return def.tier === "regional" || def.tier === "qualifier";
}

/**
 * The skip: the team does not enter — the week's commit is dropped, so the
 * event resolves on its own day without the user (fieldForEvent seats the
 * next team: no points, no prize, nothing played; skipped on that day
 * itself, it resolves at once — rc.34 review) — and the clock moves on;
 * training continues and the next regional asks again. A free agent can
 * still take the empty seat any day (R67).
 */
export function skipShortSquadEventFlow(input: CareerSave): FlowResult {
  if (!canSkipShortSquadEvent(input)) return { save: input, error: "none" };
  const save = clone(input);
  const def = save.pendingEventDef!;
  const regional = def.tier === "qualifier" ? regionalForQualifier(def) : def;
  save.pendingEventDef = null;
  if (save.pendingUnavailability?.eventId === def.id) save.pendingUnavailability = null;
  pushNews(save, {
    type: "org",
    priority: 2,
    titleKey: rosterIsShort(save) ? "regionalSkipped" : "eventMissedNoReserve",
    params: { org: save.identity.orgName, event: regional?.name ?? def.name, n: save.squad.length },
  });
  // rc.34 review: skipped ON its day, the event was already passed over by this
  // day's arrival as the user's own — it resolves for the AI now (its result,
  // champion and the region's points), as the arrival does on the eve's path.
  if (save.clock.day >= def.day) resolveAiEvent(save, def);
  // Club era rc.3: the week's next club event (a Cup tie, then a league round) is the user's next commit.
  if (def.club) commitNextClubEvent(save, def.day);
  return { save: capNews(save) };
}

/** rc.39 F6 (R106): the Worlds titles of the last CAREER_DYNASTY.windowSeasons finished seasons. */
function recentWorldsTitlesOf(save: CareerSave): number {
  const from = save.clock.seasonIndex - CAREER_DYNASTY.windowSeasons;
  return save.history.filter((h) => h.seasonIndex >= from && h.userWorldsPlacement === "champion").length;
}

export function eventFieldFor(save: CareerSave, def: CareerEventDef): ReturnType<typeof fieldForEvent> {
  return fieldForEvent(def, {
    world: save.world, competition: save.competition, userTeam: userTeamForEvent(save, def).team,
    userRegion: save.identity.region, careerSeed: save.careerSeed, difficulty: save.difficulty, userPrestige: repTierOf(save.reputation),
    userWorldsTitles: save.stats.titlesWorlds,
    userRecentWorldsTitles: recentWorldsTitlesOf(save),
  });
}

export function setCommunityParticipantsFlow(input: CareerSave, ids: string[]): FlowResult {
  const def = input.pendingEventDef ?? input.unofficialOffer;
  if (!def?.teamSize || def.tier !== "t3" || input.activeEvent || input.phase !== "running") return { save: input, error: "blocked" };
  if (ids.length !== def.teamSize || new Set(ids).size !== ids.length || ids.some(id => !input.squad.some(p => p.id === id))) return { save: input, error: "invalid" };
  const save = clone(input);
  if (input.pendingEventDef) save.pendingEventDef = { ...def, participantIds: [...ids] };
  else save.unofficialOffer = { ...def, participantIds: [...ids] };
  return { save };
}

/**
 * v2.0 (P1): why the user's event cannot start today — the ONE rule `startEvent`
 * and the event lobby share, so the lobby never offers a button the flow
 * refuses (the soft lock: a starter ruled out with no reserve left "Play it
 * out" and "Instant result" on screen, and both did nothing). Null = it starts.
 */
export type EventStartBlock =
  /** Not its matchday (the lobby is a read-only preview). */
  | "notToday"
  /** RTW-05 (rc.33): fewer players under contract than the event seats. */
  | "rosterShort"
  /** rc.39 F6 (R103): a starter ruled out and no reserve to take his seat. */
  | "absentNoReserve";

export function eventStartBlockOf(save: CareerSave, def: CareerEventDef): EventStartBlock | null {
  if (save.clock.day !== def.day) return "notToday";
  if (save.squad.length < (def.teamSize ?? LINEUP_SEATS)) return "rosterShort";
  if (!def.teamSize && uncoveredAbsenceOf(save)) return "absentNoReserve";
  return null;
}

export function startEvent(input: CareerSave, watch: boolean): CareerSave {
  const pending = input.pendingEventDef;
  // v2.0 (P1): every refusal hands the SAME save back (no clone, no write).
  if (!pending || input.activeEvent || eventStartBlockOf(input, pending)) return input;
  const save = clone(input);
  const def = save.pendingEventDef!;

  const { team, fieldedIds } = userTeamForEvent(save, def);
  const { field, fieldQuality } = fieldForEvent(def, {
    world: save.world,
    competition: save.competition,
    userTeam: team,
    userRegion: save.identity.region,
    careerSeed: save.careerSeed,
    difficulty: save.difficulty,
    userPrestige: repTierOf(save.reputation),
    userWorldsTitles: save.stats.titlesWorlds,
    userRecentWorldsTitles: recentWorldsTitlesOf(save),
  });
  const rng = createRng(deriveSeed(save.careerSeed, `evt:${def.id}`));
  const tournament = withEndlessDraw(initFieldTournament(field, def.format, rng, def.layout), def, save.careerSeed);
  save.activeEvent = {
    def,
    rngState: rng.state,
    tournament,
    fieldQuality,
    watched: watch,
    fieldedIds,
    // v2.1 Matchday slice 3: this event plays the matchday model to its end.
    ...(FEATURES.matchdayDecisions ? { matchday: 1 as const } : {}),
  };
  // Consumed the bootcamp edge (applies to this event's team build) — rc.33's
  // one-event rule only; rc.34's split-long camp (5-A) expires on its date.
  if (
    save.finances.bootcampSharp > 0 &&
    def.tier !== "t3" &&
    def.tier !== "t2" &&
    CAREER_GEAR.bootcampSpan === "event" &&
    !save.finances.bootcampUntil
  ) {
    save.finances.bootcampSharp = 0;
  }
  if (def.tier === "t3") save.t3EntriesThisSplit += 1;
  if (save.sponsor?.objectiveKind === "enterEvents" && !save.sponsor.terms) save.sponsor.progress += 1;
  save.unofficialOffer = null;
  return save;
}

export function declineUnofficial(input: CareerSave): CareerSave {
  const save = clone(input);
  if (!save.unofficialOffer && save.pendingEventDef?.tier !== "t3" && save.pendingEventDef?.tier !== "t2") {
    return save;
  }
  if (
    save.pendingEventDef &&
    (save.pendingEventDef.tier === "t3" || save.pendingEventDef.tier === "t2")
  ) {
    save.pendingEventDef = null;
  }
  const passed = input.unofficialOffer ?? input.pendingEventDef;
  if (passed) save.flags[`unofficialPassed:${passed.id}`] = true;
  save.unofficialOffer = null;
  // rc.34 review: no hidden "Training Week" day for the whole squad any more —
  // it ran outside the period plan (the summary showed gain it could not
  // explain); DEV-03's package already trains the freed days.
  return save;
}

// --- v2.0 (R40): the two-day Major / Worlds -----------------------------------

/**
 * True while the user's two-day event (Major/Worlds) sits between its
 * Saturday Swiss and its Sunday playoffs: the Swiss stage is complete, the
 * bracket is seeded, no playoff round has been played and the clock is still
 * before the playoffs day. Derived purely from persisted fields (activeEvent
 * + clock), so the pause survives a reload with no extra state. While paused,
 * stepEventRound / simEventToEnd refuse and advanceDayFlow may move the clock
 * to Sunday. A legacy event already INTO its playoffs on Saturday is not
 * paused (it simply finishes that day).
 */
export function isEventPaused(save: CareerSave): boolean {
  const ev = save.activeEvent;
  if (!ev || !isTwoDayEvent(ev.def)) return false;
  return save.clock.day < playoffsDayFor(ev.def) && atPlayoffsStart(ev.tournament);
}

/** Where the user's event stands today (the screens' single source). */
export type EventDayPhase =
  /** No user event today. */
  | "none"
  /** `pendingEventDef` opens today; `startEvent` (store `enterEvent`) not called yet. */
  | "lobby"
  /** `activeEvent` in its Swiss stage (Saturday for a Major/Worlds). */
  | "swiss"
  /** Two-day event, Saturday: Swiss complete, playoffs seeded — waits for Sunday (`isEventPaused`). */
  | "paused"
  /** `activeEvent` in its playoffs (Sunday for a Major/Worlds — "Championship Sunday"). */
  | "playoffs"
  /** Tournament finished; `finishEvent` (store `completeEvent`) pending — the digest. */
  | "finished";

export function eventDayPhaseOf(save: CareerSave): EventDayPhase {
  const ev = save.activeEvent;
  if (ev) {
    if (ev.tournament.stage === "finished") return "finished";
    if (isEventPaused(save)) return "paused";
    return ev.tournament.stage;
  }
  if (save.pendingEventDef && save.pendingEventDef.day === save.clock.day) return "lobby";
  return "none";
}

/**
 * rc.30 (SEAM-2): a Major/Worlds already PAST its Swiss on its Saturday — only
 * a save from before rc.28, whose flow had no pause (migrateSaveToV4 lets it
 * finish on Saturday). Its playoffs are today's: a plain playoffs day, never
 * "Championship Sunday", and nothing waits for tomorrow.
 */
export function isLegacySaturdayPlayoffs(save: CareerSave): boolean {
  const ev = save.activeEvent;
  return Boolean(
    ev && isTwoDayEvent(ev.def) && save.clock.day === ev.def.day &&
      ev.tournament.stage !== "swiss" && !isEventPaused(save) &&
      // v2.2 event formats: a 16-team double elimination plays its first rounds on Saturday.
      !inSaturdayBracket(ev.tournament),
  );
}

/**
 * True when the in-progress Major/Worlds is on its playoffs day (Sunday) —
 * "Championship Sunday", whether or not a playoff round has been played yet.
 */
export function isChampionshipSunday(save: CareerSave): boolean {
  const ev = save.activeEvent;
  return Boolean(
    ev && isTwoDayEvent(ev.def) && ev.tournament.stage !== "finished" &&
      save.clock.day >= playoffsDayFor(ev.def) && save.clock.day !== ev.def.day,
  );
}

/** v2.0 (R40): the save flag marking an event's Championship Sunday intro as seen. */
export function sundayIntroFlagFor(eventId: string): string {
  return `sundayIntro:${eventId}`;
}

/**
 * v2.0 (R40): Championship Sunday opens like a matchday — the CTA of its
 * title card. In ONE write: marks the intro seen (it plays at most once per
 * event), re-picks watch / instant for the playoffs (`watched` is a UI flag
 * and never feeds the sim, so the choice cannot change a result) and, for
 * instant, sims the playoffs to the finish (the digest follows). Only on
 * Championship Sunday before the first playoff round; the SAME save otherwise.
 */
export function startChampionshipSundayFlow(input: CareerSave, watch: boolean): CareerSave {
  const ev = input.activeEvent;
  if (!ev || !isChampionshipSunday(input) || !atPlayoffsStart(ev.tournament)) return input;
  const save = clone(input);
  save.activeEvent!.watched = watch;
  save.flags[sundayIntroFlagFor(ev.def.id)] = true;
  return watch ? save : simEventToEnd(save);
}

/**
 * A two-day event must not cross from its Swiss into its playoffs before the
 * playoffs day: true when `t` sits exactly on that boundary too early.
 */
function holdsForPlayoffsDay(save: CareerSave, t: TournamentState): boolean {
  const ev = save.activeEvent;
  if (!ev || !isTwoDayEvent(ev.def)) return false;
  return save.clock.day < playoffsDayFor(ev.def) && atPlayoffsStart(t);
}

/**
 * rc.36 (SUN-01, R88): one round of the user's event — on its Sunday, the
 * coach briefing's edge on the user's team for this round only (the base
 * team stays as it was frozen when the event started). Continuity has its
 * own steady edge; outside the briefed Sunday this is exactly `playNextRound`.
 */
function playEventRound(save: CareerSave, t: TournamentState, rng: ReturnType<typeof createRng>): TournamentState {
  const ev = save.activeEvent;
  const briefing = ev && save.coach ? sundayEdgeFor(save.weekend, ev.def, save.clock.day, t, save.finances.bootcampSharp) : 0;
  // rc.45 (R120): the analyst's edge in every playoff round (permanent staff, outside the temporary cap).
  const analyst = ev && t.stage === "playoffs" && staffOn(save.finances.gear, "analyst") ? CAREER_STAFF.roles.analyst.playoffRating : 0;
  if (ev?.matchday) {
    // v2.1 Matchday slice 3: the user's series on its own seed; the briefing inside the ±1.2 cap.
    const played = playNextRound(clubPrepRound(save, matchdayRoundTeams(t, briefing, analyst)), save.difficulty, rng, userSeriesResolver(save, t)); // club-prep
    return { ...played, teams: t.teams };
  }
  const edge = briefing + analyst;
  if (edge === 0) return playNextRound(t, save.difficulty, rng);
  return { ...playNextRound(withUserEdge(t, edge), save.difficulty, rng), teams: t.teams };
}

// --- v2.1 Matchday slice 3: the user's series, step by step -------------------

/** The round's view of the teams on a matchday event: the analyst on the rating, the briefing as `briefingEdge`. */
function matchdayRoundTeams(t: TournamentState, briefing: number, analyst: number): TournamentState {
  const withAnalyst = withUserEdge(t, analyst);
  const user = withAnalyst.teams.user;
  if (!user || briefing === 0) return withAnalyst;
  return { ...withAnalyst, teams: { ...withAnalyst.teams, user: { ...user, briefingEdge: briefing } } };
}

/** The same edges playEventRound gives the round about to be played (so a paused series plays the same teams). */
function roundTeamsFor(save: CareerSave, t: TournamentState): TournamentState {
  const ev = save.activeEvent;
  const briefing = ev && save.coach ? sundayEdgeFor(save.weekend, ev.def, save.clock.day, t, save.finances.bootcampSharp) : 0;
  const analyst = ev && t.stage === "playoffs" && staffOn(save.finances.gear, "analyst") ? CAREER_STAFF.roles.analyst.playoffRating : 0;
  return clubPrepRound(save, matchdayRoundTeams(t, briefing, analyst)); // club-prep
}

function userControlOf(save: CareerSave, userSide: "a" | "b"): SeriesControl {
  return { userSide, userQuality: save.coach ? coachQualityOf(save.coach.overall) : null, adapt: coachAdaptsOf(save) };
}

/** What the coach would play against this opponent (the paused series before game 1): the plan the screen offers beside the club's own. */
export function coachSeriesPlanOf(save: CareerSave): SeriesPlan | null {
  const us = pendingUserSeriesOf(save);
  const teams = userSeriesTeamsOf(save);
  if (!us || !teams || us.state.games.length > 0) return null;
  const [me, opp] = us.userSide === "a" ? [teams.teamA, teams.teamB] : [teams.teamB, teams.teamA];
  return coachPlanFor(me, opp, save.coach ? coachQualityOf(save.coach.overall) : null, us.seed, "user");
}

function userSeriesSeedFor(save: CareerSave, roundKey: string, teamAId: string, teamBId: string): number {
  return seriesSeed(save.careerSeed, `evt:${save.activeEvent!.def.id}`, roundKey, teamAId, teamBId);
}

/**
 * The resolver a matchday round hands the engine: the paused series once it
 * is over (custom), otherwise the whole series by the coach on its own seed
 * (quick, and custom series that do not stop).
 */
function userSeriesResolver(save: CareerSave, t: TournamentState): UserSeriesResolver {
  const roundKey = t.stage === "swiss" ? `sw:${t.swiss.rounds.length}` : `po:${t.playoffs?.rounds.length ?? 0}`;
  return (teamA, teamB, options) => {
    const us = save.activeEvent?.userSeries;
    if (us && us.roundKey === roundKey && isSeriesOver(us.state)) {
      const a = us.userSide === "a" && us.userTeam ? us.userTeam : teamA;
      const b = us.userSide === "b" && us.userTeam ? us.userTeam : teamB;
      return finishSeries(us.state, a, b);
    }
    const userSide = teamA.isUser ? "a" : "b";
    return autoUserSeries(teamA, teamB, options, userSeriesSeedFor(save, roundKey, teamA.id, teamB.id), userControlOf(save, userSide));
  };
}

/** The career's matchday mode (absent = quick, every existing career). */
export function matchdayModeOf(save: CareerSave): MatchdayMode {
  return save.prefs.matchdayMode ?? "quick";
}

/** Custom mode stops before the user's next series here (quick never stops). */
function userSeriesStopsAt(save: CareerSave, t: TournamentState): boolean {
  const ev = save.activeEvent;
  // Slice 5: an instant result (not watched) is the coach's all the way, in either mode.
  if (!ev?.matchday || !ev.watched || matchdayModeOf(save) !== "custom" || !userHasPendingSeries(t)) return false;
  const stopAt = save.prefs.matchdayStopAt ?? CAREER_MATCHDAY.customStopDefault;
  return stopAt === "every" || t.stage === "playoffs" || isTwoDayEvent(ev.def);
}

/**
 * Before the next round: "open" = custom mode stops here and the user's
 * series is not opened yet; "wait" = it is open and not over (the round
 * waits for the user); "play" = play the round (a finished paused series is
 * read back by the resolver).
 */
function userSeriesGate(save: CareerSave, t: TournamentState): "open" | "wait" | "play" {
  if (!userSeriesStopsAt(save, t)) return "play";
  const us = save.activeEvent?.userSeries;
  const pairing = upcomingUserPairing(t, save.difficulty);
  if (!pairing) return "play"; // a playoff round without the user (his bracket waits): nothing to open, play it
  if (!us || us.roundKey !== pairing.roundKey) return "open";
  return isSeriesOver(us.state) ? "play" : "wait";
}

/** Opens the user's series of the next round on `save` (mutates the clone) on the club's game plan, the coach's kickoff and mark pre-filled. */
function openUserSeriesOn(save: CareerSave, t: TournamentState): void {
  const ev = save.activeEvent!;
  const pairing = upcomingUserPairing(t, save.difficulty);
  if (!pairing) return;
  const teams = roundTeamsFor(save, t).teams;
  const teamA = teams[pairing.teamAId];
  const teamB = teams[pairing.teamBId];
  const userSide = teamA.isUser ? "a" : "b";
  const seed = userSeriesSeedFor(save, pairing.roundKey, teamA.id, teamB.id);
  const opened = openUserSeries(teamA, teamB, pairing.options, seed, { ...userControlOf(save, userSide), adapt: false });
  ev.userSeries = { roundKey: pairing.roundKey, seed, rngState: opened.rngState, userSide, state: opened.state };
}

/**
 * Plays rounds from `t` until `stop(t)`; a custom stop opens the user's
 * series and holds there. Returns the tournament reached.
 */
function playRoundsOn(
  save: CareerSave,
  t: TournamentState,
  rng: ReturnType<typeof createRng>,
  first: boolean,
  stop: (t: TournamentState) => boolean,
  guardMax: number,
): TournamentState {
  const ev = save.activeEvent!;
  let guard = 0;
  let mustPlay = first;
  while (t.stage !== "finished" && guard < guardMax && (mustPlay || !stop(t))) {
    if (ev.matchday) {
      const gate = userSeriesGate(save, t);
      if (gate === "open") {
        openUserSeriesOn(save, t);
        break;
      }
      if (gate === "wait") break;
    }
    t = playEventRound(save, t, rng);
    if (ev.userSeries) ev.userSeries = null;
    mustPlay = false;
    guard += 1;
  }
  return t;
}

export function stepEventRound(input: CareerSave): CareerSave {
  // R40: the Saturday pause — nothing to play until Sunday (same object back,
  // so a watch-mode clock calling this cannot spin store writes).
  if (isEventPaused(input)) return input;
  // Slice 3: a paused user series holds the round (same object back).
  if (input.activeEvent?.matchday && input.activeEvent.tournament.stage !== "finished" &&
      userSeriesGate(input, input.activeEvent.tournament) === "wait") return input;
  const save = clone(input);
  const ev = save.activeEvent;
  if (!ev || ev.tournament.stage === "finished") return save;
  const rng = createRng(ev.rngState);
  if (!ev.matchday) {
    let t: TournamentState = playEventRound(save, ev.tournament, rng);
    let guard = 0;
    while (
      t.stage !== "finished" &&
      !userHasPendingSeries(t) &&
      !holdsForPlayoffsDay(save, t) &&
      guard < 16
    ) {
      t = playEventRound(save, t, rng);
      guard += 1;
    }
    ev.tournament = t;
    ev.rngState = rng.state;
    return save;
  }
  ev.tournament = playRoundsOn(save, ev.tournament, rng, true, (t) => userHasPendingSeries(t) || holdsForPlayoffsDay(save, t), 17);
  ev.rngState = rng.state;
  return save;
}

/**
 * Instant sim. R40: on a two-day event's Saturday it sims to the END OF THE
 * SWISS only (the event then pauses); on Sunday — or for any one-day event —
 * it runs to the finish. Same rng order as stepping round by round, so a
 * paused-and-resumed event ends exactly where an uninterrupted one would.
 */
export function simEventToEnd(input: CareerSave): CareerSave {
  if (isEventPaused(input)) return input;
  if (input.activeEvent?.matchday && input.activeEvent.tournament.stage !== "finished" &&
      userSeriesGate(input, input.activeEvent.tournament) === "wait") return input;
  const save = clone(input);
  const ev = save.activeEvent;
  if (!ev || ev.tournament.stage === "finished") return save;
  const rng = createRng(ev.rngState);
  if (ev.matchday) {
    // Slice 3: custom mode still stops at the user's series (quick never does).
    ev.tournament = playRoundsOn(save, ev.tournament, rng, false, (t) => holdsForPlayoffsDay(save, t), 20);
    ev.rngState = rng.state;
    return save;
  }
  let t = ev.tournament;
  let guard = 0;
  while (t.stage !== "finished" && !holdsForPlayoffsDay(save, t) && guard < 20) {
    t = playEventRound(save, t, rng);
    guard += 1;
  }
  ev.tournament = t;
  ev.rngState = rng.state;
  return save;
}

/**
 * v2.3.13 (R452): the way out of an event being played: the coach takes it from here. A series in
 * progress keeps its games and is played out, then the day runs to its stop (a Saturday's Swiss end)
 * or to the event's end, as an instant event's does. Sunday asks watch / instant again.
 */
export function simRestOfEventFlow(input: CareerSave): CareerSave {
  const ev = input.activeEvent;
  if (!ev || ev.tournament.stage === "finished" || isEventPaused(input)) return input;
  const save = clone(delegateUserSeriesFlow(input));
  save.activeEvent!.watched = false;
  return simEventToEnd(save);
}

/** v2.1 Matchday slice 3: the user's series paused between games, or null. */
export function pendingUserSeriesOf(save: CareerSave): UserSeriesSave | null {
  const ev = save.activeEvent;
  return ev?.matchday && ev.userSeries ? ev.userSeries : null;
}

/** The two sides of the paused series, in its order (the reserve in after a sub). */
export function userSeriesTeamsOf(save: CareerSave): { teamA: TournamentTeam; teamB: TournamentTeam } | null {
  const us = pendingUserSeriesOf(save);
  const ev = save.activeEvent;
  if (!us || !ev) return null;
  const teams = roundTeamsFor(save, ev.tournament).teams;
  const teamA = us.userSide === "a" && us.userTeam ? us.userTeam : teams[us.state.teamAId];
  const teamB = us.userSide === "b" && us.userTeam ? us.userTeam : teams[us.state.teamBId];
  return teamA && teamB ? { teamA, teamB } : null;
}

/** Applies `fn` to the paused series (a clone); the SAME save back when there is none or nothing changed. */
function withUserSeries(
  input: CareerSave,
  fn: (us: UserSeriesSave, teams: { teamA: TournamentTeam; teamB: TournamentTeam }, save: CareerSave) => UserSeriesSave | null,
): CareerSave {
  const us = pendingUserSeriesOf(input);
  const teams = userSeriesTeamsOf(input);
  if (!us || !teams) return input;
  const save = clone(input);
  const next = fn(save.activeEvent!.userSeries!, teams, save);
  if (!next || next === us) return input;
  save.activeEvent!.userSeries = next;
  return save;
}

/** The career setting: quick (the coach decides, no stops) or custom (plan and breaks). */
export function setMatchdayModeFlow(input: CareerSave, mode: MatchdayMode, stopAt?: MatchdayStopAt): CareerSave {
  if (matchdayModeOf(input) === mode && (stopAt === undefined || input.prefs.matchdayStopAt === stopAt)) return input;
  // Slice 5: back to quick with a series paused — the coach plays it out (the games already played stand).
  const pending = mode === "quick" ? pendingUserSeriesOf(input) : null;
  const save = clone(pending && !isSeriesOver(pending.state) ? delegateUserSeriesFlow(input) : input);
  save.prefs.matchdayMode = mode;
  if (stopAt) save.prefs.matchdayStopAt = stopAt;
  return save;
}

/** The pre-series plan (before game 1 only). */
export function setUserSeriesPlanFlow(input: CareerSave, plan: SeriesPlan): CareerSave {
  return withUserSeries(input, (us) => {
    const state = setSeriesPlan(us.state, us.userSide, plan);
    return state === us.state ? null : { ...us, state };
  });
}

/** Plays the next game of the paused series (the AI's break follows it). */
export function playUserSeriesGameFlow(input: CareerSave): CareerSave {
  return withUserSeries(input, (us, { teamA, teamB }) => {
    if (isSeriesOver(us.state)) return null;
    const played = playUserGame(us.state, us.rngState, teamA, teamB, us.userSide);
    return { ...us, state: played.state, rngState: played.rngState };
  });
}

/** The break's timeout (one per series). */
export function userSeriesTimeoutFlow(input: CareerSave): CareerSave {
  return withUserSeries(input, (us) => {
    const state = callTimeout(us.state, us.userSide);
    return state === us.state ? null : { ...us, state };
  });
}

/** The break's adjustment: another style or other plays (null = the club's own), or another kickoff. */
export function userSeriesAdjustFlow(input: CareerSave, change: SeriesAdjust): CareerSave {
  return withUserSeries(input, (us) => {
    if (us.state.games.length === 0) return null;
    const state = adjustSeriesPlan(us.state, us.userSide, change);
    return state === us.state ? null : { ...us, state };
  });
}

/**
 * The break's sub (one per series): `inId`, a squad player not on the court,
 * takes `outId`'s seat for the rest of the series. The team is rebuilt (fit,
 * chemistry and traits on the court change) and kept with the series.
 */
export function userSeriesSubFlow(input: CareerSave, outId: string, inId: string): CareerSave {
  return withUserSeries(input, (us, _teams, save) => {
    const ev = save.activeEvent!;
    if (us.sub || us.state.games.length === 0 || isSeriesOver(us.state) || ev.def.teamSize) return null;
    const onCourt = ev.fieldedIds ?? save.starterIds;
    if (!onCourt.includes(outId) || onCourt.includes(inId) || !save.squad.some((p) => p.id === inId)) return null;
    if (onCourt.length < LINEUP_SEATS) return null;
    const [s0, s1, s2] = onCourt.map((id) => (id === outId ? inId : id));
    const starterIds: [string, string, string] = [s0, s1, s2];
    const { team } = userTeamFor({
      identity: save.identity,
      squad: save.squad,
      starterIds,
      coach: save.coach,
      gear: save.finances.gear,
      bootcampSharp: save.finances.bootcampSharp,
      seasonIndex: save.clock.seasonIndex,
      careerSeed: save.careerSeed,
      difficulty: save.difficulty,
      fx: save.world.fx,
      unavailablePlayerId: null,
      moraleBonus: lockerMatchBonusFor(save, starterIds), // rc9 LOCKER (R217): the new trio's moods
    });
    const roundUser = roundTeamsFor(save, ev.tournament).teams.user;
    const edged: TournamentTeam = {
      ...team,
      rating: { ...team.rating, total: team.rating.total + (roundUser.rating.total - ev.tournament.teams.user.rating.total) },
      ...(roundUser.briefingEdge ? { briefingEdge: roundUser.briefingEdge } : {}),
      ...(ev.tournament.teams.user.lanEvent ? { lanEvent: true as const } : {}),
      ...(roundUser.lanEvent ? { lanEvent: true as const } : {}), // club-prep
      ...(roundUser.prep ? { prep: roundUser.prep } : {}), // club-prep
      ...(roundUser.favouritePressure ? { favouritePressure: roundUser.favouritePressure } : {}), // R451 (C1)
    };
    return { ...us, userTeam: edged, sub: { outId, inId } };
  });
}

// rc9 MATCHDAY ---------------------------------------------------------------

/**
 * R240: the next game of the paused series with the coach making the user's
 * break calls first (as quick mode does); the user's own timeout, called just
 * before, stands. The live view plays each game this returns.
 */
export function playUserSeriesNextFlow(input: CareerSave): CareerSave {
  return withUserSeries(input, (us, { teamA, teamB }, save) => {
    if (isSeriesOver(us.state)) return null;
    const played = playUserNext(us.state, us.rngState, teamA, teamB, userControlOf(save, us.userSide));
    return { ...us, state: played.state, rngState: played.rngState };
  });
}

/** R245: the one matchday setting. "result" = instant results, "watch" = the coach plans, "manage" = your plan before every series. */
export type MatchdayLevel = "result" | "watch" | "manage";

export function matchdayLevelOf(save: CareerSave): MatchdayLevel {
  if (matchdayModeOf(save) === "custom") return "manage";
  return save.prefs.playbackDefault === "instant" ? "result" : "watch";
}

export function setMatchdayLevelFlow(input: CareerSave, level: MatchdayLevel): CareerSave {
  if (matchdayLevelOf(input) === level) return input;
  const save = setMatchdayModeFlow(input, level === "manage" ? "custom" : "quick", level === "manage" ? "every" : undefined);
  const out = save === input ? clone(input) : save;
  out.prefs.playbackDefault = level === "result" ? "instant" : "full";
  return out;
}

// --- v2.2.16 the match viewer -------------------------------------------------------

/**
 * How the user's series are watched (FEATURES.matchViewer, with matchdayDecisions): "off" (absent, and
 * every existing career) plays as before; "highlights" and "full" open the series room with the viewer.
 */
export function matchViewOf(save: CareerSave): MatchView {
  if (!FEATURES.matchViewer || !FEATURES.matchdayDecisions) return "off";
  return save.prefs.matchView ?? "off";
}

/**
 * The prefs one match view sets. "off": the coach makes every call (quick). The viewer's two: the series
 * room before every series (custom, every series) and the live view as the lobby's main button.
 */
export function matchViewPrefs(view: MatchView): Partial<CareerPrefs> {
  if (view === "off") return { matchView: "off", matchdayMode: "quick" };
  return { matchView: view, matchdayMode: "custom", matchdayStopAt: "every", playbackDefault: "full" };
}

export function setMatchViewFlow(input: CareerSave, view: MatchView): CareerSave {
  if (matchViewOf(input) === view && (input.prefs.matchView ?? "off") === view) return input;
  const save = clone(input);
  save.prefs = { ...save.prefs, ...matchViewPrefs(view) };
  return save;
}

// --- end rc9 MATCHDAY ---------------------------------------------------------

/** "Leave it to the coach" from here: he makes every remaining call and plays the series out. */
export function delegateUserSeriesFlow(input: CareerSave): CareerSave {
  return withUserSeries(input, (us, { teamA, teamB }, save) => {
    if (isSeriesOver(us.state)) return null;
    const done = playOutWithCoach(us.state, us.rngState, teamA, teamB, userControlOf(save, us.userSide));
    return { ...us, state: done.state, rngState: done.rngState };
  });
}

// rc4 F2: the managed day always moves forward -------------------------------

/**
 * rc4 F2 (R375): Continue at the end of a managed series, in ONE write. The
 * round the series belongs to is played (its result read back), then every
 * round after it up to the user's next managed series, which is opened (its
 * plan, the coach's call pre-filled), or up to the day's stop (a two-day
 * event's Saturday end) or the event's end (the user is out, or it is over).
 * So the series room's next moment is always ahead of the last one: the next
 * plan, or the day's result; never a game or a series already shown. The
 * rounds are the ones `stepEventRound` would play one at a time, in the same
 * order on the same cursors, so the event's results do not move. The SAME save
 * when there is no finished series to continue from.
 */
export function continueUserSeriesFlow(input: CareerSave): CareerSave {
  const us = pendingUserSeriesOf(input);
  if (!us || !isSeriesOver(us.state) || isEventPaused(input)) return input;
  const save = clone(input);
  const ev = save.activeEvent!;
  const rng = createRng(ev.rngState);
  // A user series the room will not hold (Watch or Result now, or a legacy "playoffs only" Swiss)
  // stops the run there, as `stepEventRound` does: the playback shows it the classic way.
  const stop = (t: TournamentState) => holdsForPlayoffsDay(save, t) || (userHasPendingSeries(t) && !userSeriesStopsAt(save, t));
  ev.tournament = playRoundsOn(save, ev.tournament, rng, true, stop, 32);
  ev.rngState = rng.state;
  return save;
}

/**
 * rc4 F2 (R376): the user's next managed series is due right now (the event
 * screen opens its plan at once, without the playback clock, reduced motion
 * included): a Manage event, watched, its next round holds the user's series
 * and that series is not opened yet.
 */
export function userSeriesDueOf(save: CareerSave): boolean {
  const ev = save.activeEvent;
  if (!ev?.matchday || ev.tournament.stage === "finished" || isEventPaused(save)) return false;
  return userSeriesGate(save, ev.tournament) === "open";
}

// --- end rc4 F2 ---------------------------------------------------------------

export function finishEvent(input: CareerSave): CareerSave {
  const save = clone(input);
  const ev = save.activeEvent;
  if (!ev || ev.tournament.stage !== "finished") return save;
  const def = ev.def;
  // v2.1.0-dev.4 (analytics, Etapa 1): the user's series ride on career_event_completed.
  noteFinishedTournament(save, def.id, ev.tournament);

  const result = compileEventResult(def, ev.tournament, {
    difficulty: save.difficulty,
    fieldQuality: ev.fieldQuality,
    nameOf: (id) => nameOfRef(save, id),
    pays: (n) => prizeOf(save, n),
  });
  ingestResult(save, result);
  ingestClubEvent(save, def, result, ev.tournament);

  const placement = result.userPlacement ?? placementOf(ev.tournament, "user");
  const userRow = result.rows.find((r) => r.ref === "user");

  // Prize (+ the players' share of a podium — rc.33 ECO-10: each contract's
  // own share for the players who played; + Backer garnish).
  if (userRow && userRow.prize > 0) {
    const { fin, garnished } = applyPrize(save.finances, userRow.prize, {
      seasonIndex: save.clock.seasonIndex,
      week: weekOfDay(save.clock.day),
      day: save.clock.day,
      refName: def.name,
      difficulty: save.difficulty,
      playerShare: eventPlayerShareFor(save, ev, placement, userRow.prize),
    });
    save.finances = fin;
    save.stats.totalPrize += userRow.prize;
    // rc.34: a prize's share that clears the emergency loan lifts its deadline — say so.
    if (garnished > 0 && !save.finances.loan) announceDebtCleared(save);
  }

  // Reputation. Club era: a league matchday moves none — the table's end does (clubMonday).
  // rc.3: a Cup tie none (the title does), a Series stop its own capped one (clubUserEventDone).
  if (!isClubRoundId(def.id) && !isClubSeriesId(def.id)) applyEventRep(save, def, placement, ev.tournament);
  clubUserEventDone(save, def, placement);

  // Sponsor objective progress (a deal from before rc.34); rc.34: the deal's goals.
  checkSponsorGoals(save);
  if (save.sponsor && !save.sponsor.terms) {
    const s = save.sponsor;
    const top8 = placement !== "swiss_exit";
    if (s.objectiveKind === "regionalTop8" && def.tier === "regional" && top8) s.hitThisSplit = true;
    if (
      s.objectiveKind === "majorTop4" &&
      def.tier === "major" &&
      ["champion", "runner_up", "third", "fourth", "top4"].includes(placement)
    ) {
      s.hitThisSplit = true;
    }
  }

  // Roster stability (fielded new faces). R40 review: the players who
  // actually played — the team froze at startEvent (a two-day event pauses
  // overnight; the lineup is locked meanwhile, older saves read it now).
  const fielded = ev.fieldedIds ?? fieldedIdsFor(save);
  // rc.51 (Day One): an official three-player event fielded someone outside the
  // season's registered starters (a stand-in counts): the run is over for the season.
  if (!def.teamSize && save.dayOne && save.dayOne.seasonIndex === save.clock.seasonIndex && !sameStarters(fielded, save.dayOne.starterIds)) {
    save.dayOne.broken = true;
  }
  const stab = stabilityAssess({
    fieldedIds: fielded,
    squadAtSplitStart: save.competition.squadAtSplitStart,
    newFacesSoFar: save.competition.newFacesThisSplit,
    exemptIds: def.teamSize ? fielded : save.pendingUnavailability ? [save.pendingUnavailability.playerId] : [],
    isPreseason: splitOfWeek(weekOfDay(save.clock.day), seasonModelOf(save)) === null,
    seasonPointsUser: save.competition.seasonPoints[save.identity.region]?.user ?? 0,
    tierApplied: save.competition.stabilityTierApplied,
  });
  save.competition.newFacesThisSplit = Array.from(
    new Set([...save.competition.newFacesThisSplit, ...stab.newFaces]),
  );
  if (stab.tier > save.competition.stabilityTierApplied && stab.pointsLost > 0) {
    save.competition.stabilityTierApplied = stab.tier;
    const region = save.identity.region;
    const cur = save.competition.seasonPoints[region]?.user ?? 0;
    save.competition.seasonPoints[region].user = Math.max(0, cur - stab.pointsLost);
    pushNews(save, {
      type: "org",
      priority: 2,
      titleKey: "stability",
      params: { points: stab.pointsLost },
    });
  }

  // Match XP (field-quality scaled, ALL events). DEV-01 (model 2): per series
  // the fielded players actually played; a reserve who did not play earns none.
  const gearBonus = gearTrainingBonus(save.finances.gear);
  const seriesPlayed = userSeriesPlayed(ev.tournament);
  for (const p of save.squad) {
    const wasFielded = fielded.includes(p.id);
    const isSub = !wasFielded && p.role === "sub";
    if (wasFielded || isSub) {
      const before = p.overall;
      const next = applyMatchXp(p, {
        seasonIndex: save.clock.seasonIndex,
        fieldQuality: ev.fieldQuality,
        isSub,
        coachOverall: save.coach?.overall ?? null,
        gearBonus,
        seriesPlayed,
        benchXpShare: staffOn(save.finances.gear, "assistant") ? CAREER_STAFF.roles.assistant.benchXpShare : undefined,
        ...growthCtxOf(save),
      });
      Object.assign(p, next);
      // rc.34 (DEV-03 T7): the period's summary counts the series he played.
      if (wasFielded) noteSeriesXp(save, p.id, seriesPlayed, p.overall - before);
    }
  }

  // rc.39 F6 (R102): official series played together are time together too.
  if (CAREER_CHEMISTRY.officialSeriesCredit > 0 && !def.teamSize && def.tier !== "t3" && def.tier !== "t2") {
    const credit = seriesPlayed * CAREER_CHEMISTRY.officialSeriesCredit;
    for (const p of save.squad) {
      if (fielded.includes(p.id)) p.splitsTogether = Math.round((p.splitsTogether + credit) * 1e4) / 1e4;
    }
  }

  // Lifetime stats from the user's series.
  accumulateStats(save, ev.tournament);
  accumulateBoxStats(save, ev.tournament);
  clubPrepEventDone(save, ev.tournament); // club-prep
  recordFeedSeries(save, ev.tournament, def); // v2.3 FEED
  if (placement === "champion" && !isClubSeriesId(def.id)) {
    if (def.tier === "t3") save.stats.titlesT3 += 1;
    if (def.tier === "t2") save.stats.titlesT2 += 1;
    if (def.tier === "regional") save.stats.titlesRegional += 1;
    if (def.tier === "major") save.stats.titlesMajor += 1;
    if (def.tier === "worlds") save.stats.titlesWorlds += 1;
    // rc.37 (F1): the renewal title raise's per-season count.
    noteUserTitle(save, def.tier);
    // rc.4 (Underdog): how far below the rest of the field the user's team was.
    if (def.tier === "regional" || def.tier === "major" || def.tier === "worlds") {
      const gap = underdogGapOf(ev.tournament);
      const flags = save.flags as Record<string, unknown>;
      const prev = typeof flags[ACH_FLAGS.underdogGap] === "number" ? (flags[ACH_FLAGS.underdogGap] as number) : 0;
      if (gap > prev) flags[ACH_FLAGS.underdogGap] = gap;
    }
  }
  if (def.tier === "major") save.stats.majorsQualified += 1;

  // Club era (stage B): a league matchday is one series, won or lost — never a placement.
  // rc.3 (front C): the user's own tie — a round holds every tie of the round, so its first other row is not the opponent.
  const userTie = def.club?.round ? ev.tournament.playoffs?.rounds[0]?.series.find((s) => s.teamAId === "user" || s.teamBId === "user") : undefined;
  const matchdayOppId = userTie ? (userTie.teamAId === "user" ? userTie.teamBId : userTie.teamAId) : undefined;
  const matchdayOpp = matchdayOppId ? { name: ev.tournament.teams[matchdayOppId]?.name ?? nameOfRef(save, matchdayOppId) } : undefined;
  pushNews(save, {
    type: "result",
    priority: 2,
    titleKey: def.club?.round ? (placement === "swiss_exit" ? "clubMatchdayLost" : "clubMatchdayWon") : "resultUser",
    // R40: `tier` lets the feed read a qualifier's "top8" as "Qualified".
    params: {
      event: def.name,
      placement,
      tier: def.tier,
      org: save.identity.orgName,
      ...(def.club ? { eventId: def.id } : {}),
      ...(matchdayOpp ? { opp: matchdayOpp.name } : {}),
    },
  });

  save.activeEvent = null;
  save.pendingEventDef = null;
  save.pendingUnavailability = null;

  // v2.0 (R30 → R40): through Saturday's qualifier → Sunday's regional is on
  // (the player advances one day to its lobby); out → it plays without them.
  // Club era (B1.5): through an Open's Swiss group is a qualifier advanced (its finals are a separate event).
  if (def.club && def.tier === "qualifier" && placement !== "swiss_exit") save.flags[ACH_FLAGS.qualifierAdvanced] = true;
  if (def.tier === "qualifier") {
    const regional = regionalForQualifier(def);
    const advanced = placement !== "swiss_exit";
    if (regional && advanced) {
      save.flags[ACH_FLAGS.qualifierAdvanced] = true;
      save.pendingEventDef = regional;
      // rc.36 (SUN-01, R88): through on Saturday → HQ holds Saturday evening
      // until Sunday is started (a pre-R40 midweek qualifier has days to go).
      if (CAREER_SUNDAY.saturdayStop && regional.day === save.clock.day + 1) {
        save.weekend = { eventId: regional.id, briefing: null };
      }
      rollUnavailability(save, regional);
      pushNews(save, { type: "milestone", priority: 2, titleKey: "qualifiedRegional", params: { event: regional.name } });
      pushMail(save, {
        kind: "club",
        titleKey: "qualifiedRegional",
        bodyKey: "qualifiedRegional",
        params: { event: regional.name },
        fromKey: "league",
        linkTo: "/career/event",
      });
    } else if (regional) {
      pushNews(save, { type: "milestone", priority: 2, titleKey: "missedRegional", params: { event: regional.name } });
      pushMail(save, {
        kind: "club",
        titleKey: "missedRegional",
        bodyKey: "missedRegional",
        params: { event: regional.name },
        fromKey: "league",
        linkTo: "/career/standings",
      });
    }
  }

  // Club era rc.3: the week's next club event (a Wednesday tie, then Saturday's round) is the next commit.
  if (def.club) commitNextClubEvent(save, def.day);

  // Worlds resolves the season (and possibly the career).
  if (def.tier === "worlds") {
    if (placement === "champion") {
      // v2.0 (R32): the roster context the career achievements read.
      const fieldedOvr = fielded
        .map((id) => save.squad.find((p) => p.id === id)?.overall ?? 0)
        .filter((o) => o > 0);
      (save.flags as Record<string, unknown>)[ACH_FLAGS.worldsMaxStarterOvr] =
        fieldedOvr.length ? Math.round(Math.max(...fieldedOvr)) : 0;
      const founding = save.foundingSquadIds;
      // rc.30 (review): every player who took the stage counts, not only the squad at the end.
      if (founding && save.squad.every((p) => founding.includes(p.id)) && fielded.every((id) => founding.includes(id))) {
        save.flags[ACH_FLAGS.worldsHomegrown] = true;
      }
      // rc.51 (cosmetics): Day One and Regional Dynasty are decided at the Worlds win.
      const season = save.clock.seasonIndex;
      if (save.dayOne && save.dayOne.seasonIndex === season && !save.dayOne.broken) save.flags[ACH_FLAGS.dayOne] = true;
      if (def.club) {
        // Club era (stage B, B1.5, R298): the club season's three titles — London, the league and the Club Finale.
        if (clubTrebleOf(save)) save.flags[ACH_FLAGS.regionalDynasty] = true;
      } else {
        const regionals = seasonSchedule().filter((w) => w.kind === "regional").length;
        const regionalsWon = save.eventResults.filter(
          (r) => r.tier === "regional" && r.seasonIndex === season && r.championRef === "user",
        ).length;
        if (regionals > 0 && regionalsWon >= regionals) save.flags[ACH_FLAGS.regionalDynasty] = true;
      }
      save.end = {
        ...save.end,
        ended: true,
        reason: "worlds_won",
        endedSeasonIndex: save.clock.seasonIndex,
        legacyGrade: "legend",
      };
      save.reputation = 100;
    }
    enterSeasonReview(save, result);
  }
  return capNews(save);
}

/** Field average player overall minus the user team's (positive = underdog), one decimal. */
function underdogGapOf(t: TournamentState): number {
  const teams = Object.values(t.teams);
  const user = teams.find((tm) => tm.isUser);
  const others = teams.filter((tm) => !tm.isUser);
  if (!user || others.length === 0) return 0;
  const avg = others.reduce((n, tm) => n + tm.rating.avgPlayerOverall, 0) / others.length;
  return Math.round((avg - user.rating.avgPlayerOverall) * 10) / 10;
}

/**
 * rc.33 (ECO-10): the players' share of this event's prize — each player who
 * played keeps his contract's share of a podium prize
 * (`contract.prizeShareOfPodium`; a deal signed before rc.33 reads the rc.32
 * rule). finishEvent books it and the event digest shows it, from this one
 * function.
 */
export function eventPlayerShareFor(
  save: CareerSave,
  ev: NonNullable<CareerSave["activeEvent"]>,
  placement: Placement,
  prize: number,
): number {
  const fielded = ev.fieldedIds ?? fieldedIdsFor(save);
  const contracts = fielded
    .map((id) => save.squad.find((p) => p.id === id))
    .filter((p): p is SquadPlayer => p !== undefined);
  return prizeShareOfPodium(contracts, ev.def.tier, placement, prize);
}

/** The lineup as it stands now — the fallback for events started before `fieldedIds` existed. */
function fieldedIdsFor(save: CareerSave): string[] {
  const unavailable = save.pendingUnavailability?.playerId;
  const ids = save.starterIds.filter((id) => id !== unavailable);
  if (ids.length < 3) {
    const sub = save.squad.find((p) => p.role === "sub");
    if (sub) ids.push(sub.id);
  }
  return ids;
}

function applyEventRep(save: CareerSave, def: CareerEventDef, placement: Placement, t: TournamentState): void {
  // The rule lives in the engine (eventRepKindFor — the digest previews the
  // same one). t3 rep (win, final or an underdog's semi) shares one per-split
  // cap counter; the regional's Swiss-exit floor keeps a losing season 1 climbing.
  const split = splitOfWeek(weekOfDay(save.clock.day), seasonModelOf(save));
  const key = t3RepKeyFor(save.clock.seasonIndex, split);
  const used = Number(save.flags[key] as unknown as number) || 0;
  const t3CapReached = used >= CAREER_UNOFFICIAL.t3RepCapPerSplit;
  // rc.33 (RTW-02): the newcomer's path — what no placement pays, against the seed.
  const deepKey = deepRunKeyFor(save.clock.seasonIndex, split);
  const deepRunsThisSplit = Number(save.flags[deepKey] as unknown as number) || 0;
  const kind =
    eventRepKindFor(def.tier, placement, { t3CapReached }) ??
    newcomerRepKindOf(def.tier, placement, t, { rep: save.reputation, t3CapReached, deepRunsThisSplit });
  if (!kind) return;
  gainRep(save, kind);
  if (def.tier === "t3") (save.flags as Record<string, unknown>)[key] = used + 1;
  if (kind === "qualifierDeepRun") (save.flags as Record<string, unknown>)[deepKey] = deepRunsThisSplit + 1;
}

/**
 * v2.1 Matchday slice 4: the user's series of the event as box scores, folded
 * into the roster's season stats. Same round keys as the Match Center, so the
 * stored numbers are the ones the player saw. Presentation only: reads results.
 */
function accumulateBoxStats(save: CareerSave, t: TournamentState): void {
  if (!FEATURES.matchdayBoxScore) return;
  const rounds = [
    ...t.swiss.rounds.map((r, i) => ({ key: `sw:${i}`, series: r.series })),
    ...(t.playoffs?.rounds ?? []).map((r, i) => ({ key: `po:${i}`, series: r.series })),
  ];
  const names = t.teams.user?.playerNames ?? [];
  const keys = names.map((n) => save.squad.find((p) => p.name === n)?.id ?? n);
  let stats = save.boxStats;
  for (const round of rounds) {
    for (const s of round.series) {
      const side = s.teamAId === "user" ? "a" : s.teamBId === "user" ? "b" : null;
      if (!side) continue;
      const box = buildSeriesBoxScore(s, round.key, { a: t.teams[s.teamAId], b: t.teams[s.teamBId] });
      stats = foldSeasonStats(stats, save.clock.seasonIndex, box, side, keys);
    }
  }
  if (stats) save.boxStats = stats;
}

function accumulateStats(save: CareerSave, t: TournamentState): void {
  const allSeries = [
    ...t.swiss.rounds.flatMap((r) => r.series),
    ...(t.playoffs?.rounds.flatMap((r) => r.series) ?? []),
  ];
  for (const s of allSeries) {
    const isUser = s.teamAId === "user" || s.teamBId === "user";
    if (!isUser) continue;
    const won = s.winnerTeamId === "user";
    if (won) save.stats.seriesWins += 1;
    else save.stats.seriesLosses += 1;
    for (const g of s.games) {
      const userWonGame = g.winnerTeamId === "user";
      if (userWonGame) save.stats.gameWins += 1;
      else save.stats.gameLosses += 1;
      save.stats.goalsFor += userWonGame ? g.score[0] : g.score[1];
      save.stats.goalsAgainst += userWonGame ? g.score[1] : g.score[0];
    }
  }
}

// ---------------------------------------------------------------------------
// Season review + rollover + endgame
// ---------------------------------------------------------------------------

export function enterSeasonReview(save: CareerSave, worldsResult: CompactEventResult | null): void {
  const region = save.identity.region;
  const table = save.competition.seasonPoints[region] ?? {};
  // Club era: the Club Points leaderboard pays first; the review reads the league table (§4).
  settleClubLeaderboard(save);
  const clubRank = clubSeasonRankOf(save);
  // R49: the Worlds table's own order (rankByPoints — local sides included).
  const rows = clubRank
    ? clubRank.table
    : rankByPoints(table, region, save.careerSeed).map((ref) => ({
        ref,
        name: nameOfRef(save, ref),
        points: table[ref],
      }));
  const rank = clubRank ? clubRank.rank : Math.max(1, rows.findIndex((r) => r.ref === "user") + 1 || rows.length + 1);
  const seasonEvents = save.eventResults.filter((r) => r.seasonIndex === save.clock.seasonIndex);
  const majorsQualified = seasonEvents.filter(
    (r) => r.tier === "major" && r.rows.some((row) => row.ref === "user"),
  ).length;
  const worlds = worldsResult ?? seasonEvents.find((r) => r.tier === "worlds") ?? null;
  const userWorlds = worlds?.rows.find((r) => r.ref === "user")?.placement ?? null;

  const grade = seasonGradeFor({
    regionRank: rank,
    majorsQualified,
    worldsPlacement: userWorlds,
    seasonIndex: careerSeasonOf(save), // the debut grace is the career's first season
    rep: save.reputation,
  });

  // Season-goal settlement (rep risk telegraphed on the goals card).
  if (save.seasonGoals && save.seasonGoals.targetMet === null) {
    // rc.35 (front S): a modelled goal is met if reached in any split; older saves settle on the grade.
    // rc.36 (UX-02): a planned goal (the season's own) wins, and its stretch settles too.
    const model = save.seasonGoals.model;
    const plan = save.seasonGoals.plan?.seasonIndex === save.clock.seasonIndex ? save.seasonGoals.plan : null;
    const met = plan
      ? seasonGoalMetAtReview(plan.target, save)
      : model
        ? seasonGoalMetOf(model.target, save.clock.seasonIndex, save.eventResults)
        : grade === "S" || grade === "A" || grade === "B";
    save.seasonGoals.targetMet = met;
    if (plan) save.seasonGoals.stretchMet = seasonGoalMetAtReview(plan.stretch, save);
    else if (model) save.seasonGoals.stretchMet = seasonGoalMetOf(model.stretch, save.clock.seasonIndex, save.eventResults);
    const repBefore = save.reputation;
    save.reputation = seasonGoalReputationAfter(repBefore, met, save.seasonGoals.stretchMet === true);
    announceUnlockCrossings(save, repBefore);
    // rc.39 F6 (R104): the season's Worlds champion never loses reputation to the goal he missed.
    const champion = CAREER_REP.proportional.championKeepsGoalRep && userWorlds === "champion";
    if (!met && save.seasonGoals.repRisk > 0 && !champion) {
      loseRep(save, save.seasonGoals.repRisk, "repDown");
    }
  }

  const record: SeasonRecord = {
    seasonIndex: save.clock.seasonIndex,
    seasonId: seasonIdFor(save.clock.seasonIndex),
    label: seasonLabelFor(save.clock.seasonIndex),
    worldsChampionRef: worlds?.championRef ?? null,
    worldsChampionName: worlds ? nameOfRef(save, worlds.championRef) : null,
    userWorldsPlacement: userWorlds,
    userSeasonPoints: table.user ?? 0,
    userRegionRank: rank,
    regionTable: rows.slice(0, 8),
    earnings: save.stats.totalPrize,
    balanceEnd: save.finances.balance,
    repEnd: save.reputation,
    grade,
    majorsQualified,
    // R40: a qualifier never crowns anyone (legacy pre-R40 qualifier rows included).
    titles: seasonEvents.filter((r) => hasChampion(r) && r.rows.find((x) => x.ref === "user")?.placement === "champion")
      .length,
  };
  save.history.push(record);
  save.phase = "seasonReview";
  boardOnSeasonReview(save); // v2.2 board front (store/boardFlow)

  // Timeline complete (2026 done without the title) → Final Whistle. Club era (R275):
  // the story ends with 2027's Club Finale instead; the seasons after it are endless.
  if (
    !save.end.ended &&
    (FEATURES.clubEra
      ? // R275 is the founded club's story; a takeover never had a timeline end (it starts in the
        // infinite era), so a career that began at or after the story's last season keeps going.
        save.clock.seasonIndex === CAREER_ERA.storyEndSeasonIndex &&
        startSeasonOf(save) < CAREER_ERA.storyEndSeasonIndex
      : save.clock.seasonIndex >= CAREER_SEASONS.length - 1 && !isInfinite(save))
  ) {
    save.end = {
      ...save.end,
      ended: true,
      reason: "timeline_complete",
      endedSeasonIndex: save.clock.seasonIndex,
      legacyGrade: legacyGradeFor(save.stats),
    };
  }
}

export function endCareer(save: CareerSave, reason: "insolvency" | "retired"): void {
  save.end = {
    ...save.end,
    ended: true,
    // ECO-02 (R46): an insolvency always records itself. A career that played
    // on past a Worlds title or the timeline (continuable endings) and then
    // broke the floor again used to keep "worlds_won" / "timeline_complete",
    // so the season screen offered "Defend the title" / "Endless era" and the
    // broke org rolled into a new season. Retiring keeps the earned ending.
    reason: reason === "insolvency" ? "insolvency" : (save.end.reason ?? reason),
    endedSeasonIndex: save.clock.seasonIndex,
    legacyGrade: save.end.legacyGrade ?? legacyGradeFor(save.stats),
  };
  save.phase = "ended";
}

/**
 * The season screen's "Endless era" (store `continueInfinite`): past the
 * timeline or a Worlds title, into the procedural seasons. ECO-02 (R46): an
 * ended career (insolvency, retired) never continues.
 */
export function continueInfiniteFlow(input: CareerSave): CareerSave {
  if (input.phase === "ended") return input;
  // rc.34 (UX-06b): the rollover never passes a needed decision (the contract review, a bid on its last day).
  if (rolloverHoldOf(input)) return input;
  const save = clone(input);
  save.end.infinite = true;
  save.end.creditsShown = true;
  return rolloverToNextSeason(save);
}

/**
 * v2.1 Mundo vivo M1 (R139, engine/career/worldLife): at the rollover into an
 * infinite season — the Local stacks of the season's Major / Worlds are
 * signed, a stuck small org gives way to a new one, the AI coaches age and
 * retire, strong orgs scout a reserve (and a better one starts), and the
 * user's coach ages, announces his last season or retires.
 */
function worldLifeRollover(save: CareerSave, nextSeason: number, retiredNow: string[]): void {
  const lastSeason = nextSeason - 1;
  const userIds = save.squad.map((p) => p.id);
  const stacks = stackCandidatesFrom(save.eventResults, lastSeason, (ref) => {
    const region = localRegionOf(ref);
    if (!region) return null;
    const anchor = localAnchorFor(region, { world: save.world, competition: save.competition });
    return {
      region,
      name: localTeamName(ref, save.careerSeed, save.world.nameBankVersion),
      rating: localTeamTarget(ref, anchor, save.careerSeed),
      playerNames: localPlayerNames(ref, save.careerSeed, save.world.nameBankVersion),
    };
  });
  const life = orgLifecycle(save.world, { careerSeed: save.careerSeed, seasonIndex: nextSeason, stacks, retiredNow, userSquadIds: userIds });
  save.world = life.world;
  for (const t of life.report.turnovers) {
    const mine = t.region === save.identity.region;
    pushNews(save, { type: "milestone", priority: mine ? 2 : 1, titleKey: "orgNewcomer", params: { org: t.enteredName, old: t.leftName, region: t.region } });
  }
  for (const st of life.report.stacks) {
    const mine = st.region === save.identity.region;
    pushNews(save, { type: "milestone", priority: mine ? 2 : 1, titleKey: "stackSigned", params: { stack: st.stackName, org: st.orgName, region: st.region } });
  }
  const scout = scoutingPass(save.world, { careerSeed: save.careerSeed, seasonIndex: nextSeason, userSquadIds: userIds });
  save.world = promoteReserves(scout.world, { careerSeed: save.careerSeed, seasonIndex: nextSeason }).world;
  for (const sg of scout.signings.filter((x) => x.region === save.identity.region).slice(0, 2)) {
    pushNews(save, { type: "milestone", priority: 1, titleKey: "prospectScouted", params: { org: sg.orgName, player: sg.playerName } });
  }
  // v2.1 M2.1 (R142): the world grows — a region short of its S6 elite promotes young AI prodigies.
  const eliteBonus = endlessEliteBonus(save, nextSeason); // v2.2 ENDLESS: a long dynasty's stronger generation
  const elite = eliteRenewalPass(save.world, { careerSeed: save.careerSeed, seasonIndex: nextSeason, userSquadIds: userIds, potentialBonus: eliteBonus });
  endlessGenerationNews(save, elite.lifted, eliteBonus);
  save.world = elite.world;
  for (const p of elite.lifted.filter((x) => x.region === save.identity.region).slice(0, 2)) {
    pushNews(save, { type: "milestone", priority: 1, titleKey: "prodigyRises", params: { player: p.playerName, region: p.region } });
  }
  userCoachLife(save, nextSeason);
}

// rc9 ENDGAME (R230): coaches age and retire from the first rollover of a save (FEATURES.worldLife).
/** Before the infinite seasons: only the coaches' life cycle (the AI orgs' and the user's). */
function coachLifeRollover(save: CareerSave, nextSeason: number, retiredNow: string[]): void {
  save.world = coachLifecycle(save.world, { careerSeed: save.careerSeed, seasonIndex: nextSeason, retiredNow }).world;
  userCoachLife(save, nextSeason);
}

/** The user's coach ages; an announced one leaves now, a new announcement gives a season's notice (mail). */
function userCoachLife(save: CareerSave, nextSeason: number): void {
  if (save.coach) {
    const c = userCoachRollover(save.coach, nextSeason, save.careerSeed);
    const name = save.coach.name;
    if (c.retired) {
      save.retiredCoachIds = [...(save.retiredCoachIds ?? []), save.coach.id];
      save.coach = null;
      pushMail(save, { kind: "club", titleKey: "coachRetired", bodyKey: "coachRetired", params: { coach: name }, fromKey: "staff", linkTo: "/career/market#coaches" });
    } else {
      save.coach = c.coach;
      if (c.announced) {
        pushMail(save, { kind: "club", titleKey: "coachRetireAnnounce", bodyKey: "coachRetireAnnounce", params: { coach: name }, fromKey: "staff", linkTo: "/career/market#coaches" });
      }
    }
  }
}

export function rolloverToNextSeason(input: CareerSave): CareerSave {
  // ECO-02 (R46): an ended career (insolvency, retired) is final — no rollover.
  if (input.phase === "ended") return input;
  const save = clone(input);
  const nextSeason = save.clock.seasonIndex + 1;
  const rng = createRng(deriveSeed(save.careerSeed, streams.rollover(nextSeason)));
  // rc.34 (DEV-03 T6/T4): the season's last period is filed at the rollover,
  // before the squad ages; the coach in post grows with his season.
  trainingSeasonEnd(save);
  // v2.0 (C1): then his deal — it renews at his new wage, or ends, when its last season is over.
  settleCoachContract(save, nextSeason);

  // 1. World: aging, retirement, rookie intake (procedural era included).
  const pass = agePassAndIntake(
    save.world,
    nextSeason,
    save.careerSeed,
    save.squad.map((p) => p.id),
    nextSeason >= CAREER_SEASONS.length,
    save.squad.map((p) => p.name),
  );
  save.world = pass.world;
  // v2.0 (R31): real orgs whose first lineup is this season enter the world.
  const intake = realOrgIntake(save.world, nextSeason);
  save.world = intake.world;
  for (const org of intake.entered.slice(0, 4)) {
    pushNews(save, {
      type: "milestone",
      priority: org.region === save.identity.region ? 2 : 1,
      titleKey: "orgEnters",
      params: { org: org.name, region: org.region },
    });
  }
  // v2.0 (C1): an org whose lineup this season is in another region moves there (with its squad, or as a new project).
  const relocation = orgRelocations(save.world, nextSeason);
  save.world = relocation.world;
  for (const m of relocation.moved) {
    const mine = m.from === save.identity.region || m.to === save.identity.region;
    pushNews(save, {
      type: "milestone",
      priority: mine || m.withRoster ? 3 : 1,
      titleKey: "orgRelocates",
      params: { org: m.name, from: m.from, to: m.to, withRoster: m.withRoster ? 1 : 0 },
      // A bombshell when the squad travels with the org, or when it touches the user's own region.
      ...(mine || m.withRoster ? { headline: true as const } : {}),
    });
  }
  // rc.33 (RTW-03): an org whose history is over gave its seat to an entrant.
  for (const org of intake.left.filter((o) => o.region === save.identity.region).slice(0, 4)) {
    pushNews(save, { type: "milestone", priority: 1, titleKey: "orgLeaves", params: { org: org.name, region: org.region } });
  }
  for (const r of pass.retired.slice(0, 3)) {
    pushNews(save, { type: "milestone", priority: 1, titleKey: "retired", params: { player: r.name } });
  }
  // v2.1 M1 (R139): the world renews itself (infinite seasons, FEATURES.worldLife).
  if (worldLifeOn(nextSeason)) worldLifeRollover(save, nextSeason, pass.retired.map((r) => r.id));
  else if (coachLifeOn(nextSeason)) coachLifeRollover(save, nextSeason, pass.retired.map((r) => r.id)); // rc9 ENDGAME
  if (pass.rookies.length > 0) {
    const headline = pass.rookies[0];
    pushNews(save, {
      type: "milestone",
      priority: 1,
      titleKey: "rookieClass",
      params: { region: headline.region, name: headline.name },
    });
    // R133: the regional partner desk files its own region's class when the headline is another's.
    pushDeskStory(save, rocketStreetRookieClass({ userRegion: save.identity.region, rookies: pass.rookies }));
  }

  // 2. User squad: aging, decline, retirement announcements, contract expiry.
  const keep: SquadPlayer[] = [];
  for (const p of save.squad) {
    const res = squadRollover(p, nextSeason, rng, growthCtxOf(save));
    if (res.retiresNow) {
      // DEV-02 (R48): he leaves the world for good (a retired id never
      // resolves again — the anchor pass used to re-sign a real one to his
      // real org), and the news says which way he went: a real ex-pro may move
      // into coaching (then he is on the coach market), else he leaves.
      const coach = becomesCoachOnRetirement(p.id, save.careerSeed);
      if (!save.world.retiredIds.includes(p.id)) save.world.retiredIds.push(p.id);
      delete save.world.overallDelta[p.id];
      save.world.version += 1;
      const key = coach ? "retiredToCoach" : "retiredLeaves";
      pushNews(save, { type: "milestone", priority: 2, titleKey: key, params: { player: p.name } });
      pushMail(save, {
        kind: "club",
        titleKey: key,
        bodyKey: key,
        params: { player: p.name },
        fromKey: "staff",
        linkTo: coach ? "/career/market#coaches" : "/career/squad",
      });
      continue;
    }
    if (res.announcedRetirement) {
      pushNews(save, {
        type: "org",
        priority: 2,
        titleKey: "retirementAnnounce",
        params: { player: p.name },
      });
    }
    if (res.declined > 0.5) {
      pushNews(save, {
        type: "training",
        priority: 1,
        titleKey: "decline",
        params: { player: p.name, n: Math.round(res.player.overall) },
      });
    }
    if (p.contractEndSeason < nextSeason) {
      pushNews(save, { type: "org", priority: 2, titleKey: "playerLeft", params: { player: p.name } });
      keepInWorld(save, res.player, nextSeason); // rc4 F4 (R404): the world has turned already; his card is the new season's
      save.world.freeAgentIds.push(p.id);
      continue;
    }
    const next = res.player;
    next.gainedThisSeason = 0;
    next.gainedThisSplit = 0;
    keep.push(next);
  }
  save.squad = keep;
  // Repair starters if someone left.
  const ids = save.squad.map((p) => p.id);
  const starters = save.starterIds.filter((id) => ids.includes(id));
  for (const p of save.squad) {
    if (starters.length >= 3) break;
    if (!starters.includes(p.id)) starters.push(p.id);
  }
  save.starterIds = [starters[0] ?? "", starters[1] ?? "", starters[2] ?? ""] as [
    string,
    string,
    string,
  ];
  const moved = boardSeatAtRollover(save, nextSeason); // v2.2 board front: an accepted job offer moves the manager

  // 3. Sponsors (only once the org has earned standing — no day-1
  //    sponsorship). rc.34 (ECO-04): a deal signed since rc.34 runs on to its
  //    own end (a split boundary); a deal from before rc.34 ends here, as it
  //    always did, and its renewal is an rc.34 decision (one tier lower after
  //    three misses — the patience meter). Without a deal, an org with
  //    standing gets a fresh decision in the new season's money. rc.34
  //    review: a decision still pending (the Worlds window's — the season
  //    review only lets it through on a direct call) is offered again in the
  //    new season's money with its demotion, even below the standing gate;
  //    one declined at the window passes its demotion on through
  //    `sponsorDemotedSlot` (offerSponsorDecision). Offered below, once the
  //    new season's world and clock are set.
  let sponsorDecision: { demote: boolean } | null = null;
  if (!save.sponsor?.terms) {
    const legacy = save.sponsor;
    const patienceMissed = (legacy?.missedCount ?? 0) >= CAREER_SPONSOR.patienceMisses;
    const pending = save.sponsorOffers ?? [];
    if (legacy || pending.length > 0 || save.reputation >= CAREER_SPONSOR.firstOfferRepGate) {
      sponsorDecision = { demote: (legacy !== null && patienceMissed) || pending.some((o) => o.terms?.demoted) };
    }
    save.sponsor = null;
    save.sponsorOffers = null;
  }

  // 4. Fresh competition + goals + clock; stars refresh.
  const localOrigin = save.competition.localOrigin ?? (save.competition.localAnchor
    ? { ...save.competition.localAnchor, seasonIndex: input.clock.seasonIndex } : null);
  // Club era: the last club season's summary rides over (R272 partners, promotion, London seeds).
  const lastClub = save.competition.club;
  save.competition = emptyCompetition();
  if (localOrigin) save.competition.localOrigin = localOrigin;
  if (lastClub) {
    const summary = summarizeClubSeason(lastClub);
    // v2.3.0: after a job change the club left behind keeps its seat, and the new org's record is his.
    save.competition.clubPrev = moved ? swapClubRefs(summary, moved.leftRef, moved.takenRef) : summary;
  }
  // R274: a save that has no club era yet enters it at this rollover (never mid-season).
  if (FEATURES.clubEra && save.clubEraFrom === undefined && nextSeason >= CAREER_CLUB.fromSeasonIndex) {
    save.clubEraFrom = nextSeason;
  }
  // rc.3 (SPEC-PYRAMID §1, D7): the pyramid starts at a season turn into a club season (an rc.2 save: its next one).
  if (FEATURES.clubEra && save.clubPyramidFrom === undefined && seasonModelFor(save.clubEraFrom, nextSeason) === "club") {
    save.clubPyramidFrom = nextSeason;
  }
  // rc.36 (UX-02): last season's target is read before the new goals replace it.
  const lastGoalMet = save.seasonGoals?.targetMet ?? null;
  save.seasonGoals = seasonGoalsFor({ rep: save.reputation, seasonIndex: nextSeason });
  // rc.37 (F1): the title counts outlive the results (the renewal title raise's window).
  rollTitleCounts(save, nextSeason);
  carrySponsorResults(save);
  save.eventResults = [];
  // v0.3 season-scoped bookkeeping resets.
  save.scheduledScrims = [];
  save.negotiationTries = {};
  save.bidsThisWindow = 0;
  save.lastBidDay = -99;
  save.clock = { seasonIndex: nextSeason, day: 1 };
  save.phase = "running";
  // rc.39 F6 (R103): the season the no-reserve rule starts, a squad without a reserve is told once.
  if (
    CAREER_WORLD.unavailabilityWithoutReserve === "short" &&
    careerSeasonOf(save, nextSeason) === CAREER_WORLD.unavailabilityNoReserveGraceSeasons &&
    careerSeasonOf(save, nextSeason) > 0 &&
    !save.squad.some((p) => !save.starterIds.includes(p.id))
  ) {
    pushMail(save, { kind: "club", titleKey: "noReserve", bodyKey: "noReserve", params: {}, fromKey: "staff", linkTo: "/career/squad" });
  }
  save.finances.freeBootcampsUsedThisSeason = 0;
  // rc.34 review: a camp bought in W31–32 is last season's — the new season's first split may run one.
  save.finances.bootcampUsedThisSplit = false;
  endlessRollover(save, nextSeason); // v2.2 ENDLESS: rival projects, the season's hosts
  sagaRollover(save, nextSeason);
  save.world = computeStars(save.world, {
    seasonIndex: nextSeason,
    careerSeed: save.careerSeed,
    difficulty: save.difficulty,
  });
  sagaSeasonSet(save);
  // v2.1 M1 (R139): the local scene's ceiling for the season, from the refreshed ratings.
  if (worldLifeOn(nextSeason)) save.competition.localCap = localCapsFor(save.world);
  // rc.36 (UX-02): the season's goal, once the new season's world and clock are set.
  attachSeasonGoal(save, nextSeason, lastGoalMet);
  boardOnSeasonStart(save); // v2.2 board front (store/boardFlow)
  if (sponsorDecision) offerSponsorDecision(save, sponsorDecision.demote);
  // v2.0 (C1): a running deal's free bootcamp covers the new season's first split.
  startSponsorBootcamp(save);

  return processDayArrival(save);
}

/** v2.2 (R150): moved to the engine for the Pro; unchanged. */
export function emptyCompetition(): CareerSave["competition"] {
  return emptyCompetitionState();
}

// ---------------------------------------------------------------------------
// Career creation
// ---------------------------------------------------------------------------

export interface CreateCareerInput {
  identity: CareerIdentity;
  difficulty: CareerDifficulty;
  /**
   * @deprecated rc.32 (BAL-02): the wizard no longer asks — the difficulty
   * preset sets the prefs (CAREER_DIFFICULTY.prefs). Kept for older callers
   * (tests, tools): when given, rc.31's style → prefs mapping applies.
   */
  style?: ManagementStyle;
  /** rc.32 (BAL-02): explicit starting prefs over the preset's (the arc bot keeps rc.31's "balanced"). */
  prefs?: Partial<CareerPrefs>;
  rosterKey: "prospects" | "journeymen" | "balanced";
  /** rc.34 (DEV-03): an explicit training mode over the preset's (tools, the arc bot). */
  trainingMode?: TrainingMode;
  /** v2.2 board front (FEATURES.realOrgStart): take over this world org instead of founding a club. */
  realOrgRef?: string;
  /** v2.2: the hidden host of a Pro career (the board front is inert on it). */
  proHost?: boolean;
  /**
   * v2.2 ORGMODE-2027 (front ERA): the era the career starts at (absent = 0).
   * Honoured for a takeover (`realOrgRef`, FEATURES.realOrgStart); a founded
   * club starts at 0 in this stage (its founding money is season-0 money).
   */
  startSeasonIndex?: number;
  /** The world, the returning champion and the story it is asked to be (FEATURES.careerSagas). */
  saga?: SagaDraft;
  /** A retired player's hand-over (engine/player/chair): his world and season instead of a dataset era. */
  heir?: CareerHeir;
}

/** rc.32 (BAL-02): a new career's prefs — the preset's, or rc.31's style mapping, then any explicit ones. */
function prefsFor(input: CreateCareerInput): CareerPrefs {
  const base = input.style ? stylePrefsFor(input.style) : presetPrefs(input.difficulty);
  return { ...base, ...(input.prefs ?? {}) };
}

/** rc.31's Management Style → prefs (an existing save keeps whatever it got). */
function stylePrefsFor(style: ManagementStyle): CareerPrefs {
  if (style === "handsOn") {
    return {
      managementStyle: style,
      autoTrain: false,
      autoEnterUnofficials: false,
      playbackDefault: "full",
      newsDigest: false,
    };
  }
  return {
    managementStyle: style,
    autoTrain: true,
    autoEnterUnofficials: true,
    playbackDefault: style === "delegate" ? "instant" : "full",
    newsDigest: true,
  };
}

/** The scouting report level a founder joins with (squadFromOffer; the wizard's band reads it too). */
const FOUNDER_SCOUT_LEVEL = 1 as const;

/** The last season a founding deal covers (squadFromOffer; the founders' share repair reads it). */
const FOUNDING_DEAL_END_SEASON = 1;

/**
 * The founding ask (the market ask at the starting reputation, 2 seasons) —
 * rc.35 (front N): a founding deal pays CAREER_SALARY.foundingWageMult of it,
 * and the starting budget reads the full ask (`full`).
 * rc.36 (POL-04): the deal also fits the start budget — his offer's founding
 * bill is at most the budget ÷ CAREER_SALARY.foundingFitWeeks
 * (`foundingWagesFor`), so the veterans sign for less instead of the budget
 * growing with their bill (BAL-05 reversed).
 */
export function foundingWageOf(
  view: StarterOffer["players"][number],
  difficulty: CareerDifficulty,
  careerSeed: number,
  full = false,
): number {
  const ask = foundingAskOf(view, difficulty, careerSeed);
  if (full) return ask;
  const offer = starterRosterOffers(view.region, careerSeed).find((o) => o.players.some((p) => p.id === view.id));
  const players = offer?.players ?? [view];
  const wages = foundingWagesFor(players.map((p) => foundingAskOf(p, difficulty, careerSeed)), difficulty);
  return wages[players.findIndex((p) => p.id === view.id)];
}

/** The founding ask: the market ask at the starting reputation, 2 seasons. */
function foundingAskOf(view: StarterOffer["players"][number], difficulty: CareerDifficulty, careerSeed: number): number {
  // rc.37 (F1): the founding deal is the project contract — rc.36's factors exactly
  // (`founding`), never the market's talent valuation; his renewals price the market.
  return computeSalaryAsk({
    ...askInputOf(view, { careerSeed, seasonIndex: 0, rep: CAREER_REP.start, lengthSeasons: 2, difficulty }),
    founding: true,
  });
}

function squadFromOffer(
  offer: StarterOffer,
  input: CreateCareerInput,
  careerSeed: number,
  start = 0,
): SquadPlayer[] {
  return offer.players.map((view) => ({
    id: view.id,
    kind: view.kind,
    name: view.name,
    country: view.country,
    region: view.region,
    birthYear: seasonYear(start) - view.age,
    archetype: view.archetype,
    overall: view.overall,
    attrOffsets: view.attrOffsets,
    potential: view.potential,
    peakAge: view.peakAge,
    declineRate: view.declineRate,
    role: "starter" as const,
    salaryPerSplit: foundingWageOf(view, input.difficulty, careerSeed),
    // rc.34 (front I; Miguel 31/10): a founding deal carries no prize share
    // (rc.33: the share each founder asked). Explicitly 0 — an absent field
    // reads the pre-rc.33 team share. A founder who grows past
    // CAREER_PRIZE_SHARE.shareThresholdOverall asks one at his renewal.
    prizeSharePct: 0,
    contractEndSeason: start + FOUNDING_DEAL_END_SEASON,
    trainingFocus: "auto" as const,
    trainingIntensity: "normal" as const,
    scoutLevel: FOUNDER_SCOUT_LEVEL,
    splitsTogether: 0,
    joinedSeason: start,
    gainedThisSplit: 0,
    gainedThisSeason: 0,
  }));
}

export function starterOffersForRegion(region: Region, careerSeed: number): StarterOffer[] {
  return starterRosterOffers(region, careerSeed);
}

/**
 * DEV-04 (rc.33 review): the potential band the wizard shows for a founder —
 * exactly the band HQ shows once the career exists (`squadPotentialBand`):
 * the report level founders get (FOUNDER_SCOUT_LEVEL), the new career's
 * development model, his age arc on day 1 of season 0, no rc.32 reports
 * (a new career reads band model 2). The wizard's own ±5 band around the
 * truth was 10 wide and centred on it.
 */
export function founderPotentialBandFor(
  view: Pick<CareerPlayerView, "id" | "potential" | "overall" | "peakAge" | "age">,
  careerSeed: number,
): PotentialBand {
  return squadPotentialBand(
    { ...view, birthYear: seasonYear(0) - view.age, scoutLevel: FOUNDER_SCOUT_LEVEL },
    // rc.37 (F1): a new career reads band model 3 (CURRENT_BAND_MODEL), the uniform band.
    { careerSeed, seasonIndex: 0, day: 1, model: CAREER_DEV.growthModel, rc32Reports: false, uniform: true },
  );
}

export function createCareerSave(input: CreateCareerInput, careerSeed: number): CareerSave {
  // v2.2 ORGMODE-2027 (front ERA): a takeover may start at a later era; everything else starts at 0.
  const takeover = Boolean(input.realOrgRef && FEATURES.realOrgStart && !input.proHost);
  const heir = input.heir;
  const start = heir ? heir.seasonIndex : takeover ? clampStartEra(input.startSeasonIndex) : 0;
  let world = heir ? structuredClone(heir.world) : takeover ? buildWorldAtTakeover(careerSeed, start) : buildWorldAtCreation(careerSeed);
  if (takeover && !world.orgs[input.realOrgRef!]) throw new Error(`Organization unavailable: ${input.realOrgRef}`);
  world = computeStars(world, { seasonIndex: start, careerSeed, difficulty: input.difficulty });
  const own = sagaWorldAt(world, input.saga, { seasonIndex: start, careerSeed, difficulty: input.difficulty }, { orgName: input.identity.orgName, realOrgRef: takeover ? input.realOrgRef : undefined });
  if (own) world = own.world;

  const offers = starterRosterOffers(input.identity.region, careerSeed);
  const offer = offers.find((o) => o.key === input.rosterKey) ?? offers[0];
  const squad = squadFromOffer(offer, input, careerSeed, start);

  const save: CareerSave = {
    saveVersion: 5,
    createdAtAppVersion: SITE.version,
    careerSeed,
    identity: input.identity,
    difficulty: input.difficulty,
    prefs: prefsFor(input),
    flags: {},
    clock: { seasonIndex: start, day: 1 },
    ...(start > 0 ? { startSeasonIndex: start } : {}),
    // Club era (R269): a new career plays the club calendar from 2027 (an earlier takeover era too).
    ...(FEATURES.clubEra ? { clubEraFrom: CAREER_CLUB.fromSeasonIndex } : {}),
    // rc.3 (D7): a career that starts in a club season plays the pyramid from its first season.
    ...(FEATURES.clubEra && start >= CAREER_CLUB.fromSeasonIndex ? { clubPyramidFrom: start } : {}),
    phase: "running",
    squad,
    starterIds: [squad[0].id, squad[1].id, squad[2].id],
    foundingSquadIds: squad.map((p) => p.id),
    coach: null,
    finances: {
      // rc.34: at least CAREER_ECONOMY.startingBudgetWeeks of the founding wage bill (every roster's runway).
      // rc.35 (front N): on the founders' full asks, so the founding discount is extra runway.
      // rc.36 (POL-04): the weeks are off — one budget per difficulty; the founders' wages fit it (foundingWagesFor).
      balance: startingBudgetFor(
        input.difficulty,
        weeklyWageBill(
          offer.players.map((v) => foundingWageOf(v, input.difficulty, careerSeed, true)),
          null,
        ),
      ),
      ledger: [],
      loan: null,
      loanUsed: false,
      gear: {
        peripherals: false,
        monitors: false,
        pcs: false,
        perfCenter: false,
        psychologist: false,
      },
      bootcampSharp: 0,
      bootcampUsedThisSplit: false,
      freeBootcampsUsedThisSeason: 0,
    },
    sponsor: null,
    // No day-1 sponsorship (v0.1 adjustment) — offers appear once the org has
    // earned a little standing (CAREER_SPONSOR.firstOfferRepGate).
    sponsorOffers: null,
    reputation: CAREER_REP.start,
    competition: emptyCompetition(),
    world,
    activeEvent: null,
    pendingEventDef: null,
    unofficialOffer: null,
    t3EntriesThisSplit: 0,
    scrimsThisWeek: 0,
    scheduledScrims: [],
    scrimLog: [],
    transferLog: [],
    negotiationTries: {},
    // rc.33 (DEV-04): a new career reads the honest band from day one.
    // rc.37 (F1): band model 3 — the truth at a uniform place inside it.
    bandModel: CURRENT_BAND_MODEL,
    // rc.34 (DEV-03, decision 3-A): the preset's delegation (Easy: the coach
    // runs it; Normal: the coach proposes; Hard: you set it); the first
    // period opens on day 1's arrival, on the base until a coach is hired.
    training: initialTrainingState(input.difficulty, input.trainingMode),
    bidsThisWindow: 0,
    lastBidDay: -99,
    pendingOffers: [],
    pendingUnavailability: null,
    news: [],
    mail: [],
    firedBeatIds: [],
    scouted: {},
    eventResults: [],
    honors: heir ? structuredClone(heir.honors) : [],
    honorsComplete: true,
    ...(heir ? { past: { ...heir.past } } : {}),
    history: [],
    seasonGoals: seasonGoalsFor({ rep: CAREER_REP.start, seasonIndex: start }),
    end: { ended: false, infinite: false },
    stats: {
      seriesWins: 0,
      seriesLosses: 0,
      gameWins: 0,
      gameLosses: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      titlesT3: 0,
      titlesT2: 0,
      titlesRegional: 0,
      titlesMajor: 0,
      titlesWorlds: 0,
      majorsQualified: 0,
      worldsQualified: 0,
      totalPrize: 0,
      biggestSigningFee: 0,
      biggestWinName: null,
    },
    seq: 0,
    lastPlayedAt: 0,
  };
  if (heir && FEATURES.clubEra) save.competition.clubPrev = structuredClone(heir.clubPrev);
  boardOnCreate(save, input); // v2.2 board front (store/boardFlow)
  seedGamePlanOn(save); // R470: the squad of day one (a takeover's is the org's) has a plan
  sagaOnCreate(save, own?.saga ?? null);
  // v2.2 ORGMODE-2027: a career born inside the world-life era gets the caps its rollover would have set.
  if (start > 0 && worldLifeOn(start)) save.competition.localCap = localCapsFor(save.world);
  attachSeasonGoal(save, start, null);
  // rc4 F4 (R405): a 2027 takeover (only a takeover starts past season 0) opens with the real off-season
  // moves: their lock before day one's AI pass reads it, the wire and feed lines after. Its world was built at them.
  if (takeover) seedOpeningMoves(save);

  const arrived = processDayArrival(save);
  if (takeover) announceOpeningMoves(arrived); // rc4 F4 (R405)
  settleOpening(arrived); // R462: the first season's goals are set, and the welcome mail lists them
  // R480: the first event of a taken-over club is short (its field is drawn next Monday).
  if (takeover && arrived.competition.club?.pyramid) {
    arrived.competition.club = {
      ...arrived.competition.club,
      opening: { region: input.identity.region, stop: CAREER_CLUB.pyramid.series.opening.stop, out: [] },
    };
  }
  return arrived;
}

// ---------------------------------------------------------------------------
// Advance (v0.2 — one day at a time)
// ---------------------------------------------------------------------------

export function advanceDayFlow(input: CareerSave): CareerSave {
  if (input.phase !== "running") return input;
  // An event in progress blocks the clock — EXCEPT a two-day event paused
  // after its Saturday Swiss (R40): moving to Sunday is how its playoffs open.
  const paused = isEventPaused(input);
  if (input.activeEvent && !paused) return input;
  if (input.clock.day >= DAYS_PER_SEASON) return input;
  // rc.34 (UX-01a, HQ decision 1-B): the clock never passes a needed decision,
  // whatever moves it — ONE list (careerDecisions.pendingDecisionsOf): a user
  // matchday (an accepted Community Cup's too: played, or passed explicitly —
  // walking past no longer declines it), a short squad on the eve (R67), the
  // weekly insert (R36), an incoming bid or the sponsor offers (until parked
  // with "Later", and again on their deadline day), the training proposal.
  // rc.36 (SUN-01, R88): the Saturday evening before the user's Sunday holds
  // until Sunday is started (store/careerSunday — the briefing's record lifts
  // it). A fresh invite does not hold (rc.34 review, Gate 3b: walked past, it is passed).
  if (clockHoldOf(input)) return input;
  // Day arrival owns the deep clone; copying twice made every batched day expensive.
  return processDayArrival({ ...input, clock: { ...input.clock, day: input.clock.day + 1 } });
}

/**
 * v2.0 (R40): "Continue to Championship Sunday" — moves a Major/Worlds paused
 * after its Saturday Swiss to its playoffs day (exactly one day arrival).
 * Returns the SAME save unless `isEventPaused(save)`. (A plain advanceDayFlow
 * does the same on a paused Saturday; this is the intention-revealing name.)
 */
export function continueEventToNextDayFlow(input: CareerSave): CareerSave {
  if (!isEventPaused(input)) return input;
  // rc.36 (SUN-01, R88): starting Sunday answers the Saturday-evening stop —
  // with the briefing already picked, else the default (store/careerSunday).
  const id = input.activeEvent!.def.id;
  if (input.weekend?.eventId === id && input.weekend.briefing) return advanceDayFlow(input);
  const next = advanceDayFlow({ ...input, weekend: { eventId: id, briefing: CAREER_SUNDAY.defaultBriefing } });
  // Another decision holds the clock: nothing is recorded (it is answered first).
  return next.clock.day === input.clock.day ? input : next;
}

/**
 * rc.34 review (Gate 3b, "no repetitive weekly chore"): a fresh invite
 * surfaced today — the Monday of its week, not entered. It holds nothing
 * (careerDecisions: its default is "not entered"); the batched Advance and
 * the autoplay stop on it once, that Monday.
 */
export function inviteSurfacedToday(save: CareerSave): boolean {
  const offer = save.unofficialOffer;
  if (save.phase !== "running" || !offer || save.pendingEventDef || save.activeEvent) return false;
  return dayOfWeekOf(save.clock.day) === 1 && offer.seasonIndex === save.clock.seasonIndex && offer.week === weekOfDay(save.clock.day);
}

/**
 * True when the save is at a state the batched Advance must stop at.
 *
 * v2.1.3 (R261, Miguel 30/11: "Skip to goes to the next event, not to
 * Monday"): the button is named after the next event and lands on it. It stops
 * only for that event (the lobby, a followed Major's end, a Hard save's fresh
 * invite, which is an event the player may take), a needed decision, or the
 * season's end. The transfer window's first Monday, its last week and a
 * training cycle's end are no longer stops: they reach the player as news,
 * the window badge and the training report on arrival (+1 day and the autoplay
 * still stop where they did).
 *
 * v2.3.0: the HQ's "Skip to" plays these days one by one on screen
 * (careerStore.stepSkip, CareerAutopilot) and stops where this says, so the
 * news and the breaking stories of the days it crosses reach the player as
 * they do under the autoplay. The batched flow below keeps the same stops.
 */
export function isSkipStop(save: CareerSave, startedAtDay: number): boolean {
  if (save.phase !== "running") return true;
  const day = save.clock.day;
  // R40: an event in progress — Championship Sunday after the Saturday pause.
  if (save.activeEvent) return true;
  // rc.34 (UX-01a): any needed decision (careerDecisions — a matchday, the
  // insert, a bid or offers not parked, a parked one on its deadline day, a
  // short squad's eve, the training proposal).
  if (clockHoldOf(save)) return true;
  // rc.34 review (Gate 3b): a fresh invite holds nothing, but the batched
  // Advance stops ONCE, on the Monday it surfaces (rc.33's behaviour); a
  // second press goes on past it.
  if (day !== startedAtDay && inviteSurfacedToday(save)) return true;
  if (day !== startedAtDay && save.followEvent && !save.followEvent.dismissed && save.followEvent.view === null && (save.followEvent.def.tier === "major" || save.followEvent.def.tier === "worlds") && eventEndDayFor(save.followEvent.def) === day) return true;
  if (day >= DAYS_PER_SEASON) return true;
  return false;
}

/** Batched Advance: keeps stepping days until something needs the player. */
export function advanceToNextStopFlow(input: CareerSave): CareerSave {
  let save = input;
  let guard = 0;
  const startedAt = input.clock.day;
  while (guard < DAYS_PER_SEASON + 7) {
    guard += 1;
    const before = save.clock.day;
    save = advanceDayFlow(save);
    if (save.clock.day === before) break; // blocked (event lobby / season end)
    if (isSkipStop(save, startedAt)) break;
  }
  return save;
}

// ---------------------------------------------------------------------------
// User market actions (immediate resolution, window-gated)
// ---------------------------------------------------------------------------

export interface FlowResult {
  save: CareerSave;
  error?: string;
}

function removePlayerFromWorld(save: CareerSave, playerId: string): void {
  const viewCtx = {
    careerSeed: save.careerSeed,
    seasonIndex: save.clock.seasonIndex,
    world: save.world,
  };
  save.world.freeAgentIds = save.world.freeAgentIds.filter((id) => id !== playerId);
  for (const org of Object.values(save.world.orgs)) {
    const idx = org.playerIds.indexOf(playerId);
    if (idx < 0) continue;
    let best: string | null = null;
    let bestOvr = -1;
    for (const id of save.world.freeAgentIds) {
      const v = playerViewById(id, viewCtx);
      if (v && v.region === org.region && v.overall > bestOvr) {
        bestOvr = v.overall;
        best = id;
      }
    }
    if (best) {
      org.playerIds[idx] = best;
      save.world.freeAgentIds = save.world.freeAgentIds.filter((id) => id !== best);
    }
  }
  save.world.version += 1;
}

/** ECO-11 (rc.33): the bucket a player's flexibility is fixed for — this transfer window, else this split. */
function talkWindowKeyOf(save: CareerSave): string {
  const week = weekOfDay(save.clock.day);
  const model = seasonModelOf(save);
  const w = windowIndexOf(week, model);
  return w !== null ? `w${w}` : `s${splitOfWeek(week, model) ?? 0}`;
}

/**
 * rc.36 (front S2): where a player's refusals this window are counted — the
 * save's `negotiationTries` (v0.3's bookkeeping, unwritten since rc.33),
 * "talk:{player}:{season}:{window}", so the window's close prunes it
 * (`emitWindowReport`, by its ":{season}:w{n}" suffix) and the rollover
 * clears it. The "talk:" prefix keeps a v0.3 save's old counts out.
 */
function talkRefusalKeyOf(save: CareerSave, playerId: string): string {
  return `talk:${playerId}:${save.clock.seasonIndex}:${talkWindowKeyOf(save)}`;
}

/** rc.36 (front S2): the offers this player turned down this window (CAREER_NEGOTIATION.refusalsCounted at most). */
export function talkRefusalsOf(save: CareerSave, playerId: string): number {
  return countedRefusals(save.negotiationTries?.[talkRefusalKeyOf(save, playerId)]);
}

/**
 * rc.36 (front S2): a sent offer he refused — the one thing it writes is
 * the count (money and squad untouched), so a reload cannot reset what he
 * now needs. Past the counted maximum, or with the raise switched off
 * (`refusalRaisePct` 0, rc.35), nothing is written.
 */
function withTalkRefusal(input: CareerSave, playerId: string): CareerSave {
  if (CAREER_NEGOTIATION.refusalRaisePct <= 0) return input;
  const was = talkRefusalsOf(input, playerId);
  const next = countedRefusals(was + 1);
  if (next === was) return input;
  const save = clone(input);
  save.negotiationTries = { ...(save.negotiationTries ?? {}), [talkRefusalKeyOf(save, playerId)]: next };
  return save;
}

/**
 * rc.33 (ECO-10 + ECO-11): the talk for any contract — his ask (the wage
 * the market or the renewal rule prices, and the prize share he asks)
 * against the offer, answered by the engine (`contract.negotiationAnswerFor`)
 * with his flexibility this window. The offer sheet, the renewal sheet and
 * both flows read this one function, so a screen always shows the deal a
 * confirm writes. Replaces v0.3's hidden reserve: nothing is stored, so
 * nothing hardens and a reload changes nothing (`negotiationTries` is no
 * longer written). rc.36 (front S2, Miguel on rc.35): a refused offer is
 * counted (`talkRefusalsOf`) and raises his floor for the rest of the
 * window — shown, and the same after a reload.
 */
export function contractTalkFor(
  save: CareerSave,
  input: {
    playerId: string;
    askWagePerSplit: number;
    askSharePct: number;
    /** rc.35 (front N): the signing bonus he asks (0 on a renewal). */
    askBonus?: number;
    /** rc.35 (front N): the contract length (a longer deal lowers his floor). */
    lengthSeasons?: number;
    offer?: ContractOffer;
  },
): NegotiationAnswer {
  const windowKey = talkWindowKeyOf(save);
  return negotiationAnswerFor({
    ask: { wagePerSplit: input.askWagePerSplit, sharePct: input.askSharePct, bonus: input.askBonus ?? 0 },
    flex: negotiationFlexFor(save.careerSeed, input.playerId, save.clock.seasonIndex, windowKey),
    roll: negotiationRollFor(save.careerSeed, input.playerId, save.clock.seasonIndex, windowKey),
    // rc.36 (front S2): each offer he refused this window raises what he needs.
    refusals: talkRefusalsOf(save, input.playerId),
    lengthSeasons: input.lengthSeasons ?? 1,
    offer: input.offer,
    minWagePerSplit: contractMinWageFor(save.clock.seasonIndex),
  });
}

/** ECO-10/11: the talk on a signing — the ask package's wage and the share he asks. */
export function signingTalkFor(
  save: CareerSave,
  view: Pick<CareerPlayerView, "id" | "overall" | "age">,
  pack: Pick<AskPackage, "salaryPerSplit" | "signingBonus">,
  offer?: ContractOffer,
  lengthSeasons: 1 | 2 | 3 = 1,
): NegotiationAnswer {
  return contractTalkFor(save, {
    playerId: view.id,
    askWagePerSplit: pack.salaryPerSplit,
    askSharePct: prizeShareAskFor(view),
    askBonus: pack.signingBonus,
    lengthSeasons,
    offer,
  });
}

/**
 * rc.37 (F1): the user's titles per season counted from the stored event
 * results — the backfill of a save from before rc.37 (`userTitlesBySeason`
 * absent), whose `eventResults` hold the running season only.
 */
function titleCountsFromResults(results: readonly CompactEventResult[]): SeasonTitleCount[] {
  const bySeason = new Map<number, SeasonTitleCount>();
  for (const r of results) {
    if (r.userPlacement !== "champion") continue;
    const major = r.tier === "major" || r.tier === "worlds";
    if (!major && r.tier !== "regional") continue;
    const row = bySeason.get(r.seasonIndex) ?? { seasonIndex: r.seasonIndex, majorOrWorlds: 0, regional: 0, days: [] };
    if (major) row.majorOrWorlds += 1;
    else row.regional += 1;
    // The last day of the event's week (a title is won on its Sunday at the latest).
    row.days!.push({ day: firstDayOfWeek(r.week) + CAREER_CALENDAR.daysPerWeek - 1, major });
    bySeason.set(r.seasonIndex, row);
  }
  return [...bySeason.values()].sort((a, b) => a.seasonIndex - b.seasonIndex);
}

/**
 * rc.37 (F1): count a title the user just won today (its result already
 * ingested) in `userTitlesBySeason`, with its day. A save from before rc.37
 * is backfilled from this season's results instead — they already hold this
 * title.
 */
function noteUserTitle(save: CareerSave, tier: CareerEventDef["tier"]): void {
  const major = tier === "major" || tier === "worlds";
  if (!major && tier !== "regional") return;
  sagaOnTitle(save, tier as "regional" | "major" | "worlds");
  if (save.userTitlesBySeason === undefined) {
    save.userTitlesBySeason = titleCountsFromResults(save.eventResults);
    return;
  }
  const season = save.clock.seasonIndex;
  let row = save.userTitlesBySeason.find((t) => t.seasonIndex === season);
  if (!row) {
    row = { seasonIndex: season, majorOrWorlds: 0, regional: 0, days: [] };
    save.userTitlesBySeason.push(row);
  }
  if (major) row.majorOrWorlds += 1;
  else row.regional += 1;
  row.days?.push({ day: save.clock.day, major });
}

/**
 * rc.37 (F1): at the rollover, before `eventResults` is cleared — backfill a
 * save from before rc.37 and keep only the seasons the title raise's window
 * can still read from `nextSeason` on.
 */
function rollTitleCounts(save: CareerSave, nextSeason: number): void {
  const counts = save.userTitlesBySeason ?? titleCountsFromResults(save.eventResults);
  const oldest = nextSeason - (CAREER_SALARY.titleRenewalPremium.windowSeasons - 1);
  save.userTitlesBySeason = counts.filter((t) => t.seasonIndex >= oldest);
}

/**
 * rc.33 (ECONOMY-CONTRACT M6 lever 3): the titles the user won while `player`
 * was in the squad, in the title raise's window (this season and the ones
 * before it, never before he joined): regional titles and Major/Worlds
 * titles. rc.37 (F1): read from `userTitlesBySeason`, which survives the
 * rollover — rc.33–rc.36 read `eventResults`, cleared at each rollover, so
 * the two-season window only ever saw this season. A save from before rc.37
 * reads this season's results until its next title or rollover. In the
 * season he joined, a player signed mid-season (`signedDay`) counts only the
 * titles won after his signing day; a founder, or a player signed before
 * rc.35, counts that whole season.
 */
export function renewalTitlesOf(
  save: CareerSave,
  player: Pick<SquadPlayer, "joinedSeason"> & Partial<Pick<SquadPlayer, "signedDay">>,
): RenewalTitles {
  const joined = player.joinedSeason ?? 0;
  const from = Math.max(joined, save.clock.seasonIndex - (CAREER_SALARY.titleRenewalPremium.windowSeasons - 1));
  const titles: RenewalTitles = { majorOrWorlds: 0, regional: 0 };
  for (const t of save.userTitlesBySeason ?? titleCountsFromResults(save.eventResults)) {
    if (t.seasonIndex < from || t.seasonIndex > save.clock.seasonIndex) continue;
    const signedDay = player.signedDay;
    if (t.seasonIndex === joined && signedDay !== undefined && t.days) {
      for (const d of t.days) {
        if (d.day <= signedDay) continue;
        if (d.major) titles.majorOrWorlds += 1;
        else titles.regional += 1;
      }
      continue;
    }
    titles.majorOrWorlds += t.majorOrWorlds;
    titles.regional += t.regional;
  }
  return titles;
}

/** The renewal terms the flow prices for `player` today — renewPlayerFlow, the talk and the readout read this. */
export function renewalTermsOfSave(save: CareerSave, player: SquadPlayer, lengthSeasons: 1 | 2 | 3): RenewalTerms {
  return renewalTermsFor(player, {
    rep: save.reputation,
    seasonIndex: save.clock.seasonIndex,
    difficulty: save.difficulty,
    careerSeed: save.careerSeed,
    lengthSeasons,
    titles: renewalTitlesOf(save, player),
    growthModel: growthModelOf(save.world),
  });
}

/** ECO-10/11: the talk on a renewal — the M2 ask (`renewalTermsOfSave`) and the share he asks today. */
export function renewalTalkFor(
  save: CareerSave,
  player: SquadPlayer,
  lengthSeasons: 1 | 2 | 3,
  offer?: ContractOffer,
): NegotiationAnswer {
  const terms = renewalTermsOfSave(save, player, lengthSeasons);
  return contractTalkFor(save, {
    playerId: player.id,
    askWagePerSplit: terms.ask,
    askSharePct: prizeShareAskFor({ overall: player.overall, age: ageOf(player.birthYear, save.clock.seasonIndex) }),
    lengthSeasons,
    offer,
  });
}

/**
 * ECO-03 (R47): everything a signing would move, validated BEFORE anything
 * moves — the flow applies exactly this plan and the offer sheet renders it,
 * so the screen can never quote a different deal. The price is the player's
 * normal value whatever slot he takes (no "signed as a sub" discount); a full
 * squad must name who leaves (`releaseId`, released with severance in the
 * same operation). He lands in an open seat of the starting three, otherwise
 * in the reserve slot — the lineup is the player's call afterwards, and a
 * promotion never renegotiates (`setStartersFlow`).
 */
export interface SigningPlan {
  view: CareerPlayerView;
  /** The org he leaves (a fee transfer), null for a free agent. */
  fromRef: string | null;
  pack: AskPackage;
  /** The squad player the user chose to release for the slot, if any. */
  leaver: SquadPlayer | null;
  severance: number;
  /** Fee + signing bonus + severance: what the signing moves today. */
  cost: number;
  /** An open seat in the starting three, or the reserve slot. */
  slot: "starter" | "reserve";
  /**
   * DEV-02 (R48): this season must be his last (`signsForFinalSeason`: the
   * coming rollover retires him for sure) — he signs with his final season
   * announced and only for it.
   */
  finalSeason: boolean;
  /** The contract the plan prices and writes: 1 season for a final-season signing. */
  lengthSeasons: 1 | 2 | 3;
  /** rc4 F4 (R397): the fee this signing pays: the fee his org agreed to, a trade's cash, 0 for a free agent. */
  fee: number;
  /**
   * rc.33 (ECO-10/11): the talk on this deal — his ask, the zone and the
   * answer to the offer (`signingTalkFor`). The flow writes `talk.terms`
   * only when `talk.accepted`; rc.36: the money checks read the offer's own
   * terms (`talk.offered`), so a refusal-to-be never shows in them.
   */
  talk: NegotiationAnswer;
}

/**
 * RTW-05 (rc.33 review): what the empty seat can always afford — the cheapest
 * free agent the Market lists that this org may sign (signable at its
 * reputation, of competitive age), priced as a signing of this length (his
 * final season signs for one). A squad under three signs anyone at or under
 * this upfront cost and wage without the money checks, so a broke org can
 * always field three; rc.33's first cut waved every free agent through (an
 * 80-rated star at $10.6k a split while $50k under the floor). Null when the
 * Market lists no free agent the org may sign.
 */
export function emptySeatPriceFor(
  save: CareerSave,
  lengthSeasons: 1 | 2 | 3,
): { playerId: string; name: string; cost: number; wagePerSplit: number } | null {
  const listing = listingFor({
    world: save.world,
    squadIds: save.squad.map((p) => p.id),
    seasonIndex: save.clock.seasonIndex,
    careerSeed: save.careerSeed,
    signableCap: signCapOf(save),
    skipContracted: true,
  });
  let best: { playerId: string; name: string; cost: number; wagePerSplit: number } | null = null;
  for (const view of listing.freeAgents) {
    if (!isCompetitiveAge(view.age) || !signableFor(save, view)) continue;
    const pack = askPackageFor(view, {
      rep: save.reputation,
      seasonIndex: save.clock.seasonIndex,
      difficulty: save.difficulty,
      careerSeed: save.careerSeed,
      lengthSeasons: signsForFinalSeason(view, save.clock.seasonIndex, save.world) ? 1 : lengthSeasons,
      growthModel: growthModelOf(save.world),
    });
    const cost = pack.fee + pack.signingBonus;
    const wagePerSplit = pack.salaryPerSplit;
    const cheaper =
      !best ||
      wagePerSplit < best.wagePerSplit ||
      (wagePerSplit === best.wagePerSplit && (cost < best.cost || (cost === best.cost && view.id < best.playerId)));
    if (cheaper) best = { playerId: view.id, name: view.name, cost, wagePerSplit };
  }
  return best;
}

/** His ask package today (the wage, and the fee when an org holds his contract). One call for a signing plan and a trade's answer. */
function askPackOf(save: CareerSave, view: CareerPlayerView, lengthSeasons: 1 | 2 | 3, contracted: boolean): AskPackage {
  return askPackageFor(view, {
    rep: save.reputation,
    seasonIndex: save.clock.seasonIndex,
    difficulty: save.difficulty,
    careerSeed: save.careerSeed,
    lengthSeasons,
    contracted: contracted
      ? { splitsRemaining: contractedSplitsRemaining(view.id, save.clock.seasonIndex, save.careerSeed) }
      : undefined,
    growthModel: growthModelOf(save.world),
  });
}

export function signingPlanFor(
  save: CareerSave,
  playerId: string,
  opts: {
    lengthSeasons: 1 | 2 | 3;
    releaseId?: string;
    /** rc.33 (ECO-11): the weekly wage and prize share offered (omitted = his ask). */
    offer?: ContractOffer;
    /**
     * R135 (ECO-06): a player-for-player trade. `releaseId` is the player who
     * goes to his org instead of being released: no fee and no severance, the
     * user pays `cash` only. Every other gate and money check is the signing's.
     */
    trade?: { cash: number };
  },
): { plan: SigningPlan } | { error: string } {
  if (save.activeEvent) return { error: "rosterLocked" }; // rc.30: roster moves wait for the event
  const outsideWindow = !isWindowWeek(weekOfDay(save.clock.day), seasonModelOf(save));
  // RTW-05 (rc.33): a squad under three signs a free agent into the empty seat
  // at any time; otherwise signings happen in a window (rc.33, ECO-12: rc.32's
  // late signing is gone).
  // rc.39 F6 (R103, Miguel 10/11): a starter ruled out is NOT an empty seat — a reserve signs in a
  // transfer window like anyone else; without one the team sits that event out.
  // rc4 F4 (R402): a fee his org agreed to completes after the window's close, up to the deal's last day.
  const agreedLate = outsideWindow && !opts.trade && agreedFeeOfferFor(save, playerId) !== null;
  const emptySeat = outsideWindow && rosterIsShort(save) && !opts.releaseId && !agreedLate;
  if (outsideWindow && !emptySeat && !agreedLate) return { error: "windowClosed" };
  if (save.squad.some((p) => p.id === playerId)) return { error: "alreadySigned" };
  const leaver = opts.releaseId ? (save.squad.find((p) => p.id === opts.releaseId) ?? null) : null;
  if (opts.releaseId && !leaver) return { error: "invalid" };

  const viewCtx = {
    careerSeed: save.careerSeed,
    seasonIndex: save.clock.seasonIndex,
    world: save.world,
  };
  const view = playerViewById(playerId, viewCtx);
  if (!view) return { error: "unavailable" };
  const onOrg = Object.values(save.world.orgs).find((o) => o.playerIds.includes(playerId));
  // RTW-05 (rc.33): the empty seat outside a window takes a free agent only.
  if (emptySeat && onOrg) return { error: "windowClosed" };
  if (onOrg && gateRepOf(save) < CAREER_UNLOCKS.contractedRep) return { error: "contractedRep" };
  // DEV-02 (R48): signable (and so playable) from the minimum competitive age, 13.
  if (!isCompetitiveAge(view.age)) return { error: "tooYoung" };

  // v0.3 visible signing gate: new signings accept only up to the rep cap
  // (rc.33 UX-07: the one rule the Market's "signable at my reputation" filter reads).
  if (!signableFor(save, view)) return { error: "repGate" };
  // rc.35 (front C): a player an org signed in this window takes no other offer before it closes.
  if (justSignedElsewhere(save, playerId)) return { error: "justSigned" };
  const held = sagaSigningBlock(save, view);
  if (held) return { error: held };
  // R135: a player the user sold or traded away does not come back within a season.
  if (buyBackLocked(save.soldOn?.[playerId], save.clock.seasonIndex, save.clock.day)) return { error: "buyBack" };
  // rc4 F4 (R397): no instant buy. A player under contract signs only on the fee his org agreed to
  // (`sendFeeOfferFlow`); a trade is its own offer (R135).
  const agreed = onOrg && !opts.trade ? agreedFeeOfferFor(save, playerId) : null;
  if (onOrg && !opts.trade && !agreed && CAREER_TRANSFER.feeOffer.enabled) return { error: "feeOfferFirst" };

  // ECO-03 (R47): a full squad asks who leaves — never a silent release or demotion.
  if (save.squad.length - (leaver ? 1 : 0) >= CAREER_CONTRACT.squadCap) return { error: "squadFull" };

  // DEV-02 (R48): a player whose season now must be his last (the coming
  // rollover retires him for sure) signs for that final season only — he
  // never plays at 30 for the user.
  const finalSeason = signsForFinalSeason(view, save.clock.seasonIndex, save.world);
  const lengthSeasons = finalSeason ? 1 : opts.lengthSeasons;

  const pack = askPackOf(save, view, lengthSeasons, Boolean(onOrg));
  // rc.33 (ECO-10/11): the talk on this deal — the wage on the table prices the payroll checks.
  const talk = signingTalkFor(save, view, pack, opts.offer, lengthSeasons);
  // R135: in a trade the leaver is not released (no severance) and cash replaces the fee.
  const severance = leaver && !opts.trade ? severanceFor(leaver, save.clock.seasonIndex) : 0;
  const feePaid = opts.trade ? opts.trade.cash : agreed ? agreed.fee : pack.fee; // rc4 F4: the agreed fee
  // rc.35 (front N): the signing bonus is the talk's (a lever), not the package's.
  // rc.36 (front S2): the money checks price the OFFER (what his yes would move), whatever he answers.
  const cost = feePaid + talk.offered.bonus + severance;
  // RTW-05 (rc.33): no event plays short, so a broke org must still be able to
  // field three (it used to pay a stand-in's fee the same way): a free agent
  // into an empty seat skips the money checks — but only one who costs no
  // more, upfront and in wages, than the cheapest free agent it may sign
  // (`emptySeatPriceFor`); anyone dearer goes through the normal checks.
  const seatPrice = !onOrg && !leaver && rosterIsShort(save) ? emptySeatPriceFor(save, opts.lengthSeasons) : null;
  // rc.36 (front S2, rc.35-(d)): the waiver counts the bonus offered (CAREER_NEGOTIATION.emptySeatCountsOfferedBonus).
  const waiverCost = CAREER_NEGOTIATION.emptySeatCountsOfferedBonus ? cost : feePaid + pack.signingBonus + severance;
  const fillsEmptySeat =
    seatPrice !== null && waiverCost <= seatPrice.cost && talk.offered.wagePerSplit <= seatPrice.wagePerSplit;
  if (!fillsEmptySeat && save.finances.balance - cost < backerLineOf(save).floor) {
    // rc.36 (front S2, rc.35-(d)): the seat would cover him at the bonus he asks — the sheet says so.
    const seatAtAskedBonus =
      seatPrice !== null &&
      talk.offered.bonus > pack.signingBonus &&
      feePaid + pack.signingBonus + severance <= seatPrice.cost &&
      talk.offered.wagePerSplit <= seatPrice.wagePerSplit;
    return { error: seatAtAskedBonus ? "fundsSeatBonus" : "funds" };
  }
  // rc.34 (Miguel, 31/10): no lock while the emergency loan is owed (CAREER_LOAN.lockCommitments
  // false). true restores rc.33: no transfer fee while it is owed, and no signing that shortens
  // the runway — except the empty seat's cheapest free agent (a sale, an expiry or a retirement
  // can leave a squad below three; the org must be able to field its own three again).
  if (CAREER_LOAN.lockCommitments && feePaid > 0 && save.finances.loan) return { error: "loanActive" };
  const bill = payrollProjection({
    squadSalaries: save.squad.map((p) => ({ id: p.id, amount: p.salaryPerSplit })),
    coachSalary: save.coach?.salaryPerSplit ?? null,
    remove: leaver ? [leaver.id] : [],
    add: [talk.offered.wagePerSplit],
  });
  if (!fillsEmptySeat && backerLocks(save, cost, bill.after - bill.now)) return { error: "loanRunway" };
  const dear = sagaSigningBlock(save, view, bill);
  if (dear) return { error: dear };

  const openSeats =
    3 - save.starterIds.filter((id) => id !== leaver?.id && save.squad.some((p) => p.id === id)).length;
  return {
    plan: {
      view,
      fromRef: onOrg?.ref ?? null,
      pack,
      leaver,
      severance,
      cost,
      slot: openSeats > 0 ? "starter" : "reserve",
      finalSeason,
      lengthSeasons,
      talk,
      fee: feePaid, // rc4 F4
    },
  };
}

/**
 * Release a squad player into free agency, paying `severance` (one ledger
 * line). `refill` false = a signing takes his seat right after (the caller
 * syncs the lineup), so the reserve is not promoted into it in between.
 */
function releaseFromSquad(save: CareerSave, player: SquadPlayer, severance: number, refill = true): void {
  save.finances = pushLedger(save.finances, {
    seasonIndex: save.clock.seasonIndex,
    week: weekOfDay(save.clock.day),
    day: save.clock.day,
    kind: "severance",
    amount: -severance,
    refName: player.name,
  });
  save.squad = save.squad.filter((p) => p.id !== player.id);
  if (refill) syncSquadRoles(save);
  // A pending bid for him can no longer complete.
  save.pendingOffers = save.pendingOffers.filter((o) => o.playerId !== player.id || o.direction !== "out");
  dropTransferBusinessFor(save, player.id); // R135
  keepInWorld(save, player);
  save.world.freeAgentIds.push(player.id);
  save.world.version += 1;
  pushNews(save, {
    type: "transfer",
    priority: 2,
    titleKey: "userReleased",
    params: { player: player.name, org: save.identity.orgName },
  });
}

export function signPlayerFlow(
  input: CareerSave,
  playerId: string,
  opts: {
    /**
     * @deprecated ECO-03 (R47): the slot is decided by the squad (an open seat
     * in the starting three, else the reserve slot) and never prices the deal.
     * Kept optional so older callers compile; ignored.
     */
    role?: "starter" | "sub";
    lengthSeasons: 1 | 2 | 3;
    /**
     * rc.33 (ECO-10/11): the weekly wage and prize share offered (omit = his
     * ask). Under his floor nothing moves and the flow answers
     * "negotiationCounter" — the sheet shows his counter before any confirm.
     * rc.36 (front S2): the sheet shows his answer only once sent, and the
     * refusal is counted (`talkRefusalsOf`): it raises his floor this window.
     */
    offer?: ContractOffer;
    /** ECO-03 (R47): with a full squad, who leaves (released, severance paid) in the same operation. */
    releaseId?: string;
  },
): FlowResult {
  if (boardHiringFrozen(input)) return { save: input, error: "boardFreeze" }; // v2.2 board front: the board's hiring freeze
  const planned = signingPlanFor(input, playerId, opts);
  if ("error" in planned) return { save: input, error: planned.error };
  const { view, leaver, severance, fromRef, talk, fee } = planned.plan; // rc4 F4: the plan's fee (the agreed one)
  // rc.33 (ECO-11): the talk's answer is the deal — under his floor, nothing moves.
  // rc.36 (front S2): but the refusal is counted — it raises what he needs this window.
  if (!talk.accepted) return { save: withTalkRefusal(input, playerId), error: "negotiationCounter" };
  const save = clone(input);

  // ECO-03 (R47): from here everything moves together — the leaver and his
  // severance, the fee, the bonus, the wage and the slot.
  if (leaver) releaseFromSquad(save, leaver, severance, false);
  if (fee > 0) {
    save.finances = pushLedger(save.finances, {
      seasonIndex: save.clock.seasonIndex,
      week: weekOfDay(save.clock.day),
      day: save.clock.day,
      kind: "transferOut",
      amount: -fee,
      refName: view.name,
    });
    save.stats.biggestSigningFee = Math.max(save.stats.biggestSigningFee, fee);
  }
  if (talk.terms.bonus > 0) {
    save.finances = pushLedger(save.finances, {
      seasonIndex: save.clock.seasonIndex,
      week: weekOfDay(save.clock.day),
      day: save.clock.day,
      kind: "signingBonus",
      amount: -talk.terms.bonus,
      refName: view.name,
    });
  }

  removePlayerFromWorld(save, playerId);
  joinSquadFromPlan(save, planned.plan);

  logTransfer(save, {
    playerId: view.id,
    playerName: view.name,
    fromRef,
    toRef: "user",
    fee,
    kind: "userIn",
    region: save.identity.region,
  });
  pushNews(save, {
    type: "transfer",
    priority: 2,
    titleKey: "userSigned",
    params: { player: view.name, org: save.identity.orgName },
  });
  return { save: capNews(save) };
}

/**
 * The arrival half of a signing: he joins the squad on the plan's terms and
 * takes the open seat. The caller has already taken him out of the world and
 * moved the money. One function for a signing and for a trade (R135).
 */
function joinSquadFromPlan(save: CareerSave, plan: SigningPlan): void {
  const { view, slot, finalSeason, lengthSeasons, talk } = plan;
  const playerId = view.id;
  // rc4 F4 (R397): the offer for him is spent (the agreed fee he signed on, or one a trade made moot).
  if (save.feeOffers?.some((o) => o.playerId === playerId)) save.feeOffers = save.feeOffers.filter((o) => o.playerId !== playerId);
  const finalSalary = talk.terms.wagePerSplit;
  // Signing a real player takes him off his script forever.
  if (view.kind === "real" && !(playerId in save.world.overallDelta)) {
    save.world.overallDelta[playerId] = 0;
  }

  const scoutLevel = Math.min(
    CAREER_SCOUT.reportMaxLevel,
    Math.max(0, Number(save.scouted[playerId] ?? 0)),
  ) as 0 | 1 | 2;

  save.squad.push({
    id: view.id,
    kind: view.kind,
    name: view.name,
    country: view.country,
    region: view.region,
    birthYear: seasonYear(save.clock.seasonIndex) - view.age,
    archetype: view.archetype,
    overall: view.overall,
    attrOffsets: view.attrOffsets,
    potential: view.potential,
    peakAge: view.peakAge,
    declineRate: view.declineRate,
    role: slot === "starter" ? "starter" : "sub",
    salaryPerSplit: finalSalary,
    // rc.33 (ECO-10): the share of a podium prize this deal lets him keep.
    prizeSharePct: talk.terms.sharePct,
    contractEndSeason: save.clock.seasonIndex + lengthSeasons,
    trainingFocus: "auto",
    trainingIntensity: "normal",
    scoutLevel,
    splitsTogether: 0,
    joinedSeason: save.clock.seasonIndex,
    signedDay: save.clock.day,
    gainedThisSplit: 0,
    gainedThisSeason: 0,
    // DEV-02 (R48): announced at signing — he retires at the coming rollover.
    ...(finalSeason ? { finalSeasonAnnounced: true } : {}),
  });
  // He takes the open seat — the leaver's own seat when a starter left —
  // otherwise he is the reserve and nobody is demoted. syncSquadRoles stays
  // the single source of truth for starterIds + roles.
  if (slot === "starter") {
    const seats = [...save.starterIds];
    const seat = seats.findIndex((id) => !save.squad.some((p) => p.id === id && p.id !== view.id));
    if (seat >= 0) seats[seat] = view.id;
    save.starterIds = seats as [string, string, string];
  }
  syncSquadRoles(save);
  // rc.36 (front T2, R83): he joins the running training cycle from today.
  onSquadJoined(save, view.id);
}

export function releasePlayerFlow(input: CareerSave, playerId: string): FlowResult {
  // rc.30 (review): the event's team froze at startEvent — a release mid-event
  // (a Major paused overnight) changed the squad while Sunday fielded the old one.
  if (input.activeEvent) return { save: input, error: "rosterLocked" };
  const save = clone(input);
  const player = save.squad.find((p) => p.id === playerId);
  if (!player) return { save: input, error: "unknown" };
  releaseFromSquad(save, player, severanceFor(player, save.clock.seasonIndex));
  return { save: capNews(save) };
}

export function renewPlayerFlow(
  input: CareerSave,
  playerId: string,
  lengthSeasons: 1 | 2 | 3,
  /** rc.33 (ECO-10/11): the weekly wage and prize share offered (omit = his ask). */
  offer?: ContractOffer,
): FlowResult {
  const current = input.squad.find((p) => p.id === playerId);
  if (!current) return { save: input, error: "unknown" };
  // ECO-03 (R47): a reserve renews at his normal value, like a starter — and
  // an old save's cheap sub contract reprices here, never retroactively.
  // rc.32 (M2, PROVISIONAL 30/10): the raise cap and the market floor
  // (CAREER_SALARY.renewalRule) spread that repricing, and a developed
  // player's, over renewals; ambition and a refused Blockbuster stay on top.
  // rc.33 (ECO-10/11): the talk on that ask — the wage and the prize share,
  // one answer; under his floor nothing moves.
  const talk = renewalTalkFor(input, current, lengthSeasons, offer);
  // rc.35 (front N): a renewal's signing bonus (a lever; he asks none) is paid on signature.
  // rc.36 (front S2): checked on the offer before he answers — an offer the org cannot pay is never sent.
  if (talk.offered.bonus > 0 && input.finances.balance - talk.offered.bonus < backerLineOf(input).floor) {
    return { save: input, error: "funds" };
  }
  // rc.36 (front S2): a refusal is counted — it raises what he needs this window.
  if (!talk.accepted) return { save: withTalkRefusal(input, playerId), error: "negotiationCounter" };
  const save = clone(input);
  if (talk.terms.bonus > 0) {
    save.finances = pushLedger(save.finances, {
      seasonIndex: save.clock.seasonIndex,
      week: weekOfDay(save.clock.day),
      day: save.clock.day,
      kind: "signingBonus",
      amount: -talk.terms.bonus,
      refName: current.name,
    });
  }
  const player = save.squad.find((p) => p.id === playerId)!;
  player.salaryPerSplit = talk.terms.wagePerSplit;
  player.prizeSharePct = talk.terms.sharePct;
  player.contractEndSeason = save.clock.seasonIndex + lengthSeasons;
  // rc.37 (F1): his renewals at the club — the next one climbs the tenure ladder.
  player.renewalCount = (player.renewalCount ?? 0) + 1;
  return { save };
}

export function declineBidFlow(input: CareerSave, offerId: string): CareerSave {
  // R135: refusing an agreed or countered trade drops the proposal.
  if (input.tradeProposals?.some((p) => p.id === offerId)) return withdrawTradeFlow(input, offerId);
  // rc4 F4: walking away from a fee offer (any status) withdraws it.
  if (input.feeOffers?.some((o) => o.id === offerId)) return withdrawFeeOfferFlow(input, offerId);
  const save = clone(input);
  const offer = save.pendingOffers.find((o) => o.id === offerId);
  save.pendingOffers = save.pendingOffers.filter((o) => o.id !== offerId);
  if (offer) {
    // rc.32: refusing a Blockbuster surcharges his next renewal (the offer and
    // the mail say so).
    stampBlockbusterRefusal(save, offer);
    // R135: refusing the answer to a listing takes him off the list (he stays).
    if (offer.listed && save.transferList) {
      save.transferList = save.transferList.filter((l) => l.playerId !== offer.playerId);
    }
  }
  return save;
}

// ---------------------------------------------------------------------------
// R135 (ECO-06): the transfer list and player-for-player trades
// ---------------------------------------------------------------------------
//
// The user lists a squad player with an asking fee, or proposes one of his
// players for an AI org's. Both are answered some window days later
// (engine/career/transferList.ts). A listing's answer is an ordinary bid in
// `pendingOffers` (accept sells through `sellSquadPlayer`); an agreed or
// countered trade waits in `tradeProposals` for the user's yes. Both fields
// are additive: an older client ignores them and reads a listed offer as a
// plain bid.

const LISTING_ERROR: Record<NonNullable<ReturnType<typeof listingBlockFor>>, string> = {
  disabled: "listDisabled",
  windowClosed: "windowClosed",
  firstWindow: "listFirstWindow",
  windowClosing: "listWindowClosing",
  resaleLocked: "resaleLocked",
  listFull: "listFull",
  alreadyListed: "listOffered",
};

function valueCtxOf(save: CareerSave): { careerSeed: number; seasonIndex: number; growthModel: number } {
  return { careerSeed: save.careerSeed, seasonIndex: save.clock.seasonIndex, growthModel: growthModelOf(save.world) };
}

/** R135: the transfer list, without entries whose player has left the squad. */
export function transferListOf(save: CareerSave): ListedPlayer[] {
  const list = save.transferList;
  if (!list || list.length === 0) return [];
  const ids = new Set(save.squad.map((p) => p.id));
  return list.filter((l) => ids.has(l.playerId));
}

/** R135: the trades proposed and not settled. */
export function tradeProposalsOf(save: CareerSave): TradeProposal[] {
  return save.tradeProposals ?? [];
}

/** R135: what the listing sheet reads. `error` null = he can be listed (or re-priced) today. */
export interface ListingPlan {
  /** His market value, the unit of the ask. */
  value: number;
  min: number;
  max: number;
  error: string | null;
  /** His entry on the list, if any. */
  current: ListedPlayer | null;
  /** He arrived under a season ago: buyers discount him (CAREER_TRANSFER.listing.shortTenureShare). */
  shortTenure: boolean;
}

export function listingPlanFor(save: CareerSave, playerId: string): ListingPlan | null {
  const player = save.squad.find((p) => p.id === playerId);
  if (!player) return null;
  const value = listingValueOf(player, valueCtxOf(save));
  const { min, max } = listingAskBounds(value);
  const list = transferListOf(save);
  const current = list.find((l) => l.playerId === playerId) ?? null;
  let error: string | null = null;
  if (save.phase !== "running") error = "blocked";
  else if (current?.status === "offered") error = "listOffered";
  else {
    // Re-pricing an entry is not a second listing: he does not count against himself.
    const block = listingBlockFor({
      player,
      listed: list.filter((l) => l.playerId !== playerId),
      seasonIndex: save.clock.seasonIndex,
      startSeasonIndex: startSeasonOf(save),
      day: save.clock.day,
      clubEraFrom: save.clubEraFrom,
    });
    error = block ? LISTING_ERROR[block] : null;
  }
  return { value, min, max, error, current, shortTenure: shortTenure(player, save.clock.seasonIndex, save.clock.day) };
}

/**
 * R135: put a squad player on the transfer list at `ask` (forced inside the
 * ask bounds), or re-price him while no offer is on the table. Not a roster
 * move, so an event in progress does not lock it; accepting the offer does.
 */
export function listPlayerFlow(input: CareerSave, playerId: string, ask: number): FlowResult {
  const plan = listingPlanFor(input, playerId);
  if (!plan) return { save: input, error: "unknown" };
  if (plan.error) return { save: input, error: plan.error };
  const { seasonIndex, day } = input.clock;
  const windowIdx = windowIndexOf(weekOfDay(day), seasonModelOf(input));
  if (windowIdx === null) return { save: input, error: "windowClosed" };
  const save = clone(input);
  const entry: ListedPlayer = {
    playerId,
    ask: clampListingAsk(plan.value, ask),
    seasonIndex,
    day,
    answerDay: listingAnswerDayFor({ careerSeed: save.careerSeed, seasonIndex, day, windowIdx, playerId, clubEraFrom: save.clubEraFrom }),
    status: "waiting",
  };
  save.transferList = [...transferListOf(save).filter((l) => l.playerId !== playerId), entry];
  return { save };
}

/** R135: take him off the list; an offer answering the listing goes with it (he stays). */
export function delistPlayerFlow(input: CareerSave, playerId: string): CareerSave {
  const save = clone(input);
  save.transferList = (save.transferList ?? []).filter((l) => l.playerId !== playerId);
  save.pendingOffers = save.pendingOffers.filter((o) => !(o.listed && o.playerId === playerId));
  return save;
}

/** He was sold or traded away today: the buy-back lock starts (`buyBackLocked`); entries past it are dropped. */
function stampSoldOn(save: CareerSave, playerId: string): void {
  const { seasonIndex, day } = save.clock;
  const kept = Object.entries(save.soldOn ?? {}).filter(([, left]) => buyBackLocked(left, seasonIndex, day));
  save.soldOn = { ...Object.fromEntries(kept), [playerId]: { seasonIndex, day } };
}

/** A sale, a release or a trade settles every listing and trade that names him. */
function dropTransferBusinessFor(save: CareerSave, playerId: string): void {
  if (save.transferList?.some((l) => l.playerId === playerId)) {
    save.transferList = save.transferList.filter((l) => l.playerId !== playerId);
  }
  if (save.tradeProposals?.some((p) => p.giveId === playerId)) {
    save.tradeProposals = save.tradeProposals.filter((p) => p.giveId !== playerId);
  }
}

/** A listing ends when its player left the squad (an expiry, a retirement) or its offer is gone (lapsed, or settled by an older client). */
function pruneTransferBusiness(save: CareerSave): void {
  const list = save.transferList;
  if (!list || list.length === 0) return;
  const ids = new Set(save.squad.map((p) => p.id));
  const offered = new Set(save.pendingOffers.filter((o) => o.listed && o.status === "pending").map((o) => o.playerId));
  const next = list.filter((l) => ids.has(l.playerId) && (l.status !== "offered" || offered.has(l.playerId)));
  if (next.length !== list.length) save.transferList = next;
}

/** The day's answers to the transfer list. Outside a window (or in a new season) the list empties, and the feed says so once. */
function rollTransferList(save: CareerSave, windowIdx: 0 | 1 | 2 | 3 | null): void {
  const list = save.transferList;
  if (!list || list.length === 0) return;
  const { seasonIndex, day } = save.clock;
  // The last test: an older client may have walked the clock from one window into the next.
  if (
    windowIdx === null ||
    save.phase !== "running" ||
    list.some((l) => l.seasonIndex !== seasonIndex || windowIndexOf(weekOfDay(l.day), seasonModelOf(save)) !== windowIdx)
  ) {
    const names = list
      .filter((l) => l.status !== "offered")
      .map((l) => save.squad.find((p) => p.id === l.playerId)?.name)
      .filter((name): name is string => Boolean(name));
    save.transferList = [];
    if (names.length > 0) {
      pushNews(save, { type: "transfer", priority: 2, titleKey: "listingLapsed", params: { players: names.join(", "), n: names.length } });
    }
    return;
  }
  for (const entry of list) {
    if (entry.status !== "waiting" || day < entry.answerDay) continue;
    const player = save.squad.find((p) => p.id === entry.playerId);
    if (!player) continue; // pruned after the expiry pass
    const answer = listingAnswerFor({
      world: save.world,
      player,
      listing: entry,
      careerSeed: save.careerSeed,
      seasonIndex,
      windowIdx,
      day,
      clubEraFrom: save.clubEraFrom,
    });
    if (answer.kind === "noTakers") {
      entry.status = "noTakers";
      entry.reason = answer.reason;
      const key = answer.reason === "noBuyer" ? "listingNoBuyer" : "listingTooDear";
      const params = { player: player.name, ask: entry.ask };
      pushNews(save, { type: "transfer", priority: 2, titleKey: key, params });
      pushMail(save, { kind: "offer", titleKey: key, bodyKey: key, params, fromKey: "agent", linkTo: "/career/market" });
      continue;
    }
    entry.status = "offered";
    save.pendingOffers.push(answer.offer);
    const key = answer.kind === "counter" ? "listingCounter" : "listingOffer";
    const params = {
      player: player.name,
      org: answer.offer.otherRef ? nameOfRef(save, answer.offer.otherRef) : "?",
      fee: answer.offer.fee,
      ask: entry.ask,
    };
    pushNews(save, { type: "transfer", priority: 2, titleKey: key, params });
    pushMail(save, { kind: "offer", titleKey: key, bodyKey: key, params, fromKey: "agent", linkTo: "/career/market" });
  }
}

/** R135: what the trade sheet reads, and what a proposal is checked against. */
export interface TradePlan {
  /** The arrival, planned as a signing with the leaver's seat (gates, wage, slot, money checks). */
  signing: SigningPlan;
  give: SquadPlayer;
  orgRef: string;
  /** The fee a plain buy of him would cost: what the org weighs the trade against. */
  fee: number;
  cash: number;
  /** A hint, never the answer (the org's own valuation is drawn inside a band). */
  outlook: ReturnType<typeof tradeOutlookFor>;
}

export function tradePlanFor(
  save: CareerSave,
  giveId: string,
  takeId: string,
  opts: { lengthSeasons: 1 | 2 | 3; cash: number },
): { plan: TradePlan } | { error: string } {
  if (!CAREER_TRANSFER.trade.enabled) return { error: "tradeDisabled" };
  if (save.phase !== "running") return { error: "blocked" };
  const { seasonIndex, day } = save.clock;
  const windowIdx = windowIndexOf(weekOfDay(day), seasonModelOf(save));
  if (windowIdx === null) return { error: "windowClosed" };
  if (userBidsBlocked(seasonIndex, windowIdx, startSeasonOf(save))) return { error: "listFirstWindow" };
  if (day >= windowCloseDayFor(windowIdx, seasonModelOf(save))) return { error: "listWindowClosing" };
  const give = save.squad.find((p) => p.id === giveId);
  if (!give) return { error: "unknown" };
  if (resaleLocked(give, seasonIndex, day, save.clubEraFrom)) return { error: "resaleLocked" };
  const org = Object.values(save.world.orgs).find((o) => o.playerIds.includes(takeId));
  if (!org) return { error: "tradeFreeAgent" };
  // An AI roster stays inside its region (its replacements are drawn there).
  if (org.region !== give.region) return { error: "tradeRegion" };
  const cash = Math.max(0, quantize(opts.cash));
  const planned = signingPlanFor(save, takeId, { lengthSeasons: opts.lengthSeasons, releaseId: giveId, trade: { cash } });
  if ("error" in planned) return planned;
  const fee = planned.plan.pack.fee;
  const outlook = tradeOutlookFor({ player: give, fee, cash, takeOverall: planned.plan.view.overall, day, ...valueCtxOf(save) });
  return { plan: { signing: planned.plan, give, orgRef: org.ref, fee, cash, outlook } };
}

/** R135: send the proposal; the org answers on `answerDay` (`rollTradeProposals`). Nothing moves yet. */
export function proposeTradeFlow(
  input: CareerSave,
  giveId: string,
  takeId: string,
  opts: { lengthSeasons: 1 | 2 | 3; cash: number },
): FlowResult {
  const planned = tradePlanFor(input, giveId, takeId, opts);
  if ("error" in planned) return { save: input, error: planned.error };
  const pending = tradeProposalsOf(input);
  if (pending.length >= CAREER_TRANSFER.trade.maxPending) return { save: input, error: "tradePending" };
  const { seasonIndex, day } = input.clock;
  const windowIdx = windowIndexOf(weekOfDay(day), seasonModelOf(input));
  if (windowIdx === null) return { save: input, error: "windowClosed" };
  const { signing, give, orgRef, cash } = planned.plan;
  const save = clone(input);
  save.tradeProposals = [
    ...pending,
    {
      id: `trade:${seasonIndex}:${day}:${giveId}:${takeId}`,
      giveId,
      giveName: give.name,
      takeId,
      takeName: signing.view.name,
      orgRef,
      cash,
      lengthSeasons: signing.lengthSeasons,
      seasonIndex,
      day,
      answerDay: tradeAnswerDayFor({ careerSeed: save.careerSeed, seasonIndex, day, windowIdx, giveId, takeId, clubEraFrom: save.clubEraFrom }),
      resolveDay: windowCloseDayFor(windowIdx, seasonModelOf(save)),
      status: "waiting",
    },
  ];
  return { save };
}

/** R135: withdraw a proposal, or refuse an agreed or countered trade. Nothing moves. */
export function withdrawTradeFlow(input: CareerSave, proposalId: string): CareerSave {
  const save = clone(input);
  save.tradeProposals = (save.tradeProposals ?? []).filter((p) => p.id !== proposalId);
  return save;
}

/** The day's trade answers. A proposal lapses at the window's close, or when either player has moved. */
function rollTradeProposals(save: CareerSave, windowIdx: 0 | 1 | 2 | 3 | null): void {
  const list = save.tradeProposals;
  if (!list || list.length === 0) return;
  const { seasonIndex, day } = save.clock;
  const viewCtx = { careerSeed: save.careerSeed, seasonIndex, world: save.world };
  const keep: TradeProposal[] = [];
  for (const p of list) {
    const params = { give: p.giveName, take: p.takeName, org: nameOfRef(save, p.orgRef) };
    const give = save.squad.find((s) => s.id === p.giveId);
    const view = save.world.orgs[p.orgRef]?.playerIds.includes(p.takeId) ? playerViewById(p.takeId, viewCtx) : null;
    const lapsed = windowIdx === null || save.phase !== "running" || p.seasonIndex !== seasonIndex || day > p.resolveDay;
    if (lapsed || !give || !view) {
      pushNews(save, { type: "transfer", priority: 2, titleKey: "tradeLapsed", params });
      continue;
    }
    if (p.status !== "waiting" || day < p.answerDay) {
      keep.push(p);
      continue;
    }
    const verdict = tradeVerdictFor({
      credit: tradeCreditFor({ player: give, takeId: p.takeId, windowIdx, day, ...valueCtxOf(save) }),
      fee: askPackOf(save, view, p.lengthSeasons, true).fee,
      cash: p.cash,
      giveOverall: give.overall,
      takeOverall: view.overall,
    });
    if (verdict.kind === "reject") {
      const key = verdict.reason === "fit" ? "tradeRefusedFit" : "tradeRefusedValue";
      pushNews(save, { type: "transfer", priority: 2, titleKey: key, params });
      pushMail(save, { kind: "offer", titleKey: key, bodyKey: key, params, fromKey: "agent", linkTo: "/career/market" });
      continue;
    }
    if (verdict.kind === "counter") {
      p.status = "countered";
      p.cashAsked = verdict.cash;
    } else {
      p.status = "agreed";
    }
    const key = verdict.kind === "counter" ? "tradeCountered" : "tradeAgreed";
    const answerParams = { ...params, cash: verdict.kind === "counter" ? verdict.cash : p.cash };
    pushNews(save, { type: "transfer", priority: 2, titleKey: key, params: answerParams });
    pushMail(save, { kind: "offer", titleKey: key, bodyKey: key, params: answerParams, fromKey: "agent", linkTo: "/career/market" });
    keep.push(p);
  }
  save.tradeProposals = keep;
}

/** R135: the cash an agreed or countered trade costs the user. */
export function tradeCashOf(p: TradeProposal): number {
  return p.status === "countered" ? (p.cashAsked ?? p.cash) : p.cash;
}

/**
 * R135: what accepting an agreed or countered trade does today. The confirm
 * reads it and `acceptTradeFlow` applies it, so the sheet shows the deal the
 * confirm writes. Unlike `tradePlanFor` it has no proposal-time rules (the
 * closing day, the resale lock): the org already said yes.
 */
export function tradeAcceptPlanFor(
  save: CareerSave,
  proposalId: string,
): { plan: { signing: SigningPlan; cash: number } } | { error: string } {
  if (save.activeEvent) return { error: "rosterLocked" };
  const prop = tradeProposalsOf(save).find((p) => p.id === proposalId);
  if (!prop || prop.status === "waiting") return { error: "unknown" };
  const org = save.world.orgs[prop.orgRef];
  if (!save.squad.some((p) => p.id === prop.giveId) || !org || !org.playerIds.includes(prop.takeId)) {
    return { error: "tradeGone" };
  }
  const cash = tradeCashOf(prop);
  const planned = signingPlanFor(save, prop.takeId, {
    lengthSeasons: prop.lengthSeasons,
    releaseId: prop.giveId,
    trade: { cash },
  });
  if ("error" in planned) return planned;
  if (!planned.plan.talk.accepted) return { error: "negotiationCounter" };
  return { plan: { signing: planned.plan, cash } };
}

/**
 * R135: complete an agreed (or countered) trade. Atomic like a signing (R47):
 * the user's player takes the other's seat on the org, the arrival signs at
 * his ask into the seat left open, and only the cash moves. A roster move,
 * so it waits for an event in progress.
 */
export function acceptTradeFlow(input: CareerSave, proposalId: string): FlowResult {
  const planned = tradeAcceptPlanFor(input, proposalId);
  if ("error" in planned) {
    // Either player has moved since the org's answer: the trade is off.
    return { save: planned.error === "tradeGone" ? withdrawTradeFlow(input, proposalId) : input, error: planned.error };
  }
  const prop = tradeProposalsOf(input).find((p) => p.id === proposalId)!;
  const { signing, cash } = planned.plan;
  const { view, talk } = signing;

  const save = clone(input);
  const give = save.squad.find((p) => p.id === prop.giveId)!;
  const seat = save.world.orgs[prop.orgRef].playerIds.indexOf(prop.takeId);
  // He leaves for the org: no severance, and every bid, listing and trade for him is settled.
  save.squad = save.squad.filter((p) => p.id !== give.id);
  save.pendingOffers = save.pendingOffers.filter((o) => !(o.direction === "out" && o.playerId === give.id));
  dropTransferBusinessFor(save, give.id);
  save.tradeProposals = (save.tradeProposals ?? []).filter((p) => p.id !== prop.id);
  keepInWorld(save, give);
  stampSoldOn(save, give.id);
  save.world.orgs[prop.orgRef].playerIds[seat] = give.id;
  save.world.freeAgentIds = save.world.freeAgentIds.filter((id) => id !== give.id && id !== prop.takeId);
  save.world.version += 1;

  const stamp = { seasonIndex: save.clock.seasonIndex, week: weekOfDay(save.clock.day), day: save.clock.day };
  if (cash > 0) {
    save.finances = pushLedger(save.finances, { ...stamp, kind: "transferOut", amount: -cash, refName: view.name });
    save.stats.biggestSigningFee = Math.max(save.stats.biggestSigningFee, cash);
  }
  if (talk.terms.bonus > 0) {
    save.finances = pushLedger(save.finances, { ...stamp, kind: "signingBonus", amount: -talk.terms.bonus, refName: view.name });
  }
  joinSquadFromPlan(save, signing);

  const region = save.identity.region;
  logTransfer(save, { playerId: give.id, playerName: give.name, fromRef: "user", toRef: prop.orgRef, fee: 0, kind: "userOut", region });
  logTransfer(save, { playerId: view.id, playerName: view.name, fromRef: prop.orgRef, toRef: "user", fee: cash, kind: "userIn", region });
  pushNews(save, {
    type: "transfer",
    priority: 2,
    titleKey: "userTraded",
    params: { give: give.name, take: view.name, org: nameOfRef(save, prop.orgRef), club: save.identity.orgName },
  });
  return { save: capNews(save) };
}

// ---------------------------------------------------------------------------
// rc4 F4 (R397–R403): the fee offer. Every purchase of a player under
// contract is an offer his org answers in days (engine/career/transferList):
// the fee first, then his terms in the negotiator (signPlayerFlow on the
// agreed fee). No money is held while it waits; the signing checks it again.
// ---------------------------------------------------------------------------

/** rc4 F4: the user's fee offers, oldest first (absent = none). */
export function feeOffersOf(save: CareerSave): FeeOffer[] {
  return save.feeOffers ?? [];
}

/** rc4 F4: the user's offer for this player, whatever its status, or null. */
export function feeOfferFor(save: CareerSave, playerId: string): FeeOffer | null {
  return feeOffersOf(save).find((o) => o.playerId === playerId) ?? null;
}

/** rc4 F4 (R402): the agreed fee this player signs on today, or null (none, another season, past its last day). */
export function agreedFeeOfferFor(save: CareerSave, playerId: string): FeeOffer | null {
  const o = feeOfferFor(save, playerId);
  return o && o.status === "agreed" && o.seasonIndex === save.clock.seasonIndex && save.clock.day <= o.resolveDay ? o : null;
}

/** rc4 F4 (R397): his org's asking fee today, the offer's 100 % (null: a free agent, or unknown). */
export function feeAskOf(save: CareerSave, playerId: string): number | null {
  const view = playerViewById(playerId, { careerSeed: save.careerSeed, seasonIndex: save.clock.seasonIndex, world: save.world });
  if (!view || !Object.values(save.world.orgs).some((o) => o.playerIds.includes(playerId))) return null;
  return askPackOf(save, view, 2, true).fee;
}

/** rc4 F4 (R401): the offers made for a player in a window (`negotiationTries`, pruned with the window's report). */
const feeTriesKey = (playerId: string, seasonIndex: number, windowIdx: number): string => `fee:${playerId}:${seasonIndex}:w${windowIdx}`;

export interface FeeOfferPlan {
  view: CareerPlayerView;
  orgRef: string;
  /** His asking fee today (the market's price). */
  ask: number;
  /** The fee offered, inside the sheet's bounds. */
  fee: number;
  /** The fee as a share of the ask. */
  share: number;
  outlook: FeeOfferOutlook;
  /** The day the org answers, and the deal's last day. */
  answerDay: number;
  resolveDay: number;
  /** The answer's delay the sheet shows, in days (the drawn day stays hidden): his range, cut at the window's close. */
  answerRange: readonly [number, number];
  /** An offer on the window's last day: the answer comes when the day turns. */
  afterClose: boolean;
  /** Offers left for him this window once this one is sent. */
  triesLeft: number;
  bounds: { min: number; max: number };
}

/**
 * rc4 F4 (R397–R401): the offer of `fee` for a player under contract, as the
 * flow would send it: every refusal the signing has before money (the
 * window, reputation, age, "Just signed", the buy-back), one open offer per
 * player, `maxOpen` at once, `maxTries` per player and window, and the fee
 * itself payable today. Nothing is reserved: the signing checks it again.
 */
export function feeOfferPlanFor(save: CareerSave, playerId: string, fee: number): { plan: FeeOfferPlan } | { error: string } {
  const F = CAREER_TRANSFER.feeOffer;
  if (!F.enabled) return { error: "feeOfferDisabled" };
  if (save.phase !== "running") return { error: "blocked" };
  if (boardHiringFrozen(save)) return { error: "boardFreeze" };
  const { seasonIndex, day } = save.clock;
  const model = seasonModelOf(save);
  const windowIdx = windowIndexOf(weekOfDay(day), model);
  if (windowIdx === null) return { error: "windowClosed" };
  if (save.squad.some((p) => p.id === playerId)) return { error: "alreadySigned" };
  const view = playerViewById(playerId, { careerSeed: save.careerSeed, seasonIndex, world: save.world });
  if (!view) return { error: "unavailable" };
  const org = Object.values(save.world.orgs).find((o) => o.playerIds.includes(playerId));
  if (!org) return { error: "feeOfferFreeAgent" };
  if (gateRepOf(save) < CAREER_UNLOCKS.contractedRep) return { error: "contractedRep" };
  if (!isCompetitiveAge(view.age)) return { error: "tooYoung" };
  if (!signableFor(save, view)) return { error: "repGate" };
  if (justSignedElsewhere(save, playerId)) return { error: "justSigned" };
  const held = sagaSigningBlock(save, view);
  if (held) return { error: held };
  if (buyBackLocked(save.soldOn?.[playerId], seasonIndex, day)) return { error: "buyBack" };
  const open = feeOffersOf(save);
  if (open.some((o) => o.playerId === playerId)) return { error: "feeOfferOpen" };
  if (open.length >= F.maxOpen) return { error: "feeOfferMax" };
  const tries = save.negotiationTries?.[feeTriesKey(playerId, seasonIndex, windowIdx)] ?? 0;
  if (tries >= F.maxTries) return { error: "feeOfferTries" };
  const ask = askPackOf(save, view, 2, true).fee;
  const offered = clampFeeOffer(fee, ask);
  if (CAREER_LOAN.lockCommitments && offered > 0 && save.finances.loan) return { error: "loanActive" };
  if (save.finances.balance - offered < backerLineOf(save).floor) return { error: "funds" };
  const share = ask > 0 ? offered / ask : 1;
  const answerDay = feeOfferAnswerDayFor({ careerSeed: save.careerSeed, seasonIndex, day, windowIdx, playerId, share, clubEraFrom: save.clubEraFrom });
  const closeDay = windowCloseDayFor(windowIdx, model);
  const [lo, hi] = feeOfferDaysFor(share);
  const cap = Math.max(1, closeDay - day);
  return {
    plan: {
      view,
      orgRef: org.ref,
      ask,
      fee: offered,
      share,
      outlook: feeOfferOutlookFor(share),
      answerDay,
      resolveDay: feeOfferResolveDayFor(answerDay, windowIdx, seasonIndex, save.clubEraFrom),
      answerRange: [Math.min(lo, cap), Math.min(hi, cap)] as const,
      afterClose: answerDay > closeDay,
      triesLeft: F.maxTries - tries - 1,
      bounds: feeOfferBounds(ask),
    },
  };
}

/** rc4 F4 (R397): send the offer. Nothing moves and no money is held; the org answers on `answerDay` (`rollFeeOffers`). */
export function sendFeeOfferFlow(input: CareerSave, playerId: string, fee: number): FlowResult {
  const planned = feeOfferPlanFor(input, playerId, fee);
  if ("error" in planned) return { save: input, error: planned.error };
  const p = planned.plan;
  const save = clone(input);
  const { seasonIndex, day } = save.clock;
  const windowIdx = windowIndexOf(weekOfDay(day), seasonModelOf(save))!;
  const key = feeTriesKey(playerId, seasonIndex, windowIdx);
  save.negotiationTries = { ...(save.negotiationTries ?? {}), [key]: (save.negotiationTries?.[key] ?? 0) + 1 };
  save.feeOffers = [
    ...feeOffersOf(save),
    {
      id: `fee:${seasonIndex}:${day}:${playerId}:${nextSeq(save)}`,
      playerId,
      playerName: p.view.name,
      orgRef: p.orgRef,
      fee: p.fee,
      ask: p.ask,
      seasonIndex,
      day,
      windowIdx,
      answerDay: p.answerDay,
      resolveDay: p.resolveDay,
      status: "waiting",
    },
  ];
  return { save };
}

/** rc4 F4: withdraw an offer, or walk away from an agreed or countered deal. Nothing moves. */
export function withdrawFeeOfferFlow(input: CareerSave, offerId: string): CareerSave {
  if (!feeOffersOf(input).some((o) => o.id === offerId)) return input;
  const save = clone(input);
  save.feeOffers = feeOffersOf(save).filter((o) => o.id !== offerId);
  return save;
}

/** rc4 F4 (R399): take the org's counter: the fee is settled at its price, his terms come next (until the deal's last day). */
export function acceptFeeCounterFlow(input: CareerSave, offerId: string): FlowResult {
  const o = feeOffersOf(input).find((x) => x.id === offerId);
  if (!o || o.status !== "countered") return { save: input, error: "unknown" };
  if (input.clock.seasonIndex !== o.seasonIndex || input.clock.day > o.resolveDay) return { save: input, error: "feeOfferLapsed" };
  if (input.finances.balance - o.fee < backerLineOf(input).floor) return { save: input, error: "funds" };
  const save = clone(input);
  save.feeOffers = feeOffersOf(save).map((x) => (x.id === offerId ? { ...x, status: "agreed" as const } : x));
  return { save };
}

/**
 * rc4 F4 (R398–R402): the day's answers. A waiting offer is answered on its
 * day against the org's floor (drawn per player and window): agreed,
 * countered or refused, each an inbox line from the agent (category
 * Transfer). An offer lapses after its last day, in a new season, or when the
 * player is no longer at the org (the offer keeps the AI's windows off him,
 * so only a retirement or the org leaving the world does that).
 */
function rollFeeOffers(save: CareerSave): void {
  const list = save.feeOffers;
  if (!list || list.length === 0) return;
  const { seasonIndex, day } = save.clock;
  const keep: FeeOffer[] = [];
  for (const o of list) {
    const date = dateOfDay(o.seasonIndex, o.resolveDay, save);
    const params = { player: o.playerName, org: nameOfRef(save, o.orgRef), fee: o.fee, ask: o.ask, dateD: date.d, dateM: date.m };
    const there = save.world.orgs[o.orgRef]?.playerIds.includes(o.playerId) ?? false;
    if (save.phase !== "running" || o.seasonIndex !== seasonIndex || day > o.resolveDay || !there) {
      const key = there ? "feeOfferLapsed" : "feeOfferGone";
      if (o.status !== "waiting" || !there) pushMail(save, { kind: "offer", titleKey: key, bodyKey: key, params, fromKey: "agent", linkTo: "/career/market#deals" });
      continue;
    }
    if (o.status !== "waiting" || day < o.answerDay) {
      keep.push(o);
      continue;
    }
    const verdict = feeOfferVerdictFor({ fee: o.fee, ask: o.ask, reserve: feeOfferReserveFor(save.careerSeed, o.seasonIndex, o.windowIdx, o.playerId) });
    if (verdict.kind === "refused") {
      const open = windowIndexOf(weekOfDay(day), seasonModelOf(save)) === o.windowIdx;
      const tries = save.negotiationTries?.[feeTriesKey(o.playerId, o.seasonIndex, o.windowIdx)] ?? 0;
      const left = open ? Math.max(0, CAREER_TRANSFER.feeOffer.maxTries - tries) : 0;
      pushMail(save, { kind: "offer", titleKey: "feeOfferRefused", bodyKey: "feeOfferRefused", params: { ...params, n: left }, fromKey: "agent", linkTo: "/career/market#deals" });
      continue;
    }
    const next: FeeOffer = verdict.kind === "counter" ? { ...o, status: "countered", offered: o.fee, fee: verdict.fee } : { ...o, status: "agreed" };
    const key = verdict.kind === "counter" ? "feeOfferCountered" : "feeOfferAgreed";
    pushMail(save, {
      kind: "offer",
      titleKey: key,
      bodyKey: key,
      params: { ...params, fee: next.fee, ...(next.offered !== undefined ? { offered: next.offered } : {}) },
      fromKey: "agent",
      linkTo: "/career/market#deals",
    });
    keep.push(next);
  }
  save.feeOffers = keep;
}

// ---------------------------------------------------------------------------
// Purchases (gear ladder), staff & scouting
// ---------------------------------------------------------------------------

/**
 * v2.0 (P1): why a purchase would be refused, read without touching the save.
 * The flows below start from these same rules, and HQ asks them on every
 * render (careerHq.toolboxRefusalOf). It used to dry-run the whole flow,
 * which deep-copied the save (about 4 ms on a late career) four to six times
 * per render: the largest single script cost of a day's advance on HQ.
 */
export function gearRefusalOf(save: CareerSave, itemId: GearItemId): string | null {
  // rc.6 (ORGMODE E2): an established org buys any installation it lacks, in any order, once the board signs it off.
  if (establishedOf(save)) {
    if (save.finances.gear[itemId]) return gearNextItem(save.finances.gear) ? "owned" : "maxed";
    const board = capitalRefusalOf(save, itemId);
    if (board) return board;
    if (CAREER_LOAN.lockCommitments && save.finances.loan) return "loanActive";
    const price = gearPriceFor(gearItemById(itemId).cost, save.sponsor?.tier ?? null, save.clock.seasonIndex);
    if (save.finances.balance - price < backerLineOf(save).floor) return "funds";
    return null;
  }
  const next = gearNextItem(save.finances.gear);
  if (!next) return "maxed";
  if (next.id !== itemId) return "locked"; // strict ladder order
  if (save.reputation < next.repGate) return "locked";
  // rc.34: gear is open while the emergency loan is owed (CAREER_LOAN.lockCommitments; true = rc.33's lock).
  if (CAREER_LOAN.lockCommitments && save.finances.loan) return "loanActive";
  const cost = gearPriceFor(next.cost, save.sponsor?.tier ?? null, save.clock.seasonIndex);
  if (save.finances.balance - cost < backerLineOf(save).floor) return "funds";
  return null;
}

export function psychologistRefusalOf(save: CareerSave, on: boolean): string | null {
  if (on && !unlocksFor(gateRepOf(save)).psychologist) return "locked";
  // rc.32 (M4, provisional): a new retainer while the Backer is owed must not shorten the runway.
  if (on && !save.finances.gear.psychologist) {
    const withRetainer = weeklyStatementOf({ ...save, finances: { ...save.finances, gear: { ...save.finances.gear, psychologist: true } } });
    if (backerLocks(save, 0, weeklyStatementOf(save).net - withRetainer.net)) return "loanRunway";
  }
  return null;
}

export function bootcampRefusalOf(save: CareerSave): string | null {
  // The event team is frozen, including between Saturday and Sunday.
  if (save.activeEvent) return "bootcampEventActive";
  const tier = bootcampTierFor(gateRepOf(save));
  if (tier === 0) return "locked";
  if (save.finances.bootcampUsedThisSplit) return "used";
  const isFree = save.finances.freeBootcampsUsedThisSeason < sponsorFreeBootcampsOf(save.sponsor);
  if (!isFree && save.finances.balance - bootcampCostFor(tier, save.clock.seasonIndex) < backerLineOf(save).floor) return "funds";
  return null;
}

export function buyGearFlow(input: CareerSave, itemId: GearItemId): FlowResult {
  const refused = gearRefusalOf(input, itemId);
  if (refused) return { save: input, error: refused };
  const save = clone(input);
  // gearRefusalOf passed: the item is the ladder's next (a founded club) or any one not owned (an established org).
  const cost = gearPriceFor(gearItemById(itemId).cost, save.sponsor?.tier ?? null, save.clock.seasonIndex);
  save.finances = pushLedger(save.finances, {
    seasonIndex: save.clock.seasonIndex,
    week: weekOfDay(save.clock.day),
    day: save.clock.day,
    kind: "facility",
    amount: -cost,
    refName: establishedOf(save) ? (orgItemOfFounded(itemId) ?? itemId) : itemId, // rc9 org (R220): the facility's name
  });
  save.finances.gear[itemId] = true;
  pushNews(save, { type: "org", priority: 2, titleKey: "gearBought", params: { name: itemId } });
  return { save };
}

export function setPsychologistFlow(input: CareerSave, on: boolean): FlowResult {
  const refused = psychologistRefusalOf(input, on);
  if (refused) return { save: input, error: refused };
  const save = clone(input);
  save.finances.gear.psychologist = on;
  return { save };
}

/** rc.45 (R120): retain or release a support-staff role (CAREER_STAFF), the psychologist's rules. */
export function setStaffFlow(input: CareerSave, id: StaffId, on: boolean): FlowResult {
  const save = clone(input);
  if (on && gateRepOf(save) < CAREER_STAFF.roles[id].repGate) return { save: input, error: "locked" };
  const staff = { ...(save.finances.gear.staff ?? {}), [id]: on };
  if (on && !staffOn(save.finances.gear, id)) {
    const withRetainer = weeklyStatementOf({ ...save, finances: { ...save.finances, gear: { ...save.finances.gear, staff } } });
    if (backerLocks(save, 0, weeklyStatementOf(save).net - withRetainer.net)) return { save: input, error: "loanRunway" };
  }
  save.finances.gear.staff = staff;
  return { save };
}

export function runBootcampFlow(input: CareerSave): FlowResult {
  const refused = bootcampRefusalOf(input);
  if (refused) return { save: input, error: refused };
  const save = clone(input);
  const tier = bootcampTierFor(gateRepOf(save));
  if (tier === 0) return { save: input, error: "locked" }; // bootcampRefusalOf's rule (narrows the tier)
  const camp = CAREER_GEAR.bootcamp[tier - 1];
  const campCost = bootcampCostFor(tier, save.clock.seasonIndex); // rc.32 (M1): indexed

  // Sponsor perk: free bootcamps per season (tier 3+ deals).
  const freeAllowance = sponsorFreeBootcampsOf(save.sponsor);
  const isFree = save.finances.freeBootcampsUsedThisSeason < freeAllowance;
  if (isFree) {
    save.finances.freeBootcampsUsedThisSeason += 1;
  } else {
    save.finances = pushLedger(save.finances, {
      seasonIndex: save.clock.seasonIndex,
      week: weekOfDay(save.clock.day),
      day: save.clock.day,
      kind: "buff",
      amount: -campCost,
      refName: "Bootcamp",
    });
  }
  // rc.34 (UX-01f, HQ decision 5-A): the edge lasts until the next split
  // boundary (or the season's end) — every official event in between plays
  // with it; "event" keeps rc.33's one-event rule (CAREER_GEAR.bootcampSpan).
  const lastsSplit = CAREER_GEAR.bootcampSpan === "split";
  save.finances.bootcampSharp = camp.sharpRating * (lastsSplit ? CAREER_GEAR.bootcampSplitEdgeShare : 1);
  save.finances.bootcampUntil = lastsSplit
    ? { seasonIndex: save.clock.seasonIndex, day: splitEndDayFor(save.clock.day, seasonModelOf(save)) }
    : null;
  save.finances.bootcampUsedThisSplit = true;
  if (isFree) save.finances.bootcampFromSponsor = true;
  else delete save.finances.bootcampFromSponsor;
  // Shared-week grind: a permanent chemistry-accrual bump (time-together
  // convention; the structured camp bonds harder).
  for (const p of save.squad) p.splitsTogether += camp.chemistryCredit;
  pushNews(save, {
    type: "org",
    priority: 2,
    titleKey: "bootcampRun",
    params: { tier },
  });
  return { save };
}

export function buyScoutReportFlow(input: CareerSave, playerId: string): FlowResult {
  const save = clone(input);
  const cost = scoutReportCostFor(save.clock.seasonIndex); // rc.32 (M1): indexed
  if (save.finances.balance - cost < backerLineOf(save).floor) {
    return { save: input, error: "funds" };
  }
  const current = Number(save.scouted[playerId] ?? 0);
  if (current >= CAREER_SCOUT.reportMaxLevel) return { save: input, error: "maxed" };
  save.finances = pushLedger(save.finances, {
    seasonIndex: save.clock.seasonIndex,
    week: weekOfDay(save.clock.day),
    day: save.clock.day,
    kind: "buff",
    amount: -cost,
    refName: "Scout report",
  });
  save.scouted[playerId] = CAREER_SCOUT.reportMaxLevel;
  return { save };
}

/**
 * Coach candidates for the current window (v0.2 coach market: real retired
 * pros + generated names). Derived, never persisted.
 */
export function coachCandidatesFor(save: CareerSave): CoachState[] {
  return marketCoachCandidates({
    world: save.world,
    region: save.identity.region,
    seasonIndex: save.clock.seasonIndex,
    windowIdx: windowIndexOf(weekOfDay(save.clock.day), seasonModelOf(save)) ?? 0,
    careerSeed: save.careerSeed,
    difficulty: save.difficulty,
    nameBank: [...playerNameBankFor(save.identity.region, save.world.nameBankVersion, save.careerSeed)],
    reputation: save.reputation,
    // rc9 ENDGAME (R231): the dataset's coaches retire from the market too (false with the flag off).
    ...(coachLifeOn(save.clock.seasonIndex)
      ? {
          staffRetired: (id: string, first: number) => marketCoachRetiredBy(`coach:staff:${id}`, first, save.clock.seasonIndex, save.careerSeed),
          staffAge: (id: string, first: number) => marketCoachAge(`coach:staff:${id}`, first, save.clock.seasonIndex, save.careerSeed),
        }
      : {}),
  }).filter((c) => !save.retiredCoachIds?.includes(c.id));
}

export function hireCoachFlow(input: CareerSave, coach: CoachState): FlowResult {
  const save = clone(input);
  // v0.3: a coach is earned early — hiring unlocks at CAREER_UNLOCKS.coachRep.
  if (gateRepOf(save) < CAREER_UNLOCKS.coachRep) return { save: input, error: "repGate" };
  // Validate the candidate came from the current shortlist (no injected coaches).
  const candidates = coachCandidatesFor(save);
  const valid = candidates.find((c) => c.id === coach.id);
  if (!valid) return { save: input, error: "unknown" };
  if (save.coach?.id === valid.id) return { save: input, error: "alreadySigned" };
  // rc.35: the ladder gates ex-pro coaches (engine/career/ladder).
  if (coachHireRefusalFor(gateRepOf(save), valid)) return { save: input, error: "exProGate" };
  // rc.32 (M4, provisional): while the Backer is owed, a hire must not shorten the runway.
  const coachWeeklyDelta =
    weeklyWageBill([], valid.salaryPerSplit) - weeklyWageBill([], save.coach?.salaryPerSplit ?? null);
  if (backerLocks(save, save.coach?.salaryPerSplit ?? 0, coachWeeklyDelta)) return { save: input, error: "loanRunway" };
  // Replacing a coach pays one split of severance (rolling deal).
  if (save.coach) {
    save.finances = pushLedger(save.finances, {
      seasonIndex: save.clock.seasonIndex,
      week: weekOfDay(save.clock.day),
      day: save.clock.day,
      kind: "severance",
      amount: -save.coach.salaryPerSplit,
      refName: save.coach.name,
    });
  }
  // v2.0 (C1): he signs for CAREER_COACH_MARKET.contract.lengthSeasons seasons, this one included.
  save.coach = {
    ...valid,
    contractEndSeason: save.clock.seasonIndex + CAREER_COACH_MARKET.contract.lengthSeasons - 1,
  };
  pushNews(save, {
    type: "org",
    priority: 2,
    titleKey: "coachHired",
    params: { coach: valid.name, org: save.identity.orgName },
  });
  // rc.34 (DEV-03 f5): the period runs on — each day uses the coach present.
  onCoachChanged(save, "hired", valid.name);
  return { save };
}

/**
 * v2.0 (C1): a coach's deal, as the UI shows it. It works like a player's:
 * it has a last season, the manager renews it (`renewCoachFlow`) or lets it
 * run out, the season review lists him with the players whose deals end
 * (`coachLeavingAtRolloverOf`), and at the rollover a coach not renewed leaves.
 */
export interface CoachContractView {
  /** The last season index the deal covers (null: hired before v2.0 — dated at the next rollover). */
  endsSeason: number | null;
  /** This is the deal's last season: not renewed, he leaves at the rollover. */
  lastSeason: boolean;
  /** His wage per split now, and what he asks to renew (the players' renewal rule on his market wage). */
  wagePerSplit: number;
  renewalWagePerSplit: number;
  /** What priced the ask (renewal.coachRenewalTermsFor): his market wage, the raise cap or the market floor. */
  bound: "fresh" | "cap" | "floor";
  /** The lengths a renewal can run. */
  lengths: readonly (1 | 2 | 3)[];
}

/** His market wage today: the hire ask of a coach of his quality, experience and background (market.ts's figure). */
function coachFreshWageOf(save: CareerSave, coach: CoachState): number {
  const M = CAREER_COACH_MARKET;
  const prof = coachProfileOf(coach)!;
  const mult = coach.source === "real" ? M.exPro.wageMult : coach.source === "dataset" ? M.staff.wageMult : 1;
  return quantize(
    coachWageFor({ quality: coach.overall, experience: prof.experience, exPro: false }, save.clock.seasonIndex, save.difficulty) * mult,
  );
}

/** v2.0 (C1): what the coach asks to renew — the players' renewal rule (raise cap and market floor) on his market wage. */
export function coachRenewalWageOf(save: CareerSave): number {
  const coach = save.coach;
  if (!coach) return 0;
  return coachRenewalTermsFor(coach.salaryPerSplit, coachFreshWageOf(save, coach)).ask;
}

export function coachContractOf(save: CareerSave): CoachContractView | null {
  const coach = save.coach;
  if (!coach) return null;
  const endsSeason = coach.contractEndSeason ?? null;
  const terms = coachRenewalTermsFor(coach.salaryPerSplit, coachFreshWageOf(save, coach));
  return {
    endsSeason,
    lastSeason: endsSeason !== null && endsSeason <= save.clock.seasonIndex,
    wagePerSplit: coach.salaryPerSplit,
    renewalWagePerSplit: terms.ask,
    bound: terms.bound,
    lengths: [1, 2, 3],
  };
}

/** v2.0 (C1): the coach whose deal ends with this season — he leaves at the rollover unless renewed (the players' `leavingAtRolloverOf`). */
export function coachLeavingAtRolloverOf(save: CareerSave): CoachState | null {
  const coach = save.coach;
  return coach && coach.contractEndSeason !== undefined && coach.contractEndSeason <= save.clock.seasonIndex ? coach : null;
}

/**
 * v2.0 (C1): renew the coach, as a player is renewed (renewPlayerFlow): at
 * what he asks (`coachRenewalWageOf`), for `lengthSeasons` seasons from the
 * current one, his wage moving on signature. Allowed any day of a running
 * season and in the season review. No negotiation: a coach takes his ask.
 */
export function renewCoachFlow(input: CareerSave, lengthSeasons: 1 | 2 | 3): FlowResult {
  if (!input.coach) return { save: input, error: "none" };
  if (input.phase === "ended") return { save: input, error: "blocked" };
  if (![1, 2, 3].includes(lengthSeasons)) return { save: input, error: "invalid" };
  const wage = coachRenewalWageOf(input);
  // While the bank is owed, a raise must not shorten the runway (the hire's rule).
  const delta = weeklyWageBill([], wage) - weeklyWageBill([], input.coach.salaryPerSplit);
  if (delta > 0 && backerLocks(input, input.coach.salaryPerSplit, delta)) return { save: input, error: "loanRunway" };
  const save = clone(input);
  const coach = save.coach!;
  const old = coach.salaryPerSplit;
  coach.salaryPerSplit = wage;
  coach.contractEndSeason = save.clock.seasonIndex + lengthSeasons;
  pushMail(save, {
    kind: "contract",
    titleKey: "coachRenewed",
    bodyKey: "coachRenewed",
    params: { coach: coach.name, wage: weeklyOf(wage), old: weeklyOf(old), seasons: lengthSeasons, raised: wage > old ? 1 : 0 },
    fromKey: "agent",
    linkTo: "/career/market#coaches",
  });
  return { save };
}

/** v2.0 (C1): the Monday of contract.noticeWeek in the deal's last season — the board hears what the coach asks to stay. */
function noticeCoachContract(save: CareerSave): void {
  const coach = coachLeavingAtRolloverOf(save);
  if (!coach) return;
  pushMail(save, {
    kind: "contract",
    titleKey: "coachContractExpiring",
    bodyKey: "coachContractExpiring",
    params: { coach: coach.name, wage: weeklyOf(coachRenewalWageOf(save)), old: weeklyOf(coach.salaryPerSplit) },
    fromKey: "agent",
    linkTo: "/career/market#coaches",
  });
}

/**
 * v2.0 (C1): the coach's deal at the rollover into `nextSeason`, like a
 * player's: past its last season and not renewed, he leaves (no severance).
 * A coach from before v2.0 has no end date — he gets one here (the coming
 * season, so the manager has a whole season to renew him), wage untouched.
 */
function settleCoachContract(save: CareerSave, nextSeason: number): void {
  const coach = save.coach;
  if (!coach) return;
  if (coach.contractEndSeason === undefined) {
    coach.contractEndSeason = nextSeason;
    return;
  }
  if (coach.contractEndSeason >= nextSeason) return;
  const name = coach.name;
  save.coach = null;
  pushMail(save, { kind: "contract", titleKey: "coachLeft", bodyKey: "coachLeft", params: { coach: name }, fromKey: "agent", linkTo: "/career/market#coaches" });
  onCoachChanged(save, "fired", name);
}

export function fireCoachFlow(input: CareerSave): FlowResult {
  const save = clone(input);
  if (!save.coach) return { save: input, error: "none" };
  save.finances = pushLedger(save.finances, {
    seasonIndex: save.clock.seasonIndex,
    week: weekOfDay(save.clock.day),
    day: save.clock.day,
    kind: "severance",
    amount: -save.coach.salaryPerSplit,
    refName: save.coach.name,
  });
  const name = save.coach.name;
  save.coach = null;
  // rc.34 (DEV-03 f5): the package runs on at the coachless rate.
  onCoachChanged(save, "fired", name);
  return { save };
}

// ---------------------------------------------------------------------------
// Scrims (v0.3 — schedulable, opponent choice, visible results)
// ---------------------------------------------------------------------------

export interface ScrimCandidate {
  ref: string;
  name: string;
  rating: number;
  /** Signed rating gap vs the user team (negative = weaker sparring). */
  gap: number;
  stars: number;
}

/** Nearest-strength regional orgs — the Training screen's opponent shortlist. */
export function scrimShortlistFor(save: CareerSave): ScrimCandidate[] {
  const region = save.identity.region;
  const userRating = approxUserRating(save);
  return Object.values(save.world.orgs)
    .filter((o) => o.region === region)
    .map((o) => {
      const rating = o.rating ?? 70 + o.prestige * 6;
      return {
        ref: o.ref,
        name: o.name,
        rating,
        gap: Math.round((rating - userRating) * 10) / 10,
        stars: o.stars,
      };
    })
    .sort((a, b) => Math.abs(a.gap) - Math.abs(b.gap) || a.ref.localeCompare(b.ref))
    .slice(0, CAREER_SCRIM.shortlistSize);
}

/** Org refs already scrimmed today (a same-day rematch is never offered). */
function todaysScrimOpponents(save: CareerSave): Set<string> {
  return new Set(
    save.scrimLog
      .filter((e) => e.seasonIndex === save.clock.seasonIndex && e.day === save.clock.day)
      .map((e) => e.oppRef),
  );
}

/** The auto-picked scrim opponent (derived; excludes today's opponents). */
export function scrimOpponentFor(save: CareerSave): { ref: string; name: string } | null {
  const region = save.identity.region;
  const userRating = approxUserRating(save);
  const exclude = todaysScrimOpponents(save);
  const candidates = Object.values(save.world.orgs)
    .filter((o) => o.region === region && !exclude.has(o.ref))
    .map((o) => ({
      ref: o.ref,
      name: o.name,
      gap: Math.abs((o.rating ?? 70 + o.prestige * 6) - userRating),
    }))
    .sort((a, b) => a.gap - b.gap || a.ref.localeCompare(b.ref));
  const band = candidates.filter((c) => c.gap <= CAREER_SCRIM.ratingBand);
  const played = new Set(save.scrimLog.filter(e => e.seasonIndex === save.clock.seasonIndex && e.day <= save.clock.day && weekOfDay(e.day) === weekOfDay(save.clock.day)).map(e => e.oppRef));
  const pool = prioritizeScrimVariety(band.length > 0 ? band : candidates.slice(0, 4), played,
    derivedFloat(save.careerSeed, streams.gen("scrimVariety", `${save.clock.seasonIndex}:${save.clock.day}`)));
  if (pool.length === 0) return null;
  const n = todaysScrimOpponents(save).size;
  const pick = Math.floor(
    derivedFloat(
      save.careerSeed,
      streams.gen("scrim", `${save.clock.seasonIndex}:${save.clock.day}:${n}`),
    ) * pool.length,
  );
  return pool[Math.min(pick, pool.length - 1)];
}

export interface ScrimOutcome {
  opponentName: string;
  won: boolean;
  score: [number, number];
}

/**
 * The scrim core (mutates the draft save): one Bo5 vs the chosen (or
 * auto-picked) org — chemistry credit + light match XP, a game-by-game log
 * entry and a news line. Returns an error key, or null on success.
 */
function performScrim(save: CareerSave, oppRefWanted: string | null): string | null {
  const dow = dayOfWeekOf(save.clock.day);
  if (save.phase !== "running" || save.activeEvent) return "blocked";
  // RTW-05 (rc.33 review): a squad under three never scrims — an empty seat
  // rated 0 earned the two players chemistry and XP as if they had a lineup.
  if (rosterIsShort(save)) return "squadShort";
  if (!CAREER_SCRIM.weekdays.includes(dow)) return "restDay";
  if (save.scrimsThisWeek >= CAREER_SCRIM.maxPerWeek) return "used";

  let opponent: { ref: string; name: string } | null = null;
  if (oppRefWanted) {
    const org = save.world.orgs[oppRefWanted];
    if (!org || org.region !== save.identity.region) return "unavailable";
    if (todaysScrimOpponents(save).has(org.ref)) return "sameDay";
    opponent = { ref: org.ref, name: org.name };
  } else {
    opponent = scrimOpponentFor(save);
  }
  if (!opponent) return "unavailable";

  // rc.34: the series core is shared with the package's scrims (careerTraining).
  const n = todaysScrimOpponents(save).size;
  const { won, score, games } = simulateScrimSeries(
    save,
    opponent.ref,
    `scrim:${save.clock.seasonIndex}:${save.clock.day}:${n}`,
  );

  // Chemistry credit + light match XP for the fielded squad.
  const oppRating = save.world.orgs[opponent.ref]?.rating ?? 74;
  const quality = fieldQualityFor([oppRating]);
  const gearBonus = gearTrainingBonus(save.finances.gear);
  for (const p of save.squad) {
    p.splitsTogether += CAREER_SCRIM.chemistryCredit;
    const isSub = !save.starterIds.includes(p.id);
    const next = applyMatchXp(p, {
      seasonIndex: save.clock.seasonIndex,
      fieldQuality: quality,
      isSub,
      coachOverall: save.coach?.overall ?? null,
      gearBonus,
      xpWeeksOverride: CAREER_SCRIM.xpWeeks,
      benchXpShare: staffOn(save.finances.gear, "assistant") ? CAREER_STAFF.roles.assistant.benchXpShare : undefined,
      ...growthCtxOf(save),
    });
    Object.assign(p, next);
  }
  save.scrimsThisWeek += 1;

  const entry: ScrimLogEntry = {
    id: `s:${nextSeq(save)}`,
    seasonIndex: save.clock.seasonIndex,
    day: save.clock.day,
    oppRef: opponent.ref,
    oppName: opponent.name,
    won,
    scoreA: score[0],
    scoreB: score[1],
    games,
  };
  save.scrimLog.unshift(entry);
  if (save.scrimLog.length > CAREER_SAVE.scrimLogCap) {
    save.scrimLog.length = CAREER_SAVE.scrimLogCap;
  }

  // Priority 2: your team's result — it also surfaces as an autoplay toast.
  pushNews(save, {
    type: "training",
    priority: 2,
    titleKey: won ? "scrimWin" : "scrimLoss",
    params: { opponent: opponent.name, a: score[0], b: score[1] },
  });
  return null;
}

/** Run a scrim block right now (optionally vs a chosen shortlist opponent). */
export function runScrimFlow(
  input: CareerSave,
  oppRef?: string | null,
): FlowResult & { outcome?: ScrimOutcome } {
  const save = clone(input);
  const err = performScrim(save, oppRef ?? null);
  if (err) return { save: input, error: err };
  const last = save.scrimLog[0];
  return {
    save: capNews(save),
    outcome: { opponentName: last.oppName, won: last.won, score: [last.scoreA, last.scoreB] },
  };
}

/**
 * v0.3: book a scrim ahead from the Training screen — it runs automatically
 * when the day arrives and shows on the calendar as a training event.
 */
export function scheduleScrimFlow(input: CareerSave, day: number, oppRef: string): FlowResult {
  const save = clone(input);
  if (save.phase !== "running") return { save: input, error: "blocked" };
  const today = save.clock.day;
  if (day <= today || day > DAYS_PER_SEASON) return { save: input, error: "invalid" };
  if (day - today > CAREER_SCRIM.scheduleHorizonDays) return { save: input, error: "invalid" };
  if (!CAREER_SCRIM.weekdays.includes(dayOfWeekOf(day))) {
    return { save: input, error: "restDay" };
  }
  const org = save.world.orgs[oppRef];
  if (!org || org.region !== save.identity.region) return { save: input, error: "unavailable" };
  // Weekly cap counts booked + already-run scrims of that week.
  const week = weekOfDay(day);
  const bookedThatWeek = save.scheduledScrims.filter((s) => weekOfDay(s.day) === week).length;
  const runThatWeek = week === weekOfDay(today) ? save.scrimsThisWeek : 0;
  if (bookedThatWeek + runThatWeek >= CAREER_SCRIM.maxPerWeek) {
    return { save: input, error: "used" };
  }
  // Never two scrims vs the same org on the same day.
  if (save.scheduledScrims.some((s) => s.day === day && s.oppRef === oppRef)) {
    return { save: input, error: "sameDay" };
  }
  save.scheduledScrims.push({ day, oppRef });
  save.scheduledScrims.sort((a, b) => a.day - b.day);
  return { save };
}

/** Cancel a booked scrim (by day; removes every booking on that day). */
export function cancelScrimFlow(input: CareerSave, day: number): FlowResult {
  const save = clone(input);
  const before = save.scheduledScrims.length;
  save.scheduledScrims = save.scheduledScrims.filter((s) => s.day !== day);
  if (save.scheduledScrims.length === before) return { save: input, error: "unknown" };
  return { save };
}

/**
 * Engine-truth benefit preview for a scrim vs `oppRef` (Training screen):
 * field quality, XP-week equivalents, chemistry credit and the projected
 * average overall gain across current starters (pre-cap, like
 * trainingProjection).
 */
export function scrimProjection(
  save: CareerSave,
  oppRef: string,
): { quality: number; xpWeeks: number; chemistryCredit: number; avgOverallGain: number } {
  const oppRating = save.world.orgs[oppRef]?.rating ?? 74;
  const quality = fieldQualityFor([oppRating]);
  const weeks = CAREER_SCRIM.xpWeeks * quality;
  const gearBonus = gearTrainingBonus(save.finances.gear);
  const starters = save.squad.filter((p) => save.starterIds.includes(p.id));
  const gains = starters.map(
    (p) =>
      trainingProjection(p, {
        seasonIndex: save.clock.seasonIndex,
        coachOverall: save.coach?.overall ?? null,
        gearBonus,
        trainingWeekBonus: false,
        ...growthCtxOf(save),
      }).weeklyOverall * weeks,
  );
  const avg = gains.length > 0 ? gains.reduce((s, g) => s + g, 0) / gains.length : 0;
  return {
    quality,
    xpWeeks: weeks,
    chemistryCredit: CAREER_SCRIM.chemistryCredit,
    avgOverallGain: Math.round(avg * 100) / 100,
  };
}

/**
 * Sign one of the offers on the desk. rc.34 review: validated before
 * anything moves — an unknown offer changes nothing, and an expired one only
 * lapses the decision (as the day's lapse would); neither marks a deal as
 * signed (`ACH_FLAGS.sponsorSigned`: an achievement, the founding partner's
 * end condition), since the store commits a changed save even on an error.
 */
export function chooseSponsorFlow(input: CareerSave, sponsorId: string): FlowResult {
  const pick = input.sponsorOffers?.find((o) => o.sponsorId === sponsorId);
  if (!pick) return { save: input, error: "unknown" };
  // rc.34 (ECO-04): an offer past its deadline is gone (the day's lapse clears it; a stale screen lands here).
  if (pick.terms?.decideBy && isAfter(todayOf(input), pick.terms.decideBy)) {
    const lapsed = clone(input);
    lapseSponsorOffers(lapsed);
    return { save: capNews(lapsed), error: "expired" };
  }
  const save = clone(input);
  signSponsorOfferInPlace(save, sponsorId);
  return { save: capNews(save) };
}

/**
 * The signing itself, on a save the caller owns (`chooseSponsorFlow`, and
 * rc.36's "signSafest" deadline rule in `lapseSponsorOffers`): the deal
 * from the offer, its fixed part, the news, and the founding partner's
 * handover. The offer must be on the desk.
 */
function signSponsorOfferInPlace(save: CareerSave, sponsorId: string): void {
  const offer = save.sponsorOffers!.find((o) => o.sponsorId === sponsorId)!;
  save.flags[ACH_FLAGS.sponsorSigned] = true;
  // The renewal is taken: a demotion it carried is spent.
  delete save.sponsorDemotedSlot;
  if (offer.terms) {
    const terms: SponsorTerms = structuredClone(offer.terms);
    delete terms.decideBy;
    delete terms.demoted;
    // v2.0 (C1): the contract goal counts from the signing day.
    for (const g of terms.goals) if (isContractGoal(g)) g.from = { seasonIndex: save.clock.seasonIndex, day: save.clock.day };
    save.sponsor = { ...offer, terms, progress: 0, hitThisSplit: false, missedCount: 0 };
    save.sponsorOffers = null;
    // The fixed part on signing (Steady, Balanced); Bold's is the milestone.
    if (terms.fixedKind === "signing" && terms.fixed > 0) {
      terms.fixedPaid = true;
      save.finances = pushLedger(save.finances, {
        seasonIndex: save.clock.seasonIndex,
        week: weekOfDay(save.clock.day),
        day: save.clock.day,
        kind: "sponsorSigning",
        amount: terms.fixed,
        refName: offer.sponsorId,
      });
    }
  } else {
    // An offer from before rc.34 (a save's load converts them; kept for safety): rc.33's rules.
    save.sponsor = { ...offer, progress: 0, hitThisSplit: false, missedCount: 0 };
    save.sponsorOffers = null;
    save.finances = pushLedger(save.finances, {
      seasonIndex: save.clock.seasonIndex,
      week: weekOfDay(save.clock.day),
      day: save.clock.day,
      kind: "sponsorSigning",
      amount: offer.basePerSplit * CAREER_SPONSOR.signingBonusSplits,
      refName: offer.sponsorId,
    });
  }
  pushNews(save, {
    type: "org",
    priority: 2,
    titleKey: "sponsorSigned",
    params: { org: save.identity.orgName, name: offer.sponsorId },
  });
  // rc.32 (M3): past its minimum term, the first real deal ends the founding partner.
  // rc.34 (S6): it hands over over two splits instead (beginFoundingHandover).
  if (foundingPartnerEnds(save.foundingPartner, careerSeasonOf(save), true)) beginFoundingHandover(save);
  // v2.0 (C1): a deal with free bootcamps starts the first one on signing.
  startSponsorBootcamp(save);
}

/**
 * v2.0 (C1): the sponsor's free bootcamp runs by itself — no purchase. On the
 * first day of a split (the rollover, a split boundary) and on signing, a
 * deal with free bootcamps left this season (sponsorFreeBootcampsOf) starts
 * one when no camp ran this split: the same edge, span and chemistry credit
 * as a bought camp of the org's tier, at no cost. `finances.bootcampFromSponsor`
 * tells the UI whose camp is running (sponsorBootcampOf reads the whole state).
 */
function startSponsorBootcamp(save: CareerSave): boolean {
  const fin = save.finances;
  const allowance = sponsorFreeBootcampsOf(save.sponsor);
  if (allowance <= 0 || fin.freeBootcampsUsedThisSeason >= allowance) return false;
  if (save.activeEvent || fin.bootcampUsedThisSplit || fin.bootcampSharp > 0) return false;
  if (save.phase !== "running") return false;
  const tier = Math.max(1, bootcampTierFor(gateRepOf(save))) as 1 | 2;
  const camp = CAREER_GEAR.bootcamp[tier - 1];
  const lastsSplit = CAREER_GEAR.bootcampSpan === "split";
  fin.freeBootcampsUsedThisSeason += 1;
  fin.bootcampSharp = camp.sharpRating * (lastsSplit ? CAREER_GEAR.bootcampSplitEdgeShare : 1);
  fin.bootcampUntil = lastsSplit ? { seasonIndex: save.clock.seasonIndex, day: splitEndDayFor(save.clock.day, seasonModelOf(save)) } : null;
  fin.bootcampUsedThisSplit = true;
  fin.bootcampFromSponsor = true;
  for (const p of save.squad) p.splitsTogether += camp.chemistryCredit;
  // The first one a career ever gets is a bombshell (an unlock nobody buys); the rest are plain mail.
  const first = !save.flags.sponsorBootcampSeen;
  save.flags.sponsorBootcampSeen = true;
  pushMail(save, {
    kind: "sponsor",
    titleKey: "sponsorBootcamp",
    bodyKey: "sponsorBootcamp",
    params: { name: save.sponsor!.sponsorId, tier, left: allowance - fin.freeBootcampsUsedThisSeason, perSeason: allowance },
    fromKey: "sponsor",
    linkTo: "/career#career-progression",
    ...(first ? { headline: true as const } : {}),
  });
  return true;
}

/** v2.0 (C1): the sponsor's free bootcamps, as the UI shows them. */
export interface SponsorBootcampView {
  /** Free bootcamps a season the running deal grants (0 = the perk is not held). */
  perSeason: number;
  /** Used this season, and still to come. */
  used: number;
  left: number;
  /** The sponsor's camp is running now, through `until` (the split's last day). */
  active: boolean;
  until: { seasonIndex: number; day: number } | null;
  /** When the next free one starts by itself: the next split, the next season, or never (no perk / none left and the deal ends). */
  next: "nextSplit" | "nextSeason" | null;
}

export function sponsorBootcampOf(save: CareerSave): SponsorBootcampView {
  const fin = save.finances;
  const perSeason = sponsorFreeBootcampsOf(save.sponsor);
  const used = Math.min(perSeason, fin.freeBootcampsUsedThisSeason ?? 0);
  const left = Math.max(0, perSeason - used);
  const active = Boolean(fin.bootcampFromSponsor) && fin.bootcampSharp > 0;
  const week = weekOfDay(save.clock.day);
  const lastSplit = week >= 21;
  return {
    perSeason,
    used,
    left,
    active,
    until: active ? (fin.bootcampUntil ?? null) : null,
    next: perSeason <= 0 ? null : left > 0 && !lastSplit ? "nextSplit" : "nextSeason",
  };
}

// ---------------------------------------------------------------------------
// Squad management
// ---------------------------------------------------------------------------

export function setStartersFlow(
  input: CareerSave,
  starterIds: [string, string, string],
): FlowResult {
  // R40 review: the event's team froze at startEvent (a Major / Worlds pauses
  // overnight) — the lineup is locked until the event ends, so a change can
  // never look like it applies to Sunday's playoffs.
  if (input.activeEvent) return { save: input, error: "eventLocked" };
  const save = clone(input);
  const ids = new Set(starterIds);
  if (ids.size !== 3) return { save: input, error: "invalid" };
  for (const id of starterIds) {
    if (!save.squad.some((p) => p.id === id)) return { save: input, error: "invalid" };
  }
  save.starterIds = starterIds;
  syncSquadRoles(save);
  return { save };
}

export function setTrainingFocusFlow(
  input: CareerSave,
  playerId: string,
  focus: SquadPlayer["trainingFocus"],
): CareerSave {
  const save = clone(input);
  const p = save.squad.find((x) => x.id === playerId);
  if (p) p.trainingFocus = focus;
  return save;
}

export function setTrainingIntensityFlow(
  input: CareerSave,
  playerId: string,
  intensity: SquadPlayer["trainingIntensity"],
): CareerSave {
  const save = clone(input);
  const p = save.squad.find((x) => x.id === playerId);
  if (p) p.trainingIntensity = intensity;
  return save;
}

// ---------------------------------------------------------------------------
// Save migration (v1 week clock → v2 day clock + gear + mail)
// ---------------------------------------------------------------------------

/**
 * Upgrade a persisted save in place to saveVersion 2. Additive-forever
 * policy: derive the day clock from the old week, map the facilities scalar
 * onto the gear ladder, seed the new fields. Safe to call on any save.
 */
export function migrateSaveToV2(raw: unknown): CareerSave | null {
  if (!raw || typeof raw !== "object") return null;
  const save = raw as CareerSave & {
    clock: { seasonIndex: number; week?: number; day?: number };
    finances: CareerSave["finances"] & {
      facilities?: number;
      psychologist?: boolean;
      bootcampSharp: number | boolean;
    };
    pendingOffers: (TransferOffer & { resolveWeek?: number })[];
  };
  if ((save.saveVersion ?? 1) >= 2) return save as CareerSave;

  const week = Math.max(1, Math.min(CAREER_CALENDAR.weeksPerSeason, save.clock.week ?? 1));
  save.clock = {
    seasonIndex: save.clock.seasonIndex ?? 0,
    day: (week - 1) * CAREER_CALENDAR.daysPerWeek + 1,
  };

  const fac = save.finances.facilities ?? 0;
  save.finances.gear = {
    peripherals: fac >= 1,
    monitors: fac >= 1,
    pcs: fac >= 2,
    perfCenter: fac >= 3,
    psychologist: !!save.finances.psychologist,
  };
  delete save.finances.facilities;
  delete save.finances.psychologist;
  save.finances.bootcampSharp =
    typeof save.finances.bootcampSharp === "boolean"
      ? save.finances.bootcampSharp
        ? CAREER_GEAR.bootcamp[1].sharpRating
        : 0
      : (save.finances.bootcampSharp ?? 0);
  save.finances.freeBootcampsUsedThisSeason ??= 0;

  save.mail ??= [];
  save.scrimsThisWeek ??= 0;
  save.seq ??= (save.news?.length ?? 0) + 1000;
  for (const p of save.squad ?? []) {
    p.trainingIntensity ??= "normal";
  }

  const fixDef = (def: (CareerEventDef & { day?: number }) | null) =>
    def ? { ...def, day: def.day ?? eventDayFor(def.week) } : null;
  save.pendingEventDef = fixDef(save.pendingEventDef);
  save.unofficialOffer = fixDef(save.unofficialOffer);
  if (save.activeEvent) {
    save.activeEvent.def = fixDef(save.activeEvent.def)!;
  }
  for (const offer of save.pendingOffers ?? []) {
    if (offer.resolveDay === undefined) {
      const w = offer.resolveWeek ?? weekOfDay(save.clock.day);
      offer.resolveDay = w * CAREER_CALENDAR.daysPerWeek;
      delete offer.resolveWeek;
    }
  }

  save.saveVersion = 2;
  return save as CareerSave;
}

/**
 * v0.3 additive migration: scrim scheduling/log, the transfer wire,
 * negotiation + bid bookkeeping. Runs after migrateSaveToV2 (chain in the
 * store); safe to call on any save.
 */
export function migrateSaveToV3(raw: unknown): CareerSave | null {
  const save = migrateSaveToV2(raw);
  if (!save) return null;
  if ((save.saveVersion ?? 2) >= 3) return save;

  save.scheduledScrims ??= [];
  save.scrimLog ??= [];
  save.transferLog ??= [];
  save.negotiationTries ??= {};
  save.bidsThisWindow ??= 0;
  save.lastBidDay ??= -99;

  save.saveVersion = 3;
  return save;
}

/**
 * v2.0 (R40) additive migration — the weekend calendar (qualifier Saturday,
 * regional Sunday, Major/Worlds over Saturday + Sunday). Chained after
 * migrateSaveToV3; the store runs it in `migrate` AND on every rehydrate, so
 * it is idempotent and gated by saveVersion (the zustand persist version
 * stays 3 — frozen by persistContract.test.ts). Never a reset:
 *  - pending qualifier (the pre-R40 midweek day 3) → re-dated to that week's Saturday,
 *    Swiss-only format.
 *  - pending regional (old Saturday) while the clock is on/before Sunday →
 *    re-dated to Sunday (a lobby already open on Saturday re-opens Sunday).
 *  - pending Major/Worlds → unchanged (Saturday Swiss, Sunday playoffs).
 *  - active legacy qualifier → Swiss-only (`asSwissOnly`): a Swiss still in
 *    progress ends at its end; one already played ends there and then — any
 *    playoff rounds are dropped, placements come from the Swiss, so no
 *    qualifier champion is ever produced. Its `def.day` stays the day it
 *    actually started — and so does its `pendingEventDef` copy (an event in
 *    progress is never re-dated, so the agenda lists it once).
 *  - active Major/Worlds → unchanged: it pauses at the Swiss end like a new
 *    one; one ALREADY into its playoffs simply finishes on Saturday.
 *  - history (eventResults incl. old qualifier rows, news, qualifiedRefs) is
 *    left exactly as it is; AI events the old layout already resolved this
 *    week are never re-run (resolveAiEvent is idempotent by event id).
 */
export function migrateSaveToV4(raw: unknown): CareerSave | null {
  const save = migrateSaveToV3(raw);
  if (!save) return null;
  if ((save.saveVersion ?? 3) >= 4) return save;

  const day = save.clock?.day ?? 1;
  const redate = (def: CareerEventDef | null | undefined): CareerEventDef | null => {
    if (!def) return null;
    if (def.tier === "qualifier") {
      const saturday = qualifierDayFor(def.week);
      return day <= saturday ? { ...def, day: saturday, format: "swissOnly" } : { ...def, format: "swissOnly" };
    }
    if (def.tier === "regional") {
      const sunday = regionalDayFor(def.week);
      return day <= sunday ? { ...def, day: sunday } : def;
    }
    return def;
  };
  const ev = save.activeEvent;
  if (ev && ev.def.tier === "qualifier") {
    ev.def = { ...ev.def, format: "swissOnly" };
    ev.tournament = asSwissOnly(ev.tournament);
  }
  // startEvent never clears pendingEventDef: an event already in progress
  // keeps ONE def — the day it actually started — so the agenda never shows
  // it twice (its own day + the re-dated copy).
  save.pendingEventDef =
    ev && save.pendingEventDef?.id === ev.def.id ? { ...ev.def } : redate(save.pendingEventDef);

  save.saveVersion = 4;
  return save;
}

/**
 * rc.30: upgrade a persisted save in place to saveVersion 5. Additive and
 * idempotent, gated by saveVersion (persist version 3 stays frozen):
 *  - A4: the world's one-time repair (worldSim.repairLegacyWorld — one roster
 *    per player, one gamertag per player in a region; a no-op on a clean
 *    world) with one news line when it changed anything. IDs, the squad,
 *    contracts, results and cards are untouched.
 *  - direct-8: a save inside a regional week whose Monday commit predates
 *    rc.30 gets that week's seeding from the commit it already made (the
 *    qualifier it plays or played → outside the 8; the regional it holds
 *    without one → inside), so Saturday and Sunday cannot re-seed the user.
 */
/** v2.0.26: the newest `saveVersion` this build writes and can load (what
 *  `migrateSaveToV5` upgrades to). A save from outside the play loop (the account
 *  copy, an imported file) with a higher one is refused, never downgraded. */
export const CURRENT_SAVE_VERSION = 5;

export function migrateSaveToV5(raw: unknown): CareerSave | null {
  const save = migrateSaveToV4(raw);
  if (!save) return null;
  backfillEconomyOnLoad(save); // rc.32: every load, idempotent, no version bump
  repairMoneyOnLoad(save); // rc.33: every load, idempotent, no version bump
  repairHqOnLoad(save); // rc.34: every load, idempotent, no version bump
  repairGamePlanOnLoad(save); // R470: every load, idempotent, no version bump (before the training's, which reads it)
  repairTrainingOnLoad(save); // rc.34 (DEV-03 T8): every load, idempotent, no version bump
  repairLoanOnLoad(save); // rc.34: every load, idempotent, no version bump
  repairSponsorsOnLoad(save); // rc.34: every load, idempotent, no version bump
  repairFoundingShareOnLoad(save); // rc.34 review: every load, idempotent, no version bump
  repairWeekendState(save); // rc.36 (SUN-01): every load, idempotent, no version bump
  repairFollowState(save); // rc.36 (SUN-03): every load, idempotent, no version bump
  repairCommunicationsOnLoad(save);
  repairEstablishedOnLoad(save); // rc9 org (R225): every load, idempotent, no version bump
  repairFanFeedOnLoad(save); // rc9 STORIES (R254): every load, idempotent, no version bump
  if ((save.saveVersion ?? 4) >= 5) return save;

  const repair = repairLegacyWorld(save.world, {
    seasonIndex: save.clock.seasonIndex,
    careerSeed: save.careerSeed,
    userSquad: save.squad,
  });
  save.world = repair.world;
  const fixes = repair.reseated + repair.renamed;
  if (fixes > 0) pushNews(save, { type: "org", priority: 1, titleKey: "registryRepair", params: { n: fixes } });

  backfillWeekSeeding(save);
  save.saveVersion = 5;
  return save;
}

/**
 * rc.32 (ECONOMY-CONTRACT M3 — provisional): the economy's additive load
 * step, run by migrateSaveToV5 on every load BEFORE its saveVersion gate
 * (idempotent; persist version 3 and saveVersion 5 unchanged). A save from
 * before rc.32 still in season index ≤ CAREER_SPONSOR.founding.
 * throughSeasonIndex that never signed a sponsor gets the founding partner,
 * sized on its wage bill at this load and announced once in the inbox;
 * every other one records `null` (decided: none). Nothing else moves: IDs,
 * contracts, the Backer and the progress are as saved; `loanBreaches` reads
 * from `loanUsed` until the next breach writes it.
 * rc.33 (ECO-07): with `founding.enabled` off nothing is granted — an
 * undecided save records `null`; a deal already running is left to run
 * (`founding.honourRunning`).
 */
export function backfillEconomyOnLoad(save: CareerSave): void {
  if (save.foundingPartner !== undefined) return;
  if (!CAREER_SPONSOR.founding.enabled) {
    save.foundingPartner = null;
    return;
  }
  if (!save.clock || !Array.isArray(save.squad) || !save.finances) return;
  save.flags ??= {};
  save.mail ??= [];
  const neverSigned =
    !realDealSigned(save) &&
    !(save.finances.ledger ?? []).some((l) => l.kind === "sponsorSigning" || l.kind === "sponsorBase");
  if (save.phase !== "ended" && careerSeasonOf(save) <= CAREER_SPONSOR.founding.throughSeasonIndex && neverSigned) {
    openFoundingPartner(save);
  } else {
    save.foundingPartner = null;
  }
}

/**
 * rc.33 (Etapa 2b part 3, front A): the money's one-time load repair, run by
 * migrateSaveToV5 on every load next to backfillEconomyOnLoad (idempotent;
 * persist version 3 and saveVersion 5 unchanged):
 *  - ECO-12: rc.32's "List for sale" and late signing are withdrawn — an
 *    open listing and a late-signing window are cleared, and an offer a
 *    listing drew stays as a plain bid (accept, decline or let it lapse).
 *  - UX-07: a save without a Monday balance ring gets one, seeded only from
 *    the Mondays its ledger tail really booked (economy.mondayBalancesFromLedger);
 *    from here the Monday funnel records each Monday.
 * Nothing else moves: rc.32's breach counter stays as it was (the next
 * breach reads rc.33's rules — ECO-08), a running founding partner keeps
 * paying (ECO-07), and old mails keep their text.
 */
export function repairMoneyOnLoad(save: CareerSave): void {
  if (!save.finances) return;
  if (save.saleListings !== undefined) delete save.saleListings;
  if (save.lateSigning !== undefined) delete save.lateSigning;
  if (Array.isArray(save.pendingOffers) && save.pendingOffers.some((o) => o.listing !== undefined)) {
    save.pendingOffers = save.pendingOffers.map((o) => {
      if (o.listing === undefined) return o;
      const plain = { ...o };
      delete plain.listing;
      return plain;
    });
  }
  if (save.finances.balanceRing === undefined) {
    save.finances.balanceRing = mondayBalancesFromLedger({
      balance: save.finances.balance,
      ledger: save.finances.ledger ?? [],
    });
  }
}

/**
 * rc.34 (Etapa 3, front G — UX-01f): HQ's one-time load repair, run by
 * migrateSaveToV5 on every load next to repairMoneyOnLoad (idempotent;
 * persist version 3 and saveVersion 5 unchanged). A bootcamp edge an rc.33
 * save armed under the one-event rule (no `bootcampUntil`) gets the
 * split-long camp's end date (decision 5-A: it lasts to the next split
 * boundary — the camp was bought this split, and no official event has spent
 * it yet). Nothing else moves: the parked decisions and the "New" state are
 * optional fields an rc.33 save simply lacks (nothing parked, nothing new).
 */
export function repairHqOnLoad(save: CareerSave): void {
  const fin = save.finances;
  if (!fin || !save.clock || CAREER_GEAR.bootcampSpan !== "split") return;
  if ((fin.bootcampSharp ?? 0) > 0 && fin.bootcampUntil === undefined) {
    fin.bootcampUntil = { seasonIndex: save.clock.seasonIndex, day: splitEndDayFor(save.clock.day, seasonModelOf(save)) };
  }
}

/**
 * rc.34 (Miguel, 31/10): the emergency loan's one-time load repair, run by
 * migrateSaveToV5 on every load next to repairMoneyOnLoad (idempotent;
 * persist version 3 and saveVersion 5 unchanged). An rc.32/rc.33 career that
 * still owes the Emergency Backer now owes the bank: the debt becomes the
 * emergency loan as it stands, due CAREER_LOAN.emergency.deadlineWeeks
 * Mondays from this load's week (the update's, not the old rescue's — the
 * rule is new), announced once (a mail and the modal notice). The breach
 * counter stays as history; a running rescue partner keeps paying to its own
 * end as the investor; the investor never joins this loan (it is not new)
 * nor a later one (`loanUsed` reads as the first loan taken). An ended
 * career, a cleared debt, a loan that already has its deadline, or the
 * deadline switched off (null): nothing moves.
 */
export function repairLoanOnLoad(save: CareerSave): void {
  const loan = save.finances?.loan;
  if (!loan || loan.deadline || save.phase === "ended" || !save.clock) return;
  const weeks = deadlineWeeksFor(save.difficulty);
  if (weeks === null) return;
  const now = { seasonIndex: save.clock.seasonIndex, week: weekOfDay(save.clock.day) };
  const implied = CAREER_LOAN.emergency.warnWeeks.filter((w) => w >= weeks);
  save.finances.loan = {
    ...loan,
    deadline: mondayAfter(now, weeks),
    openedAt: loan.openedAt ?? now,
    topUps: loan.topUps ?? 0,
    ...(implied.length > 0 ? { warned: implied } : {}),
  };
  save.finances.emergencyLoans ??= emergencyLoansOf(save.finances);
  save.flags ??= {};
  save.mail ??= [];
  const params: Record<string, string | number> = {
    owed: loan.remaining,
    garnishPct: Math.round(CAREER_LOAN.garnishRate[save.difficulty] * 100),
    salePct: Math.round(CAREER_LOAN.saleGarnishRate * 100),
    lock: CAREER_LOAN.lockCommitments ? 1 : 0,
    ...deadlineParamsOf(save, save.finances.loan.deadline ?? null),
    ...nextBreachParamsOf(save),
  };
  pushMail(save, {
    kind: "finance",
    titleKey: "loanTakenOver",
    bodyKey: "loanTakenOver",
    params,
    fromKey: "bank",
    linkTo: "/career/finances",
  });
  pushMoneyNotice(save, "loanTakenOver", params);
}

/**
 * rc.34 (ECO-04): the sponsors' one-time load repair, run by migrateSaveToV5
 * on every load next to repairMoneyOnLoad (idempotent; persist version 3
 * and saveVersion 5 unchanged). Offers from before rc.34 still pending (no
 * `terms`) become an rc.34 decision made today — three profiles at the best
 * tier the reputation allows, their first split the next one with all its
 * events ahead — so the comparison card has something to compare; an ended
 * career drops them. A running deal from before rc.34 is left alone: it
 * runs to its end on its old rules. Nothing else moves.
 *
 * rc.34 review: rc.33's renewal after three misses came one tier lower (its
 * patience meter: the best offer below the tier the reputation allows) —
 * the converted decision keeps that demotion.
 */
export function repairSponsorsOnLoad(save: CareerSave): void {
  if (!Array.isArray(save.sponsorOffers) || save.sponsorOffers.length === 0) return;
  if (save.sponsorOffers.every((o) => o.terms)) return;
  if (save.phase === "ended" || save.sponsor || !save.clock || !save.world?.orgs || !Array.isArray(save.squad)) {
    save.sponsorOffers = null;
    return;
  }
  save.mail ??= [];
  save.flags ??= {};
  const best = Math.max(...save.sponsorOffers.map((o) => o.tier ?? 1));
  offerSponsorDecision(save, best < offerTierFor(save.reputation ?? 0, false));
}

/**
 * rc.34 review (Miguel, 31/10: "starting players get no percentage"): the
 * founders' prize share, a one-line load repair run by migrateSaveToV5 on
 * every load (idempotent; persist version 3 and saveVersion 5 unchanged).
 * rc.34 writes a founding deal with no share (squadFromOffer); an rc.33 save
 * kept the share each founder asked (2–6 %) and an older one none at all
 * (the pre-rc.33 team share), until his renewal. While a founder's FOUNDING
 * deal still runs — on the founding squad, joined in season 0, the founding
 * deal's end season — its share is 0. A renewed deal ends later and keeps
 * what it signed; anyone else is untouched.
 */
export function repairFoundingShareOnLoad(save: CareerSave): void {
  if (!Array.isArray(save.squad) || !save.clock) return;
  const founders = save.foundingSquadIds ?? [];
  if (careerSeasonOf(save) > FOUNDING_DEAL_END_SEASON) return;
  const start = startSeasonOf(save);
  for (const p of save.squad) {
    if (!founders.includes(p.id) || p.joinedSeason !== start || p.contractEndSeason !== start + FOUNDING_DEAL_END_SEASON) continue;
    if (p.prizeSharePct !== 0) p.prizeSharePct = 0;
  }
}

/** rc.30 (direct-8): the in-flight regional week's seeding, rebuilt from its commit (migrateSaveToV5). */
function backfillWeekSeeding(save: CareerSave): void {
  const { seasonIndex, day } = save.clock;
  const week = weekOfDay(day);
  const region = save.identity.region;
  const q = qualifierDefsForWeek(seasonIndex, week, seasonModelOf(save)).find((d) => d.region === region);
  if (!q || committedSeedingFor(save.competition, { region, seasonIndex, week })) return;
  const regional = regionalForQualifier(q);
  const outside = isUsersOwnEvent(save, q) || userResultFor(save, q.id) !== null;
  const inside =
    !outside && regional !== null && (isUsersOwnEvent(save, regional) || userResultFor(save, regional.id) !== null);
  if (!outside && !inside) return; // no commit on file: the live preview stands
  const live = liveUserSeeding(save);
  const seeding = live.direct.includes("user") === inside ? live : moveUserAcrossLine(live, inside);
  save.competition.weekSeeding = { seasonIndex, week, region, ...seeding };
}

/** The same seeding with the user on the other side of the direct-8 line (8 stay direct). */
function moveUserAcrossLine(
  seeding: { direct: string[]; rest: string[] },
  toDirect: boolean,
): { direct: string[]; rest: string[] } {
  const direct = seeding.direct.filter((r) => r !== "user");
  const rest = seeding.rest.filter((r) => r !== "user");
  if (toDirect) {
    const bumped = direct.length >= CAREER_QUALIFIER.directSlots ? direct.splice(CAREER_QUALIFIER.directSlots - 1) : [];
    return { direct: [...direct, "user"], rest: [...bumped, ...rest] };
  }
  const promoted = rest.splice(0, Math.max(0, CAREER_QUALIFIER.directSlots - direct.length));
  return { direct: [...direct, ...promoted], rest: ["user", ...rest] };
}

const CLUB_REGIONS = Object.keys(CAREER_CLUB.leagueSize) as Region[];

// ===========================================================================
// Club era (R268–R276, docs/club-era/SPEC-ENGINE.md §2–§3): the store side of
// the Club Championship. The engine (engine/career/clubEra) decides the
// membership, the fields, the tables and the money; this section calls it on
// the right days and tells the player. Nothing here runs in a classic season.
// ===========================================================================

/** Seeding strength: the squad's average overall (the user's own read, approxUserRating, uses the same scale). */
export function clubStrengthOf(save: CareerSave): (ref: string) => number {
  const cache = new Map<string, number>();
  return (ref) => {
    let v = cache.get(ref);
    if (v === undefined) {
      if (ref === "user") v = approxUserRating(save);
      else if (isLocalRef(ref) || !save.world.orgs[ref]) v = 0;
      else {
        v = orgTeamFor(ref, {
          world: save.world,
          seasonIndex: save.clock.seasonIndex,
          careerSeed: save.careerSeed,
          difficulty: save.difficulty,
        }).rating.avgPlayerOverall;
      }
      cache.set(ref, v);
    }
    return v;
  };
}

function clubOrgsByRegion(save: CareerSave): Partial<Record<Region, string[]>> {
  const out: Partial<Record<Region, string[]>> = {};
  for (const org of Object.values(save.world.orgs)) (out[org.region] ??= []).push(org.ref);
  for (const list of Object.values(out)) list!.sort();
  return out;
}

/** The season's club state, opened on its first visit (partners, R271, R272). Null in a classic season. */
function ensureClubSeason(save: CareerSave): ClubSeasonState | null {
  if (seasonModelOf(save) !== "club") return null;
  const seasonIndex = save.clock.seasonIndex;
  const current = save.competition.club;
  if (current && current.seasonIndex === seasonIndex) return current;
  const club = clubSeasonDraftOf(save);
  save.competition.club = club;
  save.competition.clubPrev = null;
  return club;
}

/** The club state a season opens with (pure: nothing is stored). */
function clubSeasonDraftOf(save: CareerSave): ClubSeasonState {
  const seasonIndex = save.clock.seasonIndex;
  const last = save.history.filter((h) => h.seasonIndex === seasonIndex - 1).slice(-1)[0];
  const club = initClubSeason({
    seasonIndex,
    orgsByRegion: clubOrgsByRegion(save),
    strength: clubStrengthOf(save),
    user: {
      region: save.identity.region,
      takenRef: save.world.userOrgRef ?? null,
      lastRegionRank: last ? last.userRegionRank : null,
    },
    previous: save.competition.clubPrev ?? null,
  });
  // rc.3 (D7): the season plays the pyramid template (an rc.2 season in progress keeps none).
  return clubPyramidOf(save) ? { ...club, pyramid: true, cup: {}, series: {}, seriesUser: { withdrawn: [], accepted: [] } } : club;
}

/**
 * Club era (stage B, B1.3–B1.4): what the goal models read of the user's club
 * season (its region, and whether it holds a partner seat), or null in a
 * classic season. Before the season's club state opens (a goal set at the
 * rollover), the state it will open with is drawn without being stored.
 */
export function clubGoalInputOf(
  save: CareerSave,
): { region: Region; partner: boolean; seated?: true; pyramid?: true; pressure?: { gap: number; share: number; max: number } } | null {
  if (seasonModelOf(save) !== "club") return null;
  const region = save.identity.region;
  const current = save.competition.club;
  const club = current && current.seasonIndex === save.clock.seasonIndex ? current : clubSeasonDraftOf(save);
  const partner = clubUserStatus(club, region) === "partner";
  // R451 (P2): a league seat held before the League Open (kept, promoted, or the Kick-Off title).
  const seated = !partner && (directLeagueSeatsOf(club, region).includes("user") || clubUserStatus(club, region) === "league");
  // R451 (C1): the goals read the games as the favourite pressure plays them.
  const pressure = CAREER_CLUB.favouritePressure[save.difficulty];
  return { region, partner, ...(seated ? { seated: true as const } : {}), ...(club.pyramid ? { pyramid: true as const } : {}), ...(pressure ? { pressure } : {}) };
}

/** Club era (R276): the first club season's inbox — the Worlds 2026 recap (day 1) and the announcement (day 3). */
function clubSeasonOpeningNews(save: CareerSave): void {
  const { seasonIndex, day } = save.clock;
  if (seasonModelOf(save) !== "club" || seasonIndex !== save.clubEraFrom) return;
  const C = CAREER_CLUB.calendar;
  // R312: both are headlines (the pop-up opens them as articles). The real Worlds 2026 recap is a
  // takeover's: a founded club played its own Worlds that year (its season review told it).
  const ownWorlds = save.history.some((h) => h.seasonIndex === seasonIndex - 1);
  if (day === C.recapDay && seasonIndex === CAREER_CLUB.fromSeasonIndex && !ownWorlds) {
    pushNews(save, { type: "result", priority: 2, titleKey: "clubRecap2026", headline: true });
  }
  if (day === C.announceDay) {
    pushNews(save, { type: "milestone", priority: 3, titleKey: "clubAnnounce", headline: true });
  }
}

/** The user's region's competition name for a seat (news params). */
function clubSeatEventName(kind: "league" | "chal", region: Region): string {
  return clubEventDef(0, { kind, region, round: 1 }).name.replace(/ · .*$/, "");
}

/**
 * Club era: the Monday's club business, before the week's commit — the
 * invites (W3), each Open's draw and the user's open phase (the Swiss week),
 * London's bracket (W9), the league seats (the first league week), the
 * league tables' settlement, the Club Finale field (W26).
 */
function clubMonday(save: CareerSave, week: number): void {
  const start = ensureClubSeason(save);
  if (!start) return;
  let club = start;
  const seasonIndex = save.clock.seasonIndex;
  const C = CAREER_CLUB.calendar;
  const region = save.identity.region;
  const strength = clubStrengthOf(save);
  const orgs = clubOrgsByRegion(save);
  const season = seasonLabelFor(seasonIndex);

  if (week === C.invitesWeek) {
    const partner = clubUserStatus(club, region) === "partner";
    // Stage B (W3 card): a partner's London seed (2027's real bracket) and league; a non-partner's next Open and its Saturday.
    const seed = partner ? london2027SeedOf(club, "user") : null;
    const openKind = CAREER_CLUB.kickoffRegions.includes(region) ? "kopen" : "lopen";
    const openWeek = openKind === "kopen" ? (C.kickoffSwissWeek[region] ?? C.leagueOpenSwissWeek) : C.leagueOpenSwissWeek;
    const openDate = dateOfDay(seasonIndex, firstDayOfWeek(openWeek) + C.matchdayDow - 1, "club");
    pushNews(save, {
      type: "milestone",
      priority: 3,
      titleKey: partner ? "clubInvited" : "clubNotInvited",
      params: partner
        ? { org: save.identity.orgName, season, clubEvent: `league:${region}`, ...(seed ? { seed } : {}) }
        : { org: save.identity.orgName, season, clubEvent: `${openKind}:${region}`, dateD: openDate.d, dateM: openDate.m },
    });
  }

  // The Opens' draw (the Swiss week's Monday): the user's open phase first.
  for (const r of CLUB_REGIONS) {
    for (const kind of ["kopen", "lopen"] as const) {
      if (kind === "kopen" && !CAREER_CLUB.kickoffRegions.includes(r)) continue;
      const swissWeek = kind === "kopen" ? C.kickoffSwissWeek[r] : C.leagueOpenSwissWeek;
      const key = openKeyFor(seasonIndex, kind, r);
      if (week !== swissWeek || club.opens[key]) continue;
      const seated =
        clubUserStatus(club, region) === "partner" ||
        (kind === "lopen" && directLeagueSeatsOf(club, r).includes("user"));
      // rc.3 (§2.3, R280): the Regional Series top 4 at the W12 cut go straight to the League Open's Swiss.
      const forced = kind === "lopen" ? (club.series?.[r]?.opensSeeds ?? []) : [];
      let gate: ClubOpenState["gate"];
      if (r === region && !seated && forced.includes("user")) {
        gate = { passed: true, wins: 0, losses: 0, seeded: true };
      } else if (r === region && !seated) {
        const def = clubEventDef(seasonIndex, { kind, region: r, phase: "swiss", group: 1 });
        if (squadIsShort(save)) {
          gate = { passed: false, wins: 0, losses: 0 };
        } else {
          const { team } = userTeamForEvent(save, def);
          const anchor = save.competition.localAnchor?.rating ?? approxUserRating(save);
          const rng = createRng(deriveSeed(save.careerSeed, `clubgate:${key}`));
          const opponents = rng
            .shuffle(localSceneRefs(r, seasonIndex))
            .slice(0, CAREER_CLUB.openGate.series)
            .map((ref) =>
              localTeamFor(ref, {
                careerSeed: save.careerSeed,
                seasonIndex,
                difficulty: save.difficulty,
                anchor,
                region: r,
                nameBankVersion: save.world.nameBankVersion,
              }),
            );
          gate = runOpenGate(team, opponents, save.difficulty, rng);
        }
        const name = clubEventDef(seasonIndex, { kind, region: r, phase: "finals" }).name;
        pushNews(save, {
          type: "milestone",
          priority: 2,
          titleKey: gate.passed ? "clubGatePassed" : "clubGateFailed",
          params: { event: name, org: save.identity.orgName, wins: gate.wins, losses: gate.losses, clubEvent: `${kind}:${r}` },
        });
      }
      const entrants = openEntrantsFor(club, kind, r, {
        orgs: orgs[r] ?? [],
        strength,
        userIn: gate?.passed ?? false,
        seasonIndex,
        ...(forced.length ? { forced } : {}),
      });
      club = { ...club, opens: { ...club.opens, [key]: openStateFor(entrants, gate) } };
    }
  }

  if (week === C.londonWeek && !club.londonSlots) {
    club = { ...club, londonSlots: londonSlotsFor(club, strength) };
    // Club era (stage B, B1.6): the desk reports the region's London berths, as it does a Major field.
    pushDeskBerths(save, club.londonSlots!, clubEventDef(seasonIndex, { kind: "london" }));
    // London is the club era's Major (SPEC §4): the berth counts like a Major berth.
    if (club.londonSlots!.includes("user")) {
      gainRep(save, "majorQualify");
      save.flags[ACH_FLAGS.majorBerth] = true;
      checkSponsorGoals(save);
    }
  }

  // The league seats, once every League Open is played.
  if (week === C.leagueFirstWeek && Object.keys(club.league).length === 0) {
    const league: ClubSeasonState["league"] = {};
    const challenger: ClubSeasonState["challenger"] = {};
    const tables: ClubSeasonState["tables"] = { ...club.tables };
    for (const r of CLUB_REGIONS) {
      const open = club.opens[openKeyFor(seasonIndex, "lopen", r)];
      const seats = leagueSeatsFor(club, r, open?.order ?? open?.entrants ?? [], strength);
      league[r] = seats.league;
      challenger[r] = seats.challenger;
      tables[clubTableKey("league", r)] = emptyTable(seats.league);
      tables[clubTableKey("chal", r)] = emptyTable(seats.challenger);
    }
    club = { ...club, league, challenger, tables };
    const status = clubUserStatus(club, region);
    if (status !== "partner") {
      const kind = status === "league" ? "league" : "chal";
      pushNews(save, {
        type: "milestone",
        priority: 2,
        titleKey: status === "league" ? "clubLeagueSeat" : status === "challenger" ? "clubChallengerSeat" : "clubNoSeat",
        params: { org: save.identity.orgName, event: clubSeatEventName(kind, region), clubEvent: `${kind}:${region}` },
      });
    }
  }

  // A finished table pays the user's place and its reputation, once.
  for (const kind of ["league", "chal"] as const) {
    const key = clubTableKey(kind, region);
    const table = club.tables[key];
    if (!table || !tableComplete(table) || club.settled.includes(key)) continue;
    club = { ...club, settled: [...club.settled, key] };
    const rank = sortTable(table).findIndex((r) => r.ref === "user") + 1;
    if (rank < 1) continue;
    const name = clubSeatEventName(kind, region);
    const prize = prizeOf(save, club.pyramid
      ? clubTableEndPrize(kind, region, rank, seasonIndex, save.difficulty)
      : clubTablePrize(kind, region, rank, seasonIndex, save.difficulty));
    if (prize > 0) {
      const { fin } = applyPrize(save.finances, prize, {
        seasonIndex,
        week,
        day: save.clock.day,
        refName: name,
        difficulty: save.difficulty,
      });
      save.finances = fin;
      save.stats.totalPrize += prize;
    }
    // Club era (stage B, B1.5): the league title is the club season's regional title (achievements, title count).
    if (kind === "league" && rank === 1) {
      save.stats.titlesRegional += 1;
      noteUserTitle(save, "regional");
    }
    // The table's reputation reads as a regional placement (1st, 2nd, top 4, top 8, the rest).
    const placement: Placement = rank === 1 ? "champion" : rank === 2 ? "runner_up" : rank <= 4 ? "top4" : rank <= 8 ? "top8" : "swiss_exit";
    const repKind = eventRepKindFor(kind === "league" ? "regional" : "qualifier", placement, { t3CapReached: false });
    if (repKind) gainRep(save, repKind);
    pushNews(save, {
      type: "result",
      priority: 2,
      titleKey: "clubTableFinal",
      params: { event: name, org: save.identity.orgName, rank, size: table.length, clubEvent: `${kind}:${region}` },
    });
  }

  if (week === C.finaleFieldWeek && !club.finaleRefs) {
    club = { ...club, finaleRefs: finaleRefsFor(club) };
    pushDeskBerths(save, club.finaleRefs!, clubEventDef(seasonIndex, { kind: "finale" })); // B1.6: as the Worlds field
    if (clubUserStatus(club, region) === "partner" || clubUserStatus(club, region) === "league") {
      if (club.finaleRefs!.includes("user")) {
        gainRep(save, "worldsQualify");
        save.stats.worldsQualified += 1;
        pushNews(save, { type: "milestone", priority: 3, titleKey: "clubFinaleQualified" });
      } else {
        pushNews(save, { type: "milestone", priority: 2, titleKey: "clubFinaleMissed" });
        if (save.reputation >= CAREER_REP.lossWorldsMissAtRep) loseRep(save, CAREER_REP.lossWorldsMiss, "repDown");
      }
    }
  }
  if (club.pyramid) club = pyramidMonday(save, club, week);
  save.competition.club = club;
}

/**
 * Club era: the user's club event this week (the one whose field holds
 * "user"), committed on Monday. rc.3: a pyramid week can hold two (a
 * Wednesday Cup tie, then a Saturday round or a Sunday stop) — the earliest
 * still to play after `afterDay`; the next one commits when it is done.
 */
function clubUserEventFor(save: CareerSave, week: number, afterDay = 0): CareerEventDef | null {
  const club = save.competition.club;
  if (!club) return null;
  const defs = officialEventDefsForWeek(save.clock.seasonIndex, week, "club", clubPyramidOf(save))
    .map((def) => withClubOpening(def, club))
    .filter((def) => def.day > afterDay && !save.eventResults.some((r) => r.eventId === def.id))
    .sort((a, b) => a.day - b.day);
  for (const def of defs) {
    if (clubFieldRefsFor(def, club)?.includes("user")) return def;
  }
  return null;
}

/** Club era: a played club event (the user's or the AI's) into the season's club state. */
function ingestClubEvent(save: CareerSave, def: CareerEventDef, result: CompactEventResult, state: TournamentState): void {
  const club = save.competition.club;
  if (!def.club || !club) return;
  save.competition.club = applyClubResult(club, def, result, state);
  if (club.pyramid) pyramidResultNews(save, def, state);
  if (def.club.kind === "chalpo" && def.region === save.identity.region && state.playoffs?.championTeamId) {
    pushNews(save, {
      type: "milestone",
      priority: state.playoffs.championTeamId === "user" ? 3 : 1,
      titleKey: "clubPromoted",
      params: { org: nameOfRef(save, state.playoffs.championTeamId) },
    });
  }
}

/** Club era: at the season's review, the Club Points leaderboard pays the user's org (Attachment D), once. */
function settleClubLeaderboard(save: CareerSave): void {
  const club = save.competition.club;
  if (!club || club.leaderboardPaid) return;
  save.competition.club = { ...club, leaderboardPaid: true };
  const board = clubLeaderboard(club);
  const rank = board.findIndex((r) => r.ref === "user") + 1;
  if (rank < 1) return;
  // rc.3 (§2.4): the partner share's installments already paid part of it.
  const prize = Math.max(0, prizeOf(save, clubLeaderboardPrize(rank, save.clock.seasonIndex, save.difficulty)) - (club.shareAdvanced ?? 0));
  if (prize > 0) {
    const { fin } = applyPrize(save.finances, prize, {
      seasonIndex: save.clock.seasonIndex,
      week: weekOfDay(save.clock.day),
      day: save.clock.day,
      refName: "Club Points",
      difficulty: save.difficulty,
    });
    save.finances = fin;
    save.stats.totalPrize += prize;
  }
  pushNews(save, {
    type: "result",
    priority: 2,
    titleKey: "clubLeaderboard",
    params: { org: save.identity.orgName, rank, points: board[rank - 1].points, prize },
  });
}

// ===========================================================================
// Club era rc.3 (docs/club-era/SPEC-PYRAMID.md §2, R317–R334): the regional
// pyramid's store side — the Monday business, the user's results, the
// Series entry choice and the week's chained commits. The engine
// (engine/career/clubPyramid, clubEra) decides the fields and the money.
// Nothing here runs on an rc.2 club season (`club.pyramid` unset).
// ===========================================================================

/** rc.3: pay the user's club money (a fee, the partner share): prize income, like an event's prize. */
function payClubMoney(save: CareerSave, amount: number, refName: string): void {
  if (amount <= 0) return;
  const { fin } = applyPrize(save.finances, amount, {
    seasonIndex: save.clock.seasonIndex,
    week: weekOfDay(save.clock.day),
    day: save.clock.day,
    refName,
    difficulty: save.difficulty,
  });
  save.finances = fin;
  save.stats.totalPrize += amount;
}

/** rc.3: a club event of the user's on today's date (a Wednesday Cup tie costs the day's training). */
function clubMatchdayToday(save: CareerSave): boolean {
  const def = save.pendingEventDef;
  return Boolean(def?.club && def.day === save.clock.day && save.competition.club?.pyramid);
}

/**
 * rc.3: once a club event is done (played, or skipped), the week's next one
 * whose field holds the user is the commit — one event at a time, never two
 * on a day (the pyramid's events are on Wednesday, Saturday and Sunday).
 */
function commitNextClubEvent(save: CareerSave, afterDay: number): void {
  const club = save.competition.club;
  if (!club?.pyramid || save.pendingEventDef || save.activeEvent || save.phase !== "running") return;
  const def = clubUserEventFor(save, weekOfDay(save.clock.day), Math.max(afterDay, save.clock.day - 1));
  if (!def) return;
  save.pendingEventDef = def;
  rollUnavailability(save, def);
}

/** rc.3: a region's Series stop field drawn (or redrawn after the user's choice). */
function withSeriesField(save: CareerSave, club: ClubSeasonState, region: Region, stop: number, week: number): ClubSeasonState {
  const strength = clubStrengthOf(save);
  const series = club.series?.[region] ?? emptySeries();
  const field = seriesFieldFor(club, {
    region,
    seasonIndex: save.clock.seasonIndex,
    stop,
    week,
    candidates: pyramidCandidatesOf(clubOrgsByRegion(save)[region] ?? [], region, save.identity.region),
    strength,
    careerSeed: save.careerSeed,
    userIn: region === save.identity.region && seriesUserIn(club, region, stop, week),
  });
  const withField = (refs: string[]): ClubSeasonState => ({
    ...club,
    series: { ...club.series, [region]: { ...series, fields: { ...series.fields, [String(stop)]: refs } } },
  });
  // R480: a taken-over club's first stop is a knockout of eight (the usual 16 when the user withdrew).
  const opening = club.opening;
  if (!opening || opening.region !== region || opening.stop !== stop) return withField(field);
  if (!field.includes("user")) return { ...withField(field), opening: { ...opening, out: [] } };
  const rng = createRng(deriveSeed(save.careerSeed, `clubopening:${save.clock.seasonIndex}:${region}:${stop}`));
  const { slots, out } = openingKnockoutFor(field, strength, rng);
  return { ...withField(slots), opening: { ...opening, out } };
}

/** rc.3: a news date as day + month (the feed reads it in the player's language). */
function clubNewsDate(save: CareerSave, def: CareerEventDef): { dateD: number; dateM: number } {
  const d = dateOfDay(save.clock.seasonIndex, def.day, "club");
  return { dateD: d.d, dateM: d.m };
}

/**
 * rc.3 (§2.2–§2.4): the pyramid's Monday — the partner share's installment,
 * this week's Series stop fields (a partner's invitation), the Cup's field and
 * draws (W5, then the Monday after each round), the W12 cut and the Series
 * Finals' eight (W29).
 */
function pyramidMonday(save: CareerSave, start: ClubSeasonState, week: number): ClubSeasonState {
  const P = CAREER_CLUB.pyramid;
  let club = start;
  const seasonIndex = save.clock.seasonIndex;
  const region = save.identity.region;
  const org = save.identity.orgName;
  const strength = clubStrengthOf(save);
  const orgs = clubOrgsByRegion(save);
  const candidates = (r: Region) => pyramidCandidatesOf(orgs[r] ?? [], r, region);
  const partner = clubUserStatus(club, region) === "partner";

  // §2.4: the partner share — the Club Points floor advanced every four weeks from W1.
  if (partner && clubShareWeeks().includes(week) && !(club.shareWeeks ?? []).includes(week)) {
    const amount = clubShareInstallment(seasonIndex, save.difficulty);
    payClubMoney(save, amount, CLUB_PARTNER_SHARE_REF);
    club = { ...club, shareWeeks: [...(club.shareWeeks ?? []), week], shareAdvanced: (club.shareAdvanced ?? 0) + amount };
  }

  // §2.3: this week's Series stop, every region; a partner hears of its invitation.
  const stop = clubSeriesStopOfWeek(week);
  if (stop) {
    for (const r of CLUB_REGIONS) {
      if (!club.series?.[r]?.fields[String(stop)]) club = withSeriesField(save, club, r, stop, week);
    }
    const def = clubEventDef(seasonIndex, { kind: "series", region, stop });
    if (partner && seriesPartnerStop(stop)) {
      pushNews(save, { type: "milestone", priority: 2, titleKey: "clubSeriesInvite", params: { org, eventId: def.id, ...clubNewsDate(save, def) } });
    }
  }

  // §2.2: the Cup — its field and round 1 (W5), each later round drawn the Monday after the one before.
  for (const r of CLUB_REGIONS) {
    let cup = club.cup?.[r];
    if (!cup && week >= P.cup.drawWeek) {
      const circuit = seriesStandingsOf(club.series?.[r], strength);
      cup = { ...emptyCup(), entrants: cupEntrantsFor(club, { region: r, seasonIndex, candidates: candidates(r), strength, circuit }) };
    }
    if (!cup) continue;
    const round = cupRoundToDraw(cup, r);
    if (round !== null) {
      const rng = createRng(deriveSeed(save.careerSeed, `clubcup:${seasonIndex}:${r}:${round}`));
      const slots = round === 1 ? cupFirstDraw(cup.entrants, rng) : cupOpenDraw(cup.winners[round - 2] ?? [], rng);
      cup = { ...cup, rounds: [...cup.rounds, slots] };
      if (r === region) {
        const def = clubEventDef(seasonIndex, { kind: "cup", region: r, round });
        const at = slots.indexOf("user");
        if (at >= 0) {
          const opp = slots[at ^ 1];
          pushNews(save, {
            type: "milestone",
            priority: 2,
            titleKey: "clubCupDraw",
            params: {
              org,
              opp: opp ? nameOfRef(save, opp) : "?",
              eventId: def.id,
              ...clubNewsDate(save, def),
              ...(round >= clubCupRoundsOf(r) ? { final: 1 } : {}),
            },
          });
        } else if (round === 1) {
          pushNews(save, { type: "milestone", priority: 1, titleKey: "clubCupDraw", params: { org, eventId: def.id } });
        }
      }
    }
    club = { ...club, cup: { ...club.cup, [r]: cup } };
  }

  // §2.3 (R280): the W12 cut — the points top 4 without a seat go straight to the League Open's Swiss.
  if (week === P.series.opensSeedWeek) {
    for (const r of CLUB_REGIONS) {
      const series = club.series?.[r] ?? emptySeries();
      if (series.opensSeeds) continue;
      const seeds = seriesOpensSeedsFor(club, r, strength);
      club = { ...club, series: { ...club.series, [r]: { ...series, opensSeeds: seeds } } };
      if (r === region && seeds.includes("user")) {
        pushNews(save, {
          type: "milestone",
          priority: 3,
          titleKey: "clubSeriesSeeded",
          params: { org, rank: seeds.indexOf("user") + 1, clubEvent: `lopen:${region}` },
        });
      }
    }
  }

  // §2.3: the Series Finals — the points top 8, drawn on W29's Monday.
  if (week === P.series.finalsWeek) {
    for (const r of CLUB_REGIONS) {
      const series = club.series?.[r] ?? emptySeries();
      if (series.finalsRefs) continue;
      const refs = seriesFinalsRefsFor(club, { region: r, seasonIndex, candidates: candidates(r), strength });
      club = { ...club, series: { ...club.series, [r]: { ...series, finalsRefs: refs } } };
      if (r === region && refs.includes("user")) {
        const rank = seriesStandingsOf(club.series?.[r], strength).indexOf("user") + 1;
        pushNews(save, {
          type: "milestone",
          priority: 3,
          titleKey: "clubSeriesFinalsField",
          params: { org, rank: Math.max(1, rank), clubEvent: `seriesfin:${region}` },
        });
      }
    }
  }
  return club;
}

/**
 * rc.3 (§2.5): the pyramid's stories from a played event in the user's
 * region — the Cup's upset of the round (a side outside the league knocking
 * out a partner or a league side; the user's own first) and its champion,
 * a Series stop's champion, the Series Finals' champion.
 */
function pyramidResultNews(save: CareerSave, def: CareerEventDef, state: TournamentState): void {
  const club = save.competition.club;
  const ref = def.club;
  if (!club || !ref || def.region !== save.identity.region) return;
  const region = ref.region as Region;
  const champ = state.playoffs?.championTeamId ?? null;
  if (ref.kind === "cup") {
    const cup = club.cup?.[region];
    if (!cup) return;
    const round = ref.round ?? 1;
    const big = cupBigSideOf(club, region);
    const strength = clubStrengthOf(save);
    const upsets = cupTiesOf(cup, round)
      .filter(([w, l]) => big(l) && !big(w))
      .sort((a, b) => Number(b.includes("user")) - Number(a.includes("user")) || strength(b[1]) - strength(b[0]) - (strength(a[1]) - strength(a[0])));
    const upset = upsets[0];
    if (upset) {
      pushNews(save, {
        type: "result",
        priority: upset.includes("user") ? 3 : 1,
        titleKey: "clubCupUpset",
        params: { winner: nameOfRef(save, upset[0]), loser: nameOfRef(save, upset[1]), eventId: def.id },
      });
    }
    if (cup.champion && round >= clubCupRoundsOf(region)) {
      pushNews(save, {
        type: "result",
        priority: cup.champion === "user" ? 3 : 2,
        titleKey: "clubCupWon",
        params: { org: nameOfRef(save, cup.champion), clubEvent: `cup:${region}` },
      });
    }
    return;
  }
  if ((ref.kind === "series" || ref.kind === "seriesfin") && champ) {
    pushNews(save, {
      type: "result",
      priority: champ === "user" ? 3 : ref.kind === "seriesfin" ? 2 : 1,
      titleKey: ref.kind === "series" ? "clubSeriesStopWon" : "clubSeriesFinals",
      params: { org: nameOfRef(save, champ), eventId: def.id },
    });
  }
}

/**
 * rc.3 (§2.2–§2.4): what a pyramid event the user played pays besides its
 * prize — a league / Challenger series' match fee, the Cup's title (a
 * regional title: the honours, rep as a regional win), the Series' capped
 * reputation and its titles (counted as tier-2 titles).
 */
function clubUserEventDone(save: CareerSave, def: CareerEventDef, placement: Placement): void {
  const club = save.competition.club;
  const ref = def.club;
  if (!ref || !club?.pyramid) return;
  const region = ref.region as Region;
  const seasonIndex = save.clock.seasonIndex;
  if (ref.kind === "league" || ref.kind === "chal") {
    payClubMoney(save, clubMatchFee(ref.kind, region, placement !== "swiss_exit", seasonIndex, save.difficulty), def.name);
    return;
  }
  if (ref.kind === "cup") {
    if ((ref.round ?? 1) >= clubCupRoundsOf(region) && club.cup?.[region]?.champion === "user") {
      save.stats.titlesRegional += 1;
      noteUserTitle(save, "regional");
      gainRep(save, "regionalWin");
    }
    return;
  }
  if (ref.kind !== "series" && ref.kind !== "seriesfin") return;
  if (ref.kind === "series") {
    // A stop's reputation: at most `repCapPerSplit` awards a split (the circuit cannot inflate it).
    const kind = placement === "champion" ? "t2Win" : placement === "runner_up" ? "t2Final" : null;
    const split = splitOfWeek(weekOfDay(save.clock.day), "club") ?? 0;
    const key = `clubseriesrep:${seasonIndex}:${split}`;
    const used = Number(save.flags[key] as unknown as number) || 0;
    if (kind && used < CAREER_CLUB.pyramid.series.repCapPerSplit) {
      gainRep(save, kind);
      (save.flags as Record<string, unknown>)[key] = used + 1;
    }
  } else {
    const kind = placement === "champion" ? "regionalWin" : ["runner_up", "third", "fourth", "top4"].includes(placement) ? "regionalTop4" : null;
    if (kind) gainRep(save, kind);
  }
  if (placement === "champion") {
    save.stats.titlesT2 += 1;
    noteUserTitle(save, "t2");
  }
}

/** Why the user's Series choice cannot change (null: it can). */
export type ClubSeriesEntryBlock = "blocked" | "invalid" | "notInvited" | "notEligible" | "closed" | "busy";

/**
 * rc.3 (§2.3): the user's Regional Series choice for a stop — entered by
 * default, he may withdraw (v2.3.0, R442: a partner too, at the five stops
 * that invite the partners; it used to accept each one). Open until the Friday of the stop's
 * week; the week's field is redrawn and the commit follows it. Entering is
 * refused while a Community Cup is the week's event.
 */
export function clubSeriesEntryBlockOf(save: CareerSave, stop: number, enter: boolean): ClubSeriesEntryBlock | null {
  const club = save.competition.club;
  if (save.phase !== "running" || !club?.pyramid || club.seasonIndex !== save.clock.seasonIndex) return "blocked";
  const P = CAREER_CLUB.pyramid.series;
  if (!Number.isInteger(stop) || stop < 1 || stop > P.stopWeeks.length) return "invalid";
  const region = save.identity.region;
  const partner = clubUserStatus(club, region) === "partner";
  if (partner && !seriesPartnerStop(stop)) return "notInvited";
  const week = P.stopWeeks[stop - 1];
  const thisWeek = weekOfDay(save.clock.day);
  if (week < thisWeek || (week === thisWeek && dayOfWeekOf(save.clock.day) > P.choiceDeadlineDow)) return "closed";
  const id = clubEventDef(save.clock.seasonIndex, { kind: "series", region, stop }).id;
  if (save.activeEvent?.def.id === id || save.eventResults.some((r) => r.eventId === id)) return "closed";
  if (!partner && enter && !seriesEligible(club, region, "user", week)) return "notEligible";
  if (enter && week === thisWeek && save.pendingEventDef && !save.pendingEventDef.club) return "busy";
  return null;
}

export function setClubSeriesEntryFlow(input: CareerSave, stop: number, enter: boolean): FlowResult {
  const block = clubSeriesEntryBlockOf(input, stop, enter);
  if (block) return { save: input, error: block };
  const save = clone(input);
  const region = save.identity.region;
  let club = save.competition.club!;
  // R442: a partner and an open club alike are entered by default; the choice is a withdrawal.
  const choice = club.seriesUser ?? { withdrawn: [], accepted: [] };
  const without = (list: number[]) => list.filter((n) => n !== stop);
  const next = { withdrawn: enter ? without(choice.withdrawn) : [...without(choice.withdrawn), stop], accepted: choice.accepted };
  club = { ...club, seriesUser: next };
  const week = CAREER_CLUB.pyramid.series.stopWeeks[stop - 1];
  const thisWeek = weekOfDay(save.clock.day);
  if (week === thisWeek && club.series?.[region]?.fields[String(stop)]) club = withSeriesField(save, club, region, stop, week);
  save.competition.club = club;
  if (week === thisWeek) {
    const id = clubEventDef(save.clock.seasonIndex, { kind: "series", region, stop }).id;
    if (!enter && save.pendingEventDef?.id === id) {
      save.pendingEventDef = null;
      if (save.pendingUnavailability?.eventId === id) save.pendingUnavailability = null;
    }
    if (enter) {
      // A stop is the week's event (R289): the Community Cup invite goes.
      if (save.unofficialOffer && save.pendingEventDef?.id !== save.unofficialOffer.id) save.unofficialOffer = null;
      commitNextClubEvent(save, save.clock.day - 1);
    }
  }
  return { save };
}

/**
 * Club era: the user's place this season as the review reads it — the
 * league rank (a Challenger side ranks below the whole league; no seat
 * ranks last), the size of that table.
 */
function clubSeasonRankOf(save: CareerSave): { rank: number; table: { ref: string; name: string; points: number }[] } | null {
  const club = save.competition.club;
  if (!club) return null;
  const region = save.identity.region;
  const league = club.tables[clubTableKey("league", region)] ?? [];
  const chal = club.tables[clubTableKey("chal", region)] ?? [];
  const rows = [...sortTable(league), ...sortTable(chal)].map((r) => ({ ref: r.ref, name: nameOfRef(save, r.ref), points: r.wins }));
  const at = rows.findIndex((r) => r.ref === "user");
  return { rank: at >= 0 ? at + 1 : rows.length + 1, table: rows };
}
