"use client";

/**
 * Road to Worlds hub — THE DECISION BLOCK (rc.34, ROADMAP UX-01a; HQ-CONTRACT
 * H1). HQ's lead shows exactly one thing: the next needed decision, or the
 * clock when none is due. It reads ONE queue (careerDecisions.pendingDecisionsOf,
 * the list the clock itself obeys), shows the first decision not parked, and
 * names the others in one quiet row. "Later" shows only where the rules allow
 * it. Warnings that are not decisions (cash, the bank's loan, contracts running
 * out) are rows under it, each a link to its screen.
 *
 * A matchday or a Sunday draws its own stage (`STAGE_KINDS`) and a stop with one
 * way on the club's field (`FIELD_KINDS`); the choices with two to four answers are ONE card
 * (`DecisionCard`, model in `decisionCards.ts`). `/career#decision=<id>` (the
 * inbox's "Answer in HQ") opens one.
 */

import { BoardDecision } from "@/components/career/board/BoardParts";
import { beginCareerNavigation } from "../careerNavigation";
import { useRouter } from "next/navigation";
import { useMemo, useState, useSyncExternalStore } from "react";
import { CAREER_PAYROLL } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave, TradeProposal, TransferOffer } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import { canSkipShortSquadEvent, feeOffersOf, runwayWeeksOf, squadHoldFor, tradeAcceptPlanFor, tradeCashOf, tradeProposalsOf, weeklyStatementOf } from "@/store/careerFlow"; // rc4 F4: feeOffersOf
import { pendingDecisionsOf, type PendingDecision } from "@/store/careerDecisions";
import { followCardOf, sundayAheadOf, sundayWithoutYouOf } from "@/store/careerSunday";
import { trainingDecisionOf } from "@/store/careerTraining";
import { TrainingProposalCard } from "@/components/career/training/TrainingPackageParts";
import { SponsorDecision } from "@/components/career/sponsors/SponsorOfferCard";
import { contractWarnsFor } from "@/engine/career/careerNew";
import {
  dateOfDay,
  eventDayPhaseOf,
  nameOfRef,
  prizeShareLabelOf,
  wageLabel,
  useRevealHeldEventId,
} from "@/components/career/careerUi";
import { formatDateShort } from "@/components/career/dateText";
import { ContinueToSundayLabel } from "@/components/career/event/WeekendPlan";
import { weekendRoleOf } from "@/components/career/event/weekendView";
import { ClockHero } from "@/components/career/hub/ClockHero";
import { SeasonPlanChoice } from "@/components/career/hub/SeasonPlanChoice";
import { DECISION_TITLE } from "@/components/career/hub/hubShared";
import { Hint } from "@/components/ui/Hint";
import { ChevronRightIcon } from "@/components/ui/icons";
import { pendingMandateOf, pendingPackageOf } from "@/store/boardFlow";
import { NowFollow, NowSunday } from "@/components/career/hub/SundayCard";
import { NowBacker, NowEvent, NowSquadShort, NowStop } from "@/components/career/hub/NowCards";
import { SaleConsequences } from "@/components/career/SaleConsequences";
import { PostDecision } from "@/components/career/feed/PostDecision"; // rc9 STORIES
import { DecisionCard } from "@/components/career/hub/DecisionCard"; // rc4 F3
import { decisionCardOf, decisionShortLabelOf, type DecisionOption } from "@/components/career/hub/decisionCards"; // rc4 F3
import { decisionIdOfHash } from "@/store/decisionInbox"; // rc4 F3
import { AppLink } from "@/components/ui/AppLink";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

/** The decision's short name for the "Also" line. */
function decisionLabelOf(C: CareerCopy, save: CareerSave, d: PendingDecision): string {
  // rc4 F3: a talk and a media day by their player.
  if (d.kind === "talk" || d.kind === "media") return decisionShortLabelOf(save, d, C) ?? "?";
  if (d.kind === "bid") {
    // rc4 F4 (R402): a fee offer the org answered rides the bid's kind too.
    const fee = feeOffersOf(save).find((o) => o.id === d.id);
    if (fee) return C.rc4Offers.decision.label(fee.playerName);
    const offer = save.pendingOffers.find((o) => o.id === d.id);
    if (!offer) {
      // R135: an agreed or countered trade rides the same decision kind.
      const trade = tradeProposalsOf(save).find((p) => p.id === d.id);
      if (trade) return C.hub.decisionKind.trade(trade.takeName);
    }
    return C.hub.decisionKind.bid(offer?.playerName ?? "?");
  }
  return C.hub.decisionKind[d.kind];
}

