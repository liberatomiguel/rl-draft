"use client";

/** Player Career: training by hand. Five small games, one a way of working an attribute. Each gives a score from 0 to 1. */

import { useEffect, useMemo, useRef, useState } from "react";
import { DRILL_OF, type DrillId } from "@/config/playerPlays";
import type { PlayerCopy } from "@/content/playerCopy";
import type { StatKey } from "@/engine/player/types";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/Button";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";

type Game = { C: PlayerCopy; hard: boolean; onDone: (score: number) => void };
const mean = (l: readonly number[]) => l.reduce((a, b) => a + b, 0) / Math.max(1, l.length);
const since = (from: number) => performance.now() - from;
const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** A press that counts when the finger lands, and once from the keyboard. */
function Press({ onPress, big, ...rest }: { onPress: () => void; big?: boolean } & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "onPointerDown">) {
  const on = { onPointerDown: onPress, onClick: (e: React.MouseEvent) => void (e.detail === 0 && onPress()) };
  return big ? <Button variant="primary" size="lg" full autoFocus className="mt-4 !min-h-16 touch-manipulation !text-xl" {...on} {...rest} /> : <button type="button" {...on} {...rest} />;
}

function Marks({ list, of }: { list: readonly number[]; of: number }) {
  return (
    <div className="mt-4 flex justify-center gap-1.5" aria-hidden>
      {Array.from({ length: of }, (_, i) => (
        <span key={i} className={cx("h-1.5 w-6 rounded-sm", list[i] === undefined ? "bg-white/10" : list[i] >= 0.75 ? "bg-good" : list[i] > 0.2 ? "bg-blue" : "bg-bad")} />
      ))}
    </div>
  );
}

