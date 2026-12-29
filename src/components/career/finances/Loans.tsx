"use client";

/**
 * The club's loans, one row each with its action: the bank's (request, or pay
 * early) and the emergency one, which only takes room when it is owed or when
 * it was used already (its rule waits in the title's hint). Amounts and refusals are the flows' own.
 */

import { useState, type ReactNode } from "react";
import { CAREER_BANK, CAREER_ECONOMY, CAREER_LOAN } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import {
  bankInstalmentsLeft,
  bankLoanLimitFor,
  bankLoanRefusal,
  bankLoanTerms,
  bankMinAmountFor,
  breachesToEndFor,
  canSettleLoan,
  deadlineWeeksFor,
  debtPaymentFor,
  loanBreachesOf,
  nextPaydayFor,
  quantize,
  type BankLoanRefusal,
} from "@/engine/career/economy";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { backerLineOf, creditOfferOf, emergencyLoanViewOf, nextBreachParamsOf } from "@/store/careerFlow";
import { useCareerStore } from "@/store/careerStore";
import { dateOfDay } from "@/components/career/careerUi";
import { formatDateTiny } from "@/components/career/dateText";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { Modal } from "@/components/ui/Modal";
import { Line } from "./Line";
import { LoanSummary } from "./LoanSummary";
import { deadlineDateText } from "./loanDates";

const compact = (n: number) => formatMoney(n, { compact: true });

/** The amount, large, with a step either side. */
function AmountStepper({ C, amount, onDown, onUp, downDisabled, upDisabled }: { C: CareerCopy; amount: number; onDown: () => void; onUp: () => void; downDisabled: boolean; upDisabled: boolean }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <Button aria-label={C.finances.amountDown} className="size-12 shrink-0 !px-0 !text-xl" onClick={onDown} disabled={downDisabled}>−</Button>
      <p aria-live="polite" className="display min-w-0 flex-1 text-center text-4xl font-bold leading-none tabular-nums text-ink">{formatMoney(amount)}</p>
      <Button aria-label={C.finances.amountUp} className="size-12 shrink-0 !px-0 !text-xl" onClick={onUp} disabled={upDisabled}>+</Button>
    </div>
  );
}

/** Repay part or all of a loan. The quote is what the flow settles (`debtPaymentFor`). */
function RepayDialog({ save, C, title, remaining, onPay, onClose }: { save: CareerSave; C: CareerCopy; title: string; remaining: number; onPay: (amount: number) => void; onClose: () => void }) {
  const K = C.finances.desk;
  const [raw, setRaw] = useState<number | null>(null);
  const balance = save.finances.balance;
  const { floor } = backerLineOf(save);
  const next = nextBreachParamsOf(save);
  const payMin = Math.min(CAREER_ECONOMY.roundQuantum, remaining);
  const step = Math.max(payMin, quantize(remaining / 10));
  const maxPay = debtPaymentFor(remaining, balance - floor);
  const canPay = maxPay > 0 && maxPay >= payMin;
  const clamp = (n: number) => Math.min(Math.max(n, payMin), Math.max(payMin, maxPay));
  const amount = debtPaymentFor(remaining, clamp(raw ?? step));
  const after = balance - amount;
  const pay = (n: number) => {
    onPay(n);
    onClose();
  };
  return (
    <Modal
      open
      title={title}
      onClose={onClose}
      actions={
        <>
          <Button variant="secondary" disabled={!canSettleLoan(balance, remaining, floor)} onClick={() => pay(remaining)}>{K.repayAll}</Button>
          <Button variant="primary" disabled={!canPay} onClick={() => pay(amount)}>{K.repayAmount(formatMoney(amount))}</Button>
        </>
      }
    >
      <AmountStepper C={C} amount={amount} onDown={() => setRaw(clamp(amount - step))} onUp={() => setRaw(clamp(amount + step))} downDisabled={!canPay || amount - step < payMin} upDisabled={!canPay || amount >= maxPay} />
      <dl>
        <Line label={K.left} value={formatMoney(remaining)} />
        <Line label={K.balanceAfter} value={formatMoney(after)} tone={after < 0 ? "text-bad" : undefined} />
      </dl>
      {canPay && after < 0 ? (
        <p className="mt-2 text-[13px] leading-snug text-bad">
          {next.next === "rescue" && !Number(next.owing) ? C.finances.payRiskBacker(compact(floor)) : C.finances.payRiskNext(compact(floor), next)}
        </p>
      ) : null}
    </Modal>
  );
}

