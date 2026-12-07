"use client";

/**
 * v2.3 UI (U2, HQ): the locker room's "Now" card. rc4 F3 (R384): a talk is a
 * decision now, answered on HQ's decision card like every other choice, so
 * this card keeps only what is not a question: a minutes promise one bench
 * away from breaking. Never holds the clock. Nothing with the flag off.
 */

import { FEATURES } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { lockerAttentionOf } from "@/engine/career/lockerRoom";
import type { CareerSave } from "@/engine/career/types";
import { AppLink } from "@/components/ui/AppLink";
import { Badge } from "@/components/ui/Badge";
import { buttonClass } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { PromiseLines } from "./PlayerMoodSheet";

export function NowLocker({ save, C }: { save: CareerSave; C: CareerCopy }) {
  if (!FEATURES.lockerRoom || save.phase === "ended") return null;
  const { atRisk } = lockerAttentionOf(save);
  if (atRisk.length === 0) return null;
  const L = C.locker;
  const nameOf = (id: string) => save.squad.find((p) => p.id === id)?.name ?? "?";

  return (
    <Panel className="p-4 sm:p-5">
      <div className="card-head">
        <h2 className="card-title">{L.ui.title}</h2>
        {atRisk.length > 1 ? <Badge tone="orange">{atRisk.length}</Badge> : null}
      </div>
      {atRisk.map((p, i) => (
        <div key={p.id} className={i > 0 ? "mt-4 border-t border-line pt-4" : ""}>
          <p className="text-sm font-bold text-ink">{L.ui.nowRisk(nameOf(p.playerId))}</p>
          <div className="mt-1">
            <PromiseLines C={C} promise={p} />
          </div>
          <p className="mt-1 text-xs text-sub">{L.ui.nowRiskHint}</p>
          <AppLink href="/career/squad" className={`${buttonClass("secondary", "sm")} mt-3`}>
            {L.ui.toSquad}
          </AppLink>
        </div>
      ))}
    </Panel>
  );
}
