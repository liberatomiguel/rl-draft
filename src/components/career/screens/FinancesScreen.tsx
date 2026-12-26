"use client";

/**
 * Finances on one page, read from the top: what the club has and can spend,
 * with its history; then what each Monday costs and who pays or lends, beside
 * what the money can buy. A sponsor's offers come first while they wait. Every
 * figure is the store's own (the statement is the one Monday books).
 */

import { establishedOf } from "@/engine/career/established";
import { useCareerStore } from "@/store/careerStore";
import { useMounted } from "@/store/useMounted";
import { CareerPageTitle } from "@/components/career/CareerPageTitle";
import { useCareerSave } from "@/components/career/careerUi";
import { BalanceBoard } from "@/components/career/finances/BalanceBoard";
import { WeekBoard } from "@/components/career/finances/WeekBoard";
import { LoansBoard } from "@/components/career/finances/Loans";
import { MovementsBoard } from "@/components/career/finances/Movements";
import { OperationsBoard } from "@/components/career/finances/Operations";
import { refusalTextOf } from "@/components/career/finances/refusals";
import { UpgradesBoard } from "@/components/career/finances/Upgrades";
import { useOrgCareerCopy } from "@/components/career/orgCopy";
import { SponsorBoard, SponsorOffersBoard } from "@/components/career/sponsors/SponsorBoard";
import { CloseIcon } from "@/components/ui/icons";
import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { cx } from "@/lib/util";

const PAGE = "mx-auto max-w-6xl space-y-3 px-3 py-3 sm:space-y-4 sm:px-4 sm:py-6";
/** The screen's views on a phone: what there is, who pays, what it buys, what moved. */
const VIEWS = ["summary", "sponsors", "build", "moves"] as const;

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
  const phone = usePhoneView(VIEWS);

  if (!mounted || !save) {
    return (
      <div className={PAGE} aria-busy>
        <div className="h-9 w-56 animate-pulse rounded-lg bg-white/5" />
        <div className="h-64 animate-pulse rounded-xl bg-white/5" />
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="h-[22rem] animate-pulse rounded-xl bg-white/5 lg:col-span-5" />
          <div className="h-[22rem] animate-pulse rounded-xl bg-white/5 lg:col-span-7" />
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
      <PhoneTabs
        label={C.nav.finances}
        value={phone.view}
        onChange={phone.setView}
        items={[
          { value: "summary", label: C.nav.overview },
          { value: "sponsors", label: C.finances.sponsors },
          { value: "build", label: established ? C.orgmode.ops.title : C.nav.upgrades },
          { value: "moves", label: C.nav.loans },
        ]}
      />
      <div className={phone.only("summary")}>
        <BalanceBoard save={save} C={C} established={established} />
      </div>
      <div className="grid items-start gap-3 sm:gap-4 lg:grid-cols-12">
        <div className={cx("flex min-w-0 flex-col gap-3 sm:gap-4 lg:col-span-5", phone.only("summary", "sponsors"))}>
          <div className={phone.only("summary")}><WeekBoard save={save} C={C} /></div>
          <div className={phone.only("sponsors")}><SponsorBoard save={save} C={C} /></div>
          <div className={phone.only("summary")}><LoansBoard save={save} C={C} /></div>
        </div>
        <div className={cx("flex min-w-0 flex-col gap-3 sm:gap-4 lg:col-span-7", phone.only("build", "moves"))}>
          <div className={phone.only("build")}>
          {established ? <OperationsBoard save={save} C={C} primaryAllowed={primaryAllowed} /> : <UpgradesBoard save={save} C={C} primaryAllowed={primaryAllowed} />}
          </div>
          <div className={phone.only("moves")}><MovementsBoard save={save} C={C} /></div>
        </div>
      </div>
    </div>
  );
}
