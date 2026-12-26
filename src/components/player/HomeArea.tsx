"use client";

/**
 * Player Career: the home screen (PC57). When something waits for his answer the page is that and nothing else. Any
 * other day: on the left the day, with all he can do in it one press away, the weeks ahead and the newsroom; on the
 * right his card, what his player does by himself and the goals of the chapter.
 */

import { useState } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { nextMove } from "@/engine/player/guide";
import { routineOpen } from "@/engine/player/idle";
import type { PlayerSave } from "@/engine/player/types";
import { ChapterBoard } from "./Chapter";
import { Ask, asks } from "./home/Ask";
import { Day } from "./home/Day";
import { LiveDock } from "./home/LiveDock";
import { WeekendMove } from "./home/Moves";
import { MyCard } from "./home/MyCard";
import { Newsroom } from "./home/Newsroom";
import { Weeks } from "./home/Weeks";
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
  if (asks(s) && !s.session) return <Ask C={C} s={s} />;
  const move = nextMove(s);
  return (
    <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_20.5rem] lg:items-start">
      <div className="contents lg:block lg:min-w-0 lg:space-y-4">
        {move.k === "weekend" && !s.session ? <WeekendMove C={C} s={s} /> : <Day C={C} s={s} busy={busy} move={move.k === "block" ? move : null} />}
        <div className="max-lg:order-2">
          <Weeks C={C} s={s} open={routineOpen(s) && !s.session && move.k === "block"} busy={busy} setBusy={setBusy} />
        </div>
        <Newsroom C={C} s={s} className="max-lg:order-5" />
      </div>
      <div className="contents lg:block lg:min-w-0 lg:space-y-4">
        <State C={C} s={s} />
        <div className="max-lg:order-3">
          <MyCard C={C} s={s} />
        </div>
        <div className="empty:hidden max-lg:order-1">
          <LiveDock C={C} s={s} />
        </div>
        <div className="max-lg:order-4">
          <ChapterBoard C={C} s={s} />
        </div>
      </div>
    </div>
  );
}