const SHOTS = 6;
function Aim({ C, hard, onDone }: Game) {
  const speed = hard ? 780 : 1050;
  const half = hard ? 0.07 : 0.1;
  const spots = useMemo(() => Array.from({ length: SHOTS }, (_, i) => ((i * 0.37 + 0.21) % 0.7) + 0.15), []);
  const [list, setList] = useState<number[]>([]);
  const dot = useRef<HTMLSpanElement>(null);
  const from = useRef(0);
  const at = () => {
    const x = ((performance.now() - from.current) / speed) % 2;
    return x < 1 ? x : 2 - x;
  };
  useEffect(() => {
    let id = 0;
    from.current = performance.now();
    const step = () => {
      const x = ((performance.now() - from.current) / speed) % 2;
      if (dot.current) dot.current.style.transform = `translateX(${((x < 1 ? x : 2 - x) * 100).toFixed(2)}%)`;
      id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [speed]);
  const spot = spots[Math.min(list.length, SHOTS - 1)];
  const shoot = () => {
    if (list.length >= SHOTS) return;
    const off = Math.abs(at() - spot);
    const got = off <= half * 0.45 ? 1 : off <= half ? 0.75 : off <= half * 1.8 ? 0.3 : 0;
    (got >= 0.75 ? sfx.pick : sfx.click)();
    const next = [...list, got];
    setList(next);
    if (next.length === SHOTS) setTimeout(() => onDone(mean(next)), 500);
  };
  return (
    <div>
      <div className="relative h-32 overflow-hidden rounded-xl border-2 border-b-0 border-line-strong bg-white/[0.03]" aria-hidden>
        <span className="absolute inset-y-0 bg-blue/25" style={{ left: `${(spot - half) * 100}%`, width: `${half * 200}%` }} />
        <span className="absolute inset-y-0 bg-good/60" style={{ left: `${(spot - half * 0.45) * 100}%`, width: `${half * 90}%` }} />
        <span ref={dot} className="absolute inset-0">
          <span className="absolute left-0 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-raised" />
        </span>
      </div>
      <Marks list={list} of={SHOTS} />
      <Press big onPress={shoot}>
        {C.DRILL.shoot}
      </Press>
    </div>
  );
}

const SAVES = 10;
const WINDOW = 950;
function Reflex({ C, onDone }: Game) {
  const [order] = useState(() => {
    const out: number[] = [];
    while (out.length < SAVES) {
      const x = Math.floor(Math.random() * 6);
      if (x !== out[out.length - 1]) out.push(x);
    }
    return out;
  });
  const [list, setList] = useState<number[]>([]);
  const [lit, setLit] = useState(false);
  const from = useRef(0);
  const i = list.length;
  const book = (v: number) => {
    setLit(false);
    const next = [...list, v];
    setList(next);
    if (next.length === SAVES) setTimeout(() => onDone(mean(next)), 400);
  };
  const late = useRef(book);
  useEffect(() => {
    late.current = book;
  });
  useEffect(() => {
    if (i >= SAVES) return;
    let miss: ReturnType<typeof setTimeout> | undefined;
    const show = setTimeout(
      () => {
        from.current = performance.now();
        setLit(true);
        miss = setTimeout(() => late.current(0), WINDOW);
      },
      260 + ((i * 137) % 320),
    );
    return () => {
      clearTimeout(show);
      if (miss) clearTimeout(miss);
    };
  }, [i]);
  const hit = (cell: number) => {
    if (!lit) return;
    const ok = cell === order[i];
    (ok ? sfx.pick : sfx.click)();
    book(ok ? clamp(1.25 - since(from.current) / WINDOW) : 0);
  };
  return (
    <div>
      <div className="grid grid-cols-3 gap-2 rounded-xl border-2 border-b-0 border-line-strong p-2">
        {[0, 1, 2, 3, 4, 5].map((cell) => {
          const on = lit && order[i] === cell;
          return (
            <Press key={cell} aria-label={on ? C.DRILL.ball : `${cell + 1}`} onPress={() => hit(cell)} className="grid h-24 touch-manipulation place-items-center rounded-lg bg-white/[0.04]">
              <span className={cx("h-14 w-14 rounded-full border-2", on ? "border-ink bg-orange" : "border-white/8")} />
            </Press>
          );
        })}
      </div>
      <Marks list={list} of={SAVES} />
    </div>
  );
}

const DIRS = ["up", "right", "down", "left"] as const;
const TURN = { up: "rotate-90", right: "rotate-180", down: "-rotate-90", left: "" } as const;
const KEYS: Record<string, number> = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3 };
const LENGTHS = [4, 5, 6];
function Combo({ C, onDone }: Game) {
  const [rounds] = useState(() => LENGTHS.map((n) => Array.from({ length: n }, () => Math.floor(Math.random() * 4))));
  const [list, setList] = useState<number[]>([]);
  const [typed, setTyped] = useState<number[]>([]);
  const [shown, setShown] = useState(true);
  const r = Math.min(list.length, rounds.length - 1);
  const seq = rounds[r];
  useEffect(() => {
    if (!shown) return;
    const t = setTimeout(() => setShown(false), 900 + seq.length * 330);
    return () => clearTimeout(t);
  }, [shown, seq]);
  const push = (d: number) => {
    if (shown || list.length >= rounds.length) return;
    const now = [...typed, d];
    const wrong = d !== seq[typed.length];
    (wrong ? sfx.lose : sfx.click)();
    if (!wrong && now.length < seq.length) return setTyped(now);
    const next = [...list, wrong ? typed.length / seq.length / 1.6 : 1];
    setList(next);
    setTyped([]);
    if (next.length === rounds.length) setTimeout(() => onDone(mean(next)), 400);
    else setShown(true);
  };
  const key = useRef(push);
  useEffect(() => {
    key.current = push;
  });
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (!(e.key in KEYS)) return;
      e.preventDefault();
      key.current(KEYS[e.key]);
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);
  return (
    <div>
      <p role="status" className="display text-center text-lg font-semibold text-ink">
        {shown ? C.DRILL.watch : C.DRILL.repeat}
      </p>
      <div className="mt-3 flex justify-center gap-1.5">
        {seq.map((d, i) => {
          const see = shown || i < typed.length;
          return (
            <span key={i} className={cx("grid h-12 w-12 place-items-center rounded-lg border", see ? "border-line-strong text-ink" : "border-line text-transparent")}>
              <ArrowLeftIcon className={cx("h-6 w-6", TURN[DIRS[d]])} />
              <span className="sr-only">{see ? C.DRILL.dir[DIRS[d]] : ""}</span>
            </span>
          );
        })}
      </div>
      <Marks list={list} of={rounds.length} />
      <div className="mx-auto mt-4 grid max-w-xs grid-cols-3 gap-2">
        {[0, 3, 2, 1].map((d) => (
          <Press key={d} disabled={shown} aria-label={C.DRILL.dir[DIRS[d]]} onPress={() => push(d)} className={cx("panel grid h-16 touch-manipulation place-items-center text-ink disabled:opacity-40", d === 0 ? "col-start-2" : d === 3 ? "col-start-1" : "")}>
            <ArrowLeftIcon className={cx("h-7 w-7", TURN[DIRS[d]])} />
          </Press>
        ))}
      </div>
    </div>
  );
}

