"use client";

/**
 * rc4 F4 (R397–R403): the Deals tab's "Your offers": every fee offer out, its
 * status and what it waits on (the org's answer by its date, or the
 * manager's: an answered deal holds the clock like a bid), with the one
 * action each status allows: withdraw a waiting offer, take or walk away from
 * a counter, go on to his terms once the fee is agreed.
 */

import { CAREER_TRANSFER } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { dateOfDay } from "@/engine/career/calendar";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { feeOffersOf, nameOfRef } from "@/store/careerFlow";
import { useCareerStore } from "@/store/careerStore";
import { formatDateTiny } from "@/components/career/dateText";
import { DealRow } from "@/components/career/market/MarketRows";
import { FeeOfferTag } from "@/components/career/market/FeeOfferPanel";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";

export function FeeOffersList({ save, C, onTerms }: { save: CareerSave; C: CareerCopy; onTerms: (playerId: string) => void }) {
  const O = C.rc4Offers;
  const withdrawFeeOffer = useCareerStore((s) => s.withdrawFeeOffer);
  const acceptFeeCounter = useCareerStore((s) => s.acceptFeeCounter);
  const offers = feeOffersOf(save);
  const dateText = (seasonIndex: number, day: number) => formatDateTiny(C.dates, dateOfDay(seasonIndex, day, save));
  return (
    <Panel className="p-4 sm:p-5">
      <div className="card-head">
        <h3 className="card-title">{O.deals.title}</h3>
        {offers.length > 0 ? <span className="text-xs tabular-nums text-faint">{O.deals.of(offers.length, CAREER_TRANSFER.feeOffer.maxOpen)}</span> : null}
      </div>
      {offers.length === 0 ? (
        <p className="text-[13px] text-faint">{O.deals.empty}</p>
      ) : (
        <ul>
          {offers.map((o) => (
            <DealRow
              key={o.id}
              title={o.playerName}
              tags={<FeeOfferTag C={C} offer={o} />}
              lines={[
                nameOfRef(save, o.orgRef),
                o.status === "waiting" ? O.deals.answerBy(dateText(o.seasonIndex, o.answerDay)) : O.deals.yourAnswer,
                o.status === "countered" && o.offered !== undefined ? `${O.offer.offered} ${formatMoney(o.offered, { compact: true })}` : null,
              ]}
              figure={{ value: formatMoney(o.fee, { compact: true }), label: o.status === "waiting" ? O.offer.offered : o.status === "countered" ? O.offer.theirPrice : O.offer.agreedFee }}
              actions={
                <>
                  {o.status === "countered" ? (
                    <Button variant="secondary" size="md" className="min-h-11 flex-1 sm:flex-none" onClick={() => acceptFeeCounter(o.id)}>
                      {O.offer.acceptCounter(formatMoney(o.fee, { compact: true }))}
                    </Button>
                  ) : null}
                  {o.status === "agreed" ? (
                    <Button variant="secondary" size="md" className="min-h-11 flex-1 sm:flex-none" onClick={() => onTerms(o.playerId)}>
                      {O.offer.talkTerms}
                    </Button>
                  ) : null}
                  <Button variant="ghost" size="md" className="min-h-11 flex-1 sm:flex-none" onClick={() => withdrawFeeOffer(o.id)}>
                    {o.status === "waiting" ? O.offer.withdraw : O.offer.walkAway}
                  </Button>
                </>
              }
            />
          ))}
        </ul>
      )}
    </Panel>
  );
}
