"use client";

/**
 * Player Career: the home screen. The one thing to do now on his colour, with his car and the week; then what he has
 * just done, the weeks ahead, what it is all for, and the RLCS around him.
 */

import { useState } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { weekNo } from "@/engine/player/calendar";
import { nextMove } from "@/engine/player/guide";
import { routineOpen } from "@/engine/player/idle";
import type { PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { ChevronRightIcon } from "@/components/ui/icons";
import { ChapterBoard } from "./Chapter";
import { DealsCard } from "./Deals";
import { Ladders } from "./home/Ladders";
import { LeadCar } from "./home/Lead";
import { Moves } from "./home/Moves";
import { Newsroom } from "./home/Newsroom";
import { Weeks } from "./home/Weeks";
import { Result } from "./Result";
import { AwayCard, RoutineModal } from "./Routine";
import { StoryCard } from "./StoryCard";
import { Meter, energyTone, formTone } from "./shared";

/** How he is today: on the rail where there is one, here on a phone. */
function State({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  return (
    <section aria-label={C.DESK.state} className="grid grid-cols-3 gap-4 px-1 lg:hidden">
      <Meter label={C.UI.energy} value={s.me.energy} tone={energyTone(s.me.energy)} />
      <Meter label={C.UI.mood} value={s.me.mood} tone={s.me.mood < 40 ? "orange" : "blue"} />
      <Meter label={C.UI.form} value={(s.me.form + 10) * 5} right={C.UI.formWord[formTone(s.me.form)]} tone={s.me.form < -3 ? "orange" : "blue"} />
    </section>
  );
}

export function HomeArea({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const [edit, setEdit] = useState(false);
  const [busy, setBusy] = useState(false);
  // "Not yet" holds for the week.
  const [later, setLater] = useState(-1);
  const week = weekNo(s.clock.s, s.clock.w);
  const first = nextMove(s);
  const put = later === week && (first.k === "meet" || first.k === "offers");
  // The move under what he put off: the week goes on without the answer.
  const move = put ? nextMove({ ...s, meet: null, offers: [] }) : first;
  const routine = routineOpen(s);
  const asked = s.story.pending || s.story.last || s.deals.offers.length;
  return (
    <div className="space-y-4">
      <State C={C} s={s} />
      <div className="relative space-y-4">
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
      <Weeks C={C} s={s} open={routine && (move.k === "block" || put)} busy={busy} setBusy={setBusy} />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1fr)_21.5rem]">
        <div className="min-w-0 space-y-4 max-lg:order-2">
          <Newsroom C={C} s={s} />
          <Ladders C={C} s={s} />
        </div>
        <div className="min-w-0 space-y-4">
          {asked ? (
            <>
              <StoryCard C={C} s={s} />
              <DealsCard C={C} s={s} />
            </>
          ) : null}
          <ChapterBoard C={C} s={s} />
          <AwayCard C={C} s={s} />
          {routine ? (
            <Button variant="ghost" className="w-full" onClick={() => setEdit(true)}>
              {C.HOME.routineEdit}
            </Button>
          ) : null}
        </div>
      </div>
      <RoutineModal C={C} s={s} open={edit} onClose={() => setEdit(false)} />
    </div>
  );
}