function deadlineTextOf(C: CareerCopy, save: CareerSave, d: PendingDecision): string | null {
  if (!d.deadline) return null;
  if (d.deadline.seasonIndex === save.clock.seasonIndex && d.deadline.day <= save.clock.day) return C.hub.dueToday;
  return C.hub.dueBy(formatDateShort(C.dates, dateOfDay(d.deadline.seasonIndex, d.deadline.day, save)));
}

/** 1-B: "Later", until the decision's own deadline; nothing on the last day (the clock waits). */
function LaterRow({ C, d, onLater, end }: { C: CareerCopy; d: PendingDecision; onLater: () => void; end?: React.ReactNode }) {
  if (!d.canWait && !end) return null;
  const until = d.deadline ? formatDateShort(C.dates, dateOfDay(d.deadline.seasonIndex, d.deadline.day)) : "";
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      {d.canWait ? (
        <>
          <Button variant="ghost" size="md" className="min-h-11" onClick={onLater}>{C.hub.later}</Button>
          {until ? <Hint label={C.hub.later}>{C.hub.standsUntil(until)}</Hint> : null}
        </>
      ) : null}
      {end}
    </div>
  );
}

// rc4 F3: the inbox's "Answer in HQ" opens /career#decision=<id>; the hash brings that decision into the card.
function subscribeHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}
const hashNow = () => window.location.hash;
const hashServer = () => "";

/** One warning that is not a decision, as a row that opens its screen. */
function WarnRow({ href, tone, children }: { href: string; tone: "orange" | "bad"; children: React.ReactNode }) {
  return (
    <li className="border-b border-line last:border-b-0">
      <AppLink href={href} className="row-link px-4 py-2.5 sm:px-5">
        <span aria-hidden className={cx("size-2 shrink-0 rounded-full", tone === "bad" ? "bg-bad" : "bg-orange")} />
        <span className="min-w-0 flex-1 text-[15px] leading-snug text-ink">{children}</span>
        <ChevronRightIcon className="row-chevron size-4" />
      </AppLink>
    </li>
  );
}

/** The day of an event: it draws its own card in HQ's lead. */
const STAGE_KINDS: ReadonlySet<PendingDecision["kind"]> = new Set(["event", "sunday"]);
/** Stops with one way on: they take the club's field itself. */
const FIELD_KINDS: ReadonlySet<PendingDecision["kind"]> = new Set(["notice", "contractReview"]);

