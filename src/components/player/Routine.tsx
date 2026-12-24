"use client";

/** Player Career: the week he leaves to the routine, for when he skips ahead; and what he practises while he is away. */

import { useState } from "react";
import { ACTIVITIES, PC_RANKED, PROGRAM_IDS, QUEUES, ROUTINES, ROUTINE_IDS, TEAM_FOCUS, type ActivityId, type ProgramId, type QueueId, type TeamFocus } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { idleMix, idleNow, idleOpen, routineOpen } from "@/engine/player/idle";
import { programKnown, programOpen } from "@/engine/player/programs";
import type { Block, PlayerSave, WeekPlan } from "@/engine/player/types";
import { actKnown, activityOpen } from "@/engine/player/week";
import { Button } from "@/components/ui/Button";
import { ChevronRightIcon } from "@/components/ui/icons";
import { Modal } from "@/components/ui/Modal";
import { Tabs } from "@/components/ui/Tabs";
import { Toggle } from "@/components/ui/Toggle";
import { sfx } from "@/lib/sfx";
import { playerActions } from "@/store/playerStore";
import { blockName } from "./Result";
import { num } from "./shared";

const FIELD = "min-h-11 w-full rounded-lg border border-line-strong bg-raised px-3 text-[15px] text-ink";

/** One block as one choice: the activity, and which one of it. */
const keyOf = (b: Block) => `${b.a}:${b.q ?? b.p ?? ""}`;
const blockOf = (k: string): Block => {
  const [a, x] = k.split(":") as [ActivityId, string];
  return a === "ranked" ? (x ? { a, q: x as QueueId } : { a }) : a === "train" && x ? { a, p: x as ProgramId } : { a };
};

function RoutineModal({ C, s, open, onClose }: { C: PlayerCopy; s: PlayerSave; open: boolean; onClose: () => void }) {
  const H = C.HOME;
  const plan = s.plan;
  const acts = ACTIVITIES.filter((a) => a !== "camp" && actKnown(s, a) && activityOpen(s, a));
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
      <p className="text-[15px] text-sub">{H.routineNote}</p>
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
                    <option value="ranked:">{`${C.ACT.ranked.n}: ${H.coach.toLowerCase()}`}</option>
                    {QUEUES.map((q) => (
                      <option key={q} value={`ranked:${q}`}>{`${C.ACT.ranked.n} ${q}`}</option>
                    ))}
                  </optgroup>
                ) : a === "train" ? (
                  <optgroup key={a} label={C.ACT.train.n}>
                    <option value="train:">{`${C.ACT.train.n}: ${H.coach.toLowerCase()}`}</option>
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
        <div className="flex min-h-11 items-center justify-between gap-3">
          <span className="text-[15px] text-sub">{H.games}</span>
          <Tabs size="sm" label={H.games} items={PC_RANKED.sessions.map((n) => ({ value: String(n), label: String(n) }))} value={String(plan.games)} onChange={(v) => playerActions.set({ games: Number(v) })} />
        </div>
      </div>
      <div className="mt-4 space-y-4 border-t border-line pt-4">
        <Toggle checked={plan.autoRest} onChange={(autoRest) => playerActions.set({ autoRest })} label={H.autoRest} />
      </div>
    </Modal>
  );
}

/** What happens without him: the week when he skips ahead, and the practice while the page is closed. Each row opens its own settings. */
export function RoutineBoard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const I = C.AWAY;
  const [open, setOpen] = useState<"week" | "away" | null>(null);
  const { idle, plan } = s;
  const [week, away] = [routineOpen(s), idleOpen(s)];
  if (!week && !away) return null;
  const mix = idleMix(s);
  const known = PROGRAM_IDS.filter((p) => programOpen(s, p) && programKnown(s, p));
  const ready = ROUTINE_IDS.find((r) => ROUTINES[r].blocks.every((b, i) => keyOf(b as Block) === keyOf(plan.blocks[i])));
  const rows = [
    ...(week ? [{ k: "week" as const, t: C.HOME.routineWeek, v: ready ? C.ROUTINE[ready].n : plan.blocks.map((b) => blockName(C, b)).join(", ") }] : []),
    ...(away ? [{ k: "away" as const, t: I.card, v: idle.on ? I.mix[idle.mix] : I.off }] : []),
  ];
  // What leaving now is worth, so the choice means something.
  const night = away ? idleNow(s, idle.anchor)?.night : null;
  return (
    <section className="panel p-4 sm:p-5">
      <div className="card-head">
        <h2 className="card-title">{C.HOME.routine}</h2>
      </div>
      <ul className="-my-1.5 divide-y divide-line">
        {rows.map((r) => (
          <li key={r.k}>
            <button type="button" onClick={() => setOpen(r.k)} className="row-link flex min-h-14 w-full items-center justify-between gap-3 py-2 text-left">
              <span className="min-w-0">
                <span className="block text-[13px] text-sub">{r.t}</span>
                <span className="block text-[15px] font-semibold leading-snug text-ink">{r.v}</span>
                {r.k === "away" && night ? (
                  <span className="mt-1 block text-[13px] leading-snug text-sub">
                    {I.night(night.hours)}: {I.nightLine(night.games, night.trains)}
                    {night.ovr >= 0.005 ? <span className="block font-semibold text-good">{I.worth(num(C, night.ovr, 2))}</span> : null}
                  </span>
                ) : null}
              </span>
              <ChevronRightIcon className="size-4 shrink-0 text-faint" />
            </button>
          </li>
        ))}
      </ul>
      <RoutineModal C={C} s={s} open={open === "week"} onClose={() => setOpen(null)} />
      <Modal
        open={open === "away"}
        title={I.card}
        onClose={() => setOpen(null)}
        actions={
          <Button variant="primary" onClick={() => setOpen(null)}>
            {C.UI.close}
          </Button>
        }
      >
        <p className="text-[15px] text-sub">{I.hint}</p>
        <div className="mt-4 grid gap-3">
          <Toggle checked={idle.on} onChange={(on) => playerActions.setIdle({ on })} label={I.on} />
          {idle.on ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[15px] text-sub">{I.what}</span>
                <Tabs size="sm" label={I.what} items={(["both", "train", "ranked"] as const).map((v) => ({ value: v, label: I.mix[v] }))} value={idle.mix} onChange={(v) => playerActions.setIdle({ mix: v })} />
              </div>
              {mix.includes("train") ? (
                <label className="grid items-center gap-x-3 gap-y-1 sm:grid-cols-[9rem_1fr]">
                  <span className="text-[15px] text-sub">{I.program}</span>
                  <select className={FIELD} value={idle.p && known.includes(idle.p) ? idle.p : ""} onChange={(e) => playerActions.setIdle({ p: (e.target.value || null) as ProgramId | null })}>
                    <option value="">{C.HOME.coach}</option>
                    {known.map((p) => (
                      <option key={p} value={p}>
                        {C.PROGRAM[p].n}
                      </option>
                    ))}
                  </select>
                </label>
              ) : null}
              {mix.includes("ranked") ? (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[15px] text-sub">{I.queue}</span>
                  <Tabs size="sm" label={I.queue} items={QUEUES.map((q) => ({ value: q, label: C.QUEUE[q] }))} value={idle.q} onChange={(q) => playerActions.setIdle({ q })} />
                </div>
              ) : null}
            </>
          ) : null}
        </div>
      </Modal>
    </section>
  );
}
