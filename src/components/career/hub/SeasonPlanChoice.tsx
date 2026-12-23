"use client";

/**
 * The season plan as HQ's decision (#241): three plans side by side, each its
 * goal, how likely it is and what it pays and risks; the board's own proposal
 * comes picked. Reads the same flow as the Board page (pendingPackageOf,
 * chooseBoardPackage).
 */

import { useState } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import { chanceBandOf } from "@/engine/career/board";
import type { BoardPackage, PackageId } from "@/engine/career/boardTypes";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import { pendingPackageOf } from "@/store/boardFlow";
import { goalText } from "@/components/career/board/BoardParts";
import { DECISION_TITLE } from "@/components/career/hub/hubShared";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";

function money(n: number): string {
  return formatMoney(n, { compact: true });
}

/** How far each plan reaches: one, two or three bars. */
const REACH: Record<string, number> = { cautious: 1, expected: 2, ambitious: 3 };

function Term({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <span className="flex items-baseline justify-between gap-3">
      <span className="text-sm text-sub">{label}</span>
      <span className="font-bold tabular-nums text-ink">{children}</span>
    </span>
  );
}

function PlanCard({ o, active, onPick, C }: { o: BoardPackage; active: boolean; onPick: () => void; C: CareerCopy }) {
  const K = C.board.packages;
  const reach = REACH[o.id] ?? 2;
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      onClick={onPick}
      className={cx("flex h-full w-full flex-col rounded-xl p-4 text-left transition-colors", active ? "picked" : "bg-white/[0.05] hover:bg-white/[0.09]")}
    >
      <span className="flex w-full items-end justify-between gap-2">
        <span className="display text-xl font-bold leading-none text-ink">{K.name[o.id]}</span>
        <span aria-hidden className="flex items-end gap-0.5">
          {[1, 2, 3].map((i) => (
            <span key={i} className={cx("w-1.5 rounded-sm", i <= reach ? "bg-ink" : "bg-white/15")} style={{ height: 4 + i * 4 }} />
          ))}
        </span>
      </span>
      <span className="mt-3 block text-[15px] font-semibold leading-snug text-ink">{goalText(C, o.objective)}</span>
      <span className="mt-0.5 block text-sm text-sub">{K.band(chanceBandOf(o.objective.chance ?? 0))}</span>
      <span className="mt-auto block w-full space-y-1 pt-4">
        <Term label={K.budgetLabel}>{money(o.grant)}</Term>
        <Term label={K.bonusLabel}>{money(o.bonus)}</Term>
        <Term label={K.confidenceLabel}>
          <span className="text-good">+{o.hit}</span> <span className="ml-1.5 text-bad">−{Math.abs(o.miss)}</span>
        </Term>
      </span>
    </button>
  );
}

export function SeasonPlanChoice({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const offers = pendingPackageOf(save);
  const choose = useCareerStore((s) => s.chooseBoardPackage);
  const [pick, setPick] = useState<PackageId>("expected");
  if (!offers) return null;
  const K = C.board.packages;
  const chosen = offers.some((o) => o.id === pick) ? pick : offers[0].id;
  return (
    <div>
      <h2 className={cx(DECISION_TITLE, "flex items-center gap-2.5")}>
        {K.title}
        <Hint label={K.title}>{save.board?.kind === "owners" ? K.ownersBody : K.body}</Hint>
      </h2>
      <div role="radiogroup" aria-label={K.title} className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
        {offers.map((o) => <PlanCard key={o.id} o={o} C={C} active={chosen === o.id} onPick={() => setPick(o.id)} />)}
      </div>
      {/* On a phone the plans stack: the action stays on the bottom edge while they scroll by. */}
      <div className="mt-5 max-sm:sticky max-sm:bottom-[calc(57px+env(safe-area-inset-bottom))] max-sm:z-20 max-sm:-mx-4 max-sm:-mb-4 max-sm:border-t max-sm:border-line max-sm:bg-surface max-sm:px-4 max-sm:py-2.5">
        <Button variant="primary" size="lg" className="max-sm:w-full" onClick={() => choose(chosen)}>
          {K.acceptPlan(K.name[chosen])}
        </Button>
      </div>
    </div>
  );
}
