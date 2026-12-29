"use client";

/**
 * The board's decisions and its season review.
 *
 *  - BoardPackageChoice: the season plan, the season's opening decision (HQ's
 *    decision block and the Board page): three plans as cards, the board's
 *    proposal preselected, one filled action.
 *  - BoardSeasonPanel: the season review's board: the verdict and a tier
 *    change, the dismissal with its offers as org rows, an approach.
 *
 * A founded club (board.kind "owners") reads through the same pieces with
 * "owners" in the copy. With FEATURES.board off there is no `save.board` and
 * nothing here renders. The Board page's own pieces are in Confidence.tsx,
 * SeasonGoals.tsx and BoardSide.tsx.
 */

import { useState } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import { chanceBandOf } from "@/engine/career/board";
import type { BoardPackage, BoardState, JobOffer, PackageId } from "@/engine/career/boardTypes";
import { STANDING_TIERS } from "@/engine/career/established";
import { seasonGoalProgressOf } from "@/engine/career/seasonGoals";
import type { CareerSave, SeasonGoalSpec } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { OrgMark } from "@/components/career/OrgMark";
import { AppLink } from "@/components/ui/AppLink";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonClass } from "@/components/ui/Button";
import { BoardHead } from "@/components/ui/BoardHead";
import { ChevronRightIcon } from "@/components/ui/icons";
import { Line } from "@/components/career/finances/Line";
import { useCareerStore } from "@/store/careerStore";
import { pendingJobChoiceOf, pendingMandateOf, pendingPackageOf } from "@/store/boardFlow";
import { briefLinesOf, objectiveText } from "./briefLines";
import { MandateSheet, MandateVerdict } from "./MandateParts";

/** The board's objective as a sentence ("Top 4 in 3 of the 9 regionals"). */
export function goalText(C: CareerCopy, spec: Pick<SeasonGoalSpec, "kind" | "count" | "place" | "club">): string {
  return objectiveText(C, spec);
}

const owners = (board: BoardState | undefined | null) => board?.kind === "owners";

// ---------------------------------------------------------------------------
// The brief
// ---------------------------------------------------------------------------

