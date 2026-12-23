"use client";

/**
 * The sponsor deals, drawn. `SponsorDecision`: a decision's offers as one
 * comparison read across (a column per offer, a row per term, Sign at the
 * foot; at 320 px each term's name is a line above its values).
 * `SponsorDealPanel`: the deal in force. Figures come from `dealView.ts`.
 */

import { goalDeadlineOf, goalSplitLabelOf, isContractGoal, safestSponsorOfferOf, slotsOfDeal, settleDayOf, slotSplit } from "@/engine/career/sponsorDeals";
import { CAREER_SPONSOR } from "@/config/balance";
import { useActiveCareerCopy } from "@/components/career/orgCopy";
import { sponsorBrandById } from "@/data/career/sponsors";
import { seasonLabelFor } from "@/engine/career/calendar";
import type { CareerSave, SponsorState } from "@/engine/career/types";
import { formatMoney, formatMoneyDelta } from "@/lib/format";
import { cx } from "@/lib/util";
import {
  foundingHandoverOf,
  handoverNetWeeklyOf,
  sponsorDecisionOf,
  type FoundingHandoverView,
} from "@/store/careerFlow";
import { dateOfDay } from "@/components/career/careerUi";
import { formatDateShort } from "@/components/career/dateText";
import { Line } from "@/components/career/finances/Line";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { dealViewOf, finesOwedOf, offerViewOf, type OfferView } from "./dealView";

const money = (n: number) => formatMoney(n, { compact: true });

/**
 * The goal's difficulty: three horizontal bars side by side, lit to its
 * level (1 Likely, 2 Even, 3 Stretch).
 */
export function DifficultyMeter({ level, label }: { level: 1 | 2 | 3; label: string }) {
  return (
    <span className="inline-flex w-12 shrink-0 items-center gap-0.5" role="img" aria-label={label} title={label}>
      {[1, 2, 3].map((i) => (
        <span key={i} className={cx("h-1.5 flex-1 rounded-full", i <= level ? "bg-ink" : "bg-white/10")} />
      ))}
    </span>
  );
}

// ---------------------------------------------------------------------------
// The comparison
// ---------------------------------------------------------------------------

/** One term across the offers: its name (a column from sm, a line across on a phone) and a cell per offer. */
function TermRow({ label, views, cell }: { label: string; views: OfferView[]; cell: (v: OfferView) => React.ReactNode }) {
  return (
    <>
      <div className="col-span-full border-t border-line pt-3 text-[13px] text-sub sm:col-span-1 sm:py-3 sm:text-[15px]">{label}</div>
      {views.map((v) => (
        <div key={v.sponsorId} className="min-w-0 break-words pb-3 pt-1 text-[15px] leading-snug text-ink sm:border-t sm:border-line sm:py-3">
          {cell(v)}
        </div>
      ))}
    </>
  );
}

/** The offers as one table, a column each with its Sign at the foot. `notes` adds a line under an offer's head. */
function OfferTable({ views, onSign, marked, notes }: { views: OfferView[]; onSign: (sponsorId: string) => void; marked: string | null; notes?: (v: OfferView) => React.ReactNode }) {
  const C = useActiveCareerCopy();
  const D = C.dates;
  const T = C.finances.deal;
  const nameOf = (v: OfferView) => sponsorBrandById.get(v.sponsorId)?.name ?? v.sponsorId;
  return (
    <div
      className="grid gap-x-3 [grid-template-columns:repeat(var(--n),minmax(0,1fr))] sm:gap-x-6 sm:[grid-template-columns:8rem_repeat(var(--n),minmax(0,1fr))]"
      style={{ "--n": views.length } as React.CSSProperties}
    >
      <div className="hidden sm:block" aria-hidden />
      {views.map((v) => (
        <div key={v.sponsorId} className="min-w-0 break-words pb-3">
          <p className="display text-[17px] font-bold leading-tight text-ink sm:text-xl">{nameOf(v)}</p>
          <p className="mt-1 text-[13px] leading-snug text-sub">{T.profileTag[v.profile]}</p>
          {v.sponsorId === marked ? <p className="mt-1 text-[13px] leading-snug text-ink">{T.signedForYou}</p> : null}
          {notes?.(v)}
        </div>
      ))}

      <TermRow label={T.rowWeekly} views={views} cell={(v) => <span className="display text-2xl font-bold leading-none tabular-nums">{money(v.weekly)}</span>} />
      <TermRow label={T.rowGoal} views={views} cell={(v) =>
        v.goal ? (
          <>
            <DifficultyMeter level={v.difficulty} label={T.difficultyMeter(T.word[v.goal.word] ?? v.goal.word)} />
            <p className="mt-1">{T.goal(v.goal.kind, v.goal.count, v.goal.place ?? 0, goalSplitLabelOf(v.goal), v.goal.clubRegion ? (v.goal.clubPyramid ? 2 : 1) : 0)}</p>
            {v.goalBy ? <p className="text-[13px] text-sub">{T.goalBy(formatDateShort(D, v.goalBy))}</p> : null}
          </>
        ) : null
      } />
      <TermRow label={T.rowBonus} views={views} cell={(v) => <span className="font-semibold tabular-nums text-good">+{money(v.bonus)}</span>} />
      {views.some((v) => v.fineMax > 0) ? (
        <TermRow label={T.rowFine} views={views} cell={(v) => (v.fineMax > 0 ? <span className="font-semibold tabular-nums text-bad">−{money(v.fineMax)}</span> : <span className="text-sub">{T.noFine}</span>)} />
      ) : null}
      {views.some((v) => v.fixed > 0) ? (
        <TermRow label={T.rowUpfront} views={views} cell={(v) =>
          v.fixed > 0 ? (
            <>
              <span className="font-semibold tabular-nums">{money(v.fixed)}</span>
              <span className="block text-[13px] text-sub">{v.fixedKind === "milestone" ? T.upfrontMilestone : T.upfrontSigning}</span>
            </>
          ) : (
            <span className="text-sub">{T.noFine}</span>
          )
        } />
      ) : null}
      <TermRow label={T.rowMost} views={views} cell={(v) => <span className="font-semibold tabular-nums">{money(v.upTo)}</span>} />
      <TermRow label={T.dealEnds} views={views} cell={(v) => formatDateShort(D, v.endsOn)} />
      {views.some((v) => v.freeBootcamps > 0) ? (
        <TermRow label={C.finances.sponsorPerks} views={views} cell={(v) => (v.freeBootcamps > 0 ? <span className="text-[13px]">{C.launch.automaticCamp}</span> : null)} />
      ) : null}

      <div className="hidden sm:block" aria-hidden />
      {views.map((v) => (
        <div key={v.sponsorId} className="min-w-0 pt-2">
          <Button full aria-label={`${T.sign}: ${nameOf(v)}`} onClick={() => onSign(v.sponsorId)}>{T.sign}</Button>
        </div>
      ))}
    </div>
  );
}

