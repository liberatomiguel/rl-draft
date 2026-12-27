"use client";

/** Player Career: the pitch from above, for one, two or three a side. It draws the play the feed is telling. */

import type { GameLine, MatchEvent } from "@/engine/player/types";
import { PC_MATCH } from "@/config/playerCareer";
import { cx } from "@/lib/util";

const W = 160;
const H = 84;
const MID = H / 2;
const PITCH = "#0e1833";
const LINE = "#33477f";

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

const DEPTH: Record<number, readonly number[]> = { 1: [10], 2: [16, 44], 3: [18, 34, 56] };

/** `now`: seconds played. `mine`: his side, 0 blue, 1 orange; it always attacks to the right. */
export function Pitch({ line, size, now, mine, label, moveMs = 620, className }: { line: GameLine; size: number; now: number; mine: 0 | 1; label: string; moveMs?: number; className?: string }) {
  const tick = Math.floor(now / PC_MATCH.tickSeconds);
  const seen = line.ev.filter((e) => e.t <= now);
  const last = seen[seen.length - 1];
  const e = [...seen].reverse().find((x) => x.k !== "demo");
  const [bx, by] = ballOf(e, tick);
  const actor = e && e.k !== "mid" ? e : null;
  const slots = DEPTH[size] ?? DEPTH[3];
  const cars = [0, 1].flatMap((side) =>
    slots.map((_, i) => {
      const own = side === 0 ? 1 : -1;
      const near = actor && actor.s === side && actor.p === i;
      const depth = near ? 6 : slots[(i + tick) % slots.length];
      const x = near ? bx - own * 6 : bx - own * depth;
      const y = near ? by + (noise(tick, i, side) - 0.5) * 6 : MID + (noise(tick, i + 3, side) - 0.5) * (H - 18);
      const cx0 = Math.min(W - 8, Math.max(8, x));
      const cy0 = Math.min(H - 8, Math.max(8, y));
      const out = last?.k === "demo" && last.s !== side && last.a === i;
      return { side, i, x: cx0, y: cy0, turn: (Math.atan2(by - cy0, bx - cx0) * 180) / Math.PI, out };
    }),
  );
  const paint = (side: number) => ((side === 0) === (mine === 1) ? "var(--orange)" : "var(--blue)");
  const move = { transition: `transform ${moveMs}ms cubic-bezier(.3,.7,.3,1)` };
  const goal = last?.k === "goal" ? last.s : null;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={cx("block w-full", className)} role="img" aria-label={label}>
      <path d={`M14 3H${W - 14}L${W - 4} 13V${H - 13}L${W - 14} ${H - 3}H14L4 ${H - 13}V13Z`} fill={PITCH} stroke={LINE} strokeWidth=".9" />
      <rect x="4" y={MID - 20} width="18" height="40" fill="none" stroke={LINE} strokeWidth=".6" />
      <rect x={W - 22} y={MID - 20} width="18" height="40" fill="none" stroke={LINE} strokeWidth=".6" />
      <rect x="0.5" y={MID - 10} width="4" height="20" fill={goal === 1 ? paint(1) : "none"} stroke={paint(0)} strokeWidth=".9" />
      <rect x={W - 4.5} y={MID - 10} width="4" height="20" fill={goal === 0 ? paint(0) : "none"} stroke={paint(1)} strokeWidth=".9" />
      <path d={`M${W / 2} 3V${H - 3}`} stroke={LINE} strokeWidth=".6" />
      <circle cx={W / 2} cy={MID} r="12" fill="none" stroke={LINE} strokeWidth=".6" />
      {[
        [16, 13],
        [16, H - 13],
        [W - 16, 13],
        [W - 16, H - 13],
        [W / 2, 8],
        [W / 2, H - 8],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.7" fill="#c98b2b" />
      ))}
      {cars.map((c) => (
        <g key={`${c.side}${c.i}`} style={{ transform: `translate(${c.x}px, ${c.y}px)`, ...move }} opacity={c.out ? 0.15 : 1}>
          {c.side === 0 && c.i === 0 ? <circle r="5.4" fill="none" stroke="var(--ink)" strokeWidth=".8" /> : null}
          <g style={{ transform: `rotate(${c.turn}deg)`, ...move }}>
            <rect x="-3.6" y="-2.2" width="7.2" height="4.4" rx="1.1" fill={paint(c.side)} />
            <rect x="0" y="-1.5" width="1.9" height="3" rx=".5" fill="#0b1020" opacity=".75" />
          </g>
        </g>
      ))}
      <circle r="2.6" fill="var(--paper)" stroke="#0b1020" strokeWidth=".5" style={{ transform: `translate(${bx}px, ${by}px)`, ...move }} />
    </svg>
  );
}