/** The board's brief: why it asks what it asks this season (established orgs only). */
export function BoardBrief({ save, C, className }: { save: CareerSave; C: CareerCopy; className?: string }) {
  const lines = briefLinesOf(C, save.board?.season?.brief, save.identity.orgName);
  if (!lines) return null;
  return (
    <div className={className}>
      <p className="text-[15px] leading-snug text-ink">{lines.reason}</p>
      {lines.facts.length ? <p className="mt-1 text-[15px] leading-snug text-sub">{lines.facts.join(" ")}</p> : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// The season plan
// ---------------------------------------------------------------------------

function PlanOption({ o, active, proposedLabel, onPick, C }: { o: BoardPackage; active: boolean; proposedLabel: string; onPick: () => void; C: CareerCopy }) {
  const K = C.board.packages;
  const money = (n: number) => (n > 0 ? formatMoney(n, { compact: true }) : "–");
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      onClick={onPick}
      className={cx(
        "flex w-full flex-col rounded-xl bg-ink/[0.08] p-4 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-bright",
        active ? "picked" : "hover:bg-ink/[0.15]",
      )}
    >
      <span className="flex min-h-6 flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <span className="display text-xl font-bold leading-none text-ink">{K.name[o.id]}</span>
        {o.id === "expected" ? <Badge>{proposedLabel}</Badge> : null}
      </span>
      <span className="mt-3 block text-[15px] font-semibold leading-snug text-ink">{goalText(C, o.objective)}</span>
      <span className="mt-1 block text-[13px] text-sub">{K.band(chanceBandOf(o.objective.chance ?? 0))}</span>
      <dl className="mt-auto w-full pt-3">
        <Line label={K.budgetLabel} value={money(o.grant)} />
        <Line label={K.bonusLabel} value={money(o.bonus)} />
        <Line
          label={K.confidenceLabel}
          value={
            <span className="flex gap-3">
              <span className="text-good"><span className="sr-only">{K.hitLabel} </span>+{o.hit}</span>
              <span className="text-bad"><span className="sr-only">{K.missLabel} </span>−{Math.abs(o.miss)}</span>
            </span>
          }
        />
      </dl>
    </button>
  );
}

/** The season plan: the brief, the three plans (the board's proposal preselected), one filled action. */
export function BoardPackageChoice({ save, C, titleAs = "h2" }: { save: CareerSave; C: CareerCopy; titleAs?: "h1" | "h2" }) {
  const offers = pendingPackageOf(save);
  const choose = useCareerStore((s) => s.chooseBoardPackage);
  const [pick, setPick] = useState<PackageId>("expected");
  if (!offers) return null;
  const K = C.board.packages;
  const own = owners(save.board);
  const Title = titleAs;
  const chosen = offers.some((o) => o.id === pick) ? pick : offers[0].id;
  return (
    <div>
      <Title className="display text-2xl leading-none text-ink sm:text-3xl">{K.title}</Title>
      <BoardBrief save={save} C={C} className="mt-3" />
      <div role="radiogroup" aria-label={K.title} className="mt-4 grid gap-3 sm:grid-cols-3">
        {offers.map((o) => (
          <PlanOption key={o.id} o={o} C={C} active={chosen === o.id} proposedLabel={own ? K.ownersRecommended : K.recommended} onPick={() => setPick(o.id)} />
        ))}
      </div>
      {/* On a phone the action stays on the bottom edge while the three plans scroll by (sticky inside its board). */}
      <div className="mt-4 max-sm:sticky max-sm:bottom-[calc(57px+env(safe-area-inset-bottom))] max-sm:z-20 max-sm:-mx-4 max-sm:bg-surface max-sm:px-4 max-sm:py-2.5">
        <Button variant="primary" size="lg" className="max-sm:w-full" onClick={() => choose(chosen)}>
          {K.acceptPlan(K.name[chosen])}
        </Button>
      </div>
    </div>
  );
}

/** v2.2 MANDATE: the unread mandate on a page (HQ's decision block, the Board page), with its one action. */
export function BoardMandateInline({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const acknowledge = useCareerStore((s) => s.acknowledgeMandate);
  const m = pendingMandateOf(save);
  if (!m) return null;
  return <MandateSheet save={save} m={m} C={C} onAccept={acknowledge} inline />;
}

/** HQ's decision block body for kind "board". */
export function BoardDecision({ save, C }: { save: CareerSave; C: CareerCopy }) {
  if (pendingMandateOf(save)) return <BoardMandateInline save={save} C={C} />;
  if (pendingPackageOf(save)) return <BoardPackageChoice save={save} C={C} />;
  if (pendingJobChoiceOf(save)) {
    return (
      <div>
        <h2 className="display text-2xl font-bold uppercase leading-none text-ink sm:text-3xl">{C.board.dismissed.title}</h2>
        <p className="mt-2 text-[15px] leading-snug text-sub">{C.board.dismissed.body(save.identity.orgName)}</p>
        <AppLink href="/career/season" className={cx(buttonClass("primary", "lg"), "mt-4 max-sm:w-full")}>
          {C.board.dismissed.offers}
        </AppLink>
      </div>
    );
  }
  return null;
}

// ---------------------------------------------------------------------------
// The season review
// ---------------------------------------------------------------------------

function OfferRow({ save, o, C, onAccept, label }: { save: CareerSave; o: JobOffer; C: CareerCopy; onAccept: () => void; label: string }) {
  return (
    <li className="flex min-h-16 items-center gap-3 py-2">
      {o.ref ? <OrgMark save={save} orgRef={o.ref} size="md" /> : null}
      <span className="min-w-0 flex-1">
        <span className="display line-clamp-2 break-words text-lg font-bold leading-tight text-ink">{o.name}</span>
        <span className="mt-0.5 flex flex-wrap gap-x-3 text-[13px] text-sub">
          <span>{C.board.stature[o.stature] ?? o.stature}</span>
          <span>{o.region}</span>
          {o.rank ? <span>{C.board.dismissed.rankLine(o.rank)}</span> : null}
        </span>
      </span>
      {o.rating ? (
        <span className="shrink-0 text-right leading-none max-[359px]:hidden">
          <span className="display block text-xl font-bold tabular-nums text-ink">{Math.round(o.rating)}</span>
          <span className="mt-1 block text-[13px] text-faint">{C.common.ovr}</span>
        </span>
      ) : null}
      <Button variant="secondary" size="sm" className="shrink-0" onClick={onAccept}>{label}</Button>
    </li>
  );
}

function TierChangeRow({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const t = save.board?.tierChange;
  if (!t || t.seasonIndex !== save.clock.seasonIndex) return null;
  const up = STANDING_TIERS.indexOf(t.to) > STANDING_TIERS.indexOf(t.from);
  const T = C.board.standing.tier;
  return (
    <div className="mt-5">
      <p className="display flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xl font-bold leading-none text-ink">
        <span className="text-faint">{T[t.from] ?? t.from}</span>
        <ChevronRightIcon className="size-4 text-faint" />
        {T[t.to] ?? t.to}
        <Badge tone={up ? "good" : "bad"}>{up ? C.board.verdict.tierUp : C.board.verdict.tierDown}</Badge>
      </p>
      <p className="mt-2 text-[15px] leading-snug text-sub">{C.board.verdict.tierNote(up)}</p>
    </div>
  );
}

/** One goal of the season, settled: what it was, met or not. */
export function VerdictRow({ text, met, lead, C, children }: { text: string; met: boolean; lead?: boolean; C: CareerCopy; children?: React.ReactNode }) {
  return (
    <li className="flex items-start justify-between gap-4 py-2 first:pt-0 last:pb-0 sm:py-3">
      <div className="min-w-0">
        <p className={cx("font-bold leading-snug text-ink", lead ? "display text-xl leading-tight sm:text-2xl" : "text-[15px] sm:text-[17px]")}>{text}</p>
        {children}
      </div>
      <Badge tone={met ? "good" : "bad"} className="mt-0.5 shrink-0">{met ? C.goals.status.met : C.goals.status.missed}</Badge>
    </li>
  );
}

/** The season review's board: the verdict (and a tier change), the dismissal and its offers, or an approach. */
export function BoardSeasonPanel({ save, C, here }: { save: CareerSave; C: CareerCopy; /** On the Board page itself: no way there. */ here?: boolean }) {
  const accept = useCareerStore((s) => s.acceptJobOffer);
  const decline = useCareerStore((s) => s.declineJobOffer);
  const board = save.board;
  const manager = save.manager;
  if (!board || !manager || save.phase !== "seasonReview") return null;
  const dismissed = board.dismissedSeason === save.clock.seasonIndex;
  const offers = manager.offers ?? [];
  if (manager.accepted) {
    return (
      <section className="panel flex items-center gap-3 p-4 sm:p-5">
        {manager.accepted.ref ? <OrgMark save={save} orgRef={manager.accepted.ref} size="md" /> : null}
        <p className="text-[15px] font-semibold text-ink">{C.board.dismissed.accepted(manager.accepted.name)}</p>
      </section>
    );
  }
  if (!dismissed && offers.length === 0) {
    const pkg = board.season?.choice ? board.season.offers.find((o) => o.id === board.season?.choice) : null;
    if (!pkg || board.season?.met === null || board.season?.met === undefined) return null;
    const V = C.board.verdict;
    return (
      <section className="panel p-4 sm:p-5">
        <BoardHead
          tight
          title={owners(board) ? C.board.ownersTitle : V.title}
          href={here ? undefined : "/career/board"}
          right={here ? undefined : <span className="flex items-baseline gap-2 text-[13px] text-sub sm:hidden">{C.board.mandate.confidenceShort}<span className="display text-xl font-bold leading-none tabular-nums text-ink">{Math.round(board.confidence)}</span></span>}
        />
        <div className={cx("grid gap-x-8 gap-y-5", !here && "sm:grid-cols-[minmax(0,1fr)_auto]")}>
          <ul className="min-w-0">
            <VerdictRow C={C} lead text={goalText(C, pkg.objective)} met={board.season.met} />
            <MandateVerdict save={save} C={C} />
          </ul>
          {here ? null : (
            <div className="text-right max-sm:hidden">
              <p className="display text-5xl font-bold leading-[0.85] tabular-nums text-ink">{Math.round(board.confidence)}</p>
              <p className="mt-2.5 text-[13px] text-sub">{owners(board) ? C.board.ownersConfidence : C.board.confidence}</p>
            </div>
          )}
        </div>
        <TierChangeRow save={save} C={C} />
      </section>
    );
  }
  const D = C.board.dismissed;
  const orgOffers = offers.filter((o) => o.kind === "org");
  const found = offers.find((o) => o.kind === "found");
  return (
    <section className="panel rise-in p-4 sm:p-5">
      <h3 className="display text-2xl font-bold uppercase leading-none text-ink">{dismissed ? D.title : C.board.approach.title}</h3>
      <p className="mt-2 text-[15px] leading-snug text-sub">{dismissed ? D.body(save.identity.orgName) : C.board.approach.body(offers[0]?.name ?? "")}</p>
      <ul className="mt-3">
        {orgOffers.map((o) => (
          <OfferRow key={o.id} save={save} o={o} C={C} onAccept={() => accept(o.id)} label={dismissed ? D.accept : C.board.approach.accept} />
        ))}
        {found ? (
          <li className="flex min-h-16 items-center gap-3 py-2">
            <span className="min-w-0 flex-1">
              <span className="display block text-lg font-bold leading-tight text-ink">{D.found}</span>
              <span className="mt-0.5 block text-[13px] leading-snug text-sub">{D.foundBody(found.name)}</span>
            </span>
            <Button variant="secondary" size="sm" className="shrink-0" onClick={() => accept(found.id)}>{D.accept}</Button>
          </li>
        ) : null}
      </ul>
      {!dismissed ? <Button variant="ghost" size="md" className="-ml-3.5 mt-2" onClick={decline}>{C.board.approach.decline}</Button> : null}
    </section>
  );
}

// ---------------------------------------------------------------------------
// The season's plan, read
// ---------------------------------------------------------------------------

function goalCtx(save: CareerSave) {
  return {
    seasonIndex: save.clock.seasonIndex,
    today: { seasonIndex: save.clock.seasonIndex, day: save.clock.day },
    results: save.eventResults,
    majorFieldRefs: save.competition.majorFieldRefs,
    worldsFieldRefs: save.competition.worldsFieldRefs,
    over: save.phase !== "running",
  };
}

/** This season's chosen plan, when the season on the board is the save's. */
export function chosenPlanOf(save: CareerSave): BoardPackage | null {
  const season = save.board?.season;
  if (!season || season.seasonIndex !== save.clock.seasonIndex || !season.choice) return null;
  return season.offers.find((o) => o.id === season.choice) ?? null;
}

/** The objective's progress for the HQ figure and the Board page. */
export function boardObjectiveProgressOf(save: CareerSave): { done: number; target: number; met: boolean | null; out: boolean; left: number } | null {
  const pkg = chosenPlanOf(save);
  if (!pkg) return null;
  const p = seasonGoalProgressOf(pkg.objective, goalCtx(save));
  return { done: Math.min(p.done, p.target), target: p.target, met: save.board?.season?.met ?? null, out: p.out, left: p.left };
}
