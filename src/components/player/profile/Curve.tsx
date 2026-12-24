"use client";

/** Player Career: his overall from day one, in the ink of the field it is on, with the teams he played it for under it. */

import { PC_TIME } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { seasonLabel } from "@/engine/player/calendar";
import { staysOf } from "@/engine/player/profileView";
import type { PlayerSave } from "@/engine/player/types";
import { cx } from "@/lib/util";
import { TeamMark, num } from "../shared";

const short = (season: number) => seasonLabel(season).replace("RLCS ", "");

export function Curve({ C, s, className }: { C: PlayerCopy; s: PlayerSave; className?: string }) {
  const pts = s.curve;
  if (pts.length < 3) return null;
  const [x0, x1] = [pts[0][0], pts[pts.length - 1][0]];
  const ys = pts.map((p) => p[1]);
  const [lo, hi] = [Math.min(...ys), Math.max(...ys)];
  const pad = Math.max(1, (hi - lo) * 0.16);
  const X = (x: number) => Math.min(100, Math.max(0, ((x - x0) / Math.max(1, x1 - x0)) * 100));
  const Y = (y: number) => (1 - (y - lo + pad) / (hi - lo + pad * 2)) * 100;
  const line = pts.map(([x, y]) => `${X(x).toFixed(2)},${Y(y).toFixed(2)}`).join(" ");
  const seasons = Array.from({ length: Math.floor(x1 / PC_TIME.weeks) + 1 }, (_, i) => i);
  const every = Math.ceil(seasons.length / 8);
  const stays = staysOf(s).filter((t) => X(t.to) > X(t.from));
  return (
    <figure className={cx("min-w-0", className)}>
      <div className="relative h-28 sm:h-32">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" role="img" aria-label={`${C.SELF.ovrLine}: ${num(C, ys[0], 1)}, ${num(C, ys[ys.length - 1], 1)}`}>
          {seasons.slice(1).map((i) => (
            <path key={i} d={`M${X(i * PC_TIME.weeks)} 0V100`} stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
          <polygon points={`0,100 ${line} 100,100`} fill="currentColor" fillOpacity="0.14" />
          <polyline points={line} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <span aria-hidden className="absolute right-0 size-3 -translate-y-1/2 translate-x-1/3 rounded-full bg-current" style={{ top: `${Y(ys[ys.length - 1])}%` }} />
        <span aria-hidden className="absolute left-1 text-[13px] font-bold tabular-nums leading-none" style={{ top: `calc(${Y(ys[0])}% - 1.35rem)` }}>
          {Math.floor(ys[0])}
        </span>
        {seasons.map((i) =>
          i % every === 0 && X(i * PC_TIME.weeks) < 90 ? (
            <span key={i} aria-hidden className="absolute bottom-1 whitespace-nowrap pl-1.5 text-[13px] tabular-nums leading-none opacity-80" style={{ left: `${X(i * PC_TIME.weeks)}%` }}>
              {short(i)}
            </span>
          ) : null,
        )}
      </div>
      <ol className={cx("relative mt-2 h-8", !stays.some((t) => t.team) && "hidden")} aria-label={C.CHAIR.clubs}>
        {stays.map((t) => {
          const [a, b] = [X(t.from), X(t.to)];
          return (
            <li key={t.from} title={t.team || C.UI.noTeam} className="absolute inset-y-0 flex min-w-0 items-center gap-2 overflow-hidden pr-1" style={{ left: `${a}%`, width: `${b - a}%` }}>
              {t.team ? (
                <span className="grid size-8 shrink-0 place-items-center rounded-md bg-[#0b1020]">
                  <TeamMark id={t.org} name={t.team} size="sm" className="!size-5" />
                </span>
              ) : (
                <span className="h-px w-full bg-current opacity-30" />
              )}
              <span className={cx("min-w-0 truncate text-[13px] font-semibold", b - a < 14 && "hidden", b - a < 30 && "max-sm:hidden")}>{t.team}</span>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
