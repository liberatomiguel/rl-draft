"use client";

/** Player Career: what a block can be: the queue, the programme, what the team works on. The home's lead opens them (PC29). */

import { useState } from "react";
import { PC_RANKED, PROGRAMS, QUEUES, TEAM_FOCUS, type ProgramId, type QueueId, type TeamFocus } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { mechTarget, programDef, programLevel, programLock, programOpen } from "@/engine/player/programs";
import type { PlayerSave } from "@/engine/player/types";
import { teamFocusOf } from "@/engine/player/week";
import { RankBadge } from "@/components/ui/RankBadge";
import { Tabs } from "@/components/ui/Tabs";
import { ChevronRightIcon, LockIcon } from "@/components/ui/icons";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { PlanPicker } from "./Plan";
import { Meter, go, num, rankOf, rankText } from "./shared";

export const lockText = (C: PlayerCopy, s: PlayerSave, id: ProgramId): string | null => {
  const l = programLock(s, id);
  return !l ? null : l.k === "chapter" ? C.PLAYER.lock.chapter(l.n) : l.k === "after" ? C.PLAYER.lock.after(C.PROGRAM[l.p].n) : C.PLAYER.tools[id];
};

export function Pips({ v, of }: { v: number; of: number }) {
  return (
    <span className="flex gap-0.5" aria-hidden>
      {Array.from({ length: of }, (_, i) => (
        <span key={i} className={cx("h-1.5 w-3 rounded-sm", i < v ? "bg-blue" : "bg-white/12")} />
      ))}
    </span>
  );
}

export function Ranked({ C, s, q, setQ, games, setGames }: { C: PlayerCopy; s: PlayerSave; q: QueueId; setQ: (q: QueueId) => void; games: number; setGames: (n: number) => void }) {
  const [open, setOpen] = useState(false);
  const call = s.plan.call;
  return (
    <>
      <div role="radiogroup" aria-label={C.SESSION.queue} className="grid grid-cols-3 gap-2">
        {QUEUES.map((id) => {
          const m = s.me.q[id];
          const r = rankOf(m.mmr);
          return (
            <button key={id} type="button" role="radio" aria-checked={q === id} onClick={() => (sfx.click(), setQ(id))} className={cx("flex min-w-0 flex-col items-center gap-1 rounded-lg px-1 py-3 transition-colors sm:flex-row sm:gap-3 sm:px-3", q === id ? "picked" : "bg-white/[0.04] hover:bg-white/[0.07]")}>
              <RankBadge rank={r.badge} variant="menu" size="sm" />
              <span className="min-w-0 text-center sm:text-left">
                <span className="block text-[15px] font-semibold text-ink">{C.QUEUE[id]}</span>
                <span className="block truncate text-[13px] text-sub max-sm:hidden">{rankText(C, r.index)}</span>
                <span className="block text-[13px] tabular-nums text-sub">{num(C, m.mmr)}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <span className="flex items-center gap-2 text-[15px] text-sub">
          {C.SESSION.games}
          <Tabs size="sm" label={C.SESSION.games} items={PC_RANKED.sessions.map((n) => ({ value: String(n), label: String(n) }))} value={String(games)} onChange={(v) => setGames(Number(v))} />
        </span>
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-11 items-center gap-2 text-[15px] text-sub hover:text-ink">
          {C.SESSION.plan}
          <span className="font-semibold text-ink">{`${C.STANCE[call.stance].n}, ${C.PRIO[call.prio].n.toLowerCase()}`}</span>
          <ChevronRightIcon className={cx("size-4 transition-transform", open && "rotate-90")} />
        </button>
      </div>
      {open ? (
        <div className="mt-3 border-t border-line pt-4">
          <PlanPicker C={C} s={s} plan={call} onPlan={playerActions.plan} />
        </div>
      ) : null}
    </>
  );
}

export function Programs({ C, s, p, setP }: { C: PlayerCopy; s: PlayerSave; p: ProgramId; setP: (p: ProgramId) => void }) {
  // What is still far off waits in the Player area: here only what he can do, and the next one to open.
  const open = PROGRAMS.filter((x) => programOpen(s, x.id));
  const next = PROGRAMS.find((x) => !programOpen(s, x.id));
  const mech = mechTarget(s, programDef(p));
  return (
    <>
      <div role="radiogroup" aria-label={C.PLAYER.programs} className="grid grid-cols-2 gap-2 lg:grid-cols-3">
        {open.map((x) => (
          <button key={x.id} type="button" role="radio" aria-checked={p === x.id} onClick={() => (sfx.click(), setP(x.id))} className={cx("min-h-16 rounded-lg px-3 py-2.5 text-left transition-colors", p === x.id ? "picked" : "bg-white/[0.04] hover:bg-white/[0.07]")}>
            <span className="flex items-start justify-between gap-x-2 max-sm:flex-col">
              <span className="text-[15px] font-semibold leading-snug text-ink">{C.PROGRAM[x.id].n}</span>
              <span className="shrink-0 max-sm:my-1 sm:mt-1.5">
                <Pips v={programLevel(s, x.id)} of={5} />
              </span>
            </span>
            <span className="mt-0.5 block text-[13px] leading-snug text-sub">
              {Object.keys(x.stats)
                .map((k) => C.ATTR[k as keyof PlayerCopy["ATTR"]])
                .join(", ")}
            </span>
          </button>
        ))}
        {next ? (
          <div className="flex min-h-16 items-start gap-2 rounded-lg px-3 py-2.5 text-faint">
            <LockIcon className="mt-0.5 size-4 shrink-0" />
            <span className="min-w-0">
              <span className="block text-[15px] font-semibold leading-snug">{C.PROGRAM[next.id].n}</span>
              <span className="block text-[13px] leading-snug">{lockText(C, s, next.id)}</span>
            </span>
          </div>
        ) : null}
      </div>
      <p className="mt-3 text-[15px] text-sub">{C.PROGRAM[p].d}</p>
      {mech ? (
        <button type="button" onClick={() => go("player", "mechanics")} className="flex min-h-11 items-center gap-1.5 text-[15px] text-sub hover:text-ink">
          {C.HOME.learning} <span className="font-semibold text-ink">{C.MECH[mech].n}</span>
          <ChevronRightIcon className="size-4" />
        </button>
      ) : null}
    </>
  );
}

export function TeamWork({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const t = s.team!;
  const now = teamFocusOf(s);
  const set = (focus: TeamFocus | "auto") => {
    sfx.click();
    playerActions.set({ focus });
  };
  return (
    <div role="radiogroup" aria-label={C.ACT.team.n} className="grid gap-2 sm:grid-cols-3">
      {TEAM_FOCUS.map((k) => {
        const asked = t.report && !t.report.used && t.report.worst === k;
        return (
          <button key={k} type="button" role="radio" aria-checked={now === k} onClick={() => set(s.plan.focus === k ? "auto" : k)} className={cx("rounded-lg px-3 py-3 text-left transition-colors", now === k ? "picked" : "bg-white/[0.04] hover:bg-white/[0.07]")}>
            <span className="block text-[15px] font-semibold text-ink">{C.TEAM.focus[k]}</span>
            <Meter label={asked ? "+35%" : ""} value={t.prep[k]} tone={asked ? "orange" : "blue"} className="mt-1" />
          </button>
        );
      })}
    </div>
  );
}
