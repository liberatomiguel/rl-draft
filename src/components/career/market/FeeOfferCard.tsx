"use client";

/**
 * rc4 F4 (R399–R402): HQ's card for a fee offer the org answered: a counter
 * is taken or walked away from here; an agreed fee goes on to his terms in
 * the Market (the negotiator lives there). Placed by the decision block like
 * NowBid and NowTrade, in their layout; the block's row under it says the
 * clock waits (R110).
 */

import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave, FeeOffer } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { nameOfRef } from "@/store/careerFlow";
import { useCareerStore } from "@/store/careerStore";
import { OrgMark } from "@/components/career/OrgMark";
import { TeamStars } from "@/components/career/TeamStars";
import { FeeOfferTag } from "@/components/career/market/FeeOfferPanel";
import { AppLink } from "@/components/ui/AppLink";
import { Button, buttonClass } from "@/components/ui/Button";

export function FeeOfferCard({ save, C, offer, onDone }: { save: CareerSave; C: CareerCopy; offer: FeeOffer; onDone: () => void }) {
  const O = C.rc4Offers.offer;
  const acceptFeeCounter = useCareerStore((s) => s.acceptFeeCounter);
  const withdrawFeeOffer = useCareerStore((s) => s.withdrawFeeOffer);
  const orgName = nameOfRef(save, offer.orgRef);
  const orgStars = save.world.orgs[offer.orgRef]?.stars ?? 0;
  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <span className="kicker">{C.rc4Offers.decision.title}</span>
        <FeeOfferTag C={C} offer={offer} />
      </div>
      <div className="flex items-center gap-3">
        <OrgMark save={save} orgRef={offer.orgRef} size="lg" />
        <div className="min-w-0">
          <p className="display truncate text-lg font-semibold text-ink">{offer.playerName}</p>
          <p className="flex items-center gap-1.5 text-xs text-sub">
            <span className="truncate">{orgName}</span>
            <TeamStars stars={orgStars} size="xs" />
          </p>
        </div>
      </div>
      <p className="mt-3 text-sm text-ink">
        {offer.status === "countered"
          ? O.countered(orgName, formatMoney(offer.fee), formatMoney(offer.offered ?? offer.fee))
          : O.agreed(orgName, formatMoney(offer.fee))}
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        {offer.status === "countered" ? (
          <Button variant="primary" size="lg" onClick={() => acceptFeeCounter(offer.id)}>
            {O.acceptCounter(formatMoney(offer.fee, { compact: true }))}
          </Button>
        ) : (
          <AppLink href="/career/market#deals" className={cx(buttonClass("primary", "lg"))}>
            {O.talkTerms}
          </AppLink>
        )}
        <Button
          variant="ghost"
          size="lg"
          onClick={() => {
            withdrawFeeOffer(offer.id);
            onDone();
          }}
        >
          {O.walkAway}
        </Button>
      </div>
    </div>
  );
}
