"use client";

/**
 * Player Career: the home screen (PC57). When something waits for his answer the page is that and nothing else. Any
 * other day: on the left the day, with all he can do in it one press away, the weeks ahead and the newsroom; on the
 * right his card, the goals of the chapter and what his player does by himself. A phone has them as three views: the
 * day, the week and the chapter.
 */

import type { PlayerCopy } from "@/content/playerCopy";
import { nextMove } from "@/engine/player/guide";
import { routineOpen } from "@/engine/player/idle";
import type { PlayerSave } from "@/engine/player/types";
import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { ChapterBoard } from "./Chapter";
import { Ask, asks } from "./home/Ask";
import { Day } from "./home/Day";
import { LiveDock } from "./home/LiveDock";
import { WeekendMove } from "./home/Moves";
import { MyCard } from "./home/MyCard";
import { Newsroom } from "./home/Newsroom";
import { Weeks } from "./home/Weeks";
import { useSkip } from "./home/useSkip";
import { cx } from "@/lib/util";
import { Meter, energyTone, formTone } from "./shared";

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

export function HomeArea({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const skip = useSkip();
  const phone = usePhoneView(["day", "week", "chapter"] as const);
  // A game on takes the page.
  const only = (v: "day" | "week" | "chapter") => (s.session ? (v === "day" ? undefined : "max-sm:hidden") : phone.only(v));
  if (asks(s) && !s.session) return <Ask C={C} s={s} />;
  const move = nextMove(s);
  const canSkip = routineOpen(s) && !s.session && move.k === "block";
  return (
    <>
    {s.session ? null : (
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
        <div className={cx("empty:hidden", only("day"))}>{move.k === "weekend" && !s.session ? <WeekendMove C={C} s={s} /> : <Day C={C} s={s} skip={canSkip ? skip : null} move={move.k === "block" ? move : null} />}</div>
        <div className={cx("max-lg:order-2", only("week"))}>
          <Weeks C={C} s={s} open={canSkip} skip={skip} />
        </div>
        <Newsroom C={C} s={s} className={cx("max-lg:order-5", only("week"))} />
      </div>
      <div className="contents lg:block lg:min-w-0 lg:space-y-4">
        <State C={C} s={s} className={only("day")} />
        <div className={cx("max-lg:order-3 max-sm:order-5", only("chapter"))}>
          <MyCard C={C} s={s} />
        </div>
        <div className={cx("max-lg:order-4", only("chapter"))}>
          <ChapterBoard C={C} s={s} />
        </div>
        <div className={cx("empty:hidden max-lg:order-1 max-sm:order-3", only("week"))}>
          <LiveDock C={C} s={s} />
        </div>
      </div>
    </div>
    </>
  );
}
