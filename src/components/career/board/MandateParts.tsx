"use client";

/**
 * The board's mandate on screen.
 *
 *  - MandatePrompt: the season's pop-up: three goals, what each gives and
 *    costs, one button. No close: it is the season's first decision.
 *  - MandateSheet: the same content inline (the Board page and HQ's decision
 *    block while it is unread).
 *  - MandateIssues: the house's problems, each a way to the screen that fixes it.
 *  - MandateVerdict: the season review, the money and squad goals settled.
 */

import { useRef } from "react";
import { createPortal } from "react-dom";
import type { CareerCopy } from "@/content/careerCopy";
import { useCareerCopy } from "@/content/careerCopy";
import type { BoardMandate, DemandLevel, MandateTerms, OrgIssue } from "@/engine/career/boardTypes";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { UserOrgMark } from "@/components/career/OrgMark";
import { AppLink } from "@/components/ui/AppLink";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useDialogFocus, usePageScrollLock } from "@/components/ui/dialog";
import { selectActiveSave, useCareerStore } from "@/store/careerStore";
import { mandateOf, pendingMandateOf } from "@/store/boardFlow";
import { useMounted } from "@/store/useMounted";
import { ChevronRightIcon, ShieldIcon, TrophyIcon, WalletIcon } from "@/components/ui/icons";
import { VerdictRow } from "./BoardParts";
import { ISSUE_HREF } from "./issueLinks";
import { moneyGoalText, squadGoalText } from "./mandateView";
import { Terms } from "./Terms";

export { moneyGoalText, squadGoalText } from "./mandateView";
import { briefLinesOf, objectiveText } from "./briefLines";

const DEMAND_STEPS: DemandLevel[] = ["low", "medium", "high"];