/** The founding partner's net weekly change for one offer (an rc.32 career still running one). */
function HandoverNet({ handover, offer }: { handover: FoundingHandoverView; offer: SponsorState }) {
  const C = useActiveCareerCopy();
  const net = handoverNetWeeklyOf(handover, offer);
  return (
    <p className={cx("mt-1 text-[13px] leading-snug", net < 0 ? "text-bad" : "text-sub")}>
      {C.finances.deal.handoverNet(
        formatMoneyDelta(net, { compact: true }),
        formatDateShort(C.dates, dateOfDay(handover.startsOn.seasonIndex, handover.startsOn.day)),
      )}
    </p>
  );
}

/**
 * A sponsor decision: its deadline, the founding partner's handover (an rc.32
 * career still running one) and the comparison. Null when nothing is pending.
 * `bare` drops the title (a host that titles it).
 */
export function SponsorDecision({
  save,
  onSign,
  bare,
}: {
  save: CareerSave;
  onSign: (sponsorId: string) => void;
  bare?: boolean;
}) {
  const C = useActiveCareerCopy();
  const D = C.dates;
  const T = C.finances.deal;
  const decision = sponsorDecisionOf(save);
  if (!decision) return null;
  const today = { seasonIndex: save.clock.seasonIndex, day: save.clock.day };
  const offers = decision.offers.filter((o) => o.terms);
  const views = offers.map((o) => offerViewOf(o, today)).filter((v): v is OfferView => v !== null);
  const levelShare = offers[0]?.terms?.levelShare;
  const handover = foundingHandoverOf(save);
  const boldMissing = views.length > 0 && !views.some((v) => v.profile === "bold");
  const signsSafest = CAREER_SPONSOR.deadlineRule === "signSafest";
  const marked = signsSafest ? (safestSponsorOfferOf(offers)?.sponsorId ?? null) : null;
  const by = formatDateShort(D, dateOfDay(decision.deadlineOn.seasonIndex, decision.deadlineOn.day, save));
  return (
    <div>
      {bare ? null : <h2 className="card-title mb-2">{C.finances.offerTitle}</h2>}
      <p className="flex items-center gap-2 text-[15px] leading-snug text-ink">
        {signsSafest ? T.decideBySafest(by) : T.decideBy(by)}
        <Hint label={C.finances.offerTitle}>
          {T.compareHint}
          {levelShare !== undefined && levelShare < 1 ? ` ${T.levelScaled(offers[0].tier, Math.round(levelShare * 100))}` : ""}
          {boldMissing ? ` ${T.boldLocked}` : ""}
        </Hint>
      </p>
      {handover ? (
        <p className="mt-1 text-[13px] leading-snug text-sub">
          {handover.onSigning
            ? T.handover(handover.first, handover.second)
            : T.handoverLater(seasonLabelFor(handover.throughSeason), handover.first, handover.second)}
        </p>
      ) : null}
      <div className="mt-4">
        <OfferTable
          views={views}
          onSign={onSign}
          marked={marked}
          notes={
            handover
              ? (v) => {
                  const o = offers.find((x) => x.sponsorId === v.sponsorId);
                  return o ? <HandoverNet handover={handover} offer={o} /> : null;
                }
              : undefined
          }
        />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// The deal in force
// ---------------------------------------------------------------------------

/** The goals of a deal that sets one per split. */
function ContractGoals({ view }: { view: OfferView }) {
  const C = useActiveCareerCopy();
  const T = C.finances.deal;
  return (
    <ol className="mt-3">
      {slotsOfDeal(view).map((slot) => {
        const goal = view.goals.find((g) => g.slot === slot);
        const by = goal ? goalDeadlineOf(goal) : settleDayOf(slot);
        const state = goal ? (goal.hitOn ? T.goalReached : goal.missed !== undefined ? T.goalMissed : null) : null;
        return (
          <li key={slot} className="flex items-baseline justify-between gap-3 py-1 text-[13px] leading-snug">
            <span className="min-w-0 text-sub">{goal ? T.goal(goal.kind, goal.count, goal.place ?? 0, slotSplit(slot)) : C.launch.futureGoal}</span>
            <span className={cx("shrink-0", goal?.hitOn ? "text-good" : goal?.missed !== undefined ? "text-bad" : "text-faint")}>
              {state ?? formatDateShort(C.dates, dateOfDay(by.seasonIndex, by.day))}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** The deal in force: who, what it pays, the goal and what hangs on it, when it ends. */
export function SponsorDealPanel({ save, perks }: { save: CareerSave; perks?: React.ReactNode }) {
  const C = useActiveCareerCopy();
  const D = C.dates;
  const T = C.finances.deal;
  const K = C.finances.desk;
  const view = dealViewOf(save);
  if (!view) return null;
  const fines = finesOwedOf(save.finances.sponsorFines);
  const cur = view.current;
  const whole = view.goals.some((g) => isContractGoal(g));
  const settled = cur ? (cur.goal.hitOn ? "hit" : cur.goal.missed !== undefined ? "missed" : null) : null;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="display min-w-0 text-xl font-bold leading-tight text-ink">{sponsorBrandById.get(view.sponsorId)?.name ?? view.sponsorId}</h3>
        <p className="shrink-0 text-[15px] font-semibold tabular-nums text-good">{K.aWeek(money(view.weekly))}</p>
      </div>
      {cur ? (
        <div className="mt-4">
          <p className="text-[13px] text-sub">{whole ? C.launch.sponsorSchedule : T.thisGoal}</p>
          <p className="mt-0.5 text-[15px] font-semibold leading-snug text-ink">
            {T.goal(cur.goal.kind, cur.goal.count, cur.goal.place ?? 0, goalSplitLabelOf(cur.goal), cur.goal.clubRegion ? (cur.goal.clubPyramid ? 2 : 1) : 0)}
          </p>
          <div className="mt-2 flex items-center gap-1" role="img" aria-label={T.progress(cur.progress.done, cur.progress.target)}>
            {Array.from({ length: cur.progress.target }, (_, i) => (
              <span key={i} className={cx("h-1.5 flex-1 rounded-full", i < cur.progress.done ? (settled === "missed" ? "bg-bad" : settled === "hit" ? "bg-good" : "bg-ink") : "bg-white/10")} />
            ))}
            <span className={cx("ml-2 shrink-0 text-[13px] font-semibold tabular-nums", settled === "hit" ? "text-good" : settled === "missed" ? "text-bad" : "text-ink")}>
              {settled === "hit" ? T.goalReached : settled === "missed" ? T.goalMissed : `${cur.progress.done}/${cur.progress.target}`}
            </span>
          </div>
        </div>
      ) : null}
      <dl className="mt-3">
        {cur && !settled ? <Line label={K.goalBy} value={formatDateShort(D, cur.by)} /> : null}
        {settled ? null : <Line label={K.sponsorBonus} value={`+${money(save.sponsor!.bonus)}`} tone="text-good" />}
        {view.risk.kind === "fine" && !settled ? <Line label={K.sponsorFine} value={`−${money(view.risk.max)}`} tone="text-bad" /> : null}
        {view.fixedKind === "milestone" && view.fixed > 0 && !view.fixedPaid ? <Line label={K.paidFirstGoal} value={money(view.fixed)} /> : null}
        <Line label={T.dealEnds} value={formatDateShort(D, view.endsOn)} />
      </dl>
      {!whole && view.goals.length > 1 ? <ContractGoals view={view} /> : null}
      {fines.total > 0 ? <p className="mt-2 text-[13px] leading-snug text-bad">{T.finesOwed(money(fines.total), fines.mondays)}</p> : null}
      {view.patienceMisses ? <p className="mt-2 text-[13px] leading-snug text-bad">{C.finances.patience(view.patienceMisses, CAREER_SPONSOR.patienceMisses)}</p> : null}
      {view.freeBootcamps > 0 ? <p className="mt-2 text-[13px] leading-snug text-sub">{C.launch.automaticCamp}</p> : null}
      {perks}
    </div>
  );
}
