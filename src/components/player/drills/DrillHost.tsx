"use client";

/**
 * The frame around any training game. `DrillStage` is the whole thing, for the inside of a card:
 * what to do and the countdown over the first frame, one run, the grade for a moment, and it ends
 * by itself. `DrillHost` is the same on a page of its own.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { ProgramId } from "@/config/playerCareer";
import { DRILL_FLOW } from "@/config/playerDrills";
import type { PlayerCopy } from "@/content/playerCopy";
import { deriveSeed } from "@/engine/career/seeds";
import { gradeOf, programDef, programLevel, variantNow } from "@/engine/player/programs";
import type { PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { CloseIcon } from "@/components/ui/icons";
import { useDialogFocus, usePageScrollLock } from "@/components/ui/dialog";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { colorOf } from "../shared";
import { CanvasDrill, useTouch } from "./CanvasDrill";
import { REGISTRY } from "./registry";
import { handBonus } from "./score";
import { ViewerDrill } from "./ViewerDrill";

type Phase = "load" | "count" | "play" | "flash" | "failed";
const GRADE = ["bg-white/15 text-ink", "bg-blue text-white", "bg-good text-paper-ink", "bg-amber-300 text-paper-ink"];

const Cap = ({ children }: { children: string }) => <kbd className="display inline-grid min-h-7 min-w-7 place-items-center rounded-md border border-line-strong border-b-2 bg-surface-strong px-1.5 text-[15px] font-semibold text-ink">{children}</kbd>;

/** What the keys do, as key caps; on a touch screen, one line. */
function How({ C, id }: { C: PlayerCopy; id: keyof typeof REGISTRY }) {
  const how = C.LAB.how[id];
  if (useTouch()) return <p className="mt-1.5 text-[15px] text-sub">{how.touch}</p>;
  return (
    <ul className="mt-2.5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
      {how.keys.map(([caps, what]) => (
        <li key={`${caps}${what}`} className="flex items-center gap-2 text-[15px] text-ink">
          {/^[←↑↓→]+$/.test(caps) ? <span className="flex gap-1">{[...caps].map((c) => <Cap key={c}>{c}</Cap>)}</span> : <Cap>{caps}</Cap>}
          {what}
        </li>
      ))}
    </ul>
  );
}

export interface DrillStageProps {
  C: PlayerCopy;
  s: PlayerSave;
  program: ProgramId;
  /** The same seed is the same run. */
  seed: number;
  /** Once, by itself, after the grade: 0 to 1. */
  onFinish: (perf: number) => void;
  /** He left before the end. */
  onCancel: () => void;
}

