"use client";

/**
 * rc4 F4 (R397–R403): the fee stage of the offer sheet. A player under
 * contract is bought on a fee his org agrees to: the manager sets the fee on
 * a slider around the asking fee, sends it, and the org answers in days
 * (agreed, countered or refused) as a line in the inbox. While the offer
 * waits, the sheet says when the answer comes; a counter is taken or walked
 * away from here; an agreed fee opens his terms (the negotiator, below this
 * panel in the Market's sheet). Nothing is held while the offer waits.
 */

import { useId, useState } from "react";
import { CAREER_TRANSFER } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { dateOfDay, isWindowWeek, seasonModelOf, weekOfDay } from "@/engine/career/calendar";
import { clampFeeOffer, feeOfferBounds, type FeeOfferOutlook } from "@/engine/career/transferList";
import type { CareerSave, FeeOffer } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { feeAskOf, feeOfferFor, feeOfferPlanFor, nameOfRef } from "@/store/careerFlow";
import { useCareerStore } from "@/store/careerStore";
import { formatDateShort } from "@/components/career/dateText";
import { OfferFact } from "@/components/career/market/MarketRows";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const OUTLOOK_TONE: Record<FeeOfferOutlook, string> = {
  sure: "text-good",
  likely: "text-good",
  even: "text-ink",
  counter: "text-orange-bright",
  refuse: "text-bad",
};

/** The flow's refusal, read from the Market's errors first, then this front's. */
export function feeOfferErrorText(C: CareerCopy, key: string): string {
  return (C.market.errors as Record<string, string>)[key] ?? C.rc4Offers.errors[key] ?? C.market.errors.unknown;
}

/** The status tag of an offer (the Deals rows, the market card, HQ). */
export function FeeOfferTag({ C, offer }: { C: CareerCopy; offer: Pick<FeeOffer, "status"> }) {
  return (
    <Badge tone={offer.status === "agreed" ? "good" : offer.status === "countered" ? "gold" : "blue"}>
      {C.rc4Offers.card.offerTag[offer.status]}
    </Badge>
  );
}

export function FeeOfferPanel({
  save,
  C,
  playerId,
  ask,
}: {
  save: CareerSave;
  C: CareerCopy;
  playerId: string;
  /** His asking fee as the Market quotes it (shown when the offer cannot be made). */
  ask: number;
}) {
  const O = C.rc4Offers.offer;
  const offer = feeOfferFor(save, playerId);
  const dateText = (seasonIndex: number, day: number) => formatDateShort(C.dates, dateOfDay(seasonIndex, day, save));

  if (offer) return <FeeOfferStatus save={save} C={C} offer={offer} dateText={dateText} />;
  return <FeeOfferCompose save={save} C={C} playerId={playerId} ask={ask} O={O} />;
}

