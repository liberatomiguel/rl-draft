"use client";

/** The coach's contract, for the Market and the Squad: when it ends, his renewal and his release. */

import type { CareerCopy } from "@/content/careerCopy";
import { seasonLabelFor } from "@/engine/career/calendar";
import type { CareerSave, CoachState } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { coachContractOf } from "@/store/careerFlow";
import { useCareerStore } from "@/store/careerStore";
import { wageLabel } from "@/components/career/careerUi";
import { OfferFact } from "@/components/career/market/MarketRows";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

/** When his contract ends (null: a deal the next season review dates), and if that is this season. */
export function coachEndOf(save: CareerSave, C: CareerCopy): { text: string | null; due: boolean } {
  const deal = coachContractOf(save);
  if (!deal || deal.endsSeason === null) return { text: null, due: false };
  return { text: deal.lastSeason ? C.squad.thisSeason : seasonLabelFor(deal.endsSeason), due: deal.lastSeason };
}

/** What he asks to renew, and the lengths he signs for. */
export function CoachRenewal({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const renewCoach = useCareerStore((s) => s.renewCoach);
  const deal = coachContractOf(save);
  if (!deal) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <p className="text-sm tabular-nums text-sub max-sm:w-full sm:mr-2">{C.market.renewAt(wageLabel(C, deal.renewalWagePerSplit))}</p>
      {deal.lengths.map((n) => (
        <Button key={n} aria-label={C.launch.coachRenewFor(n)} className="whitespace-nowrap max-sm:flex-1 max-sm:!px-1 max-sm:!text-xs max-sm:!tracking-normal" onClick={() => renewCoach(n)}>
          {C.market.seasons(n)}
        </Button>
      ))}
    </div>
  );
}

export function CoachReleaseModal({ save, C, coach, onClose }: { save: CareerSave; C: CareerCopy; coach: CoachState | null; onClose: () => void }) {
  const fireCoach = useCareerStore((s) => s.fireCoach);
  return (
    <Modal
      open={Boolean(coach)}
      title={coach ? C.squad.releaseConfirm(coach.name) : ""}
      onClose={onClose}
      actions={
        <>
          <Button variant="ghost" onClick={onClose}>
            {C.common.cancel}
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              fireCoach();
              onClose();
            }}
          >
            {C.market.releaseCoach}
          </Button>
        </>
      }
    >
      {coach ? (
        <dl>
          <OfferFact label={C.squad.severance} value={formatMoney(coach.salaryPerSplit)} tone="bad" />
          <OfferFact label={C.market.cons.balance} value={formatMoney(save.finances.balance - coach.salaryPerSplit)} />
        </dl>
      ) : null}
    </Modal>
  );
}
