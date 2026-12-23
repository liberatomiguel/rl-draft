"use client";

/** Player Career: the routine. What runs when he skips ahead and while he is away. */

import { useState } from "react";
import { ACTIVITIES, ROUTINES, type ActivityId, type RoutineId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import type { PlayerSave } from "@/engine/player/types";
import { activityOpen } from "@/engine/player/week";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { ActIcon } from "./shared";

export function RoutineCard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const [open, setOpen] = useState(false);
  const now = s.plan.blocks.join();
  return (
    <section className="panel p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="card-title">{C.NOW.routine}</h2>
        <Button size="sm" onClick={() => setOpen(true)}>
          {C.NOW.edit}
        </Button>
      </div>
      <ul className="mt-3 grid grid-cols-3 gap-2">
        {s.plan.blocks.map((a, i) => (
          <li key={i} className="min-w-0">
            <ActIcon a={a} className="h-5 w-5 text-sub" />
            <div className="mt-1 truncate text-xs text-ink">{C.ACT[a].n}</div>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs leading-relaxed text-faint">{s.idle.on ? C.IDLE.cardOn : C.IDLE.cardOff}</p>
      <Modal open={open} title={C.NOW.editTitle} onClose={() => setOpen(false)} wide>
        <p className="text-sm text-sub">{C.NOW.editNote}</p>
        <div role="group" aria-label={C.HOME.routines} className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {(Object.keys(ROUTINES) as RoutineId[]).map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={now === ROUTINES[r].join()}
              onClick={() => {
                sfx.click();
                playerActions.setBlocks(ROUTINES[r] as readonly [ActivityId, ActivityId, ActivityId]);
              }}
              className={cx("panel p-3 text-left transition-colors", now === ROUTINES[r].join() ? "!border-orange" : "hover:border-line-strong")}
            >
              <span className="display block text-[15px] font-semibold text-ink">{C.ROUTINE[r]}</span>
              <span className="mt-1.5 flex gap-2 text-sub">
                {ROUTINES[r].map((a, i) => (
                  <ActIcon key={i} a={a} className="h-4 w-4" />
                ))}
              </span>
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {s.plan.blocks.map((a, i) => (
            <label key={i} className="block text-xs text-sub">
              {C.NOW.part[i]}
              <select value={a} onChange={(e) => playerActions.setBlock(i, e.target.value as ActivityId)} className="mt-1 min-h-11 w-full rounded-lg border border-line-strong bg-raised px-3 text-sm text-ink">
                {ACTIVITIES.map((x) => (
                  <option key={x} value={x} disabled={!activityOpen(s, x)}>
                    {C.ACT[x].n}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <div className="mt-4 border-t border-line pt-2 text-sm text-ink">
          <label className="flex min-h-11 items-center gap-3">
            <input type="checkbox" className="h-5 w-5 accent-[var(--orange)]" checked={s.plan.autoRest} onChange={(e) => playerActions.setPlan({ autoRest: e.target.checked })} />
            {C.HOME.autoRest}
          </label>
          <label className="flex min-h-11 items-center gap-3">
            <input type="checkbox" className="h-5 w-5 accent-[var(--orange)]" checked={s.idle.on} onChange={(e) => playerActions.setIdle(e.target.checked)} />
            {C.IDLE.card}
          </label>
        </div>
      </Modal>
    </section>
  );
}
