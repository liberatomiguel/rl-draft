"use client";

/**
 * R135 (ECO-06): the listing sheet. Pick a squad player (when opened without
 * one), set the asking fee inside the bounds `listingPlanFor` gives, list him.
 * The same sheet re-prices a player already on the list.
 */

import { useState } from "react";
import { CAREER_TRANSFER } from "@/config/balance";
import { useCareerCopy } from "@/content/careerCopy";
import { formatMoney } from "@/lib/format";
import { listingPlanFor } from "@/store/careerFlow";
import { useCareerStore } from "@/store/careerStore";
import type { CareerSave } from "@/engine/career/types";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { AmountSlider } from "@/components/career/market/AmountSlider";
import { ChevronRightIcon } from "@/components/ui/icons";

export function ListPlayerSheet({
  save,
  open,
  playerId,
  onClose,
}: {
  save: CareerSave;
  open: boolean;
  /** The player to list or re-price; null = show the squad picker. */
  playerId: string | null;
  onClose: () => void;
}) {
  const C = useCareerCopy();
  const L = C.market.transferList;
  const listPlayer = useCareerStore((s) => s.listPlayer);
  const [picked, setPicked] = useState<string | null>(null);
  const [askByPlayer, setAskByPlayer] = useState<Record<string, number>>({});

  const activeId = playerId ?? picked;
  const player = activeId ? (save.squad.find((p) => p.id === activeId) ?? null) : null;
  const plan = player ? listingPlanFor(save, player.id) : null;
  const errorText = (key: string): string => (C.market.errors as Record<string, string>)[key] ?? C.market.errors.unknown;

  const close = () => {
    setPicked(null);
    onClose();
  };

  // --- squad picker: one row per player, the reason he cannot be listed under his name ---
  if (!player || !plan) {
    return (
      <Modal open={open} onClose={close} title={L.pickTitle} actions={<Button variant="ghost" onClick={close}>{C.common.cancel}</Button>}>
        <ul className="pr-1.5">
          {save.squad.map((p) => {
            const err = listingPlanFor(save, p.id)?.error ?? null;
            return (
              <li key={p.id} className="border-t border-line first:border-t-0">
                <button type="button" disabled={Boolean(err)} onClick={() => setPicked(p.id)} className="row-link min-h-16 py-2 disabled:cursor-not-allowed disabled:opacity-50">
                  <span className="display w-11 shrink-0 text-3xl font-bold leading-none tabular-nums text-ink">{Math.round(p.overall)}</span>
                  <span className="min-w-0">
                    <span className="block truncate font-semibold text-ink">{p.name}</span>
                    {err ? <span className="mt-0.5 block text-[13px] leading-snug text-sub">{errorText(err)}</span> : null}
                  </span>
                  {err ? null : <ChevronRightIcon className="row-chevron size-4" />}
                </button>
              </li>
            );
          })}
        </ul>
      </Modal>
    );
  }

  // --- the ask ------------------------------------------------------------
  const step = Math.max(1, Math.round(plan.value * CAREER_TRANSFER.listing.askStep));
  const fallback = plan.current?.ask ?? plan.value;
  const raw = askByPlayer[player.id] ?? fallback;
  const ask = Math.min(plan.max, Math.max(plan.min, raw));
  const pct = plan.value > 0 ? Math.round((ask / plan.value) * 100) : 100;
  const [minDays, maxDays] = CAREER_TRANSFER.listing.answerDays;
  const shortPct = Math.round(CAREER_TRANSFER.listing.shortTenureShare * 100);

  return (
    <Modal
      open={open}
      onClose={close}
      title={plan.current ? L.repriceTitle : L.sheetTitle}
      actions={
        <>
          <Button variant="ghost" onClick={close}>
            {C.common.cancel}
          </Button>
          <Button
            variant="primary"
            disabled={Boolean(plan.error)}
            onClick={() => {
              listPlayer(player.id, ask);
              close();
            }}
          >
            {plan.current ? L.confirmReprice : L.confirm}
          </Button>
        </>
      }
    >
      <div className="space-y-5 pr-1.5">
        <div className="flex items-center gap-4">
          <span className="display text-2xl font-bold leading-none tabular-nums text-ink">{Math.round(player.overall)}</span>
          <span className="display min-w-0 flex-1 truncate text-xl font-bold uppercase text-ink">{player.name}</span>
          <span className="shrink-0 text-right">
            <span className="kicker block">{L.value}</span>
            <span className="display mt-1 block text-xl font-bold leading-none tabular-nums text-ink">{formatMoney(plan.value, { compact: true })}</span>
          </span>
        </div>
        <AmountSlider
          label={L.askLabel}
          display={formatMoney(ask)}
          side={L.askPct(pct)}
          min={plan.min}
          max={plan.max}
          step={step}
          value={ask}
          onChange={(v) => setAskByPlayer((m) => ({ ...m, [player.id]: v }))}
        />
        <p className="text-sm text-sub">{L.guidance(minDays, maxDays)}</p>
        {plan.shortTenure ? <p className="text-sm text-orange-bright">{L.shortTenure(shortPct)}</p> : null}
        {plan.error ? (
          <p role="alert" className="text-sm font-semibold text-bad">
            {errorText(plan.error)}
          </p>
        ) : null}
      </div>
    </Modal>
  );
}
