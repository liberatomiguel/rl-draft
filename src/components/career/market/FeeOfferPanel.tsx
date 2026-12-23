"use client";

/**
 * rc4 F4 (R397-R403): the fee step of the offer sheet. A player under contract
 * is bought on a fee his org agrees to: the manager sets it on a slider, sends
 * it, and the org answers in days. A counter is taken or walked away from here;
 * an agreed fee opens his terms (the negotiator, below this panel).
 */

import { useState } from "react";
import { CAREER_TRANSFER } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { dateOfDay } from "@/engine/career/calendar";
import { clampFeeOffer, feeOfferBounds, type FeeOfferOutlook } from "@/engine/career/transferList";
import type { CareerSave, FeeOffer } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { feeAskOf, feeOfferFor, feeOfferPlanFor, nameOfRef } from "@/store/careerFlow";
import { useCareerStore } from "@/store/careerStore";
import { formatDateShort } from "@/components/career/dateText";
import { AmountSlider } from "@/components/career/market/AmountSlider";
import { boardRoomOf } from "@/components/career/market/marketRow";
import { OfferFact } from "@/components/career/market/MarketRows";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";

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
  // His org's ask today, the one the flow prices (the Market's quote only if he is no longer at an org).
  const shownAsk = feeAskOf(save, playerId) ?? ask;
  const bounds = feeOfferBounds(shownAsk);
  const fee = clampFeeOffer(raw ?? shownAsk, shownAsk);
  const planned = feeOfferPlanFor(save, playerId, fee);
  const plan = "plan" in planned ? planned.plan : null;
  const error = "error" in planned ? planned.error : null;
  const pct = shownAsk > 0 ? Math.round((fee / shownAsk) * 100) : 100;
  const balanceAfter = save.finances.balance - fee;
  const spend = boardRoomOf(save).spend;

  return (
    <div className="grid gap-x-8 gap-y-5 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div>
        <AmountSlider
          label={O.offered}
          display={formatMoney(fee)}
          side={O.share(pct)}
          min={bounds.min}
          max={bounds.max}
          step={Math.max(1, Math.round(shownAsk * CAREER_TRANSFER.feeOffer.step))}
          value={fee}
          onChange={setRaw}
        />
        <p className={cx("min-h-6 text-[15px] font-semibold", plan ? OUTLOOK_TONE[plan.outlook] : "text-bad")} role={error ? "alert" : undefined}>
          {plan ? O.outlook[plan.outlook] : error ? feeOfferErrorText(C, error) : null}
        </p>
      </div>
      <div className="flex flex-col gap-4 rounded-xl bg-white/[0.04] p-4 sm:p-5">
        <dl>
          <OfferFact label={C.market.cons.balance} value={formatMoney(balanceAfter)} tone={balanceAfter < 0 ? "bad" : undefined} />
          {spend !== null ? <OfferFact label={C.market.freeAfter} value={formatMoney(spend - fee)} tone={spend < fee ? "bad" : undefined} /> : null}
        </dl>
        {plan ? (
          <p className="text-sm text-sub">
            {plan.afterClose ? O.answerTomorrow : O.answerIn(plan.answerRange[0], plan.answerRange[1])}{" "}
            <Hint label={O.send}>
              <span className="grid gap-1.5">
                <span>{O.triesLeft(plan.triesLeft)}</span>
                <span>{O.noHold}</span>
              </span>
            </Hint>
          </p>
        ) : null}
        <Button variant="primary" full className="mt-auto !min-h-11" disabled={Boolean(error)} onClick={() => sendFeeOffer(playerId, fee)}>
          {O.send}
        </Button>
      </div>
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
  // Agreed: the step above says so, and his terms are below. Only the way out is left here.
  if (offer.status === "agreed") {
    return (
      <div className="flex items-center justify-between gap-4 rounded-xl bg-white/[0.04] py-2 pl-4 pr-2">
        <p className="text-sm text-sub">
          {O.agreedFee} <span className="display ml-2 text-xl font-bold tabular-nums text-ink">{formatMoney(offer.fee)}</span>
        </p>
        <Button variant="ghost" className="min-h-11" onClick={() => withdrawFeeOffer(offer.id)}>
          {O.walkAway}
        </Button>
      </div>
    );
  }
  const countered = offer.status === "countered";
  return (
    <div className="rounded-xl bg-white/[0.04] p-4 sm:p-5">
      <div className="flex flex-wrap gap-x-12 gap-y-4">
        <div>
          <p className="kicker">{countered ? O.theirPrice : O.offered}</p>
          <p className="display mt-1.5 text-4xl font-bold leading-none tabular-nums text-ink">{formatMoney(offer.fee)}</p>
        </div>
        {countered && offer.offered !== undefined ? (
          <div>
            <p className="kicker">{O.offered}</p>
            <p className="display mt-1.5 text-4xl font-bold leading-none tabular-nums text-sub">{formatMoney(offer.offered)}</p>
          </div>
        ) : null}
      </div>
      {countered ? null : <p className="mt-3 text-sm text-sub">{O.waiting(org, dateText(offer.seasonIndex, offer.answerDay))}</p>}
      <div className="mt-5 flex flex-wrap gap-2 max-sm:[&>*]:flex-1">
        {countered ? (
          <Button variant="primary" className="min-h-11" onClick={() => acceptFeeCounter(offer.id)}>
            {O.acceptCounter(formatMoney(offer.fee, { compact: true }))}
          </Button>
        ) : null}
        <Button variant={countered ? "ghost" : "secondary"} className="min-h-11" onClick={() => withdrawFeeOffer(offer.id)}>
          {countered ? O.walkAway : O.withdraw}
        </Button>
      </div>
    </div>
  );
}
