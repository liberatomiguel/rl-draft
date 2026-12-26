"use client";

/**
 * rc.36 (ROADMAP UX-02, R87): the board's season goal as rows — the target
 * (prominent) and the stretch (secondary), each with its icon, its words,
 * a progress meter, the chances left, the deadline and its status. HQ's goal
 * card and the season review both draw it from `seasonGoalsViewOf` (the goal
 * is fixed at the season's start; results only fill the meter).
 */

import type { CareerCopy } from "@/content/careerCopy";
import type { SeasonGoalLabel, SeasonGoalRowView, SeasonGoalsView } from "@/engine/career/seasonGoals";
import { cx } from "@/lib/util";
import { goalTotalOf } from "@/engine/career/board";
import { dateOfDay } from "@/components/career/careerUi";
import { formatDateTiny } from "@/components/career/dateText";
import { Badge } from "@/components/ui/Badge";

/**
 * The words of a goal: the season's own, rc.35's split model, or a legacy key.
 * rc.6 (R172) `totals`: an established org's board reads its goals with the
 * season's total, as the plan card does ("Win 2 of the 3 Majors").
 */
export function seasonGoalText(label: SeasonGoalLabel, C: CareerCopy, totals = false): string {
  if (label.scope === "season" && label.club) return C.goals.club(label.kind, label.count, label.place, label.club === "matchday");
  if (label.scope === "season" && totals) {
    return C.goals.seasonTotal(label.kind, label.count, label.place, goalTotalOf(label.kind)) || C.goals.season(label.kind, label.count, label.place);
  }
  if (label.scope === "season") return C.goals.season(label.kind, label.count, label.place);
  if (label.scope === "split") return C.goals.model(label.kind, label.count, label.place);
  const suffix = label.key.split(".").pop() ?? label.key;
  const v = (C.goals as Record<string, unknown>)[suffix];
  return typeof v === "string" ? v : label.key;
}

type Family = "cup" | "regional" | "major" | "worlds";

function familyOf(label: SeasonGoalLabel): Family {
  if (label.scope === "legacy") {
    if (/worlds/i.test(label.key)) return "worlds";
    if (/major/i.test(label.key)) return "major";
    return "regional";
  }
  if (label.kind === "cupFinal" || label.kind === "cupWin") return "cup";
  if (label.kind === "majorQualify" || label.kind === "majorFinish") return "major";
  if (label.kind === "worldsQualify" || label.kind === "worldsFinish") return "worlds";
  return "regional";
}

/** One glyph per goal family — 24×24 currentColor, round caps (the house style). */
function GoalIcon({ family, className }: { family: Family; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };
  switch (family) {
    case "cup": // a small cup on a stand
      return (
        <svg {...common}>
          <path d="M8 4h8v4.5a4 4 0 0 1-8 0V4Z" />
          <path d="M12 12.5V16M9 19.5h6M10 16h4" />
        </svg>
      );
    case "regional": // a pennant
      return (
        <svg {...common}>
          <path d="M6 21V4" />
          <path d="M6 5h11l-2.5 3.5L17 12H6" />
        </svg>
      );
    case "major": // a globe
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <path d="M4 12h16M12 4c2.6 2.4 2.6 13.6 0 16M12 4c-2.6 2.4-2.6 13.6 0 16" />
        </svg>
      );
    case "worlds": // a crown
      return (
        <svg {...common}>
          <path d="M4 18h16M5 18 4 7l5 4 3-6 3 6 5-4-1 11" />
        </svg>
      );
  }
}

type Status = "done" | "open" | "out" | "met" | "missed";

function statusOf(row: SeasonGoalRowView): Status | null {
  if (row.met !== null) return row.met ? "met" : "missed";
  if (!row.progress) return null;
  if (row.progress.hit) return "done";
  return row.progress.out ? "out" : "open";
}

// rc9 HQ (#245): the status is a Badge (a real state: met, missed, out of reach). "Open" is the
// normal state of a goal in progress, so it gets no tag at all.
const STATUS_TONE: Record<Status, "good" | "bad" | null> = {
  done: "good",
  met: "good",
  open: null,
  out: "bad",
  missed: "bad",
};

