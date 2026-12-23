"use client";

/** Player Career: one key play. The situation, three ways out with their odds, then the needle. */

import { useEffect, useRef, useState } from "react";
import { PC_PLAY, type ExecId, type SituationId } from "@/config/playerPlays";
import type { PlayerCopy } from "@/content/playerCopy";
import { mechFor, oddsOf, situationOf, type Hands } from "@/engine/player/plays";
import { Button } from "@/components/ui/Button";
import { sfx } from "@/lib/sfx";
import { useOsReducedMotion } from "@/lib/useOsReducedMotion";
import { cx } from "@/lib/util";

/** Where the needle is after `ms`: there and back, 0 to 1. */
const sweep = (ms: number): number => {
  const x = (ms / PC_PLAY.needleMs) % 2;
  return x < 1 ? x : 2 - x;
};
const execAt = (at: number): ExecId => {
  const off = Math.abs(at - 0.5);
  return off <= PC_PLAY.zones.perfect ? "perfect" : off <= PC_PLAY.zones.good ? "good" : "off";
};

function Needle({ C, onStop }: { C: PlayerCopy; onStop: (e: ExecId) => void }) {
  const bar = useRef<HTMLSpanElement>(null);
  const from = useRef(0);
  const [got, setGot] = useState<ExecId | null>(null);
  useEffect(() => {
    if (got) return;
    let id = 0;
    from.current = performance.now();
    const step = () => {
      if (bar.current) bar.current.style.transform = `translateX(${(sweep(performance.now() - from.current) * 100).toFixed(2)}%)`;
      id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [got]);
  const stop = () => {
    if (got) return;
    const e = execAt(sweep(performance.now() - from.current));
    (e === "off" ? sfx.click : sfx.pick)();
    setGot(e);
    setTimeout(() => onStop(e), 420);
  };
  const zone = (half: number) => ({ left: `${(0.5 - half) * 100}%`, width: `${half * 200}%` });
  return (
    <div className="mt-5">
      <div className="relative h-7 overflow-hidden rounded-md bg-white/[0.06]" aria-hidden>
        <span className="absolute inset-y-0 bg-blue/35" style={zone(PC_PLAY.zones.good)} />
        <span className="absolute inset-y-0 bg-good" style={zone(PC_PLAY.zones.perfect)} />
        <span ref={bar} className="absolute inset-0">
          <span className="absolute inset-y-0 left-0 w-1 -translate-x-1/2 bg-ink" />
        </span>
      </div>
      <p role="status" className={cx("mt-2 text-center text-sm", got === "perfect" ? "text-good" : got ? "text-ink" : "text-sub")}>
        {got ? C.PLAY.exec[got] : C.PLAY.needle}
      </p>
      <Button
        variant="primary"
        size="lg"
        full
        autoFocus
        className="mt-3 !min-h-16 touch-manipulation !text-xl"
        onPointerDown={stop}
        onClick={(e) => {
          // The keyboard has no pointer down.
          if (e.detail === 0) stop();
        }}
      >
        {C.PLAY.now}
      </Button>
    </div>
  );
}

export function KeyPlayCard({ C, id, hands, gap, called = false, seconds, onPlay }: { C: PlayerCopy; id: SituationId; hands: Hands; gap: number; called?: boolean; seconds?: number; onPlay: (o: number | null, exec?: ExecId) => void }) {
  const t = C.PLAY.s[id];
  const def = situationOf(id);
  const reduced = useOsReducedMotion();
  const [picked, setPicked] = useState<number | null>(null);
  const answer = useRef(onPlay);
  useEffect(() => {
    answer.current = onPlay;
  });
  // Nobody chooses in time: instinct does. A hidden page waits.
  useEffect(() => {
    if (!seconds || picked !== null) return;
    let left = seconds * 4;
    const timer = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      left -= 1;
      if (left > 0) return;
      clearInterval(timer);
      answer.current(null);
    }, 250);
    return () => clearInterval(timer);
  }, [seconds, picked]);

  const list = picked === null ? [0, 1, 2] : [picked];
  return (
    <section aria-label={t.t} className="pop-in">
      <div aria-live="assertive">
        <h2 className="display text-2xl font-bold leading-tight text-ink sm:text-3xl">{t.t}</h2>
        <p className="mt-1 text-sm text-sub">{t.d}</p>
        {called ? <p className="mt-1 text-xs text-faint">{C.PLAY.called}</p> : null}
      </div>
      {seconds ? (
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/8" aria-hidden>
          <span className={cx("block h-full origin-left bg-orange", picked === null ? "pc-countdown" : "opacity-0")} style={{ animationDuration: `${seconds}s` }} />
        </div>
      ) : null}
      <div className={cx("mt-3 grid gap-2", picked === null ? "sm:grid-cols-3" : "")}>
        {list.map((i) => {
          const o = def.options[i];
          const p = Math.round(oddsOf(hands, o, gap, called) * 100);
          const mech = mechFor(hands, o);
          return (
            <button
              key={i}
              type="button"
              disabled={picked !== null}
              onClick={() => {
                sfx.click();
                if (reduced) onPlay(i, "good");
                else setPicked(i);
              }}
              className={cx("panel flex min-h-20 items-center justify-between gap-3 p-3.5 text-left transition-colors", picked === null ? "hover:border-line-strong sm:min-h-44 sm:flex-col sm:items-stretch" : "!border-orange")}
            >
              <span className="min-w-0">
                <span className="display block text-base font-semibold leading-tight text-ink sm:text-lg">{t.c[i]}</span>
                <span className="mt-1 block text-xs text-sub">
                  {C.ATTR[o.stat]}
                  {mech ? <span className="text-blue-bright">{`, ${C.MECH[mech.id].n} ${mech.level}`}</span> : null}
                </span>
              </span>
              <span className="shrink-0 text-right sm:text-left">
                <span className={cx("display block text-3xl font-bold tabular-nums leading-none sm:text-4xl", p >= 60 ? "text-good" : p < 35 ? "text-bad" : "text-ink")}>{p}%</span>
                <span className="mt-1.5 block text-xs text-ink">{C.PLAY.win[o.win]}</span>
                <span className="block text-xs text-faint">{`${C.PLAY.risk}: ${C.PLAY.lose[o.lose].toLowerCase()}`}</span>
              </span>
            </button>
          );
        })}
      </div>
      {picked === null ? null : <Needle C={C} onStop={(e) => onPlay(picked, e)} />}
    </section>
  );
}
