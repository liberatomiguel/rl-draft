"use client";

/**
 * Signing a player, in one sheet. A free agent goes straight to his terms; a
 * player under contract takes two steps, the fee his club agrees to and then
 * his terms. The terms show what the deal does to the books before it is sent.
 */

import { useState } from "react";
import { CAREER_CONTRACT, CAREER_PAYROLL, CAREER_TRANSFER } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import type { ContractOffer } from "@/engine/career/contract";
import { growthModelOf, signsForFinalSeason } from "@/engine/career/development";
import { payrollProjection, runwayWeeksAfter } from "@/engine/career/economy";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney, formatMoneyDelta } from "@/lib/format";
import { cx } from "@/lib/util";
import {
  agreedFeeOfferFor,
  backerLineOf,
  emptySeatPriceFor,
  nextBreachOutcomeOf,
  rosterIsShort,
  signingPlanFor,
  signingTalkFor,
  weeklyStatementOf,
} from "@/store/careerFlow";
import { useCareerStore } from "@/store/careerStore";
import { askPackageFor, weeklyWage } from "@/components/career/careerUi";
import { FeeOfferPanel, feeOfferErrorText } from "@/components/career/market/FeeOfferPanel";
import { OfferFact } from "@/components/career/market/MarketRows";
import type { MarketRow } from "@/components/career/market/marketRow";
import { SalaryNegotiator } from "@/components/career/SalaryNegotiator";
import { AppLink } from "@/components/ui/AppLink";
import { Button, buttonClass } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { CheckIcon } from "@/components/ui/icons";
import { Modal } from "@/components/ui/Modal";

type Length = 1 | 2 | 3;

/** What a player asks for a deal of `lengthSeasons`, as the flow prices it. */
export function packFor(save: CareerSave, row: Pick<MarketRow, "view" | "splitsRemaining">, lengthSeasons: Length) {
  return askPackageFor(row.view, {
    rep: save.reputation,
    seasonIndex: save.clock.seasonIndex,
    difficulty: save.difficulty,
    careerSeed: save.careerSeed,
    lengthSeasons,
    contracted: row.splitsRemaining !== null ? { splitsRemaining: row.splitsRemaining } : undefined,
    // rc.37 (F1): the career's development model prices his arc.
    growthModel: growthModelOf(save.world),
  });
}

/** Why his price is what it is: each rule and what it adds. The wage effects are per split; the contract is a one-off. */
function WhyPrice({ pack, C }: { pack: ReturnType<typeof packFor>; C: CareerCopy }) {
  const M = C.market;
  return (
    <span className="grid gap-1.5">
      {pack.factors.map((f) => (
        <span key={f.key} className="flex justify-between gap-3">
          <span>{(M.factor as Record<string, string>)[f.key] ?? f.key}</span>
          <span className="shrink-0 font-semibold tabular-nums">
            {f.key === "contract"
              ? M.oneOff(formatMoney(f.delta, { compact: true }))
              : M.perSplit(f.key === "overall" ? formatMoney(f.delta, { compact: true }) : formatMoneyDelta(f.delta, { compact: true }))}
          </span>
        </span>
      ))}
    </span>
  );
}

/** The two steps of buying a player under contract; the current one takes the lighter ground. */
function Steps({ C, terms }: { C: CareerCopy; terms: boolean }) {
  const steps = [
    { label: C.market.stepFee, done: terms, current: !terms },
    { label: C.market.stepTerms, done: false, current: terms },
  ];
  return (
    <ol className="grid grid-cols-2 gap-2">
      {steps.map((s, i) => (
        <li key={s.label} aria-current={s.current ? "step" : undefined} className={cx("flex min-h-11 items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-semibold leading-tight", s.current ? "bg-picked text-ink" : "bg-white/[0.04] text-sub")}>
          {s.done ? <CheckIcon className="size-4 shrink-0 text-good" /> : <span className="display text-base font-bold leading-none tabular-nums">{i + 1}</span>}
          <span className="min-w-0">{s.label}</span>
        </li>
      ))}
    </ol>
  );
}

