"use client";

/**
 * rc.36 (ROADMAP UX-02, R87): HQ's season-goal card — the board's target and
 * stretch for this season with their meters, the chances left, the deadline
 * and what the board read to set them. The goal was fixed at the season's
 * start (engine/career/seasonGoals.ts); this card only reads it.
 */

import { BoardLink } from "@/components/career/board/BoardScreen";
import { useMemo } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import { seasonGoalsViewOf } from "@/engine/career/seasonGoals";
import { BoardHead } from "@/components/ui/BoardHead";
import { SeasonGoalRows } from "@/components/career/SeasonGoalRows";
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
  return (
    <section className="panel flex flex-col p-4 sm:p-5">
      <BoardHead title={C.hub.seasonGoal} href={save.board ? "/career/board" : undefined} />
      <SeasonGoalRows view={view} C={C} seasonIndex={save.clock.seasonIndex} showStatus={false} totals={established} phoneTargetOnly={Boolean(save.board)} />
      <div className="mt-auto">
        <BoardLink save={save} C={C} />
      </div>
    </section>
  );
}
