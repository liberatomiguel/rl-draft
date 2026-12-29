"use client";

/**
 * The season's goals as plain rows: the target and the stretch, a mandate's
 * money and squad goals, and what else the board asked. Each row says the
 * goal, where it stands, and what meeting or missing it changes.
 */

import type { ReactNode } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import { chanceBandOf, type ChanceBand } from "@/engine/career/board";
import type { MandateTerms } from "@/engine/career/boardTypes";
import { establishedOf } from "@/engine/career/established";
import { seasonGoalsViewOf, type SeasonGoalRowView } from "@/engine/career/seasonGoals";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { mandateOf, ultimatumProgressOf, wageRoomNow } from "@/store/boardFlow";
import { dateOfDay } from "@/components/career/careerUi";
import { formatDateTiny } from "@/components/career/dateText";
import { seasonGoalText } from "@/components/career/SeasonGoalRows";
import { Badge } from "@/components/ui/Badge";
import { BoardHead } from "@/components/ui/BoardHead";
import { Hint } from "@/components/ui/Hint";
import { CheckIcon, CloseIcon } from "@/components/ui/icons";
import { chosenPlanOf, goalText } from "./BoardParts";
import { briefLinesOf } from "./briefLines";
import { progressViewsOf, statusOf, type GoalStatus } from "./mandateView";
import { Terms } from "./Terms";

const TONE: Record<GoalStatus, "good" | "bad" | "orange" | null> = { met: "good", done: "good", onTrack: null, open: null, behind: "orange", missed: "bad", out: "bad" };

function statusText(C: CareerCopy, s: GoalStatus): string {
  return s === "onTrack" ? C.board.mandate.onTrack : s === "behind" ? C.board.mandate.behind : C.goals.status[s];
}

/** How far a counted goal is: a pip per count, or a bar when there are many. */
function Meter({ done, target, bad }: { done: number; target: number; bad?: boolean }) {
  const fill = bad ? "bg-bad" : done >= target ? "bg-good" : "bg-ink";
  if (target > 9 || !Number.isInteger(target)) {
    return (
      <span aria-hidden className="block h-1.5 w-32 overflow-hidden rounded-full bg-white/10">
        <span className={cx("block h-full rounded-full", fill)} style={{ width: `${Math.min(100, (100 * done) / target)}%` }} />
      </span>
    );
  }
  return (
    <span aria-hidden className="flex gap-1">
      {Array.from({ length: target }, (_, i) => <span key={i} className={cx("h-1.5 w-6 rounded-full", i < done ? fill : "bg-white/10")} />)}
    </span>
  );
}

function GoalLine({ text, tag, status, lead, done, target, now, date, gain, loss, C }: {
  text: string;
  tag?: string;
  status: GoalStatus;
  lead?: boolean;
  done?: number | null;
  target?: number | null;
  now?: ReactNode;
  date?: string | null;
  gain?: MandateTerms;
  loss?: MandateTerms;
  C: CareerCopy;
}) {
  const tone = TONE[status];
  const K = C.board.mandate;
  return (
    <li className={cx("grid gap-x-8 gap-y-3 py-4 first:pt-1 last:pb-1 max-sm:gap-y-1 max-sm:border-t max-sm:border-line max-sm:py-2.5 max-sm:first:border-0", gain && "sm:grid-cols-[minmax(0,1fr)_17rem]")}>
      <div className="min-w-0">
        <p className={cx("flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-bold leading-snug text-ink", lead ? "display text-lg sm:text-[1.75rem] sm:leading-[1.1]" : "text-[15px] sm:text-[17px]")}>
          <span className="min-w-0">{text}</span>
          {tag ? <Badge>{tag}</Badge> : null}
          {tone ? <Badge tone={tone}>{statusText(C, status)}</Badge> : null}
        </p>
        {target ? (
          <p className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] max-sm:mt-1 max-sm:text-[13px]">
            <Meter done={done ?? 0} target={target} bad={status === "missed" || status === "out"} />
            <span className="font-semibold tabular-nums text-ink">{done ?? 0}/{target}</span>
            {now ? <span className="text-sub">{now}</span> : null}
            {date ? <span className="tabular-nums text-sub">{date}</span> : null}
          </p>
        ) : now ? <p className="mt-1.5 text-[15px] text-sub max-sm:mt-1 max-sm:text-sm">{now}</p> : null}
      </div>
      {gain && loss ? (
        <div className="grid gap-x-4 max-sm:gap-y-0.5 sm:grid-cols-2">
          {/* Settled, a goal keeps only the side that happened. */}
          {status === "missed" ? null : <div className="max-sm:flex max-sm:items-center max-sm:gap-2"><p className="mb-1 text-[13px] text-sub max-sm:sr-only">{K.gainLabel}</p><CheckIcon className="size-3.5 shrink-0 text-good sm:hidden" /><Terms t={gain} C={C} /></div>}
          {status === "met" ? null : <div className="max-sm:flex max-sm:items-center max-sm:gap-2"><p className="mb-1 text-[13px] text-sub max-sm:sr-only">{K.lossLabel}</p><CloseIcon className="size-3.5 shrink-0 text-bad sm:hidden" /><Terms t={loss} C={C} /></div>}
        </div>
      ) : null}
    </li>
  );
}

