"use client";

/**
 * rc4 F4 (R397-R403): every fee offer out, with what each status allows:
 * withdraw a waiting one, take or walk away from a counter, go on to his terms
 * once the fee is agreed.
 */

import type { CareerCopy } from "@/content/careerCopy";
import { dateOfDay } from "@/engine/career/calendar";
import { playerViewById } from "@/engine/career/development";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { feeOffersOf } from "@/store/careerFlow";
import { useCareerStore } from "@/store/careerStore";
import { formatDateTiny } from "@/components/career/dateText";
import { ClubLink } from "@/components/career/market/ClubLink";
import { FeeOfferTag } from "@/components/career/market/FeeOfferPanel";
import { DealRow } from "@/components/career/market/MarketRows";
import { Button } from "@/components/ui/Button";

export function FeeOffersList({ save, C, onTerms, onClub }: { save: CareerSave; C: CareerCopy; onTerms: (playerId: string) => void; onClub: (orgRef: string) => void }) {
  const O = C.rc4Offers;
  const withdrawFeeOffer = useCareerStore((s) => s.withdrawFeeOffer);
  const acceptFeeCounter = useCareerStore((s) => s.acceptFeeCounter);
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title mb-4">{O.deals.title}</h2>
      <ul className="grid gap-2">
        {feeOffersOf(save).map((o) => (
          <DealRow
            key={o.id}
            overall={playerViewById(o.playerId, { careerSeed: save.careerSeed, seasonIndex: save.clock.seasonIndex, world: save.world })?.overall}
            on={{ save, orgRef: o.orgRef }}
            title={o.playerName}
            tags={o.status === "waiting" ? null : <FeeOfferTag C={C} offer={o} />}
            club={<ClubLink save={save} orgRef={o.orgRef} label={C.orgSheet.viewTeam} onOpen={onClub} />}
            lines={[
              o.status === "waiting" ? O.deals.answerBy(formatDateTiny(C.dates, dateOfDay(o.seasonIndex, o.answerDay, save))) : null,
              o.status === "countered" && o.offered !== undefined ? `${O.offer.offered}: ${formatMoney(o.offered, { compact: true })}` : null,
            ]}
            figure={{ value: formatMoney(o.fee, { compact: true }), label: o.status === "waiting" ? O.offer.offered : o.status === "countered" ? O.offer.theirPrice : O.offer.agreedFee }}
            actions={
              <>
                <Button variant={o.status === "waiting" ? "secondary" : "ghost"} className="min-h-11" onClick={() => withdrawFeeOffer(o.id)}>
                  {o.status === "waiting" ? O.offer.withdraw : O.offer.walkAway}
                </Button>
                {o.status === "countered" ? (
                  <Button className="min-h-11" onClick={() => acceptFeeCounter(o.id)}>
                    {O.offer.acceptCounter(formatMoney(o.fee, { compact: true }))}
                  </Button>
                ) : null}
                {o.status === "agreed" ? (
                  <Button className="min-h-11" onClick={() => onTerms(o.playerId)}>
                    {O.offer.talkTerms}
                  </Button>
                ) : null}
              </>
            }
          />
        ))}
      </ul>
    </section>
  );
}