const BANK_REFUSAL: Record<BankLoanRefusal, "bankActive" | "bankBacker" | "bankNegative" | "bankAmount" | "bankLimit"> = {
  active: "bankActive",
  backer: "bankBacker",
  negative: "bankNegative",
  amount: "bankAmount",
  limit: "bankLimit",
};

function BorrowDialog({ save, C, onClose }: { save: CareerSave; C: CareerCopy; onClose: () => void }) {
  const takeBankLoan = useCareerStore((s) => s.takeBankLoan);
  const seasonIndex = save.clock.seasonIndex;
  const limit = bankLoanLimitFor(save.reputation, seasonIndex);
  const min = bankMinAmountFor(seasonIndex);
  const step = Math.max(CAREER_ECONOMY.roundQuantum, quantize(limit / 10));
  const clamp = (n: number) => Math.min(limit, Math.max(min, quantize(n)));
  const [raw, setRaw] = useState<number | null>(null);
  // It opens on the bank's own suggestion when the books burn.
  const amount = clamp(raw ?? creditOfferOf(save)?.principal ?? quantize(limit / 2));
  const terms = bankLoanTerms(amount);
  const refusal = bankLoanRefusal(save.finances, save.reputation, amount, seasonIndex);
  return (
    <Modal
      open
      title={C.finances.bankTitle}
      onClose={onClose}
      actions={
        <>
          <Button variant="ghost" onClick={onClose}>{C.common.cancel}</Button>
          <Button
            variant="primary"
            disabled={refusal !== null}
            onClick={() => {
              takeBankLoan(amount);
              onClose();
            }}
          >
            {C.finances.desk.borrow(formatMoney(amount))}
          </Button>
        </>
      }
    >
      <AmountStepper C={C} amount={amount} onDown={() => setRaw(clamp(amount - step))} onUp={() => setRaw(clamp(amount + step))} downDisabled={amount - step < min} upDisabled={amount >= limit} />
      <LoanSummary C={C} total={terms.total} weekly={terms.weeklyPayment} weeks={terms.termWeeks} />
      {refusal ? <p className="mt-2 text-[13px] text-bad">{C.market.errors[BANK_REFUSAL[refusal]]}</p> : null}
    </Modal>
  );
}

/** A loan's row: its name, where it stands, the one action. */
function LoanRow({ title, line, tone = "text-sub", action, hint }: { title: string; line: ReactNode; tone?: string; action?: ReactNode; hint?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <div className="min-w-0">
        <h3 className="flex items-center gap-2 text-[15px] font-semibold text-ink">{title}{hint}</h3>
        <p className={cx("mt-0.5 text-[13px] leading-snug tabular-nums", tone)}>{line}</p>
      </div>
      {action}
    </div>
  );
}

