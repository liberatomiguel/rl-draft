"use client";

/**
 * The sponsor on Finances: the deal in force, a founding or rescue partner
 * while one pays, or when offers start. The offers to choose from are their
 * own board (`SponsorOffersBoard`), since they are a decision.
 */

import { CAREER_SPONSOR } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { RESCUE_PARTNER_BRAND, sponsorBrandById } from "@/data/career/sponsors";
import { foundingPartnerActive, rescuePartnerLastPayday, weeklyOf } from "@/engine/career/economy";
import { establishedOf } from "@/engine/career/established";
import type { CareerSave, SponsorState } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { foundingPartnerPerSplitOf } from "@/store/careerFlow";
import { useCareerStore } from "@/store/careerStore";
import { dateOfDay, seasonLabelFor } from "@/components/career/careerUi";
import { formatDateTiny } from "@/components/career/dateText";
import { Line } from "@/components/career/finances/Line";
import { BoardHead } from "@/components/ui/BoardHead";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { SponsorDealPanel, SponsorDecision } from "./SponsorOfferCard";

const compact = (n: number) => formatMoney(n, { compact: true });

/** The goal of a deal signed before deals had terms. */
function legacyGoalOf(C: CareerCopy, s: SponsorState): string {
  return s.objectiveKind === "enterEvents" ? C.finances.objective.enterEvents(CAREER_SPONSOR.enterEventsTarget) : C.finances.objective[s.objectiveKind];
}

/** The offers waiting for an answer, across the page: each has its own Sign. */
export function SponsorOffersBoard({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const chooseSponsor = useCareerStore((s) => s.chooseSponsor);
  const offers = save.sponsorOffers ?? [];
  if (offers.length === 0) return null;
  return (
    <section id="career-sponsor-offers" data-tour={save.sponsor ? undefined : "finances-sponsor"} className="panel scroll-mt-24 p-4 sm:p-5">
      <BoardHead title={C.finances.offerTitle} />
      {offers.some((o) => o.terms) ? (
        <SponsorDecision save={save} onSign={chooseSponsor} bare />
      ) : (
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
          {offers.map((o) => (
            <div key={o.sponsorId} className="flex min-w-0 flex-col">
              <h3 className="display text-lg font-bold leading-tight text-ink">{sponsorBrandById.get(o.sponsorId)?.name ?? o.sponsorId}</h3>
              <dl className="mb-3 mt-2">
                <Line label={C.finances.deal.rowWeekly} value={compact(weeklyOf(o.basePerSplit))} />
                <Line label={C.finances.desk.sponsorBonus} value={`+${compact(o.bonus)}`} tone="text-good" />
              </dl>
              <p className="mb-4 text-[15px] leading-snug text-ink">{legacyGoalOf(C, o)}</p>
              <Button className="mt-auto" full aria-label={`${C.finances.deal.sign}: ${sponsorBrandById.get(o.sponsorId)?.name ?? o.sponsorId}`} onClick={() => chooseSponsor(o.sponsorId)}>{C.finances.deal.sign}</Button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

/** Who pays, how much a week, until when. */
function Partner({ name, weekly, until, C }: { name: string; weekly: number; until: string; C: CareerCopy }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="display min-w-0 text-lg font-bold leading-tight text-ink">{name}</h3>
        <p className="shrink-0 text-[15px] font-semibold tabular-nums text-good">{C.finances.desk.aWeek(compact(weekly))}</p>
      </div>
      <p className="mt-1.5 text-[13px] leading-snug text-sub">{until}</p>
    </div>
  );
}

export function SponsorBoard({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const F = C.finances;
  const deal = save.sponsor;
  const founding = foundingPartnerActive(save.foundingPartner) ? save.foundingPartner! : null;
  const rescue = save.finances.rescuePartner;
  const rescueLast = rescuePartnerLastPayday(rescue, save.clock);
  const none = !deal && !founding && !rescueLast;
  // The offers already have their board above: nothing to add here.
  if (none && save.sponsorOffers?.length) return null;
  const discount = deal ? CAREER_SPONSOR.tiers[deal.tier - 1].gearDiscountPct : 0;
  const perks = discount > 0 ? <p className="mt-2 text-[13px] text-sub">{F.desk.discount(discount)}</p> : null;
  const gate = CAREER_SPONSOR.firstOfferRepGate;
  return (
    <section id="career-sponsors" data-tour="finances-sponsor" className="panel min-w-0 scroll-mt-24 p-4 sm:p-5">
      <BoardHead title={F.sponsors} />
      <div className="space-y-5">
        {deal?.terms ? <SponsorDealPanel save={save} perks={perks} /> : null}
        {deal && !deal.terms ? (
          <div>
            <h3 className="display text-lg font-bold leading-tight text-ink">{sponsorBrandById.get(deal.sponsorId)?.name ?? deal.sponsorId}</h3>
            <p className="mt-2 text-[15px] font-semibold leading-snug text-ink">{legacyGoalOf(C, deal)}</p>
            {deal.objectiveKind === "enterEvents" && !deal.hitThisSplit ? <ProgressBar value={deal.progress / CAREER_SPONSOR.enterEventsTarget} className="mt-3" label={F.sponsorObjective} /> : null}
            <dl className="mt-2">
              <Line label={F.deal.rowWeekly} value={compact(weeklyOf(deal.basePerSplit))} />
              <Line label={F.desk.sponsorBonus} value={deal.hitThisSplit ? F.objectiveHit : `+${compact(deal.bonus)}`} tone="text-good" />
            </dl>
            {deal.missedCount > 0 ? <p className="mt-2 text-[13px] text-bad">{F.patience(deal.missedCount, CAREER_SPONSOR.patienceMisses)}</p> : null}
            {perks}
          </div>
        ) : null}
        {founding ? (
          <Partner
            C={C}
            name={F.foundingTitle}
            weekly={weeklyOf(foundingPartnerPerSplitOf(save))}
            until={
              founding.taperStep !== undefined
                ? F.foundingTapering(Math.round((CAREER_SPONSOR.founding.taper[founding.taperStep - 1] ?? 0) * 100), founding.taperStep >= CAREER_SPONSOR.founding.taper.length)
                : F.foundingEnds(seasonLabelFor(CAREER_SPONSOR.founding.throughSeasonIndex))
            }
          />
        ) : null}
        {rescueLast && rescue ? (
          <Partner C={C} name={RESCUE_PARTNER_BRAND.name} weekly={rescue.weekly} until={F.rescueUntil(formatDateTiny(C.dates, dateOfDay(rescueLast.seasonIndex, rescueLast.day, save)), rescue.mondaysLeft)} />
        ) : null}
        {none ? (
          establishedOf(save) ? (
            <p className="text-[15px] leading-snug text-sub">{C.orgmode.budget.sponsorNone}</p>
          ) : (
            <div>
              <p className="text-[15px] leading-snug text-sub">{F.desk.noSponsor(gate)}</p>
              <ProgressBar value={save.reputation / gate} className="mt-3" label={F.desk.reputation(Math.round(save.reputation))} />
            </div>
          )
        ) : null}
      </div>
    </section>
  );
}
