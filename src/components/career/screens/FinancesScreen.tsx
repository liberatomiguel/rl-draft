"use client";

/**
 * Finances: can the club pay the coming weeks, and what can it buy. The
 * balance with its history leads, beside the week's income and costs; then
 * what can be bought next to the sponsor, the loans and the movements. Every
 * figure is the store's own (the statement is the one Monday books).
 */

import { establishedOf } from "@/engine/career/established";
import { useCareerStore } from "@/store/careerStore";
import { useMounted } from "@/store/useMounted";
import { CareerPageTitle } from "@/components/career/CareerPageTitle";
import { useCareerSave } from "@/components/career/careerUi";
import { BalanceBoard } from "@/components/career/finances/BalanceBoard";
import { LoansBoard } from "@/components/career/finances/Loans";
import { MovementsBoard } from "@/components/career/finances/Movements";
import { OperationsBoard } from "@/components/career/finances/Operations";
import { refusalTextOf } from "@/components/career/finances/refusals";
import { SeasonMoneyBoard } from "@/components/career/finances/SeasonMoney";
import { UpgradesBoard } from "@/components/career/finances/Upgrades";
import { useOrgCareerCopy } from "@/components/career/orgCopy";
import { SponsorBoard, SponsorOffersBoard } from "@/components/career/sponsors/SponsorBoard";
import { CloseIcon } from "@/components/ui/icons";

const PAGE = "mx-auto max-w-6xl space-y-4 px-3 py-4 sm:px-4 sm:py-6";

function ErrorNotice() {
  const C = useOrgCareerCopy(useCareerSave());
  const lastError = useCareerStore((s) => s.lastError);
  const clearError = useCareerStore((s) => s.clearError);
  if (!lastError) return null;
  return (
    <div role="alert" className="flex items-center justify-between gap-3 rounded-xl bg-bad/12 py-1 pl-4 pr-1 text-[15px] text-bad">
      <span>{refusalTextOf(C, lastError)}</span>
      <button type="button" onClick={clearError} aria-label={C.common.close} className="flex size-11 shrink-0 items-center justify-center rounded-lg hover:bg-white/5">
        <CloseIcon className="size-4" />
      </button>
    </div>
  );
}

export function FinancesScreen() {
  const mounted = useMounted();
  const save = useCareerSave();
  const C = useOrgCareerCopy(save);

  if (!mounted || !save) {
    return (
      <div className={PAGE} aria-busy>
        <div className="h-9 w-56 animate-pulse rounded-lg bg-white/5" />
        <div className="grid gap-4 lg:grid-cols-5">
          <div className="h-[22rem] animate-pulse rounded-xl bg-white/5 lg:col-span-3" />
          <div className="h-[22rem] animate-pulse rounded-xl bg-white/5 lg:col-span-2" />
          <div className="h-[30rem] animate-pulse rounded-xl bg-white/5 lg:col-span-3" />
          <div className="h-[18rem] animate-pulse rounded-xl bg-white/5 lg:col-span-2" />
        </div>
      </div>
    );
  }

  const established = establishedOf(save);
  // One filled button on the page, and none while a sponsor waits for an answer.
  const primaryAllowed = !save.sponsorOffers?.length;

  return (
    <div className={PAGE}>
      <CareerPageTitle />
      <ErrorNotice />
      <SponsorOffersBoard save={save} C={C} />
      <BalanceBoard save={save} C={C} />
      {established ? <SeasonMoneyBoard save={save} C={C} /> : null}
      {/* On a phone the sponsor comes before the long list of upgrades. */}
      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-5 lg:items-start">
        <div className="contents min-w-0 gap-4 lg:col-span-3 lg:grid">
          <div className="order-2 min-w-0 lg:order-none">
            {established ? <OperationsBoard save={save} C={C} primaryAllowed={primaryAllowed} /> : <UpgradesBoard save={save} C={C} primaryAllowed={primaryAllowed} />}
          </div>
        </div>
        <div className="contents min-w-0 gap-4 lg:col-span-2 lg:grid">
          <div className="order-1 min-w-0 empty:hidden lg:order-none"><SponsorBoard save={save} C={C} /></div>
          <div className="order-3 min-w-0 lg:order-none"><LoansBoard save={save} C={C} /></div>
        </div>
      </div>
      <MovementsBoard save={save} C={C} />
    </div>
  );
}
