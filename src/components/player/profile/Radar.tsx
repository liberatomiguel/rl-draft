"use client";

/** Player Career: the six attributes as one shape, over the shape he had before. Flat, in his colour. */

import { STATS } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import type { Attrs } from "@/engine/player/types";

/** In real pixels at 320 wide, so the names never go under 13. */
const [CX, CY, R] = [160, 122, 90];
const FLOOR = 30;
const spot = (i: number, v: number, top: number): [number, number] => {
  const a = (Math.PI * 2 * i) / STATS.length - Math.PI / 2;
  const r = R * Math.max(0.06, (v - FLOOR) / (top - FLOOR));
  return [CX + Math.cos(a) * r, CY + Math.sin(a) * r];
};
const shape = (top: number, of: (k: (typeof STATS)[number]) => number) => STATS.map((k, i) => spot(i, of(k), top).map((n) => n.toFixed(1)).join(",")).join(" ");

export function Radar({ C, attrs, from, tone, className }: { C: PlayerCopy; attrs: Attrs; from?: Attrs; tone: string; className?: string }) {
  // The board grows with him: a beginner's shape fills it as a star's does.
  const top = Math.min(99, Math.max(60, Math.ceil((Math.max(...STATS.map((k) => attrs[k])) + 3) / 10) * 10));
  const ring = [1, 2 / 3, 1 / 3].map((f) => FLOOR + (top - FLOOR) * f);
  return (
    <svg viewBox="0 0 320 246" className={className} role="img" aria-label={STATS.map((k) => `${C.ATTR[k]} ${Math.floor(attrs[k])}`).join(", ")}>
      {ring.map((v, i) => (
        <polygon key={v} points={shape(top, () => v)} fill={i ? "none" : "rgb(255 255 255 / 0.03)"} stroke="var(--line-strong)" strokeWidth="1" />
      ))}
      {STATS.map((k, i) => {
        const [x, y] = spot(i, top, top);
        return <path key={k} d={`M${CX} ${CY}L${x} ${y}`} stroke="var(--line)" strokeWidth="1" />;
      })}
      <polygon points={shape(top, (k) => attrs[k])} fill={tone} fillOpacity="0.38" stroke={tone} strokeWidth="2.5" strokeLinejoin="round" />
      {from ? <polygon points={shape(top, (k) => from[k])} fill="none" stroke="var(--ink)" strokeOpacity="0.75" strokeWidth="1.5" strokeDasharray="4 4" strokeLinejoin="round" /> : null}
      {STATS.map((k, i) => {
        const [x, y] = spot(i, top, top);
        const side = Math.abs(x - CX) < 1 ? "middle" : x > CX ? "start" : "end";
        const [tx, ty] = [x + (side === "start" ? 7 : side === "end" ? -7 : 0), y + (side === "middle" ? (y < CY ? -10 : 21) : 5)];
        return (
          <text key={k} x={tx} y={ty} textAnchor={side} fontSize="13" fill="var(--sub)">
            {C.ATTR[k]}
          </text>
        );
      })}
    </svg>
  );
}
