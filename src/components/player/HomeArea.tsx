"use client";

/**
 * Player Career: the home screen. On the left what moves the career: the one thing to do now on his colour, what he has
 * just done, the weeks ahead, the newsroom. On the right what it is for: a decision that waits, the goals, the rank, the routine.
 * A phone reads both columns as one, the decision right after the lead.
 */

import { useState } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { weekNo } from "@/engine/player/calendar";
import { nextMove } from "@/engine/player/guide";
import { routineOpen } from "@/engine/player/idle";
import type { PlayerSave } from "@/engine/player/types";
import { ChevronRightIcon } from "@/components/ui/icons";
import { ChapterBoard } from "./Chapter";
import { DealsCard } from "./Deals";
import { Ladders } from "./home/Ladders";
import { LeadCar } from "./home/Lead";
import { Moves } from "./home/Moves";
import { Newsroom } from "./home/Newsroom";
import { Weeks } from "./home/Weeks";
import { Result } from "./Result";
import { RoutineBoard } from "./Routine";
import { StoryCard } from "./StoryCard";
import { Meter, energyTone, formTone } from "./shared";

/** How he is today: on the rail where there is one, here on a phone. */
function State({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  return (
    <section aria-label={C.DESK.state} className="grid grid-cols-3 gap-4 px-1 max-lg:-order-1 lg:hidden">
      <Meter label={C.UI.energy} value={s.me.energy} tone={energyTone(s.me.energy)} />
      <Meter label={C.UI.mood} value={s.me.mood} tone={s.me.mood < 40 ? "orange" : "blue"} />
      <Meter label={C.UI.form} value={(s.me.form + 10) * 5} right={C.UI.formWord[formTone(s.me.form)]} tone={s.me.form < -3 ? "orange" : "blue"} />
    </section>
  );
}

export function HomeArea({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const [busy, setBusy] = useState(false);
  // "Not yet" holds for the week.
  const [later, setLater] = useState(-1);
  const week = weekNo(s.clock.s, s.clock.w);
  const first = nextMove(s);
  const put = later === week && (first.k === "meet" || first.k === "offers");
  // The move under what he put off: the week goes on without the answer.
  const move = put ? nextMove({ ...s, meet: null, offers: [] }) : first;
  const routine = routineOpen(s);
  return (
    <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_20.5rem] lg:items-start">
      <div className="contents lg:block lg:min-w-0 lg:space-y-4">
        <div className="relative space-y-4 has-[[data-meeting]]:[&_.lead-car]:invisible">
          <Moves key={`${week}:${s.clock.step}:${move.k}:${move.k === "block" ? `${move.b.a}${move.b.p ?? move.b.q ?? ""}` : ""}`} C={C} s={s} move={move} routine={routine} busy={busy} onLater={() => setLater(week)} />
          <LeadCar s={s} />
        </div>
        {put && s.meet ? (
          <button type="button" onClick={() => setLater(-1)} className="row-link panel flex min-h-12 w-full items-center justify-between gap-3 px-4 text-left text-[15px] text-ink sm:px-5">
            {C.MEET.waiting(s.meet.partner.n)}
            <ChevronRightIcon className="size-4 shrink-0 text-faint" />
          </button>
        ) : null}
        {s.done && !busy ? <Result C={C} s={s} d={s.done} /> : null}
        <div className="max-lg:order-2">
          <Weeks C={C} s={s} open={routine && (move.k === "block" || put)} busy={busy} setBusy={setBusy} />
        </div>
        <Newsroom C={C} s={s} className="max-lg:order-4" />
      </div>
      <div className="contents lg:block lg:min-w-0 lg:space-y-4">
        <State C={C} s={s} />
        {/* A decision that waits stands above the goals, and on a phone right under the lead. */}
        <div className="space-y-4 empty:hidden max-lg:order-1">
          <StoryCard C={C} s={s} />
          <DealsCard C={C} s={s} />
        </div>
        <div className="space-y-4 max-lg:order-3">
          <ChapterBoard C={C} s={s} />
          <Ladders C={C} s={s} />
        </div>
        <div className="empty:hidden max-lg:order-5">
          <RoutineBoard C={C} s={s} />
        </div>
      </div>
    </div>
  );
}
