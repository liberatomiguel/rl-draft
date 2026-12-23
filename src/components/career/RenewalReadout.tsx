"use client";

/**
 * A renewal's price: his ask and his market ask, straight from
 * `renewalTermsFor` (the function `renewPlayerFlow` prices with), and the rule
 * behind them in a hint.
 */

import { Hint } from "@/components/ui/Hint";
import { CAREER_SALARY } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { payrollProjection, runwayWeeksAfter } from "@/engine/career/economy";
import type { RenewalTerms } from "@/engine/career/renewal";
import type { CareerSave, SquadPlayer } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { renewalTermsOfSave, weeklyStatementOf } from "@/store/careerFlow";
import { wageLabel } from "./careerUi";

/** The terms the flow would price for `p` today (the same inputs as renewPlayerFlow). */
export function renewalTermsOf(save: CareerSave, p: SquadPlayer, lengthSeasons: 1 | 2 | 3): RenewalTerms {
  return renewalTermsOfSave(save, p, lengthSeasons);
}

/**
 * rc.32 (M4, provisional): the runway this renewal leaves — today's weekly
 * net with his wage swapped for the renewal's ask (null = still in the black).
 */
export function renewalRunwayOf(save: CareerSave, p: SquadPlayer, terms: RenewalTerms): number | null {
  const wageBill = payrollProjection({
    squadSalaries: save.squad.map((x) => ({ id: x.id, amount: x.salaryPerSplit })),
    coachSalary: save.coach?.salaryPerSplit ?? null,
    remove: [p.id],
    add: [terms.ask],
  });
  return runwayWeeksAfter({
    balance: save.finances.balance,
    weeklyNet: weeklyStatementOf(save).net,
    weeklyChange: -(wageBill.after - wageBill.now),
  });
}

const pct = (mult: number) => Math.round((mult - 1) * 100);

/** Why his ask is what it is, one sentence per rule that applied. */
function reasonsOf(terms: RenewalTerms, C: CareerCopy): string[] {
  const S = CAREER_SALARY;
  const cap = String(S.renewalRaiseCap);
  // rc.37 (F1): the floor and the jump his seasons with the club allow (the tenure ladder).
  const floorPct = Math.round(terms.floorShare * 100);
  const jump = String(terms.maxJump);
  const capFloor = terms.rule === "capFloor";
  const out = [capFloor ? C.squad.renewalRuleCapFloor(cap, floorPct, jump) : C.squad.renewalRuleFresh];
  // With the premiums capped he renews under the market ask, so "he renews at his market ask" would mislead.
  if (capFloor && !(terms.premiumCapped && terms.bound === "fresh")) {
    out.push(
      terms.bound === "cap"
        ? C.squad.renewalBoundCap(cap)
        : terms.bound === "floor"
          ? C.squad.renewalBoundFloor(floorPct)
          : terms.bound === "jump"
            ? C.squad.renewalBoundJump(jump)
            : C.squad.renewalBoundFresh,
    );
  }
  if (capFloor && terms.tenureSteps > 0) out.push(C.squad.renewalTenure(terms.tenure));
  if (terms.premiumCapped) out.push(C.squad.renewalPremiumCapped(pct(terms.premiumMult)));
  else {
    if (terms.titlePremium > 0) out.push(C.squad.renewalTitles(Math.round(terms.titlePremium * 100)));
    if (capFloor && terms.ambitious) out.push(C.squad.renewalAmbition(pct(S.ambitionRenewalMult)));
    if (terms.blockbusterRefused) out.push(C.squad.renewalBlockbuster(pct(S.blockbusterRefusalRenewalMult)));
  }
  return out;
}

export function RenewalReadout({ terms, C, className }: { terms: RenewalTerms; C: CareerCopy; className?: string }) {
  return (
    <dl className={cx("flex flex-wrap gap-x-10 gap-y-3", className)}>
      <div>
        <dt className="kicker flex items-center gap-2">
          {C.squad.renewalAsk}
          <Hint label={C.squad.renewalTerms}>
            <span className="grid gap-2">
              {reasonsOf(terms, C).map((line) => (
                <span key={line}>{line}</span>
              ))}
            </span>
          </Hint>
        </dt>
        <dd className={cx("display mt-1 text-2xl font-bold leading-none tabular-nums", terms.ask < terms.freshAsk ? "text-good" : "text-ink")}>
          {wageLabel(C, terms.ask, false)}
        </dd>
      </div>
      <div>
        <dt className="kicker">{C.squad.renewalMarketAsk}</dt>
        <dd className="display mt-1 text-2xl font-bold leading-none tabular-nums text-sub">{wageLabel(C, terms.freshAsk, false)}</dd>
      </div>
    </dl>
  );
}
