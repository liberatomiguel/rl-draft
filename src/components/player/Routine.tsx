"use client";

/** Player Career: the week he leaves to the routine, for when he skips ahead. */

import { ACTIVITIES, PROGRAM_IDS, QUEUES, ROUTINES, ROUTINE_IDS, TEAM_FOCUS, type ActivityId, type ProgramId, type QueueId, type TeamFocus } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { programKnown, programOpen } from "@/engine/player/programs";
import type { Block, PlayerSave, WeekPlan } from "@/engine/player/types";
import { actKnown, activityOpen } from "@/engine/player/week";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Toggle } from "@/components/ui/Toggle";
import { sfx } from "@/lib/sfx";
import { playerActions } from "@/store/playerStore";
import { hasCoach } from "@/engine/player/team";

const FIELD = "min-h-11 w-full rounded-lg border border-line-strong bg-raised px-3 text-[15px] text-ink";

/** One block as one choice: the activity, and which one of it. */
const keyOf = (b: Block) => `${b.a}:${b.q ?? b.p ?? ""}`;
const blockOf = (k: string): Block => {
  const [a, x] = k.split(":") as [ActivityId, string];
  return a === "ranked" ? (x ? { a, q: x as QueueId } : { a }) : a === "train" && x ? { a, p: x as ProgramId } : { a };
};

export function RoutineModal({ C, s, open, onClose }: { C: PlayerCopy; s: PlayerSave; open: boolean; onClose: () => void }) {
  const H = C.HOME;
  const plan = s.plan;
  const acts = ACTIVITIES.filter((a) => a !== "camp" && actKnown(s, a) && activityOpen(s, a));
  const own = hasCoach(s) ? H.coach.toLowerCase() : C.DAY.turns;
  const same = (b: readonly Block[]) => b.every((x, i) => keyOf(x) === keyOf(plan.blocks[i]));
  // A ready-made week shows once the routine can do all of it.
  const ready = ROUTINE_IDS.filter((r) => s.path.ch >= ROUTINES[r].chapter && ROUTINES[r].blocks.every((b) => acts.includes(b.a) && (!b.p || programKnown(s, b.p))));
  return (
    <Modal
      open={open}
      title={H.routine}
      onClose={onClose}
      actions={
        <Button variant="primary" onClick={onClose}>
          {C.UI.close}
        </Button>
      }
    >
      <Toggle checked={!plan.own} onChange={(on) => (on ? playerActions.letPlan() : playerActions.setBlocks([...plan.blocks] as WeekPlan["blocks"]))} label={H.own} />
      <p className="mt-1 text-[13px] text-sub">{H.ownD}</p>
      <p className="mt-4 text-[15px] text-sub">{H.routineNote}</p>
      {ready.length ? (
        <div role="radiogroup" aria-label={H.presets} className="mt-4 grid grid-cols-2 gap-2">
          {ready.map((r) => {
            const on = same(ROUTINES[r].blocks as readonly Block[]);
            return (
              <button key={r} type="button" role="radio" aria-checked={on} onClick={() => (sfx.click(), playerActions.setBlocks([...ROUTINES[r].blocks] as WeekPlan["blocks"]))} className={`rounded-lg px-3 py-2.5 text-left transition-colors ${on ? "picked" : "bg-white/[0.04] hover:bg-white/[0.07]"}`}>
                <span className="block text-[15px] font-semibold text-ink">{C.ROUTINE[r].n}</span>
                <span className="block text-[13px] text-sub">{C.ROUTINE[r].d}</span>
              </button>
            );
          })}
        </div>
      ) : null}
      <div className="mt-5 grid gap-3">
        {plan.blocks.map((b, i) => (
          <label key={i} className="grid items-center gap-x-3 gap-y-1 sm:grid-cols-[9rem_1fr]">
            <span className="text-[15px] text-sub">{H.parts[i]}</span>
            <select className={FIELD} value={keyOf(b)} onChange={(e) => playerActions.setBlock(i as 0 | 1 | 2, blockOf(e.target.value))}>
              {acts.map((a) =>
                a === "ranked" ? (
                  <optgroup key={a} label={C.ACT.ranked.n}>
                    <option value="ranked:">{`${C.ACT.ranked.n}: ${own}`}</option>
                    {QUEUES.map((q) => (
                      <option key={q} value={`ranked:${q}`}>{`${C.ACT.ranked.n} ${q}`}</option>
                    ))}
                  </optgroup>
                ) : a === "train" ? (
                  <optgroup key={a} label={C.ACT.train.n}>
                    <option value="train:">{`${C.ACT.train.n}: ${own}`}</option>
                    {PROGRAM_IDS.filter((p) => programOpen(s, p) && programKnown(s, p)).map((p) => (
                      <option key={p} value={`train:${p}`}>
                        {C.PROGRAM[p].n}
                      </option>
                    ))}
                  </optgroup>
                ) : (
                  <option key={a} value={`${a}:`}>
                    {C.ACT[a].n}
                  </option>
                ),
              )}
              {acts.includes(b.a) ? null : <option value={keyOf(b)}>{C.ACT[b.a].n}</option>}
            </select>
          </label>
        ))}
        {s.team ? (
          <>
            <label className="grid items-center gap-x-3 gap-y-1 sm:grid-cols-[9rem_1fr]">
              <span className="text-[15px] text-sub">{C.ACT.team.n}</span>
              <select className={FIELD} value={plan.focus} onChange={(e) => playerActions.set({ focus: e.target.value as TeamFocus | "auto" })}>
                <option value="auto">{C.TEAM.focusAuto}</option>
                {TEAM_FOCUS.map((f) => (
                  <option key={f} value={f}>
                    {C.TEAM.focus[f]}
                  </option>
                ))}
              </select>
            </label>
          </>
        ) : null}
      </div>
      <div className="mt-4 space-y-4 border-t border-line pt-4">
        <Toggle checked={plan.autoRest} onChange={(autoRest) => playerActions.set({ autoRest })} label={H.autoRest} />
      </div>
    </Modal>
  );
}