export function OfferSheet({
  save,
  C,
  row,
  freeAgentSignable,
  onClose,
  onSigned,
  onTrade,
}: {
  save: CareerSave;
  C: CareerCopy;
  row: MarketRow;
  /** The window is open, or an empty seat takes a free agent any day (RTW-05). */
  freeAgentSignable: boolean;
  onClose: () => void;
  onSigned: () => void;
  onTrade: () => void;
}) {
  const signPlayer = useCareerStore((s) => s.signPlayer);
  const lastError = useCareerStore((s) => s.lastError);
  const [len, setLen] = useState<Length>(2);
  /** rc.33 (ECO-10/11): the offer on the table (empty = his ask). */
  const [offer, setOffer] = useState<ContractOffer>({});
  const M = C.market;

  // rc4 F4 (R397-R402): a player under contract is bought on a fee his org agrees to, then his terms.
  const agreed = agreedFeeOfferFor(save, row.view.id);
  const bought = row.orgRef !== null && CAREER_TRANSFER.feeOffer.enabled;
  const feeStage = bought && !agreed;
  const squadFull = save.squad.length >= CAREER_CONTRACT.squadCap;
  // DEV-02 (R48): a player whose current season must be his last signs for it only.
  const finalSeason = signsForFinalSeason(row.view, save.clock.seasonIndex, save.world);
  const offerLen: Length = finalSeason ? 1 : len;
  const pack = packFor(save, row, offerLen);
  // ECO-03 (R47): every refusal comes from signingPlanFor, the function signPlayerFlow applies.
  const planned = signingPlanFor(save, row.view.id, { lengthSeasons: offerLen, offer });
  const plan = "plan" in planned ? planned.plan : null;
  const planError = "error" in planned ? planned.error : null;
  const talk = signingTalkFor(save, row.view, pack, offer, offerLen);
  const cost = (agreed ? agreed.fee : pack.fee) + (talk ? talk.offered.bonus : pack.signingBonus);
  const balanceAfter = save.finances.balance - cost;
  const wage = talk?.offered.wagePerSplit ?? pack.salaryPerSplit;
  // rc4 F4: an agreed deal outlives the close of the window.
  const blocked = !freeAgentSignable && !agreed ? M.errors.windowClosed : planError && planError !== "squadFull" ? feeOfferErrorText(C, planError) : null;
  // RTW-05: a short squad refused for money is pointed to the free agent the empty seat always takes.
  const seat = (planError === "funds" || planError === "loanRunway") && rosterIsShort(save) ? emptySeatPriceFor(save, offerLen) : null;
  const bill = payrollProjection({
    squadSalaries: save.squad.map((p) => ({ id: p.id, amount: p.salaryPerSplit })),
    coachSalary: save.coach?.salaryPerSplit ?? null,
    remove: [],
    add: [wage],
  });
  // rc.32 (M4): the Backer's line on this wage bill, and the runway the deal leaves.
  const backerRisk = !blocked && balanceAfter < backerLineOf(save).floor + wage;
  const runway = runwayWeeksAfter({
    balance: save.finances.balance,
    weeklyNet: weeklyStatementOf(save).net,
    upfront: cost,
    weeklyChange: -(bill.after - bill.now),
  });

  return (
    <Modal open onClose={onClose} title={row.view.name} wide>
      <div className="space-y-5 pr-1.5 max-sm:space-y-3 max-sm:pr-0">
        {/* rc.36: a refused offer is answered in the talk itself. */}
        {lastError && lastError !== "negotiationCounter" ? (
          <p role="alert" className="text-sm font-semibold text-bad">
            {feeOfferErrorText(C, lastError)}
          </p>
        ) : null}

        {bought ? <Steps C={C} terms={!feeStage} /> : null}

        {/* rc.33 (UX-07): a full squad waits for a free seat. */}
        {squadFull ? (
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-xl bg-white/[0.04] p-4">
            <p className="min-w-0 flex-1 text-sm text-ink max-[479px]:basis-full">{M.squadFullWarn(CAREER_CONTRACT.squadCap)}</p>
            <AppLink href="/career/squad" className={cx(buttonClass(feeStage ? "secondary" : "primary", "md"), "min-h-11")}>
              {M.toSquad}
            </AppLink>
          </div>
        ) : null}

        {bought ? <FeeOfferPanel save={save} C={C} playerId={row.view.id} ask={row.fee} /> : null}

        {!feeStage && !squadFull ? (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-sub">
            {plan ? <p>{plan.slot === "reserve" ? M.slotReserve : M.slotStarter}</p> : null}
            <p className="flex items-center gap-2">
              {M.whyPrice}
              <Hint label={M.whyPrice}>
                <WhyPrice pack={pack} C={C} />
              </Hint>
            </p>
          </div>
        ) : null}

        {talk && !squadFull && !feeStage ? (
          <SalaryNegotiator
            key={row.view.id}
            talk={talk}
            onChange={setOffer}
            length={{
              value: offerLen,
              options: finalSeason ? ([1] as const) : ([1, 2, 3] as const),
              onChange: setLen,
              note: finalSeason ? M.finalSeasonDeal : undefined,
            }}
            facts={
              <>
                {row.orgRef && !agreed ? <OfferFact label={M.fee} value={formatMoney(pack.fee)} /> : null}
                <OfferFact label={M.cons.balance} value={formatMoney(balanceAfter)} tone={balanceAfter < 0 ? "bad" : undefined} />
                <OfferFact label={M.cons.wages} value={M.wageBillTo(formatMoney(bill.now), formatMoney(bill.after))} />
                <OfferFact label={M.cons.runway} value={M.runwayValue(runway)} tone={runway !== null && runway <= CAREER_PAYROLL.runwayWarnWeeks ? "bad" : undefined} />
                {backerRisk ? (
                  // rc.33 (ECO-08): a breach that ends the career is not the Backer's rescue.
                  <div className="pt-2 text-[13px] text-bad">{nextBreachOutcomeOf(save) === "insolvent" ? C.finances.endsCareerWarning : C.finances.backerWarning}</div>
                ) : null}
                {seat && seat.playerId !== row.view.id ? (
                  <div className="pt-2 text-[13px] text-good">{M.emptySeatCheapest(seat.name, formatMoney(weeklyWage(seat.wagePerSplit)))}</div>
                ) : null}
              </>
            }
            blocked={blocked}
            onSend={() => {
              signPlayer(row.view.id, { lengthSeasons: offerLen, offer });
              const error = useCareerStore.getState().lastError;
              if (!error) {
                onSigned();
                return "signed";
              }
              if (error !== "negotiationCounter") return "error";
              // rc.36: the talk shows his answer itself; no error lingers into other screens.
              useCareerStore.getState().clearError();
              return "refused";
            }}
          />
        ) : null}

        {/* R135 (ECO-06): a player under contract can also be bought with a player of yours. */}
        {row.orgRef && !agreed ? (
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-4">
            <p className="min-w-0 flex-1 text-sm text-sub max-[359px]:basis-full">{M.trade.proposeHint}</p>
            <Button className="min-h-11" onClick={onTrade}>
              {M.trade.proposeCta}
            </Button>
          </div>
        ) : null}
      </div>
    </Modal>
  );
}
