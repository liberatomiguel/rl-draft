"use client";

/**
 * Player Career: the home screen (PC57). On the left the day, with all he can do in it one press away, the weeks ahead and the newsroom; on the
 * right his card, the goals of the chapter and what his player does by himself. A phone has them as three views: the
 * day, the week and the chapter.
 */

import { useEffect } from "react";
import { QUEUES } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { nextMove } from "@/engine/player/guide";
import { routineOpen } from "@/engine/player/idle";
import type { PlayerSave } from "@/engine/player/types";
import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { ChapterBoard } from "./Chapter";
import { Ask, asks } from "./home/Ask";
import { Day } from "./home/Day";
import { Results, resultOf } from "./home/Results";
import { LiveDock } from "./home/LiveDock";
import { SideMove, WeekendMove } from "./home/Moves";
import { LetterWaits } from "./home/LetterWaits";
import { ReelOut } from "./home/ReelOut";
import { MyCard } from "./home/MyCard";
import { Newsroom } from "./home/Newsroom";
import { Weeks } from "./home/Weeks";
import { useSkip } from "./home/useSkip";
import { cx } from "@/lib/util";
import { prepareRoom } from "./room/roomApi";
import { Meter, energyTone, formTone } from "./shared";
import { seasonLabel } from "@/engine/player/calendar";
import { EraPick, SagaCard } from "@/components/saga/SagaCard";
import { playerActions } from "@/store/playerStore";

/** How he is today: on the rail where there is one, here on a phone. */
function State({ C, s, className }: { C: PlayerCopy; s: PlayerSave; className?: string }) {
  return (
    <section aria-label={C.DESK.state} className={cx("grid grid-cols-3 gap-4 px-1 max-lg:-order-1 lg:hidden", className)}>
      <Meter label={C.UI.energy} value={s.me.energy} tone={energyTone(s.me.energy)} />
      <Meter label={C.UI.mood} value={s.me.mood} tone={s.me.mood < 40 ? "orange" : "blue"} />
      <Meter label={C.UI.form} value={(s.me.form + 10) * 5} right={C.UI.formWord[formTone(s.me.form)]} tone={s.me.form < -3 ? "orange" : "blue"} />
    </section>
  );
}

/** While a night is on, his card and the goals wait for the board: a game is settled before it is seen. */
function calm(s: PlayerSave): PlayerSave {
  const all = s.session && s.sessionFrom?.all;
  if (!all) return s;
  const q = Object.fromEntries(QUEUES.map((k) => [k, { ...s.me.q[k], mmr: all[k], peak: s.me.q[k].peak > s.me.q[k].mmr ? s.me.q[k].peak : all[k] }])) as PlayerSave["me"]["q"];
  return { ...s, me: { ...s.me, q } };
}

export function HomeArea({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const skip = useSkip();
  useEffect(() => prepareRoom(s.gear.home), [s.gear.home]);
  const phone = usePhoneView(["day", "week", "chapter"] as const);
  // A game on takes the page.
  const only = (v: "day" | "week" | "chapter") => (s.session || resultOf(s) ? (v === "day" ? undefined : "max-sm:hidden") : phone.only(v));
  const told = resultOf(s);
  // What waits for his answer takes the lead, as in the manager's HQ; the rest of the page stays (PC79).
  const asked = asks(s) && !s.session && !told;
  const move = nextMove(s);
  const dock = s.session || told ? null : (
    <div className={cx("empty:hidden max-lg:order-1 max-sm:order-3", only("week"))}>
      <LiveDock C={C} s={s} />
    </div>
  );
  const canSkip = !asked && routineOpen(s) && !s.session && !told && move.k === "block";
  return (
    <>
    {s.session || told ? null : (
      <PhoneTabs
        label={C.NAV.page.home}
        value={phone.view}
        onChange={phone.setView}
        items={[
          { value: "day", label: C.DAY.today },
          { value: "week", label: C.HOME.week },
          { value: "chapter", label: C.CHAPTER.title(s.path.ch) },
        ]}
      />
    )}
    <div className="flex flex-col gap-4 max-sm:gap-3 lg:grid lg:grid-cols-[minmax(0,1fr)_20.5rem] lg:items-start">
      <div className="contents lg:block lg:min-w-0 lg:space-y-4">
        {s.session || told ? null : <div className={cx("empty:hidden", only("day"))}><LetterWaits C={C} s={s} /></div>}
        {s.session || told ? null : <div className={cx("empty:hidden", only("day"))}><ReelOut C={C} s={s} /></div>}
        <div className={cx("empty:hidden", only("day"))}>{told ? <Results key={`${s.clock.w}:${s.clock.step}`} C={C} s={s} d={told} /> : asked ? <Ask C={C} s={s} /> : move.k === "weekend" && !s.session ? <WeekendMove C={C} s={s} /> : move.k === "side" && !s.session ? <SideMove C={C} s={s} cup={move.cup} /> : <Day C={C} s={s} skip={canSkip ? skip : null} move={move.k === "block" ? move : null} />}</div>
        {s.session || told ? null : <div className={cx("empty:hidden", only("day"))}><EraPick saga={s.saga} s={s.clock.s} mode="player" onPick={playerActions.pickEraGoal} /></div>}
        <div className={cx("max-lg:order-2", only("week"))}>
          <Weeks C={C} s={s} open={canSkip} skip={skip} />
        </div>
        <Newsroom C={C} s={s} className={cx("max-lg:order-5", only("week"))} />
      </div>
      <div className="contents lg:block lg:min-w-0 lg:space-y-4">
        <State C={C} s={s} className={only("day")} />
        <div className={cx("max-lg:order-3 max-sm:order-5", only("chapter"))}>
          <MyCard C={C} s={calm(s)} />
        </div>
        <div className={cx("max-lg:order-4", only("chapter"))}>
          <ChapterBoard C={C} s={calm(s)} />
        </div>
        <div className={cx("empty:hidden max-lg:order-4", only("chapter"))}>
          <SagaCard saga={s.saga} s={s.clock.s} mode="player" seasonLabel={seasonLabel} />
        </div>
        {dock}
      </div>
    </div>
    </>
  );
}