/** The demand as a figure: the level in display type and a three-step meter under it. */
function DemandFigure({ demand, C }: { demand: DemandLevel; C: CareerCopy }) {
  const K = C.board.mandate;
  const n = DEMAND_STEPS.indexOf(demand) + 1;
  return (
    <div className="shrink-0 sm:text-right">
      <p className="display text-xl font-bold leading-none text-ink">{K.demandLine(demand)}</p>
      <div className="mt-2 flex gap-1 sm:justify-end" aria-hidden>
        {DEMAND_STEPS.map((_, i) => (
          <span key={i} className={cx("h-1.5 w-8 rounded-full", i < n ? "bg-ink" : "bg-white/10")} />
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// The mandate as a sheet (the pop-up's body, and inline while unread)
// ---------------------------------------------------------------------------

interface GoalView {
  key: "classification" | "money" | "squad";
  text: string;
  gain: MandateTerms;
  loss: MandateTerms;
}

function goalViewsOf(C: CareerCopy, m: BoardMandate): GoalView[] {
  return [
    {
      key: "classification",
      text: objectiveText(C, m.classification.objective),
      gain: m.classification.gain,
      loss: m.classification.loss,
    },
    { key: "money", text: moneyGoalText(C, m.money), gain: m.money.gain, loss: m.money.loss },
    { key: "squad", text: squadGoalText(C, m.squad), gain: m.squad.gain, loss: m.squad.loss },
  ];
}

const GOAL_ICON = { classification: TrophyIcon, money: WalletIcon, squad: ShieldIcon };

/** The three goals, one row each: what it asks, what it pays and what missing it costs. */
function GoalTable({ views, C, className }: { views: GoalView[]; C: CareerCopy; className?: string }) {
  const K = C.board.mandate;
  return (
    <ol className={className}>
      {views.map((g) => {
        const Icon = GOAL_ICON[g.key];
        return (
          <li key={g.key} className="grid gap-x-6 gap-y-3 py-4 first:pt-0 last:pb-0 sm:grid-cols-[minmax(0,1fr)_20rem]">
            <div className="flex min-w-0 items-center gap-3 self-start">
              <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-ink"><Icon className="size-5" /></span>
              <p className="display min-w-0 text-lg font-bold leading-snug text-ink [overflow-wrap:break-word]">{g.text}</p>
            </div>
            <div className="grid grid-cols-2 gap-x-4 min-[360px]:max-sm:pl-[3.25rem]">
              <div className="min-w-0"><p className="mb-1 text-[13px] text-sub">{K.gainLabel}</p><Terms t={g.gain} C={C} /></div>
              <div className="min-w-0"><p className="mb-1 text-[13px] text-sub">{K.lossLabel}</p><Terms t={g.loss} C={C} /></div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Last season's three goals, met or not, when the board set them before. */
function LastSeason({ m, C, why }: { m: BoardMandate; C: CareerCopy; why: string | null }) {
  const last = m.last;
  if (!last) return null;
  const K = C.board.mandate;
  return (
    <div className="mt-6">
      <h3 className="card-title">{K.lastTitle}</h3>
      {why ? <p className="mt-2 text-[15px] leading-snug text-sub">{why}</p> : null}
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
        {(["classification", "money", "squad"] as const).map((a) => (
          <li key={a} className="flex items-center gap-2 text-[15px] text-ink">
            {K.area[a]}
            {last.met[a] === null ? <Badge>{C.goals.status.open}</Badge> : <Badge tone={last.met[a] ? "good" : "bad"}>{last.met[a] ? C.goals.status.met : C.goals.status.missed}</Badge>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MandateSheet({
  save,
  m,
  C,
  onAccept,
  titleId,
  inline,
}: {
  save: CareerSave;
  m: BoardMandate;
  C: CareerCopy;
  onAccept?: () => void;
  titleId?: string;
  /** On a page (no dialog chrome): the header without the texture band, the action at the end. */
  inline?: boolean;
}) {
  const K = C.board.mandate;
  const views = goalViewsOf(C, m);
  const header = (
    <div className={cx("flex flex-wrap items-end justify-between gap-x-6 gap-y-4", inline ? "" : "px-4 pt-5 sm:px-6 sm:pt-6")}>
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <UserOrgMark identity={save.identity} seasonIndex={save.clock.seasonIndex} size="md" loading="eager" />
        <h2 id={titleId} className="display text-2xl font-bold uppercase leading-none text-ink sm:text-[2rem]">{K.title}</h2>
      </div>
      <DemandFigure demand={m.demand} C={C} />
    </div>
  );
  const goals = (
    <>
      <GoalTable views={views} C={C} className="mt-6" />
      <LastSeason m={m} C={C} why={briefLinesOf(C, save.board?.season?.brief, save.identity.orgName)?.reason ?? null} />
    </>
  );
  const action = onAccept ? (
    <Button variant="primary" size="lg" onClick={onAccept} className="max-sm:w-full sm:px-8">
      {K.accept}
    </Button>
  ) : null;

  if (inline) {
    return (
      <div>
        {header}
        {goals}
        {action ? (
          <div className="mt-6 max-sm:sticky max-sm:bottom-[calc(57px+env(safe-area-inset-bottom))] max-sm:z-20 max-sm:-mx-4 max-sm:mt-3 max-sm:bg-surface max-sm:px-4 max-sm:py-2.5">
            {action}
          </div>
        ) : null}
      </div>
    );
  }
  // The header scrolls with the goals: on a 320 x 640 phone a pinned header would leave the goals half the card.
  return (
    <>
      <div className="min-h-0 overflow-y-auto overscroll-contain">
        {header}
        <div className="px-4 pb-5 sm:px-6 sm:pb-6">{goals}</div>
      </div>
      {action ? (
        <div className="flex shrink-0 justify-end border-t border-line px-4 py-3 sm:px-6 sm:py-4">{action}</div>
      ) : null}
    </>
  );
}

// ---------------------------------------------------------------------------
// The pop-up
// ---------------------------------------------------------------------------

/**
 * The season's mandate, on every career screen while it is unread (CareerShell
 * mounts it). The only way out is its one action: the clock holds on it as it
 * held on the plan choice.
 */
export function MandatePrompt() {
  const save = useCareerStore(selectActiveSave);
  const acknowledge = useCareerStore((s) => s.acknowledgeMandate);
  const C = useCareerCopy();
  const host = useMounted() ? document.body : null;
  const m = save ? pendingMandateOf(save) : null;
  const shown = host !== null && m !== null && save !== null;
  const panelRef = useRef<HTMLDivElement>(null);
  usePageScrollLock(shown);
  useDialogFocus(panelRef, shown, {});
  if (!shown || !m || !save) return null;
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4" role="dialog" aria-modal="true" aria-labelledby="mandate-title">
      {/* The Modal's backdrop classes (the lite-fx fallback matches them); it does not dismiss. */}
      <div aria-hidden className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        ref={panelRef}
        tabIndex={-1}
        style={{ outline: "none" }}
        className="panel-strong pop-in relative z-10 flex max-h-[calc(100dvh-1.5rem)] w-full min-w-0 max-w-3xl flex-col overflow-hidden sm:max-h-[calc(100dvh-2rem)]"
      >
        <MandateSheet save={save} m={m} C={C} onAccept={acknowledge} titleId="mandate-title" />
      </div>
    </div>,
    host,
  );
}

/** The house's problems, the most pressing first: each opens the screen that fixes it. */
export function MandateIssues({ issues, C }: { issues: readonly OrgIssue[]; C: CareerCopy }) {
  return (
    <ul className="-mx-2">
      {issues.map((i) => (
        <li key={i.kind}>
          <AppLink href={ISSUE_HREF[i.kind]} className="row-link rounded-lg px-2 py-2 text-[15px]">
            <span className="min-w-0 flex-1 leading-snug text-ink">{C.board.mandate.issueLine(i.kind, i.value, i.playerName)}</span>
            <ChevronRightIcon className="row-chevron size-4" />
          </AppLink>
        </li>
      ))}
    </ul>
  );
}

/** The season review: the money and squad goals settled, with what each changed. */
export function MandateVerdict({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const m = mandateOf(save);
  if (!m || m.money.met === null || m.squad.met === null) return null;
  const rows = [
    { key: "money", text: moneyGoalText(C, m.money), met: m.money.met, t: m.money.met ? m.money.gain : m.money.loss },
    { key: "squad", text: squadGoalText(C, m.squad), met: m.squad.met, t: m.squad.met ? m.squad.gain : m.squad.loss },
  ];
  return (
    <>
      {rows.map((r) => (
        <VerdictRow key={r.key} C={C} text={r.text} met={r.met}><Terms t={r.t} C={C} className="mt-1.5" /></VerdictRow>
      ))}
    </>
  );
}