function FeeOfferCompose({
  save,
  C,
  playerId,
  ask,
  O,
}: {
  save: CareerSave;
  C: CareerCopy;
  playerId: string;
  ask: number;
  O: CareerCopy["rc4Offers"]["offer"];
}) {
  const sendFeeOffer = useCareerStore((s) => s.sendFeeOffer);
  const [raw, setRaw] = useState<number | null>(null);
  const rangeId = useId();
  // His org's ask today, the one the flow prices (the Market's quote only if he is no longer at an org).
  const shownAsk = feeAskOf(save, playerId) ?? ask;
  const bounds = feeOfferBounds(shownAsk);
  const fee = clampFeeOffer(raw ?? shownAsk, shownAsk);
  const planned = feeOfferPlanFor(save, playerId, fee);
  const plan = "plan" in planned ? planned.plan : null;
  const error = "error" in planned ? planned.error : null;
  const pct = shownAsk > 0 ? Math.round((fee / shownAsk) * 100) : 100;
  const step = Math.max(1, Math.round(shownAsk * CAREER_TRANSFER.feeOffer.step));
  const balanceAfter = save.finances.balance - fee;

  return (
    <div className="space-y-4">
      <dl className="border-t border-line">
        <OfferFact label={C.market.fee} value={formatMoney(shownAsk)} />
      </dl>
      <div>
        <label htmlFor={rangeId} className="kicker block">
          {O.kicker}
        </label>
        <p className="display mt-1 text-3xl font-bold leading-none tabular-nums text-ink">{formatMoney(fee)}</p>
        <p className="mt-1 text-[13px] tabular-nums text-sub">{O.share(pct)}</p>
        <input
          id={rangeId}
          type="range"
          min={bounds.min}
          max={bounds.max}
          step={step}
          value={fee}
          onChange={(e) => setRaw(Number(e.target.value))}
          className="mt-2 h-11 w-full cursor-pointer accent-orange"
        />
        {plan ? <p className={cx("text-sm font-semibold", OUTLOOK_TONE[plan.outlook])}>{O.outlook[plan.outlook]}</p> : null}
      </div>
      {plan ? (
        <div className="space-y-1 text-[13px]">
          <p className="text-sub">{plan.afterClose ? O.answerTomorrow : O.answerIn(plan.answerRange[0], plan.answerRange[1])}</p>
          <p className="text-faint">{O.triesLeft(plan.triesLeft)}</p>
          <p className="text-faint">{O.noHold}</p>
        </div>
      ) : null}
      <dl className="border-t border-line">
        <OfferFact label={C.market.cons.balance} value={formatMoney(balanceAfter)} tone={balanceAfter < 0 ? "bad" : undefined} />
      </dl>
      {error ? (
        <p role="alert" className="text-[13px] font-semibold text-bad">
          {feeOfferErrorText(C, error)}
        </p>
      ) : null}
      <Button variant="primary" size="md" className="min-h-11 w-full sm:w-auto" disabled={Boolean(error)} onClick={() => sendFeeOffer(playerId, fee)}>
        {O.send}
      </Button>
    </div>
  );
}

function FeeOfferStatus({
  save,
  C,
  offer,
  dateText,
}: {
  save: CareerSave;
  C: CareerCopy;
  offer: FeeOffer;
  dateText: (seasonIndex: number, day: number) => string;
}) {
  const O = C.rc4Offers.offer;
  const withdrawFeeOffer = useCareerStore((s) => s.withdrawFeeOffer);
  const acceptFeeCounter = useCareerStore((s) => s.acceptFeeCounter);
  const org = nameOfRef(save, offer.orgRef);
  // R402: a deal answered when the window's last day turned still completes after the close.
  const pastClose = !isWindowWeek(weekOfDay(save.clock.day), seasonModelOf(save));

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="kicker">{O.kicker}</span>
        <FeeOfferTag C={C} offer={offer} />
      </div>
      <p className="text-sm text-ink">
        {offer.status === "waiting"
          ? O.waiting(org, dateText(offer.seasonIndex, offer.answerDay))
          : offer.status === "countered"
            ? O.countered(org, formatMoney(offer.fee), formatMoney(offer.offered ?? offer.fee))
            : O.agreed(org, formatMoney(offer.fee))}
      </p>
      <dl className="border-t border-line">
        {offer.status === "countered" && offer.offered !== undefined ? <OfferFact label={O.offered} value={formatMoney(offer.offered)} /> : null}
        <OfferFact
          label={offer.status === "waiting" ? O.offered : offer.status === "countered" ? O.theirPrice : O.agreedFee}
          value={formatMoney(offer.fee)}
        />
      </dl>
      {offer.status !== "waiting" ? <p className="text-[13px] text-faint">{pastClose ? O.afterClose : O.answerDue}</p> : null}
      <div className="flex flex-wrap gap-3">
        {offer.status === "countered" ? (
          <Button variant="primary" size="md" className="min-h-11 flex-1 sm:flex-none" onClick={() => acceptFeeCounter(offer.id)}>
            {O.acceptCounter(formatMoney(offer.fee, { compact: true }))}
          </Button>
        ) : null}
        <Button variant="ghost" size="md" className="min-h-11 flex-1 sm:flex-none" onClick={() => withdrawFeeOffer(offer.id)}>
          {offer.status === "waiting" ? O.withdraw : O.walkAway}
        </Button>
      </div>
    </div>
  );
}
