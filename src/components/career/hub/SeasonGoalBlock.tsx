"use client";

/**
 * rc.36 (ROADMAP UX-02, R87): HQ's season-goal card — the board's target and
 * stretch for this season with their meters, the chances left, the deadline
 * and what the board read to set them. The goal was fixed at the season's
 * start (engine/career/seasonGoals.ts); this card only reads it.
 */

import { BoardLink, boardGlanceNoteOf, confidenceTone } from "@/components/career/board/BoardScreen";
import { useMemo } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import { seasonGoalsViewOf } from "@/engine/career/seasonGoals";
import { BoardHead } from "@/components/ui/BoardHead";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { AppLink } from "@/components/ui/AppLink";
import { ChevronRightIcon } from "@/components/ui/icons";
import { cx } from "@/lib/util";
import { CAREER_BOARD } from "@/config/balance";
import { SeasonGoalRows, seasonGoalText } from "@/components/career/SeasonGoalRows";
import { establishedOf } from "@/engine/career/established";
import { pendingPackageOf } from "@/store/boardFlow";

export function SeasonGoalBlock({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const view = useMemo(() => seasonGoalsViewOf(save), [save]);
  const established = establishedOf(save);
  if (!view) return null;
  // rc.6 (R172): while the season plan is pending, the season goal is the plan's: no other goal shows.
  // rc9 HQ (#241): a founded club's owners too. rc.8 showed the community-cup goal here while the
  // decision block offered three plans with other goals, two answers to one question on one screen.
  // The decision block above asks the question, so this board waits for the answer (no line restating it).
  if (pendingPackageOf(save)) return null;
  const board = save.board;
  const goal = view.target;
  const confidence = board ? Math.round(board.confidence) : 0;
  const note = board ? boardGlanceNoteOf(save, C) : null;
  const line = (
    <>
      <span className="min-w-0 flex-1">
        <span className="kicker block">{C.hub.seasonGoal}</span>
        <span className="display mt-1 block text-[17px] font-bold leading-tight text-ink">{seasonGoalText(goal.label, C, established)}</span>
      </span>
      {goal.progress ? <span className={cx("display text-lg font-bold leading-none tabular-nums", goal.progress.hit ? "text-good" : goal.progress.out ? "text-bad" : "text-ink")}>{goal.progress.done}/{goal.progress.target}</span> : null}
    </>
  );
  return (
    <>
    {/* A phone: the goal and how the board feels, in two lines; the board's screen has the rest. */}
    <section className="panel px-4 py-2 sm:hidden">
      {board ? (
        <AppLink href="/career/board" className="row-link !px-0 !py-1.5">{line}<ChevronRightIcon className="row-chevron size-4" /></AppLink>
      ) : (
        <div className="flex items-center gap-3 py-1.5">{line}</div>
      )}
      {board ? (
        <div className="flex items-center gap-3 border-t border-line py-2 text-sm">
          <span className="shrink-0 text-sub">{board.kind === "owners" ? C.board.ownersConfidence : C.board.confidence}</span>
          <ProgressBar value={confidence / 100} tone={confidence >= CAREER_BOARD.confidence.warn ? "blue" : "orange"} className="flex-1" label={C.board.confidence} />
          <span className={cx("shrink-0 font-semibold", confidenceTone(confidence))}>{C.board.band(confidence)}</span>
        </div>
      ) : null}
      {note && (note.tone === "warn" || note.tone === "bad") ? <p className={cx("pb-1.5 text-sm", note.tone === "warn" ? "text-orange-bright" : "text-bad")}>{note.text}</p> : null}
    </section>
    <section className="panel flex flex-col p-4 max-sm:hidden sm:p-5">
      <BoardHead title={C.hub.seasonGoal} href={save.board ? "/career/board" : undefined} />
      <SeasonGoalRows view={view} C={C} seasonIndex={save.clock.seasonIndex} showStatus={false} totals={established} />
      <div className="mt-auto">
        <BoardLink save={save} C={C} />
      </div>
    </section>
    </>
  );
}
