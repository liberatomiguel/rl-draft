"use client";

/**
 * A minutes promise one bench away from breaking (U2): one row on HQ, opening
 * the lineup. A talk is a decision and is answered on HQ's decision card, so
 * nothing else of the locker room shows here. Nothing with the flag off.
 */

import { FEATURES } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { lockerAttentionOf } from "@/engine/career/lockerRoom";
import type { CareerSave } from "@/engine/career/types";
import { AppLink } from "@/components/ui/AppLink";
import { ChevronRightIcon } from "@/components/ui/icons";

export function NowLocker({ save, C }: { save: CareerSave; C: CareerCopy }) {
  if (!FEATURES.lockerRoom || save.phase === "ended") return null;
  const { atRisk } = lockerAttentionOf(save);
  if (atRisk.length === 0) return null;
  const L = C.locker.ui;
  return (
    <ul className="panel overflow-hidden !p-0">
      {atRisk.map((p) => (
        <li key={p.id} className="border-b border-line last:border-b-0">
          <AppLink href="/career/squad" className="row-link px-4 py-2.5 sm:px-5">
            <span aria-hidden className="size-2 shrink-0 rounded-full bg-orange" />
            <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-4 gap-y-0.5 text-[15px] leading-snug">
              <span className="text-ink">{L.nowRisk(save.squad.find((x) => x.id === p.playerId)?.name ?? "?")}</span>
              <span className="text-sm text-sub">{L.nowRiskHint}</span>
            </span>
            <ChevronRightIcon className="row-chevron size-4" />
          </AppLink>
        </li>
      ))}
    </ul>
  );
}