const BEATS = 8;
const PACE = [1100, 1000, 1150, 900, 1000, 850, 950, 800];
function Ring({ C, onDone }: Game) {
  const [list, setList] = useState<number[]>([]);
  const ring = useRef<HTMLSpanElement>(null);
  const from = useRef(0);
  const i = list.length;
  const book = (v: number) => {
    if (list.length >= BEATS) return;
    const next = [...list, v];
    setList(next);
    if (next.length === BEATS) setTimeout(() => onDone(mean(next)), 400);
  };
  const late = useRef(book);
  useEffect(() => {
    late.current = book;
  });
  useEffect(() => {
    if (i >= BEATS) return;
    let id = 0;
    from.current = performance.now() + 250;
    const step = () => {
      const x = (performance.now() - from.current) / PACE[i];
      if (ring.current) ring.current.style.transform = `scale(${Math.max(0.2, 3 - 2 * Math.max(0, x)).toFixed(3)})`;
      if (x > 1.3) late.current(0);
      else id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [i]);
  const hit = () => {
    const off = Math.abs(performance.now() - from.current - PACE[i]);
    const got = off <= 55 ? 1 : off <= 110 ? 0.8 : off <= 190 ? 0.4 : 0;
    (got >= 0.8 ? sfx.pick : sfx.click)();
    book(got);
  };
  return (
    <div>
      <div className="grid h-56 place-items-center overflow-hidden rounded-xl bg-white/[0.03]" aria-hidden>
        <span className="relative h-16 w-16 rounded-full bg-white/12">
          <span ref={ring} className="absolute inset-0 rounded-full border-2 border-orange" />
        </span>
      </div>
      <Marks list={list} of={BEATS} />
      <Press big onPress={hit}>
        {C.DRILL.touch}
      </Press>
    </div>
  );
}

const READS = 6;
const READ_MS = 3200;
type Spot = readonly [number, number];
function drawPitch(): { mates: Spot[]; foes: Spot[]; free: number } {
  const free = Math.floor(Math.random() * 3);
  const mates = [16, 50, 84].map((x): Spot => [x + Math.random() * 10 - 5, 18 + Math.random() * 52]);
  // Each marked mate has somebody on him; the third defender covers the ball.
  const foes = mates.flatMap((m, i): Spot[] => (i === free ? [] : [[m[0] + (Math.random() < 0.5 ? -7 : 7), m[1] + 10]]));
  return { mates, foes: [...foes, [50 + Math.random() * 14 - 7, 84]], free };
}
function Read({ C, onDone }: Game) {
  const [rounds] = useState(() => Array.from({ length: READS }, drawPitch));
  const [list, setList] = useState<number[]>([]);
  const from = useRef(0);
  const i = list.length;
  const now = rounds[Math.min(i, READS - 1)];
  const book = (v: number) => {
    if (list.length >= READS) return;
    const next = [...list, v];
    setList(next);
    if (next.length === READS) setTimeout(() => onDone(mean(next)), 400);
  };
  const late = useRef(book);
  useEffect(() => {
    late.current = book;
  });
  useEffect(() => {
    if (i >= READS) return;
    from.current = performance.now();
    const t = setTimeout(() => late.current(0), READ_MS);
    return () => clearTimeout(t);
  }, [i]);
  const pass = (m: number) => {
    const ok = m === now.free;
    (ok ? sfx.pick : sfx.click)();
    book(ok ? clamp(1.3 - since(from.current) / READ_MS) : 0);
  };
  return (
    <div>
      <div className="relative h-72 overflow-hidden rounded-xl border border-line-strong bg-white/[0.03]">
        {now.foes.map(([x, y], k) => (
          <span key={`f${i}-${k}`} aria-hidden className="absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-md bg-blue" style={{ left: `${x}%`, top: `${y}%` }} />
        ))}
        {now.mates.map(([x, y], k) => (
          <Press key={`m${i}-${k}`} aria-label={C.DRILL.mate(k + 1)} onPress={() => pass(k)} className="absolute grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 touch-manipulation place-items-center" style={{ left: `${x}%`, top: `${y}%` }}>
            <span className="h-8 w-8 rounded-md bg-orange" />
          </Press>
        ))}
        <span aria-hidden className="absolute bottom-2 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full border-2 border-ink" />
      </div>
      <Marks list={list} of={READS} />
    </div>
  );
}

const GAMES: Record<DrillId, (p: Game) => React.ReactNode> = { aim: Aim, reflex: Reflex, combo: Combo, ring: Ring, read: Read };

export function Drill({ C, stat, onDone, onSkip }: { C: PlayerCopy; stat: StatKey; onDone: (score: number) => void; onSkip: () => void }) {
  const [on, setOn] = useState(false);
  const id = DRILL_OF[stat];
  const Play = GAMES[id];
  if (on) return <Play C={C} hard={stat === "clutch"} onDone={onDone} />;
  return (
    <div>
      <h2 className="display text-3xl font-bold leading-tight text-ink">{C.DRILL.how[id].n}</h2>
      <p className="mt-2 text-base text-sub">{C.DRILL.how[id].d}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Button variant="primary" size="lg" autoFocus onClick={() => (sfx.start(), setOn(true))} className="max-sm:flex-1">
          {C.DRILL.start}
        </Button>
        <Button variant="ghost" size="lg" onClick={onSkip}>
          {C.DRILL.skip}
        </Button>
      </div>
    </div>
  );
}
