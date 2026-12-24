"use client";

/** Player Career: Saturday. The RLCS event he is in, or the cups he can enter. */

import { useState } from "react";
import { CUPS, type CupId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { bestCup, cupLevel, cupsOpen, isCup, weekendOf } from "@/engine/player/events";
import { myTeamStrength } from "@/engine/player/team";
import type { PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { TrophyIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { playerActions } from "@/store/playerStore";
import { Choice, eventName } from "./shared";

export function WeekendPanel({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const w = weekendOf(s);
  const cups = w.official ? [] : cupsOpen(s);
  const [cup, setCup] = useState<CupId | null>(() => (w.kind && isCup(w.kind) ? w.kind : bestCup(s)));
  const kind = w.official ? w.kind! : (cup ?? w.kind!);
  const enter = () => {
    sfx.start();
    if (!w.official && cup) playerActions.set({ weekend: cup });
    playerActions.weekend();
  };
  const stay = () => {
    playerActions.set({ weekend: "rest" });
    playerActions.weekend();
  };
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="section-title flex items-center gap-3">
        <TrophyIcon className="size-6 shrink-0 text-blue-bright" />
        {eventName(C, kind)}
      </h2>
      <p className="mt-1.5 text-[15px] text-sub">{w.bench ? C.HOME.bench : C.EVENT_DESC[kind]}</p>
      {cups.length > 1 ? (
        <div role="radiogroup" aria-label={C.COMPETE.cups} className="mt-4 grid gap-2 sm:grid-cols-2">
          {cups.map((id) => (
            <Choice key={id} on={cup === id} onClick={() => (sfx.click(), setCup(id))} title={C.EVENT[id]} desc={C.HOME.field(Math.round(cupLevel(s, id)))} right={formatMoney(CUPS[id].prize, { compact: true })} />
          ))}
        </div>
      ) : null}
      {s.team ? (
        <p className="mt-3 flex flex-wrap gap-x-6 text-[15px] text-sub">
          <span>{C.HOME.yours(Math.round(myTeamStrength(s)))}</span>
          {!w.official && cups.length === 1 && cup ? <span>{C.HOME.field(Math.round(cupLevel(s, cup)))}</span> : null}
        </p>
      ) : null}
      <div className="action-dock mt-5 flex flex-wrap items-center gap-2">
        <Button variant="primary" size="lg" className="max-sm:w-full" onClick={enter}>
          {w.bench ? C.HOME.benchGo : C.HOME.enter}
        </Button>
        {w.official ? null : (
          <Button size="lg" variant="ghost" onClick={stay}>
            {C.HOME.stay}
          </Button>
        )}
      </div>
    </section>
  );
}
