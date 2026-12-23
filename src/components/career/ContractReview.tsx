"use client";

/**
 * Road to Worlds — the explicit contract review before the rollover (rc.34,
 * ROADMAP UX-06b). On the season screen, above the "next season" action: who
 * leaves when the season turns (careerDecisions.leavingAtRolloverOf), the way
 * to renew them (Squad), and the answer that lets them go
 * (reviewContractsFlow). The rollover stays refused until it is given
 * (continueToNextSeasonFlow — the decision queue's "contractReview"), and a
 * decision still holding at HQ (a bid on its last day) says so here.
 */

import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import { useCareerStore } from "@/store/careerStore";
import { contractReviewFlagFor, leavingAtRolloverOf, rolloverHoldOf } from "@/store/careerDecisions";
import { coachContractOf, coachLeavingAtRolloverOf } from "@/store/careerFlow";
import { cx } from "@/lib/util";
import { wageLabel } from "@/components/career/careerUi";
import { AppLink } from "@/components/ui/AppLink";
import { Button, buttonClass } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { ChevronRightIcon } from "@/components/ui/icons";

const ROW = "flex min-h-14 flex-wrap items-center gap-x-4 gap-y-2 border-t border-line py-2 first:border-t-0";
const OVR = "display w-9 shrink-0 text-2xl font-bold leading-none tabular-nums text-ink";

/** True while the season's continue is refused (the review, or another decision at HQ). */
export function rolloverBlocked(save: CareerSave): boolean {
  return rolloverHoldOf(save) !== null;
}

export function ContractReview({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const reviewContracts = useCareerStore((s) => s.reviewContracts);
  const renewCoach = useCareerStore((s) => s.renewCoach);
  if (save.phase !== "seasonReview") return null;
  const leaving = leavingAtRolloverOf(save);
  // v2.0: the coach whose deal ends is reviewed with the players (the review holds the rollover for him alone too).
  const coachLeaving = coachLeavingAtRolloverOf(save);
  const coachDeal = coachLeaving ? coachContractOf(save) : null;
  const count = leaving.length + (coachLeaving ? 1 : 0);
  const reviewed = Boolean(save.flags[contractReviewFlagFor(save.clock.seasonIndex)]);
  const hold = rolloverHoldOf(save);
  const otherHold = hold && hold.kind !== "contractReview" ? hold : null;
  if (count === 0 && !otherHold) return null;

  return (
    <section className="panel p-4 sm:p-5">
      {count > 0 ? (
        <>
          <h2 className="card-title flex items-center gap-2">
            {C.squad.reviewTitle}
            <Hint label={C.squad.reviewTitle}>{C.squad.reviewBody(count)}</Hint>
          </h2>
          <ul className="mt-3">
            {leaving.map((p) => (
              <li key={p.id} className={ROW}>
                <span className={OVR}>{Math.round(p.overall)}</span>
                <span className="min-w-0 flex-1 truncate font-semibold text-ink">{p.name}</span>
                <span className="text-sm tabular-nums text-sub">{wageLabel(C, p.salaryPerSplit)}</span>
              </li>
            ))}
            {coachLeaving && coachDeal ? (
              <li className={ROW}>
                <span className={OVR}>{Math.round(coachLeaving.overall)}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold text-ink">{coachLeaving.name}</span>
                  <span className="block text-[13px] text-sub">{C.training.coachTitle}</span>
                </span>
                <span className="text-sm text-sub">
                  {C.launch.coachRenewAsk} <span className="tabular-nums text-ink">{wageLabel(C, coachDeal.renewalWagePerSplit)}</span>
                </span>
                {reviewed ? null : (
                  <span className="flex w-full flex-wrap gap-2">
                    {coachDeal.lengths.map((n) => (
                      <Button key={n} size="sm" className="!min-h-11" onClick={() => renewCoach(n)}>
                        {C.launch.coachRenewFor(n)}
                      </Button>
                    ))}
                  </span>
                )}
              </li>
            ) : null}
          </ul>
          {reviewed ? (
            <p className="mt-3 text-sm text-good">{C.squad.reviewDone}</p>
          ) : (
            <div className="mt-4 flex flex-wrap gap-2">
              <AppLink href="/career/squad" className={cx(buttonClass("secondary", "md"), "min-h-11")}>
                {C.squad.reviewRenew}
              </AppLink>
              <Button variant="danger" className="min-h-11" onClick={reviewContracts}>
                {C.squad.reviewConfirm(count)}
              </Button>
            </div>
          )}
        </>
      ) : null}
      {otherHold ? (
        <AppLink href="/career" className="row-link text-sm text-orange-bright">
          {C.squad.reviewHeld}
          <ChevronRightIcon className="row-chevron size-4" />
        </AppLink>
      ) : null}
    </section>
  );
}
