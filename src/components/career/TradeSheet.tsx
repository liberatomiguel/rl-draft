"use client";

/**
 * R135 (ECO-06): the trade sheet. From a contracted player's offer sheet the
 * user proposes one of his own players for him (an AI org of the same
 * region), optionally adding cash. `tradePlanFor` is the one source of every
 * gate, the wage and the outlook; the org answers after a few days.
 */

import { useId, useState } from "react";
import { CAREER_ECONOMY, CAREER_TRANSFER } from "@/config/balance";
import { useCareerCopy } from "@/content/careerCopy";
import { quantize } from "@/engine/career/economy";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { listingPlanFor, nameOfRef, tradePlanFor } from "@/store/careerFlow";
import { useCareerStore } from "@/store/careerStore";
import { prizeShareLabelOf, wageLabel } from "@/components/career/careerUi";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { Modal } from "@/components/ui/Modal";
import { OrgMark } from "@/components/career/OrgMark";
import { AmountSlider } from "@/components/career/market/AmountSlider";
import { OfferFact } from "@/components/career/market/MarketRows";

export interface TradeTarget {
  id: string;
  name: string;
  overall: number;
  orgRef: string;
}

export function TradeSheet({
  save,
  open,
  target,
  onClose,
  onSent,
}: {
  save: CareerSave;
  open: boolean;
  target: TradeTarget | null;
  onClose: () => void;
  /** Called after a proposal was sent (the caller closes its own sheet and shows My Deals). */
  onSent: () => void;
}) {
  const C = useCareerCopy();
  const T = C.market.trade;
  const proposeTrade = useCareerStore((s) => s.proposeTrade);
  const lastError = useCareerStore((s) => s.lastError);
  const clearError = useCareerStore((s) => s.clearError);
  const [giveId, setGiveId] = useState<string | null>(null);
  const [len, setLen] = useState<1 | 2 | 3>(2);
  const [cash, setCash] = useState(0);
  const giveLabelId = useId();
  const lenId = useId();
  const errorText = (key: string): string => (C.market.errors as Record<string, string>)[key] ?? C.market.errors.unknown;

  if (!target) return null;

  // Who can go is judged before any cash, so an amount that fails never closes its own slider.
  const plans = save.squad.map((p) => ({ p, res: tradePlanFor(save, p.id, target.id, { lengthSeasons: len, cash: 0 }) }));
  const canTrade = save.squad.some((p) => ([1, 2, 3] as const).some((l) => "plan" in tradePlanFor(save, p.id, target.id, { lengthSeasons: l, cash: 0 })));
  // Nobody can go, for one same reason: it is said once, in place of the form.
  const errors = plans.map((x) => ("error" in x.res ? x.res.error : null));
  const closed = !canTrade && errors.length > 0 && errors.every((e) => e !== null && e === errors[0]) ? errors[0] : null;
  const firstOk = plans.find((x) => "plan" in x.res)?.p.id ?? null;
  const activeId = giveId ?? firstOk;
  const current = plans.find((x) => x.p.id === activeId) ?? null;
  const base = current && "plan" in current.res ? current.res.plan : null;
  const priced = activeId ? tradePlanFor(save, activeId, target.id, { lengthSeasons: len, cash }) : null;
  const plan = priced && "plan" in priced ? priced.plan : null;
  const planError = priced && "error" in priced ? priced.error : null;
  const finalSeason = base?.signing.finalSeason ?? false;
  const effLen: 1 | 2 | 3 = finalSeason ? 1 : len;
  const quantum = CAREER_ECONOMY.roundQuantum;
  const cashMax = base ? Math.max(0, quantize(base.fee)) : 0;
  const cashStep = Math.max(quantum, quantize(cashMax * CAREER_TRANSFER.listing.askStep));
  const cashShown = Math.min(cash, cashMax);
  const [minDays, maxDays] = CAREER_TRANSFER.trade.answerDays;
  const shortPct = Math.round(CAREER_TRANSFER.listing.shortTenureShare * 100);
  const shortTenure = activeId ? Boolean(listingPlanFor(save, activeId)?.shortTenure) : false;
  const talk = plan?.signing.talk ?? null;

  const close = () => {
    clearError();
    setGiveId(null);
    onClose();
  };

  const send = () => {
    if (!activeId) return;
    clearError();
    proposeTrade(activeId, target.id, { lengthSeasons: effLen, cash: cashShown });
    if (useCareerStore.getState().lastError) return;
    setGiveId(null);
    setCash(0);
    onSent();
  };

  return (
    <Modal
      open={open}
      onClose={close}
      title={T.sheetTitle(target.name)}
      wide
      actions={
        <>
          <Button variant="ghost" onClick={close}>
            {C.common.cancel}
          </Button>
          <Button variant="primary" disabled={!plan} onClick={send}>
            {T.send}
          </Button>
        </>
      }
    >
      <div className="space-y-6 pr-1.5">
        {lastError && lastError !== "negotiationCounter" ? (
          <p role="alert" className="text-sm font-semibold text-bad">
            {errorText(lastError)}
          </p>
        ) : null}

        <div className="flex items-center gap-4 rounded-xl border border-line bg-white/[0.03] p-4">
          <span className="display text-2xl font-bold leading-none tabular-nums text-ink">{Math.round(target.overall)}</span>
          <span className="min-w-0 flex-1">
            <span className="display block truncate text-xl font-bold uppercase leading-tight text-ink">{target.name}</span>
            <span className="block truncate text-sm text-sub">{nameOfRef(save, target.orgRef)}</span>
          </span>
          <OrgMark save={save} orgRef={target.orgRef} size="lg" />
        </div>

        {closed ? (
          <p className="text-[15px] text-ink">{errorText(closed)}</p>
        ) : (
          <div className={cx("grid gap-x-8 gap-y-6", canTrade && "sm:grid-cols-2")}>
            <div>
              <p className="mb-2 text-sm text-sub" id={giveLabelId}>
                {T.pickGive}
              </p>
              <ul className="space-y-2" role="radiogroup" aria-labelledby={giveLabelId}>
                {plans.map(({ p, res }) => {
                  const err = "error" in res ? res.error : null;
                  const selected = p.id === activeId;
                  return (
                    <li key={p.id}>
                      <button
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        disabled={Boolean(err)}
                        onClick={() => setGiveId(p.id)}
                        className={cx(
                          "flex min-h-14 w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50",
                          selected ? "picked" : "bg-white/[0.04] enabled:hover:bg-white/[0.07]",
                        )}
                      >
                        <span className="display w-9 shrink-0 text-2xl font-bold leading-none tabular-nums text-ink">{Math.round(p.overall)}</span>
                        <span className="min-w-0">
                          <span className="block truncate font-semibold text-ink">{p.name}</span>
                          {err ? <span className="mt-0.5 block text-[13px] leading-snug text-sub">{errorText(err)}</span> : null}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              {planError ? <p className="mt-2 text-sm text-bad">{errorText(planError)}</p> : null}
              {shortTenure ? <p className="mt-2 text-sm text-orange-bright">{C.market.transferList.shortTenure(shortPct)}</p> : null}
            </div>

            {canTrade ? (
              <div className="space-y-6">
                <AmountSlider label={T.cashLabel} display={cashShown > 0 ? formatMoney(cashShown) : T.noCash} min={0} max={cashMax} step={cashStep} value={cashShown} onChange={setCash} />
                <div>
                  <p className="mb-2 text-sm text-sub" id={lenId}>
                    {T.length}
                  </p>
                  <div className="grid gap-2" role="radiogroup" aria-labelledby={lenId} style={{ gridTemplateColumns: `repeat(${finalSeason ? 1 : 3}, minmax(0, 1fr))` }}>
                    {(finalSeason ? ([1] as const) : ([1, 2, 3] as const)).map((l) => (
                      <button
                        key={l}
                        type="button"
                        role="radio"
                        aria-checked={effLen === l}
                        onClick={() => setLen(l)}
                        className={cx("min-h-11 rounded-lg px-1 text-sm font-semibold transition-colors", effLen === l ? "picked text-ink" : "bg-white/[0.04] text-sub hover:text-ink")}
                      >
                        {C.market.seasons(l)}
                      </button>
                    ))}
                  </div>
                </div>
                {plan && talk ? (
                  <dl>
                    <OfferFact label={T.wage} value={wageLabel(C, talk.offered.wagePerSplit)} />
                    <OfferFact label={T.share} value={prizeShareLabelOf(C, { prizeSharePct: talk.offered.sharePct })} />
                  </dl>
                ) : null}
              </div>
            ) : null}
          </div>
        )}

        {plan ? (
          <p className={cx("text-[15px] font-semibold", plan.outlook === "likely" ? "text-good" : plan.outlook === "close" ? "text-ink" : "text-bad")}>
            {T.outlook[plan.outlook]} <Hint label={T.title}>{T.rules(minDays, maxDays)}</Hint>
          </p>
        ) : null}
      </div>
    </Modal>
  );
}
