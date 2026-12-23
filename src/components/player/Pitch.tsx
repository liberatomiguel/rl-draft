"use client";

/** Player Career: the pitch from above. It draws the play the feed is telling: where the ball is and who has it. */

import type { LiveGame, MatchEvent } from "@/engine/player/types";
import { cx } from "@/lib/util";

const W = 160;
const H = 84;
const MID = H / 2;

/** A steady number in 0..1 from a few integers: the same play is always drawn the same way. */
function noise(a: number, b: number, c = 0): number {
  let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** The ball of a play: our side attacks to the right. */
function ballOf(e: MatchEvent | undefined, tick: number): [number, number] {
  if (!e) return [W / 2, MID];
  const y = MID + (noise(e.t, tick) - 0.5) * 46;
  const toUs = e.s === 0 ? 1 : -1;
  const at = (x: number) => W / 2 + toUs * x;
  switch (e.k) {
    case "goal":
      return [at(W / 2 - 3), MID + (noise(e.t, 3) - 0.5) * 12];
    case "shot":
      return [at(W / 2 - 12), y];
    case "save":
      return [at(-(W / 2 - 14)), MID + (noise(e.t, 5) - 0.5) * 24];
    case "stop":
      return [at(-(W / 2 - 34)), y];
    case "steal":
      return [at(W / 2 - 22), noise(e.t, 9) > 0.5 ? 12 : H - 12];
    default:
      return [at(noise(e.t, 7) * 26), y];
  }
}

export function Pitch({ g, me, className, fast }: { g: LiveGame; me: string; className?: string; fast?: boolean }) {
  const e = [...g.events].reverse().find((x) => x.k !== "take" && x.k !== "demo") ?? undefined;
  const last = g.events[g.events.length - 1];
  const [bx, by] = ballOf(e, g.tick);
  const actor = e && e.k !== "mid" ? e : null;
  const cars = [0, 1].flatMap((side) =>
    [0, 1, 2].map((i) => {
      const own = side === 0 ? 1 : -1;
      const near = actor && actor.s === side && actor.p === i;
      // First man on the ball, second behind it, third back.
      const depth = near ? 5 : [18, 34, 56][(i + g.tick) % 3];
      const x = near ? bx - own * 5 : bx - own * depth;
      const y = near ? by + (noise(g.tick, i, side) - 0.5) * 6 : MID + (noise(g.tick, i + 3, side) - 0.5) * (H - 18);
      const out = last?.k === "demo" && last.s !== side && last.a === i;
      return { side, i, x: Math.min(W - 7, Math.max(7, x)), y: Math.min(H - 7, Math.max(7, y)), out };
    }),
  );
  const move = { transition: `transform ${fast ? 220 : 620}ms cubic-bezier(.3,.7,.3,1)` };
  const goal = last?.k === "goal" ? last.s : null;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={cx("block w-full", className)} role="img" aria-label={me}>
      <rect x="4" y="3" width={W - 8} height={H - 6} rx="9" fill="#0a0e17" stroke="var(--line-strong)" strokeWidth=".8" />
      <rect x="0.5" y={MID - 9} width="4" height="18" rx="1" fill={goal === 1 ? "var(--blue)" : "none"} stroke="var(--orange)" strokeWidth=".8" opacity=".85" />
      <rect x={W - 4.5} y={MID - 9} width="4" height="18" rx="1" fill={goal === 0 ? "var(--orange)" : "none"} stroke="var(--blue)" strokeWidth=".8" opacity=".85" />
      <line x1={W / 2} y1="3" x2={W / 2} y2={H - 3} stroke="var(--line)" strokeWidth=".8" />
      <circle cx={W / 2} cy={MID} r="11" fill="none" stroke="var(--line)" strokeWidth=".8" />
      {[
        [15, 12],
        [15, H - 12],
        [W - 15, 12],
        [W - 15, H - 12],
      ].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="1.6" fill="var(--line-strong)" />
      ))}
      {cars.map((c) => (
        <g key={`${c.side}${c.i}`} style={{ transform: `translate(${c.x}px, ${c.y}px)`, ...move }} opacity={c.out ? 0.15 : 1}>
          {c.side === 0 && c.i === 0 ? <circle r="4.6" fill="none" stroke="var(--ink)" strokeWidth=".7" /> : null}
          <rect x="-2.9" y="-1.8" width="5.8" height="3.6" rx="1" fill={c.side === 0 ? "var(--orange)" : "var(--blue)"} />
        </g>
      ))}
      <circle r="2.3" fill="var(--paper)" style={{ transform: `translate(${bx}px, ${by}px)`, ...move }} />
    </svg>
  );
}