/** One run of a programme's game. It fills the width of its container and keeps its own shape: tall when narrow, wide when wide. */
export function DrillStage({ C, s, program, seed, onFinish, onCancel }: DrillStageProps) {
  const L = C.LAB;
  const id = programDef(program).drill;
  const entry = REGISTRY[id];
  // The level and the colour it started with: the save may move on under it.
  const [level] = useState(() => Math.max(1, programLevel(s, program)));
  const [v] = useState(() => variantNow(s, program));
  const [tone] = useState(() => colorOf(s).accent);
  const [phase, setPhase] = useState<Phase>("load");
  const [left, setLeft] = useState(3);
  const [perf, setPerf] = useState(0);
  /** Goes up when he tries to load it again. */
  const [take, setTake] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const told = useRef(false);
  /** When the grade came up: the last press of the run is not a press on it. */
  const shown = useRef(0);
  const now = useRef({ onFinish, onCancel });
  useEffect(() => {
    now.current = { onFinish, onCancel };
  });
  const leave = useCallback((v: number | null) => {
    if (told.current) return;
    told.current = true;
    if (v === null) {
      playerActions.drilled(id, "left");
      now.current.onCancel();
    }
    else now.current.onFinish(v);
  }, [id]);

  useEffect(() => {
    root.current?.scrollIntoView({ block: "nearest" });
  }, []);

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
    }, DRILL_FLOW.beat);
    return () => clearTimeout(t);
  }, [phase, left]);

  // The grade closes by itself; a key or a tap closes it sooner.
  useEffect(() => {
    if (phase !== "flash") return;
    shown.current = performance.now();
    const t = setTimeout(() => leave(perf), DRILL_FLOW.flash);
    return () => clearTimeout(t);
  }, [phase, perf, leave]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      leave(null);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [leave]);

  const drill = {
    drill: id,
    level,
    v,
    seed,
    tone,
    live: phase === "play",
    onReady: () => setPhase("count"),
    onDone: (v: number) => {
      setPerf(v);
      setPhase("flash");
      playerActions.drilled(id, "ended", v);
      (gradeOf(v) >= 2 ? sfx.win : sfx.pick)();
    },
    onFail: () => {
      setPhase("failed");
      playerActions.drilled(id, "broke");
    },
  };
  const grade = gradeOf(perf);
  const bonus = handBonus(perf);

  return (
    <div ref={root} className="@container w-full scroll-my-4">
      <section aria-label={L.stage(C.PROGRAM[program].n)} className="relative aspect-[4/5] max-h-[78svh] min-h-72 w-full overflow-hidden rounded-xl border border-line bg-[#060a18] @lg:aspect-[3/2] @3xl:aspect-video">
        {phase === "failed" ? (
          <div className="grid h-full place-items-center p-6 text-center">
            <div>
              <p className="text-[17px] text-ink">{L.failed}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <Button
                  variant="primary"
                  onClick={() => {
                    setTake(take + 1);
                    setLeft(3);
                    setPhase("load");
                  }}
                >
                  {L.retry}
                </Button>
                <Button onClick={() => leave(0)}>{L.without}</Button>
              </div>
            </div>
          </div>
        ) : entry.kind === "canvas" ? (
          <CanvasDrill key={take} entry={entry} {...drill} />
        ) : (
          <ViewerDrill key={take} entry={entry} {...drill} />
        )}

        {phase === "load" || phase === "count" ? (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center gap-2 bg-bg/40 p-3 pt-9 text-center @lg:pt-12">
            <span key={left} role="status" className="display pop-in block text-[4.5rem] font-bold leading-none text-ink @3xl:text-[6.5rem]">
              {phase === "count" ? left : <span className="invisible">3</span>}
            </span>
            <div className="w-fit max-w-full rounded-xl bg-bg/90 px-4 py-3">
              <p className="text-[17px] font-semibold leading-snug text-ink @lg:text-xl">{L.how[id].d}</p>
              <How C={C} id={id} />
            </div>
          </div>
        ) : null}

        {phase === "flash" ? (
          // Its own key: without it React turned the corner's X into this board, and the element jumped across the screen.
          <button key="grade" type="button" autoFocus onClick={() => performance.now() - shown.current > DRILL_FLOW.hold && leave(perf)} className="absolute inset-0 grid w-full place-items-center bg-bg/55 text-center outline-none">
            <span className="pop-in flex items-center gap-4 rounded-2xl bg-bg/90 p-4 pr-6 text-left">
              <span className={cx("display grid size-20 shrink-0 place-items-center rounded-xl text-6xl font-bold leading-none @lg:size-28 @lg:text-7xl", GRADE[grade])}>{C.DRILL.grade[grade]}</span>
              <span role="status">
                <span className="display block text-4xl font-bold tabular-nums leading-none text-ink @lg:text-5xl">{Math.round(perf * 100)}</span>
                <span className={cx("mt-2 block text-[15px] font-semibold", bonus > 0 ? "text-good" : "text-sub")}>{bonus > 0 ? L.adds(Math.max(1, Math.round(bonus * 100))) : L.addsNone}</span>
              </span>
            </span>
          </button>
        ) : phase !== "failed" ? (
          <button key="leave" type="button" aria-label={L.leave} title={L.leave} onClick={() => leave(null)} className="absolute right-1 top-1 grid size-11 place-items-center rounded-lg text-sub hover:text-ink">
            <CloseIcon className="size-5" />
          </button>
        ) : null}
      </section>
    </div>
  );
}

/** The same run on a page of its own. */
export function DrillHost({ C, s, p, onBack, onDone, onSkip }: { C: PlayerCopy; s: PlayerSave; p: ProgramId; onBack: () => void; onDone: (perf: number) => void; /** Straight to its result. */ onSkip?: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [seed] = useState(() => deriveSeed(s.seed, `drill:${p}:${s.clock.s}:${s.clock.w}:${s.clock.step}`));
  usePageScrollLock(true);
  useDialogFocus(root, true, {});
  return createPortal(
    <div ref={root} tabIndex={-1} role="dialog" aria-modal="true" aria-label={C.LAB.stage(C.PROGRAM[p].n)} style={{ outline: "none" }} className="fixed inset-0 z-50 overflow-y-auto bg-bg">
      <div className="mx-auto flex min-h-full max-w-6xl flex-col justify-center gap-3 p-3 sm:p-6">
        <div className="flex min-h-11 items-center justify-between gap-4">
          <h2 className="display text-2xl font-bold uppercase leading-none text-ink">{C.PROGRAM[p].n}</h2>
          <p className="mt-1 text-[15px] text-sub">{C.LAB.variant[programDef(p).drill][variantNow(s, p)]}</p>
          {onSkip ? <Button onClick={onSkip}>{C.DAY.auto}</Button> : null}
        </div>
        <DrillStage C={C} s={s} program={p} seed={seed} onFinish={onDone} onCancel={onBack} />
      </div>
    </div>,
    document.body,
  );
}
