"use client";

/** Player Career: training by hand. Nine small games, one for each way of working. Each gives a score from 0 to 1. */

import { useEffect, useMemo, useRef, useState } from "react";
import type { DrillId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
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
          <span ref={ring} className="absolute inset-0 rounded-full border-2 border-ink" />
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

// ---- hold to climb ------------------------------------------------------------

const RINGS = 7;
const FLIGHT = 11_000;
/** He flies from the left: hold and the car climbs, let go and it drops. */
function Rings({ C, onDone }: Game) {
  const [ring] = useState(() => {
    let y = 50;
    return Array.from({ length: RINGS }, () => (y = Math.min(82, Math.max(18, y + (Math.random() < 0.5 ? -1 : 1) * (14 + Math.random() * 20)))));
  });
  const [list, setList] = useState<number[]>([]);
  const car = useRef<HTMLSpanElement>(null);
  const track = useRef<HTMLSpanElement>(null);
  const held = useRef(false);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });
  useEffect(() => {
    let id = 0;
    let y = 50;
    let v = 0;
    let last = performance.now();
    const from = last;
    const got: number[] = [];
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      v = Math.max(-62, Math.min(62, v + (held.current ? -150 : 120) * dt));
      y = Math.min(96, Math.max(4, y + v * dt));
      if (y <= 4 || y >= 96) v = 0;
      const x = (now - from) / FLIGHT;
      if (car.current) car.current.style.transform = `translateY(${y.toFixed(1)}%)`;
      if (track.current) track.current.style.transform = `translateX(${(-x * 100).toFixed(2)}%)`;
      // Ring i crosses the car at (i + 1) / (RINGS + 1) of the flight.
      if (got.length < RINGS && x >= (got.length + 1) / (RINGS + 1)) {
        const off = Math.abs(y - ring[got.length]);
        got.push(off <= 9 ? 1 : off <= 15 ? 0.6 : 0);
        (off <= 15 ? sfx.pick : sfx.click)();
        setList([...got]);
        if (got.length === RINGS) {
          setTimeout(() => done.current(mean(got)), 400);
          return;
        }
      }
      id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    const key = (down: boolean) => (e: KeyboardEvent) => {
      if (e.code !== "Space" && e.code !== "ArrowUp") return;
      e.preventDefault();
      held.current = down;
    };
    const [on, off] = [key(true), key(false)];
    window.addEventListener("keydown", on);
    window.addEventListener("keyup", off);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("keydown", on);
      window.removeEventListener("keyup", off);
    };
  }, [ring]);
  return (
    <div>
      <button
        type="button"
        aria-label={C.DRILL.fly}
        onPointerDown={() => void (held.current = true)}
        onPointerUp={() => void (held.current = false)}
        onPointerLeave={() => void (held.current = false)}
        onPointerCancel={() => void (held.current = false)}
        onContextMenu={(e) => e.preventDefault()}
        className="relative block h-64 w-full cursor-pointer touch-none select-none overflow-hidden rounded-xl border border-line-strong bg-white/[0.03]"
      >
        <span ref={track} aria-hidden className="absolute inset-y-0 left-[18%] w-[400%]">
          {ring.map((y, i) => (
            <span
              key={i}
              className={cx("absolute h-[24%] w-5 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-[3px]", list[i] === undefined ? "border-orange" : list[i] ? "border-good" : "border-white/15")}
              style={{ left: `${((i + 1) / (RINGS + 1)) * 100}%`, top: `${y}%` }}
            />
          ))}
        </span>
        <span ref={car} aria-hidden className="absolute inset-0">
          <span className="absolute left-[18%] top-0 h-4 w-8 -translate-x-1/2 -translate-y-1/2 rounded-md bg-ink" />
        </span>
        <span className="absolute inset-x-0 bottom-2 text-center text-[15px] font-semibold text-sub">{C.DRILL.fly}</span>
      </button>
      <Marks list={list} of={RINGS} />
    </div>
  );
}

// ---- reading the pitch -----------------------------------------------------------

const LOOKS = 6;
const LOOK_MS = 3600;

/** One of three places is the right one, and the clock runs. */
function useLooks(onDone: (v: number) => void) {
  const [list, setList] = useState<number[]>([]);
  const from = useRef(0);
  const i = list.length;
  const book = (v: number) => {
    if (list.length >= LOOKS) return;
    const next = [...list, v];
    setList(next);
    if (next.length === LOOKS) setTimeout(() => onDone(mean(next)), 400);
  };
  const late = useRef(book);
  useEffect(() => {
    late.current = book;
  });
  useEffect(() => {
    if (i >= LOOKS) return;
    from.current = performance.now();
    const t = setTimeout(() => late.current(0), LOOK_MS);
    return () => clearTimeout(t);
  }, [i]);
  const pick = (ok: boolean) => {
    (ok ? sfx.pick : sfx.click)();
    book(ok ? clamp(1.3 - since(from.current) / LOOK_MS) : 0);
  };
  return { list, i: Math.min(i, LOOKS - 1), pick };
}