/** The meter: one pip per count (up to nine), else a bar. One tone: the ink fills, the line is the rest. */
function Meter({ done, target, hit }: { done: number; target: number; hit: boolean }) {
  const fill = hit ? "bg-good" : "bg-ink/80";
  if (target <= 9) {
    return (
      <span className="flex items-center gap-1" aria-hidden>
        {Array.from({ length: target }, (_, i) => (
          <span key={i} className={cx("h-1.5 w-4 rounded-sm sm:w-5", i < done ? fill : "bg-white/10")} />
        ))}
      </span>
    );
  }
  return (
    <span className="block h-1.5 w-24 overflow-hidden rounded-full bg-white/10" aria-hidden>
      <span className={cx("block h-full rounded-full", fill)} style={{ width: `${Math.min(100, (100 * done) / target)}%` }} />
    </span>
  );
}

function GoalRow({
  row,
  C,
  seasonIndex,
  primary,
  showStatus = true,
  totals = false,
}: {
  row: SeasonGoalRowView;
  C: CareerCopy;
  seasonIndex: number;
  primary: boolean;
  showStatus?: boolean;
  totals?: boolean;
}) {
  const family = familyOf(row.label);
  const status = statusOf(row);
  const p = row.progress;
  const kind = row.label.scope === "legacy" ? "" : row.label.kind;
  const left =
    p && !p.hit && !p.out && row.met === null
      ? row.label.scope === "split"
        ? C.goals.splitLeft(p.left)
        : row.label.scope === "season" && row.label.club
          ? C.goals.leftClub(p.left, kind, row.label.club === "matchday")
          : C.goals.left(p.left, kind)
      : null;
  const deadline = row.deadline ? C.goals.deadline[row.deadline.event] ?? null : null;
  const deadlineDate = row.deadline
    ? formatDateTiny(C.dates, dateOfDay(seasonIndex, row.deadline.on.day))
    : null;
  const tone = status && showStatus ? STATUS_TONE[status] : null;
  return (
    <div>
      <div className="flex items-start justify-between gap-3">
        <p className={cx("leading-snug", primary ? "display text-xl font-bold text-ink" : "text-[15px] font-semibold text-sub")}>
          {seasonGoalText(row.label, C, totals)}
        </p>
        {tone && status ? <Badge tone={tone} className="mt-0.5 shrink-0">{C.goals.status[status]}</Badge> : <GoalIcon family={family} className={cx("mt-0.5 shrink-0 text-faint", primary ? "size-6" : "size-5")} />}
      </div>
      {p ? (
        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <Meter done={p.done} target={p.target} hit={p.hit} />
          <span className="font-semibold tabular-nums text-ink">{p.done}/{p.target}</span>
          {left ? <span className="text-faint">{left}</span> : null}
        </div>
      ) : null}
      {deadline && row.met === null && primary ? (
        <p className="mt-1.5 flex flex-wrap gap-x-3 text-sm text-faint">
          <span>{deadline}</span>
          {deadlineDate ? <span>{deadlineDate}</span> : null}
        </p>
      ) : null}
    </div>
  );
}

/** The season's target and, under it, the stretch (`targetOnly` leaves the stretch to the board's screen). */
export function SeasonGoalRows({
  view,
  C,
  seasonIndex,
  showStatus = true,
  totals = false,
  targetOnly = false,
  phoneTargetOnly = false,
}: {
  view: SeasonGoalsView;
  C: CareerCopy;
  seasonIndex: number;
  showStatus?: boolean;
  /** rc.6 (R172): read the goals with the season's totals (an established org's board). */
  totals?: boolean;
  targetOnly?: boolean;
  /** HQ on a phone: the target alone, the stretch is on the board's screen. */
  phoneTargetOnly?: boolean;
}) {
  return (
    <div className="space-y-5">
      <GoalRow row={view.target} C={C} seasonIndex={seasonIndex} primary showStatus={showStatus} totals={totals} />
      {targetOnly ? null : <div className={phoneTargetOnly ? "max-sm:hidden" : undefined}><GoalRow row={view.stretch} C={C} seasonIndex={seasonIndex} primary={false} showStatus={showStatus} totals={totals} /></div>}
    </div>
  );
}