export function DecisionBlock({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const router = useRouter();
  const enterEvent = useCareerStore(s => s.enterEvent);
  const acceptBid = useCareerStore((s) => s.acceptBid);
  const declineBid = useCareerStore((s) => s.declineBid);
  const acceptUnofficial = useCareerStore((s) => s.acceptUnofficial);
  const passUnofficial = useCareerStore((s) => s.passUnofficial);
  const resolveInsert = useCareerStore((s) => s.resolveInsert);
  const chooseSponsor = useCareerStore((s) => s.chooseSponsor);
  const declineSponsorOffers = useCareerStore((s) => s.declineSponsorOffers);
  const parkDecision = useCareerStore((s) => s.parkDecision);
  const skipShortSquadEvent = useCareerStore((s) => s.skipShortSquadEvent);
  const approveTrainingProposal = useCareerStore((s) => s.approveTrainingProposal);
  const keepBaseTraining = useCareerStore((s) => s.keepBaseTraining);
  const continueEventToNextDay = useCareerStore((s) => s.continueEventToNextDay);
  const answerLockerTalk = useCareerStore((s) => s.answerLockerTalk); // rc4 F3
  const answerMediaOffer = useCareerStore((s) => s.answerMediaOffer); // rc4 F3
  const acceptFeeCounter = useCareerStore((s) => s.acceptFeeCounter); // rc4 integration (F4's answered offer)
  const withdrawFeeOffer = useCareerStore((s) => s.withdrawFeeOffer); // rc4 integration
  const revealHeld = useRevealHeldEventId(save);

  const [focusId, setFocusId] = useState<string | null>(null);
  const [confirmBid, setConfirmBid] = useState<TransferOffer | null>(null);
  const [confirmTrade, setConfirmTrade] = useState<TradeProposal | null>(null);
  const hashFocus = decisionIdOfHash(useSyncExternalStore(subscribeHash, hashNow, hashServer)); // rc4 F3

  const queue = useMemo(() => {
    const pending = pendingDecisionsOf(save);
    const needsManager = pending.some(d => d.holds || d.kind === "bid" || d.kind === "sponsor");
    return needsManager ? pending.filter(d => d.kind !== "follow") : pending;
  }, [save]);
  const wanted = focusId ?? hashFocus;
  const focused = wanted ? (queue.find((d) => d.id === wanted) ?? null) : null;
  const first = queue.find((d) => !d.parked) ?? null;
  const top = queue.find(d => d.kind === "sponsor" && !d.parked) ?? focused ?? first;
  const others = queue.filter((d) => d !== top && d.kind !== "follow");
  // rc4 F3: one answer of the decision card, through the store's existing actions.
  const choose = (o: DecisionOption) => {
    const a = o.act;
    switch (a.type) {
      case "insert":
        resolveInsert(a.key);
        break;
      case "talk":
        answerLockerTalk(a.talkId, a.answer);
        break;
      case "media":
        answerMediaOffer(a.offerId, a.accept);
        break;
      case "invite":
        // R386: "with him" is his talk's yes (it enters the cup with him); otherwise his talk is answered first.
        if (a.talk && a.talk.answer === "enterHim") answerLockerTalk(a.talk.talkId, a.talk.answer);
        else {
          if (a.talk) answerLockerTalk(a.talk.talkId, a.talk.answer);
          if (a.accept) acceptUnofficial();
          else passUnofficial();
        }
        break;
      case "bid": {
        const offer = save.pendingOffers.find((x) => x.id === a.offerId);
        if (a.accept && offer) setConfirmBid(offer);
        else if (!a.accept) declineBid(a.offerId);
        break;
      }
      case "trade": {
        const trade = tradeProposalsOf(save).find((x) => x.id === a.proposalId);
        if (a.accept && trade) setConfirmTrade(trade);
        else if (!a.accept) declineBid(a.proposalId);
        break;
      }
      case "feeOffer":
        // rc4 integration (R399–R402): a taken counter settles the fee and the same decision asks for his terms next.
        if (a.action === "acceptCounter") acceptFeeCounter(a.offerId);
        else if (a.action === "terms") router.push("/career/market#deals");
        else withdrawFeeOffer(a.offerId);
        break;
    }
    // A sale or a trade opens its confirm sheet, and a taken counter becomes the terms step: the card stays in focus.
    const staysOpen = ((a.type === "bid" || a.type === "trade") && a.accept) || (a.type === "feeOffer" && a.action === "acceptCounter");
    if (!staysOpen) setFocusId(null);
  };
  const card = (d: PendingDecision): React.ReactNode => {
    const model = decisionCardOf(save, d, C);
    if (!model) return null;
    return (
      <>
        <DecisionCard key={d.id} save={save} C={C} model={model} onChoose={choose} />
        {d.canWait ? <LaterRow C={C} d={d} onLater={() => later(d)} /> : null}
      </>
    );
  };

  const today = save.clock.day;

  const later = (d: PendingDecision) => {
    parkDecision(d.id);
    setFocusId(null);
  };

  // rc9 HQ (#242): one table of decision kinds. `Record` over the queue's kind
  // makes TypeScript ask for a row when a kind is added, so a new decision is
  // added here and in its copy (`C.hub.decisionKind`), nowhere else.
  const VIEWS: Record<PendingDecision["kind"], (d: PendingDecision) => React.ReactNode> = {
    event: () => {
        const ev = save.activeEvent?.def ?? save.pendingEventDef;
        if (!ev) return null;
        // R40 / rc.29 (CAR-02): a Saturday the playback has not finished revealing reads as the Swiss stage.
        const rawPhase = eventDayPhaseOf(save);
        const phase = rawPhase === "paused" && revealHeld !== null && revealHeld === save.activeEvent?.def.id ? "swiss" : rawPhase;
        const role = weekendRoleOf(ev, today);
        const stage =
          phase === "paused"
            ? { label: ev.layout ? C.event.formats.stageComplete[ev.layout.stage] : C.event.swissComplete }
            : role === "championshipSunday"
              ? { label: C.event.championshipSunday, live: true }
              : role === "swissDay"
                ? { label: ev.layout ? C.event.formats.stage[ev.layout.stage] : C.event.swissStage, live: true }
                : undefined;
        // rc.34: a Community Cup's matchday holds the clock — Play, or Pass explicitly (no silent walk past).
        const cupLobby = !save.activeEvent && (ev.tier === "t2" || ev.tier === "t3");
        return (
          <NowEvent
            save={save}
            C={C}
            def={ev}
            day={today}
            stage={stage}
            onPass={cupLobby ? passUnofficial : undefined}
            primaryLabel={phase === "paused" ? <ContinueToSundayLabel /> : ev.teamSize ? C.event.watch : C.hub.openEvent}
            onPrimary={() => {
              beginCareerNavigation("/career/event");
              if (ev.teamSize && !save.activeEvent) enterEvent(true);
              // R40: the paused Saturday moves exactly one day, to Championship Sunday.
              if (phase === "paused") continueEventToNextDay();
              router.push("/career/event");
            }}
          />
        );
    },
    sunday: () => {
        // rc.36 (SUN-01): Saturday evening — the briefing and "Start Sunday". While the event
        // screen still reveals Saturday (CAR-02), the card would spoil it: the event's own Continue.
        const ahead = sundayAheadOf(save);
        if (!ahead) return null;
        if (revealHeld !== null && revealHeld === save.activeEvent?.def.id) {
          return (
            <NowEvent
              save={save}
              C={C}
              def={ahead.def}
              day={today}
              stage={{ label: ahead.def.layout ? C.event.formats.stage[ahead.def.layout.stage] : C.event.swissStage, live: true }}
              primaryLabel={C.hub.openEvent}
              onPrimary={() => router.push("/career/event")}
            />
          );
        }
        return <NowSunday key={ahead.def.id} save={save} C={C} ahead={ahead} />;
    },
    // rc.36 (SUN-03): an event the user is out of — never holds, shown above the clock.
    follow: () => <NowFollow save={save} C={C} out={sundayWithoutYouOf(save)} follow={followCardOf(save)} />,
    // The clock's own hero names the review and opens it (`ClockHero`).
    seasonReview: () => null,
    // The notice itself is a pop-up over the page.
    notice: () => <NowStop title={C.hub.noticeTitle} />,
    contractReview: () => <NowStop title={C.squad.reviewTitle} action={{ label: C.hub.openReview, run: () => router.push("/career/season") }} />,
    squadShort: () => {
        const def = squadHoldFor(save);
        if (!def) return null;
        return (
          <NowSquadShort
            save={save}
            C={C}
            def={def}
            onPass={passUnofficial}
            onSkip={canSkipShortSquadEvent(save) ? skipShortSquadEvent : undefined}
          />
        );
    },
    // rc4 F3 (R383): the one card.
    insert: (d) => card(d),
    invite: (d) => card(d),
    talk: (d) => card(d), // rc4 F3: a locker-room talk (was the locker room's own HQ card)
    media: (d) => card(d), // rc4 F3: a media day (was answered only in the inbox)
    training: () => {
        // DEV-03 (front E): the coach's plan for the period — approve, adjust on Training, or keep the base.
        const decision = trainingDecisionOf(save);
        return decision ? (
          <TrainingProposalCard
            save={save}
            decision={decision}
            C={C}
            onApprove={approveTrainingProposal}
            onAdjust={() => router.push("/career/training")}
            onKeepBase={keepBaseTraining}
          />
        ) : null;
    },
    bid: (d) => card(d),
    // rc9 HQ (#241): the season plan is HQ's own one-choice table; the mandate and a dismissal keep the board's pieces.
    board: () =>
      !pendingMandateOf(save) && pendingPackageOf(save) ? <SeasonPlanChoice save={save} C={C} /> : <BoardDecision save={save} C={C} />,
    sponsor: (d) => {
        const offers = save.sponsorOffers ?? [];
        if (offers.length === 0) return null;
        return (
          <div>
            <h2 className={DECISION_TITLE}>{C.finances.offerTitle}</h2>
            <div className="mt-3">
              <SponsorDecision save={save} bare onSign={(id) => chooseSponsor(id)} />
            </div>
            <LaterRow
              C={C}
              d={d}
              onLater={() => later(d)}
              end={<Button variant="ghost" size="md" className="ml-auto min-h-11" onClick={declineSponsorOffers}>{C.market.decline}</Button>}
            />
          </div>
        );
    },
    // rc9 STORIES (R254): the post after a big moment; it never holds, so it sits above the clock (inline).
    post: () => <PostDecision save={save} C={C} />,
  };
  const body = (d: PendingDecision): React.ReactNode => VIEWS[d.kind](d);

  const topBody = top ? body(top) : null;
  const index = top ? queue.indexOf(top) : -1;
  // rc4 F3: a card paged to that does not hold keeps the clock's controls only while nothing else
  // holds it; otherwise Play would not move (advanceDayFlow returns the same day) and read as broken.
  const heldElsewhere = queue.some((d) => d.holds && d !== top);
  // A decision that does not hold keeps the clock's controls above it: a followed event, a post, a Sunday
  // the user only watches, and an invite, sponsor offer, talk or media day while nothing else holds.
  const inline =
    top?.kind === "follow" ||
    top?.kind === "post" ||
    (top?.kind === "sunday" && sundayAheadOf(save)?.playing === false && revealHeld === null) ||
    ((top?.kind === "invite" || top?.kind === "sponsor" || top?.kind === "talk" || top?.kind === "media") && !top.holds && !heldElsewhere);

  // Warnings that are not decisions: one line each, under the block (not once the career ended).
  const ended = save.phase === "ended";
  const statement = weeklyStatementOf(save);
  const runway = ended ? null : runwayWeeksOf(save, statement.net);
  const cashTight = runway !== null && runway <= CAREER_PAYROLL.runwayWarnWeeks;
  const backerOwed = ended ? null : save.finances.loan;
  const expiring = ended ? 0 : save.squad.filter((p) => contractWarnsFor(save, p)).length;

  // The other decisions by name: a tap brings one into this place.
  const footer =
    others.length > 0 ? (
      <ul aria-label={C.hub.alsoDue} className="flex flex-wrap items-center gap-x-6">
        {others.map((d) => {
          const due = deadlineTextOf(C, save, d);
          return (
            <li key={d.id}>
              <button type="button" onClick={() => setFocusId(d.id)} className="group inline-flex min-h-11 items-center gap-2 text-left text-sm">
                <span className="font-semibold text-sub transition-colors group-hover:text-ink">{decisionLabelOf(C, save, d)}</span>
                {due ? <span className="text-faint">{due}</span> : null}
                <ChevronRightIcon className="size-3.5 text-faint transition-colors group-hover:text-ink" />
              </button>
            </li>
          );
        })}
      </ul>
    ) : null;

  return (
    <div className="flex flex-col gap-4">
      <ClockHero
        save={save}
        C={C}
        decision={
          topBody
            ? {
                body: topBody,
                stage: !inline && top !== null && STAGE_KINDS.has(top.kind),
                field: !inline && top !== null && FIELD_KINDS.has(top.kind),
                count: queue.length > 1 ? C.hub.decisionCount(index + 1, queue.length) : undefined,
                inline,
              }
            : null
        }
        footer={footer}
      />

      {/* Warnings that are not decisions: one row each, opening its screen. */}
      {expiring > 0 || cashTight || backerOwed ? (
        <ul className="panel overflow-hidden !p-0">
          {expiring > 0 ? <WarnRow href="/career/squad" tone="orange">{C.hub.contractsExpiring(expiring)}</WarnRow> : null}
          {cashTight ? <WarnRow href="/career/finances" tone="bad">{C.hub.cashWarningCard(runway ?? 0)}</WarnRow> : null}
          {backerOwed ? (
            <WarnRow href="/career/finances" tone="orange">
              <NowBacker save={save} C={C} owed={formatMoney(backerOwed.remaining)} />
            </WarnRow>
          ) : null}
        </ul>
      ) : null}

      {/* Accept-bid confirm: cost + balance-after BEFORE commit (principle 4). */}
      <Modal
        open={Boolean(confirmBid)}
        title={C.market.incomingBid}
        onClose={() => setConfirmBid(null)}
        actions={
          <>
            <Button variant="ghost" onClick={() => setConfirmBid(null)}>
              {C.common.cancel}
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                if (confirmBid) acceptBid(confirmBid.id);
                setConfirmBid(null);
                setFocusId(null);
              }}
            >
              {C.common.confirm}
            </Button>
          </>
        }
      >
        {confirmBid ? (
          <div className="space-y-2">
            <p className="text-ink">
              {C.market.bidFrom(confirmBid.otherRef ? nameOfRef(save, confirmBid.otherRef) : "?")}: {confirmBid.playerName}
            </p>
            {/* ECO-02 (R46) / ECO-03 (R47): the Market's own sale block — the Backer's share and the weekly bill. */}
            <SaleConsequences save={save} offer={confirmBid} />
          </div>
        ) : null}
      </Modal>

      {/* R135 (ECO-06): accept-trade confirm, the Market's own wording. */}
      {(() => {
        const p = confirmTrade;
        const res = p ? tradeAcceptPlanFor(save, p.id) : null;
        const tplan = res && "plan" in res ? res.plan : null;
        const terr = res && "error" in res ? res.error : null;
        const tcash = p ? tradeCashOf(p) : 0;
        return (
          <Modal
            open={Boolean(p)}
            title={C.market.trade.confirmTitle}
            onClose={() => setConfirmTrade(null)}
            actions={
              <>
                <Button variant="ghost" onClick={() => setConfirmTrade(null)}>
                  {C.common.cancel}
                </Button>
                {tplan && p ? (
                  <Button
                    variant="primary"
                    onClick={() => {
                      acceptBid(p.id);
                      setConfirmTrade(null);
                      setFocusId(null);
                    }}
                  >
                    {C.common.confirm}
                  </Button>
                ) : null}
              </>
            }
          >
            {p ? (
              <div className="space-y-2 text-sm">
                <p className="text-ink">{C.market.trade.row(p.giveName, p.takeName, nameOfRef(save, p.orgRef))}</p>
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-3"><span className="text-sub">{C.market.trade.leaves}</span><span className="display font-bold text-ink">{p.giveName}</span></div>
                  <div className="flex items-center justify-between gap-3"><span className="text-sub">{C.market.trade.arrives}</span><span className="display font-bold text-ink">{p.takeName}</span></div>
                  <div className="flex items-center justify-between gap-3"><span className="text-sub">{C.market.trade.cash}</span><span className="display font-bold text-ink">{tcash > 0 ? formatMoney(tcash) : C.market.trade.noCash}</span></div>
                  {tplan ? (
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sub">{C.squad.wage}</span>
                      <span className="text-right font-bold text-ink">
                        {C.market.trade.wageLine(wageLabel(C, tplan.signing.talk.offered.wagePerSplit), prizeShareLabelOf(C, { prizeSharePct: tplan.signing.talk.offered.sharePct }))}
                      </span>
                    </div>
                  ) : null}
                  <div className="flex items-center justify-between gap-3"><span className="text-sub">{C.market.trade.length}</span><span className="font-bold text-ink">{C.market.trade.lengthLine(p.lengthSeasons)}</span></div>
                </div>
                {terr ? (
                  <p className="text-sm font-semibold text-bad">
                    {(C.market.errors as Record<string, string>)[terr] ?? C.market.errors.unknown}
                  </p>
                ) : null}
                <p className="text-sm text-sub">{C.market.trade.irreversible}</p>
              </div>
            ) : null}
          </Modal>
        );
      })()}
    </div>
  );
}