const Field = ({ children }: { children: React.ReactNode }) => (
  <div className="relative h-72 overflow-hidden rounded-xl border border-line-strong bg-white/[0.03]">
    <span aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-white/10" />
    <span aria-hidden className="absolute bottom-0 left-1/2 h-3 w-24 -translate-x-1/2 border-2 border-b-0 border-orange" />
    <span aria-hidden className="absolute left-1/2 top-0 h-3 w-24 -translate-x-1/2 border-2 border-t-0 border-blue" />
    {children}
  </div>
);
const at = ([x, y]: Spot) => ({ left: `${x}%`, top: `${y}%` });
const Car = ({ at: p, them }: { at: Spot; them?: boolean }) => <span aria-hidden className={cx("absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-md", them ? "bg-blue" : "bg-orange")} style={at(p)} />;
const BallAt = ({ at: p }: { at: Spot }) => <span aria-hidden className="absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-raised" style={at(p)} />;
const shake = (v: number, by = 5) => v + (Math.random() * 2 - 1) * by;

/** Two mates have gone; of the three places behind the ball, one is empty. */
function Cover({ C, onDone }: Game) {
  const [rounds] = useState(() =>
    Array.from({ length: LOOKS }, () => {
      const spots: Spot[] = [[shake(22, 4), shake(58, 6)], [shake(50, 4), shake(80, 4)], [shake(78, 4), shake(58, 6)]];
      const free = Math.floor(Math.random() * 3);
      // A mate stands a little off each covered place, never on it.
      const mates = spots.flatMap((p, i): Spot[] => (i === free ? [] : [[p[0] + (Math.random() < 0.5 ? -8 : 8), p[1] - 9]]));
      return { spots, free, mates, ball: [shake(50, 28), shake(24, 8)] as Spot };
    }),
  );
  const { list, i, pick } = useLooks(onDone);
  const r = rounds[i];
  return (
    <div>
      <Field>
        <BallAt at={r.ball} />
        {r.mates.map((m, k) => (
          <Car key={k} at={m} />
        ))}
        {r.spots.map((p, k) => (
          <Press key={`${i}-${k}`} aria-label={C.DRILL.spot(k + 1)} onPress={() => pick(k === r.free)} className="absolute grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 touch-manipulation place-items-center" style={at(p)}>
            <span className="h-9 w-9 rounded-full border-2 border-dashed border-ink/60" />
          </Press>
        ))}
      </Field>
      <Marks list={list} of={LOOKS} />
    </div>
  );
}

/** First, second and third man. One of them is where he should not be. */
function Mistake({ C, onDone }: Game) {
  const [rounds] = useState(() =>
    Array.from({ length: LOOKS }, () => {
      const side = Math.random() < 0.5 ? -1 : 1;
      const ball: Spot = [50 + side * shake(26, 4), shake(26, 4)];
      const cars: Spot[] = [
        [ball[0] - side * 5, ball[1] + 9],
        [50 + side * shake(4, 3), shake(48, 4)],
        [50 - side * shake(12, 3), shake(76, 4)],
      ];
      const wrong = Math.floor(Math.random() * 3);
      // Cut off up the pitch, on the ball with the first man, or nobody behind.
      cars[wrong] = wrong === 0 ? [50 - side * 34, 84] : wrong === 1 ? [ball[0] + side * 4, ball[1] + 17] : [50 - side * 30, 18];
      return { ball, cars, wrong };
    }),
  );
  const { list, i, pick } = useLooks(onDone);
  const r = rounds[i];
  return (
    <div>
      <Field>
        <BallAt at={r.ball} />
        {r.cars.map((p, k) => (
          <Press key={`${i}-${k}`} aria-label={C.DRILL.mate(k + 1)} onPress={() => pick(k === r.wrong)} className="absolute grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 touch-manipulation place-items-center" style={at(p)}>
            <span className="h-8 w-8 rounded-md bg-orange" />
          </Press>
        ))}
      </Field>
      <Marks list={list} of={LOOKS} />
    </div>
  );
}

const GAMES: Record<DrillId, (p: Game) => React.ReactNode> = { aim: Aim, nerve: Aim, reflex: Reflex, combo: Combo, beat: Ring, pass: Read, rings: Rings, cover: Cover, spot: Mistake };

/** A programme played by hand: what it is, then the game. */
export function Drill({ C, id, name, onBack, onDone }: { C: PlayerCopy; id: DrillId; name: string; onBack: () => void; onDone: (score: number) => void }) {
  const [on, setOn] = useState(false);
  const Play = GAMES[id];
  const how = C.DRILL.how[id];
  // On a phone the board starts under the fold: bring it up before the first ball.
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (on && el && el.getBoundingClientRect().bottom > window.innerHeight - 72) el.scrollIntoView({ block: "start" });
  }, [on]);
  return (
    <div ref={box} className="mx-auto max-w-2xl scroll-mt-32 lg:scroll-mt-20">
      <h2 className="section-title">{name}</h2>
      <p className="mt-1.5 text-[15px] text-sub">
        <span className="font-semibold text-ink">{how.n}.</span> {how.d}
      </p>
      {on ? (
        <div className="mt-4">
          <Play C={C} hard={id === "nerve"} onDone={onDone} />
        </div>
      ) : (
        <>
          <p className="mt-1.5 text-[15px] text-sub">{C.DRILL.bonus}.</p>
          <div className="action-dock mt-5 flex flex-wrap gap-2">
            <Button variant="primary" size="lg" autoFocus onClick={() => (sfx.start(), setOn(true))} className="max-sm:flex-1">
              {C.DRILL.start}
            </Button>
            <Button variant="ghost" size="lg" onClick={onBack}>
              {C.CREATE.back}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
