"use client";

/** Player Career: the skill tree in small, so it is seen from where he trains: every mechanic as a dot on its branch, lit as he learns it. */

import { MECHS, PC_MECH } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { mechNow } from "@/engine/player/profileView";
import { mechLevel, mechOpen } from "@/engine/player/programs";
import type { PlayerSave } from "@/engine/player/types";
import { ChevronRightIcon, TreeIcon } from "@/components/ui/icons";
import { cx } from "@/lib/util";
import { go } from "../shared";
import { TREE } from "./tree";

const STEP = 22;
const GAP = 14;
const R = 6;

// The families side by side, each as wide as its longest branch.
const DOTS = (() => {
  let x = 0;
  const all = TREE.flatMap(({ places }) => {
    const from = x;
    x += (Math.max(...places.map((p) => p.col)) + 1) * STEP + GAP;
    return places.map((p) => ({ id: p.m.id, after: p.m.after, x: from + p.col * STEP + STEP / 2, y: p.row * STEP + STEP / 2 }));
  });
  return { all, w: x - GAP, h: (Math.max(...TREE.flatMap(({ places }) => places.map((p) => p.row))) + 1) * STEP };
})();

export function TreeMap({ s, className }: { s: PlayerSave; className?: string }) {
  const now = mechNow(s);
  return (
    <svg viewBox={`0 0 ${DOTS.w} ${DOTS.h}`} className={className} aria-hidden>
      {DOTS.all.map((d) => {
        const p = DOTS.all.find((o) => o.id === d.after);
        return p ? <path key={d.id} d={`M${p.x} ${p.y}V${d.y}H${d.x}`} fill="none" strokeWidth="1.5" className={mechLevel(s, p.id) >= PC_MECH.after ? "stroke-white/50" : "stroke-white/20"} /> : null;
      })}
      {DOTS.all.map((d) => {
        const lv = mechLevel(s, d.id);
        const tone = lv >= PC_MECH.levels ? "fill-amber-300" : lv ? "fill-blue-bright" : mechOpen(s, d.id) ? "fill-surface stroke-blue-bright" : "fill-surface stroke-white/25";
        return (
          <g key={d.id}>
            {d.id === now ? <circle cx={d.x} cy={d.y} r={R + 3} fill="none" strokeWidth="1.5" className="stroke-ink" /> : null}
            <circle cx={d.x} cy={d.y} r={R} strokeWidth="1.5" className={tone} />
          </g>
        );
      })}
    </svg>
  );
}

export function TreeStrip({ C, s, className }: { C: PlayerCopy; s: PlayerSave; className?: string }) {
  const S = C.SELF;
  const now = mechNow(s);
  const learned = MECHS.filter((m) => mechLevel(s, m.id) > 0).length;
  return (
    <button type="button" onClick={() => go("player", "mechanics")} className={cx("panel group flex w-full items-center gap-x-4 gap-y-2.5 p-4 text-left transition-colors hover:border-line-strong max-sm:flex-wrap max-sm:p-3", className)}>
      <TreeIcon className="size-8 shrink-0 text-blue-bright max-sm:size-7" />
      <span className="min-w-0 flex-1">
        <span className="display block text-xl font-bold leading-tight text-ink max-sm:text-lg">{S.ways.mechanics}</span>
        <span className="mt-0.5 block truncate text-[15px] leading-snug text-sub max-sm:text-[13px]">{now ? C.DAY.learning(C.MECH[now].n) : S.ways.mechanicsD}</span>
      </span>
      <TreeMap s={s} className="h-auto w-[19rem] shrink-0 max-sm:order-last max-sm:w-full" />
      <span className="shrink-0 text-[15px] font-semibold tabular-nums text-ink">{`${learned}/${MECHS.length}`}</span>
      <ChevronRightIcon className="size-5 shrink-0 text-faint transition-colors group-hover:text-ink" />
    </button>
  );
}