const statusOfGoal = (row: SeasonGoalRowView): GoalStatus =>
  row.met !== null ? (row.met ? "met" : "missed") : row.progress?.hit ? "done" : row.progress?.out ? "out" : "open";

export function SeasonGoals({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const view = seasonGoalsViewOf(save);
  const board = save.board;
  const season = board?.season;
  const pkg = chosenPlanOf(save);
  const m = mandateOf(save);
  const mandate = m?.acknowledged ? m : null;
  const brief = briefLinesOf(C, season?.brief, save.identity.orgName);
  const totals = establishedOf(save);
  const ctx = save.clock.seasonIndex;
  if (!board || !season || (!view && !pkg)) return null;

  const row = (r: SeasonGoalRowView, lead: boolean, gain?: MandateTerms, loss?: MandateTerms) => {
    const p = r.progress;
    const kind = r.label.scope === "legacy" ? "" : r.label.kind;
    const open = r.met === null && p && !p.hit && !p.out;
    const left = !open ? null : r.label.scope === "split" ? C.goals.splitLeft(p.left) : r.label.scope === "season" && r.label.club ? C.goals.leftClub(p.left, kind, r.label.club === "matchday") : C.goals.left(p.left, kind);
    return (
      <GoalLine
        key={r.role}
        C={C}
        lead={lead}
        text={seasonGoalText(r.label, C, totals)}
        tag={lead ? undefined : C.goals.role.stretch}
        status={statusOfGoal(r)}
        done={p?.done}
        target={p?.target}
        now={left}
        date={open && lead && r.deadline ? formatDateTiny(C.dates, dateOfDay(ctx, r.deadline.on.day)) : null}
        gain={gain}
        loss={loss}
      />
    );
  };

  const gain: MandateTerms | undefined = mandate?.classification.gain ?? (pkg ? { confidence: pkg.hit, budget: 0, bonus: pkg.bonus } : undefined);
  const loss: MandateTerms | undefined = mandate?.classification.loss ?? (pkg ? { confidence: -Math.abs(pkg.miss), budget: 0, bonus: 0 } : undefined);
  const live = season.seasonIndex === ctx && season.choice;
  const extra = !live ? [] : [
    ...(season.secondary ? [{ key: "secondary", met: season.secondary.met, note: null, text: C.board.secondaryLabel(season.secondary.kind, season.secondary.kind === "wages" ? formatMoney(wageRoomNow(board, ctx)) : String(season.secondary.value)) }] : []),
    ...(season.legacy ? [{ key: "legacy", met: season.legacy.met, note: C.board.legacyNote, text: goalText(C, season.legacy.objective) }] : []),
  ];

  return (
    <section className="panel min-w-0 p-4 sm:p-5">
      <div className="card-head max-sm:!mb-0">
        <h2 className="card-title flex items-center gap-2">
          {C.board.goalsTitle}
          {brief ? <Hint label={C.board.brief.heading}>{brief.reason} {brief.facts.join(" ")}</Hint> : null}
        </h2>
        {pkg && live && season.met === null ? <span className="text-[13px] text-sub">{C.board.packages.band((season.bandNow as ChanceBand | undefined) ?? chanceBandOf(season.startChance ?? pkg.objective.chance ?? 0))}</span> : null}
      </div>
      <ul>
        {view ? row(view.target, true, gain, loss) : null}
        {view ? row(view.stretch, false) : null}
        {mandate ? progressViewsOf(save, mandate, C).map((v) => (
          <GoalLine key={v.key} C={C} text={v.text} status={statusOf(v)} now={v.now} gain={v.gain} loss={v.loss} />
        )) : null}
        {extra.map((e) => <GoalLine key={e.key} C={C} text={e.text} status={e.met === true ? "met" : e.met === false ? "missed" : "open"} now={e.note} />)}
      </ul>
    </section>
  );
}

/** The board's last demand: what it wants by the season's end for the manager to stay. */
export function UltimatumBoard({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const u = save.board?.ultimatum;
  if (!u || u.issuedSeason !== save.clock.seasonIndex) return null;
  const U = C.board.ultimatum;
  const p = ultimatumProgressOf(save, u);
  const met = u.status === "met";
  return (
    <section className="panel min-w-0 p-4 sm:p-5">
      <BoardHead title={U.title} />
      <ul><GoalLine C={C} lead text={goalText(C, u.objective)} status={met ? "met" : "open"} done={Math.min(p.done, p.target)} target={p.target} /></ul>
      <p className={cx("mt-3 text-[15px] leading-snug", met ? "text-good" : "text-bad")}>{met ? U.met : U.body}</p>
    </section>
  );
}
