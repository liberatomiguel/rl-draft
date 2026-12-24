"use client";

/** The frame around any training game: what it is and how it plays, the countdown, up to three tries, and what the best one is worth. */

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { ProgramId } from "@/config/playerCareer";
import { DRILL_TRIES } from "@/config/playerDrills";
import type { PlayerCopy } from "@/content/playerCopy";
import { deriveSeed } from "@/engine/career/seeds";
import { gradeOf, mechTarget, programDef, programLevel } from "@/engine/player/programs";
import type { PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { useDialogFocus, usePageScrollLock } from "@/components/ui/dialog";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { colorOf } from "../shared";
import { CanvasDrill, useTouch } from "./CanvasDrill";
import { REGISTRY } from "./registry";
import { handBonus } from "./score";
import { ViewerDrill } from "./ViewerDrill";

type Phase = "intro" | "count" | "play" | "result" | "failed";
const GRADE = ["bg-surface-picked text-ink", "bg-blue text-white", "bg-good text-paper-ink", "bg-amber-300 text-paper-ink"];

const Cap = ({ children }: { children: string }) => <kbd className="display inline-grid min-h-8 min-w-8 place-items-center rounded-md border border-line-strong border-b-2 bg-surface-strong px-2 text-[15px] font-semibold text-ink">{children}</kbd>;

/** What the keys do, as key caps; on a touch screen, one line. */
function How({ C, id, className }: { C: PlayerCopy; id: keyof typeof REGISTRY; className?: string }) {
  const how = C.LAB.how[id];
  if (useTouch()) return <p className={cx("text-[15px] font-semibold text-ink", className)}>{how.touch}</p>;
  return (
    <ul className={cx("flex flex-wrap items-center gap-x-6 gap-y-2.5", className)}>
      {how.keys.map(([caps, what]) => (
        <li key={`${caps}${what}`} className="flex items-center gap-2 text-[15px] text-ink">
          {/^[←↑↓→]+$/.test(caps) ? <span className="flex gap-1">{[...caps].map((c) => <Cap key={c}>{c}</Cap>)}</span> : <Cap>{caps}</Cap>}
          {what}
        </li>
      ))}
    </ul>
  );
}

export function DrillHost({ C, s, p, onBack, onDone, onSkip }: { C: PlayerCopy; s: PlayerSave; p: ProgramId; onBack: () => void; onDone: (perf: number) => void; onSkip?: () => void }) {
  const L = C.LAB;
  const def = programDef(p);
  const id = def.drill;
  const entry = REGISTRY[id];
  const mech = mechTarget(s, def);
  const level = Math.max(1, programLevel(s, p));
  const [phase, setPhase] = useState<Phase>("intro");
  const [left, setLeft] = useState(3);
  /** Tries finished: each one's result. */
  const [runs, setRuns] = useState<readonly number[]>([]);
  const [take, setTake] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  usePageScrollLock(true);
  useDialogFocus(root, true, { onEscape: () => phase !== "play" && phase !== "count" && onBack() });

  useEffect(() => {
    if (phase !== "count") return;
    const t = setTimeout(() => {
      if (left > 1) {
        sfx.click();
        setLeft(left - 1);
      } else {
        sfx.start();
        setPhase("play");
      }
    }, 650);
    return () => clearTimeout(t);
  }, [phase, left]);

  const go = () => {
    sfx.click();
    setLeft(3);
    setPhase("count");
  };
  const again = () => {
    setTake(take + 1);
    go();
  };
  const best = Math.max(0, ...runs);
  const last = runs[runs.length - 1] ?? 0;
  const drill = {
    drill: id,
    level,
    seed: deriveSeed(s.seed, `drill:${id}:${s.clock.s}:${s.clock.w}:${s.clock.step}:${take}`),
    tone: colorOf(s).accent,
    live: phase === "play",
    onDone: (perf: number) => {
      setRuns([...runs, perf]);
      setPhase("result");
      (gradeOf(perf) >= 2 ? sfx.win : sfx.pick)();
    },
    onFail: () => setPhase("failed"),
  };
  const attrs = Object.keys(def.stats).map((k) => C.ATTR[k as keyof PlayerCopy["ATTR"]]);

  return createPortal(
    <div ref={root} tabIndex={-1} role="dialog" aria-modal="true" aria-label={L.stage(C.PROGRAM[p].n)} style={{ outline: "none" }} className="fixed inset-0 z-50 flex flex-col bg-bg">
      <header className="flex min-h-14 shrink-0 items-center gap-3 px-3 sm:px-5">
        <button type="button" onClick={onBack} className="-ml-1 flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-[15px] text-sub hover:text-ink">
          <ArrowLeftIcon className="size-5" />
          <span className="max-sm:sr-only">{L.quit}</span>
        </button>
        <h2 className="display min-w-0 flex-1 truncate text-xl font-bold uppercase text-ink">{C.PROGRAM[p].n}</h2>
        <p className="shrink-0 truncate text-[15px] text-sub max-sm:hidden">{attrs.join(", ")}</p>
      </header>

      <div className="relative mx-auto min-h-0 w-full max-w-[1500px] flex-1 sm:px-5 sm:pb-5">
        <div className="relative h-full overflow-hidden border-line sm:rounded-xl sm:border">
          {phase === "failed" ? null : entry.kind === "canvas" ? <CanvasDrill key={take} entry={entry} {...drill} /> : <ViewerDrill key={take} entry={entry} {...drill} />}

          {phase === "intro" ? (
            <div className="absolute inset-0 flex items-end bg-bg/45 sm:items-center">
              <div className="panel w-full p-5 max-sm:rounded-none max-sm:border-x-0 max-sm:border-b-0 max-sm:pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:mx-auto sm:max-w-xl sm:p-7">
                <h3 className="display text-3xl font-bold uppercase text-ink sm:text-4xl">{L.how[id].n}</h3>
                <p className="mt-2 text-[17px] leading-snug text-sub">{L.how[id].d}</p>
                <How C={C} id={id} className="mt-5" />
                <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 border-t border-line pt-4 text-[15px]">
                  <div className="flex gap-2">
                    <dt className="text-sub">{L.trains}</dt>
                    <dd className="font-semibold text-ink">{attrs.join(", ")}</dd>
                  </div>
                  {mech ? (
                    <div className="flex gap-2">
                      <dt className="text-sub">{L.practises}</dt>
                      <dd className="font-semibold text-ink">{C.MECH[mech].n}</dd>
                    </div>
                  ) : null}
                </dl>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <Button variant="primary" size="lg" autoFocus onClick={go} className="max-sm:flex-1">
                    {L.start}
                  </Button>
                  {onSkip ? (
                    <Button size="lg" variant="ghost" onClick={onSkip}>
                      {L.quick}
                    </Button>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}

          {phase === "count" ? (
            <div className="pointer-events-none absolute inset-0 grid place-items-center">
              <div className="text-center">
                <span key={left} role="status" className="display pop-in block text-[7rem] font-bold leading-none text-ink sm:text-[10rem]">
                  {left}
                </span>
                <How C={C} id={id} className="mt-4 justify-center rounded-lg bg-bg/80 px-4 py-3" />
              </div>
            </div>
          ) : null}

          {phase === "result" ? (
            <div className="absolute inset-0 flex items-end bg-bg/60 sm:items-center">
              <div className="panel w-full p-5 max-sm:rounded-none max-sm:border-x-0 max-sm:border-b-0 max-sm:pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:mx-auto sm:max-w-xl sm:p-7">
                <div className="flex items-stretch gap-5">
                  <span className={cx("display grid size-28 shrink-0 place-items-center rounded-xl text-7xl font-bold leading-none sm:size-32", GRADE[gradeOf(last)])}>{C.DRILL.grade[gradeOf(last)]}</span>
                  <div className="flex min-w-0 flex-col justify-center">
                    <span className="display text-4xl font-bold tabular-nums leading-none text-ink">{Math.round(last * 100)}</span>
                    <span role="status" className={cx("mt-2.5 text-[17px] font-semibold", handBonus(best) > 0 ? "text-good" : "text-sub")}>
                      {handBonus(best) > 0 ? L.adds(Math.max(1, Math.round(handBonus(best) * 100))) : L.addsNone}
                    </span>
                    {runs.length > 1 ? (
                      <span className="mt-1 text-[15px] text-sub">
                        {L.best} <span className="font-semibold tabular-nums text-ink">{Math.round(best * 100)}</span>
                      </span>
                    ) : null}
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <Button variant="primary" size="lg" autoFocus onClick={() => onDone(best)} className="max-sm:flex-1">
                    {L.done}
                  </Button>
                  {runs.length < DRILL_TRIES ? (
                    <>
                      <Button size="lg" onClick={again} className="max-sm:flex-1">
                        {L.again}
                      </Button>
                      <span className="text-[15px] text-sub max-sm:w-full max-sm:text-center">{L.triesLeft(DRILL_TRIES - runs.length)}</span>
                    </>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}

          {phase === "failed" ? (
            <div className="grid h-full place-items-center p-6 text-center">
              <div>
                <p className="text-[17px] text-ink">{L.failed}</p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <Button variant="primary" size="lg" onClick={again}>
                    {L.retry}
                  </Button>
                  <Button size="lg" onClick={() => onDone(best)}>
                    {L.without}
                  </Button>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>,
    document.body,
  );
}