export function LoansBoard({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const payDebt = useCareerStore((s) => s.payDebt);
  const payBankLoan = useCareerStore((s) => s.payBankLoan);
  const [dialog, setDialog] = useState<"borrow" | "bank" | "emergency" | null>(null);
  const F = C.finances;
  const K = F.desk;
  const fin = save.finances;
  const ended = save.phase === "ended";
  const close = () => setDialog(null);

  // --- the bank -----------------------------------------------------------------
  const bank = fin.bankLoan;
  const payday = nextPaydayFor(save.clock);
  const limit = bankLoanLimitFor(save.reputation, save.clock.seasonIndex);
  const min = bankMinAmountFor(save.clock.seasonIndex);
  const refusal = bank || limit < min ? null : bankLoanRefusal(fin, save.reputation, min, save.clock.seasonIndex);
  const blocked = limit < min ? F.bankLockedRep : refusal ? C.market.errors[BANK_REFUSAL[refusal]] : null;

  // --- the emergency loan -------------------------------------------------------
  const line = backerLineOf(save);
  const next = nextBreachParamsOf(save);
  const lastChance = next.next === "insolvent";
  const loan = fin.loan;
  const view = emergencyLoanViewOf(save);
  const breachEnd = breachesToEndFor(save.difficulty);
  const rule = lastChance && !fin.loanUsed ? F.backerIdleNone(compact(line.floor)) : K.emergencyHint(compact(line.floor), compact(line.rescueTo), deadlineWeeksFor(save.difficulty));
  const warned = Boolean(fin.loanUsed) || lastChance;

  return (
    <section data-tour="finances-loans" className="panel min-w-0 p-4 sm:p-5">
      {/* A phone with nothing owed has one row, and that row names itself. */}
      <div className={cx("card-head", !loan && !warned && !bank && "max-sm:hidden")}>
        <h2 className="card-title flex items-center gap-2">
          {K.loans}
          {loan || warned ? null : <Hint label={F.backer}>{rule}{breachEnd !== null ? ` ${F.breachCount(loanBreachesOf(fin), breachEnd)}.` : ""}</Hint>}
        </h2>
      </div>

      {loan ? (
        <div className="mb-5">
          <h3 className="flex items-center gap-2 text-[15px] font-semibold text-ink">
            {F.backer}
            <Hint label={F.backer}>
              {K.emergencyOwed(Math.round(CAREER_LOAN.garnishRate[save.difficulty] * 100), Math.round(CAREER_LOAN.saleGarnishRate * 100))} {CAREER_LOAN.lockCommitments ? F.backerLock : F.loanNoLock}
            </Hint>
          </h3>
          <div className="mt-2 flex items-end justify-between gap-4">
            <p className="display text-3xl font-bold leading-none tabular-nums text-bad">{formatMoney(loan.remaining)}</p>
            <Button size="sm" disabled={ended} onClick={() => setDialog("emergency")}>{K.repay}</Button>
          </div>
          {view?.deadline ? (
            <p className={cx("mt-2 text-[15px] font-semibold leading-snug", view.covered ? "text-ink" : "text-bad")}>
              {F.loanDeadline(deadlineDateText(C.dates, view.deadline, save.clock), view.weeksLeft ?? 0)}
            </p>
          ) : null}
          <p className="mt-1 text-[13px] leading-snug text-sub">{view?.deadline ? F.loanCovered(view.covered) : null} {C.hub.backerNextBreach(next)}</p>
        </div>
      ) : null}

      {bank ? (
        <>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h3 className="text-[15px] font-semibold text-ink">{F.bankTitle}</h3>
              <p className="display mt-2 text-3xl font-bold leading-none tabular-nums text-ink">{formatMoney(bank.remaining)}</p>
            </div>
            <Button size="sm" disabled={ended} onClick={() => setDialog("bank")}>{K.repay}</Button>
          </div>
          <dl className="mt-3">
            <Line
              label={K.instalment}
              value={
                <span className="flex gap-3">
                  <span className="font-normal text-sub">{formatDateTiny(C.dates, dateOfDay(payday.seasonIndex, payday.day, save))}</span>
                  {formatMoney(Math.min(bank.remaining, bank.weeklyPayment))}
                </span>
              }
            />
            <Line label={K.instalmentsLeft} value={bankInstalmentsLeft(bank)} />
          </dl>
        </>
      ) : (
        <LoanRow
          title={F.bankTitle}
          line={blocked ?? K.upTo(formatMoney(limit))}
          hint={<Hint label={F.bankTitle}>{F.bankHint(CAREER_BANK.termWeeks, Math.round(CAREER_BANK.interestPct * 100))}{loan || warned ? null : <span className="mt-1.5 block sm:hidden">{F.backer}: {rule}</span>}</Hint>}
          action={blocked || ended ? null : <Button size="sm" className="shrink-0" onClick={() => setDialog("borrow")}>{F.bankRequest}</Button>}
        />
      )}

      {loan || !warned ? null : (
        <LoanRow
          title={F.backer}
          line={fin.loanUsed ? C.hub.backerNextBreach(next) : rule}
          tone={lastChance ? "text-bad" : undefined}
          hint={lastChance ? null : <Hint label={F.backer}>{rule}{breachEnd !== null ? ` ${F.breachCount(loanBreachesOf(fin), breachEnd)}.` : ""}</Hint>}
        />
      )}

      {dialog === "borrow" ? <BorrowDialog save={save} C={C} onClose={close} /> : null}
      {dialog === "bank" && bank ? <RepayDialog save={save} C={C} title={F.bankTitle} remaining={bank.remaining} onPay={payBankLoan} onClose={close} /> : null}
      {dialog === "emergency" && loan ? <RepayDialog save={save} C={C} title={F.backer} remaining={loan.remaining} onPay={payDebt} onClose={close} /> : null}
    </section>
  );
}
