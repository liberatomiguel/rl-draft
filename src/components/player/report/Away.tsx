"use client";

/** Player Career: what he comes back to (PC60, PC120): a pop-up over the home that says it was his player on his own, how the night went, and what stayed with him. */

import { useEffect } from "react";
import { QUEUES, STATS } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { nightOf } from "@/engine/player/idle";
import type { IdleReport, PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { sfx } from "@/lib/sfx";
import { playerActions } from "@/store/playerStore";
import { Nights } from "../compete/Nights";
import { compact, num } from "../shared";
import { RunResult, useCount } from "./RunResult";

export function AwayModal({ C, s, r }: { C: PlayerCopy; s: PlayerSave; r: IdleReport }) {
  const D = C.DAY;
  const I = C.AWAY;
  const k = useCount();
  useEffect(() => {
    sfx.unlock();
  }, []);
  const close = () => playerActions.closeIdle();
  const minutes = Math.round(r.ms / 60_000);
  const night = r.ranked ? nightOf(r.ranked.q, r.ranked.line) : null;
  const queues = QUEUES.filter((q) => q === r.ranked?.q || r.after.q[q] !== r.before.q[q]).map((q) => ({ q, from: r.before.q[q], to: r.after.q[q] }));
  const gained = Object.fromEntries(STATS.map((x) => [x, r.after.attrs[x] - r.before.attrs[x]]));
  const trains = r.train.reduce((a, t) => a + t.min, 0);
  const fans = r.after.fans - r.before.fans;
  const lines = [
    ...r.mechs.filter((m) => m.level).map((m) => C.DONE.mech(C.MECH[m.id].n, C.MECH_LEVEL[m.level!])),
    ...r.goals.map((g) => C.GOAL[g as keyof PlayerCopy["GOAL"]]),
    ...(r.met ? [I.met(r.met)] : []),
    ...(fans > 0 ? [`+${compact(C, fans)} ${C.UI.fans.toLowerCase()}`] : []),
  ].filter(Boolean);
  const figures: [string, string][] = [
    // More than one queue: the report counts them together, the line is one queue's.
    ...(night ? ([[D.liveGames, num(C, r.ranked?.games ?? night.games)], [D.liveWins, num(C, r.ranked?.won ?? night.won)]] as [string, string][]) : []),
    ...(trains ? ([[I.train, I.minutes(Math.round(trains))]] as [string, string][]) : []),
  ];
  return (
    <Modal
      open
      wide
      className="!max-w-3xl"
      title={D.awayTitle}
      onClose={close}
      summary={
        <p className="mb-4 text-[15px] leading-snug text-sub max-sm:mb-3">
          <span className="font-semibold text-ink">{D.awayFor(I.minutes(minutes))}</span> {D.awayNote}
        </p>
      }
      actions={
        <Button variant="primary" size="lg" className="sm:min-w-48" onClick={close}>
          {I.go}
        </Button>
      }
    >
      <RunResult C={C} s={s} k={k} queues={queues} figures={figures} ovr={[r.before.ovr, r.after.ovr]} gained={gained}>
        {r.ranked && queues.length === 1 && r.ranked.line.length >= 3 ? (
          <div className="rounded-xl bg-white/[0.04] p-4">
            <Nights C={C} q={r.ranked.q} line={r.ranked.line} label={I.line} height={96} className="text-blue-bright" />
          </div>
        ) : null}
      </RunResult>
      {lines.length ? (
        <ul className="mt-4 space-y-1.5 text-[15px] leading-snug text-ink">
          {lines.slice(0, 5).map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      ) : null}
    </Modal>
  );
}
