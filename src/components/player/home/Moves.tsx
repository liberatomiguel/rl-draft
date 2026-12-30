"use client";

/** Player Career: the weekend on the home. The cup or the RLCS event ahead, who else is in it, and the way in. */

import { useState } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { weekDays } from "@/engine/player/days";
import { fieldOf, isMine, isSmall, weekendOf, type SmallCup } from "@/engine/player/events";
import type { PlayerSave } from "@/engine/player/types";
import { sfx } from "@/lib/sfx";
import { playerActions } from "@/store/playerStore";
import { WeekendPanel } from "../Weekend";
import { eventName } from "../shared";
import { FieldRow, Lead } from "./Lead";

/** A 1v1 or a 2v2 on a weeknight, beside the weekend's cup (PC127). */
export function SideMove({ C, s, cup }: { C: PlayerCopy; s: PlayerSave; cup: SmallCup }) {
  const teams = fieldOf(s, cup).map((t) => ({ id: t.id, n: t.n, ...(isMine(s, t.id) ? { me: true as const } : {}) }));
  return (
    <Lead
      C={C}
      s={s}
      title={eventName(C, cup)}
      line={C.HOME.sideD(cup === "duo" ? (s.friend?.name ?? "") : "")}
      detail={<FieldRow teams={teams} size="sm" />}
      actions={
        <>
          <button type="button" className="club-button max-sm:w-full sm:min-w-40" onClick={() => (sfx.start(), playerActions.side())}>
            {C.HOME.enter}
          </button>
          <button type="button" className="club-button club-button-quiet max-sm:flex-1" onClick={() => (sfx.click(), playerActions.passSide())}>
            {C.HOME.sideNo}
          </button>
        </>
      }
    />
  );
}

export function WeekendMove({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const D = C.DESK;
  const [open, setOpen] = useState(false);
  const w = weekendOf(s);
  const { field } = weekDays(s).weekend;
  const quiet = "club-button club-button-quiet max-sm:flex-1 max-sm:whitespace-normal max-sm:leading-tight";
  return (
    <div className="space-y-4">
      <Lead
        C={C}
        s={s}
        stage={Boolean(w.official)}
        title={w.kind ? eventName(C, w.kind) : D.free}
        line={w.bench ? C.HOME.bench : w.kind ? C.EVENT_DESC[w.kind] : ""}
        detail={w.kind ? <FieldRow teams={field} size="sm" /> : null}
        actions={
          <>
            <button
              type="button"
              className="club-button max-sm:w-full sm:min-w-40"
              onClick={() => {
                sfx.start();
                playerActions.weekend();
              }}
            >
              {w.bench ? C.HOME.benchGo : C.HOME.enter}
            </button>
            {w.official ? null : (
              <>
                <button
                  type="button"
                  className={quiet}
                  onClick={() => {
                    playerActions.set({ weekend: "rest" });
                    playerActions.weekend();
                  }}
                >
                  {C.HOME.stay}
                </button>
                {w.kind && isSmall(w.kind) ? null : (
                  <button type="button" aria-expanded={open} className={quiet} onClick={() => setOpen(!open)}>
                    {open ? D.close : D.otherCup}
                  </button>
                )}
              </>
            )}
          </>
        }
      />
      {open && !w.official ? <WeekendPanel C={C} s={s} /> : null}
    </div>
  );
}
