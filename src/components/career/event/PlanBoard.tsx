"use client";

/**
 * v2.3.0 the plan board: the pieces of the series plan, drawn rather than told
 * (Miguel: "mostrar o que é cada opção de forma visual e o que muda").
 *
 *  - EdgeMeter: what a call is worth per game, in rating points (the engine's
 *    styleValue / markValue), as a bar out of the middle and one word.
 *  - RiskRange: how much each risk call changes the game's scoring variance.
 *  - CallRow: one call of the match as a short row of options, the coach's
 *    pick beside its name and what the picked one changes under it.
 *
 * Every number comes from the engine; this file only draws it.
 */

import type { ReactNode } from "react";
import { CAREER_MATCHDAY } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import type { KickoffPlan } from "@/engine/types";
import { cx } from "@/lib/util";
import { Hint } from "@/components/ui/Hint";

type Board = CareerCopy["seriesDesk"]["board"];
const CENTER_TICK = "absolute -inset-y-0.5 left-1/2 z-10 w-0.5 -translate-x-1/2 rounded-full bg-ink/85";

export type EdgeWord = "big" | "small" | "even" | "cost" | "bigCost";

/** A call's worth per game (rating points) in one word. */
export function edgeWordOf(value: number): EdgeWord {
  const { evenBelow, bigFrom } = CAREER_MATCHDAY.planBoard;
  if (Math.abs(value) < evenBelow) return "even";
  if (value > 0) return value >= bigFrom ? "big" : "small";
  return value <= -bigFrom ? "bigCost" : "cost";
}

/** The risk calls in the order they are shown. */
export const KICKOFFS: readonly KickoffPlan[] = ["safe", "standard", "aggressive"];

/** What a call is worth per game: a bar out of the middle (green right, red left) and its word. `centered`: the word alone, over the bar. */
export function EdgeMeter({ value, B, centered }: { value: number; B: Board; centered?: boolean }) {
  const word = edgeWordOf(value);
  const share = Math.min(1, Math.abs(value) / CAREER_MATCHDAY.planBoard.meterSpan) * 50;
  const tone = word === "even" ? "text-sub" : value > 0 ? "text-good" : "text-bad";
  return (
    <span className="block" role="img" aria-label={`${B.edge}: ${B.edgeWords[word]}`}>
      <span className={cx("flex items-baseline gap-2 text-[13px] leading-tight", centered ? "text-center max-sm:text-left max-sm:text-xs sm:justify-center" : "justify-between")}>
        {centered ? null : <span className="text-sub">{B.edge}</span>}
        <span className={cx("font-semibold", tone)}>{B.edgeWords[word]}</span>
      </span>
      <span className="relative mt-1.5 block h-2 rounded-full bg-white/10 max-sm:hidden" aria-hidden>
        {word === "even" ? null : (
          <span
            className={cx("absolute inset-y-0", value > 0 ? "left-1/2 rounded-r-full bg-good" : "right-1/2 rounded-l-full bg-bad")}
            style={{ width: `${share}%` }}
          />
        )}
        <span className={CENTER_TICK} />
      </span>
    </span>
  );
}

/** Symmetric game-to-game spread, with reference marks for the Normal setting. */
export function RiskRange({ scale, active, label }: { scale: number; active: boolean; label: string }) {
  const maxScale = CAREER_MATCHDAY.kickoffScaleRange[1];
  const start = (100 - (scale / maxScale) * 100) / 2;
  const standardEdge = (100 - 100 / maxScale) / 2;
  const delta = Math.round((scale - 1) * 100);
  const value = delta > 0 ? `+${delta}%` : `${delta}%`;
  return (
    <span className="block min-w-0" role="img" aria-label={`${label} ${value}`}>
      <span className="flex items-baseline justify-between gap-2 text-[13px]" aria-hidden>
        <span className="text-sub">{label}</span>
        <span className={cx("shrink-0 font-semibold leading-tight tabular-nums", active ? "text-ink" : "text-sub")}>{value}</span>
      </span>
      <span className="relative mt-1.5 block h-2 rounded-[3px] bg-white/10 max-sm:hidden" aria-hidden>
        <span className="absolute inset-y-0 border-x border-dashed border-ink/45" style={{ left: `${standardEdge}%`, right: `${standardEdge}%` }} />
        <span className={cx("absolute inset-y-0 rounded-[2px]", active ? "bg-ink/70" : "bg-ink/20")} style={{ left: `${start}%`, right: `${start}%` }} />
        <span className={CENTER_TICK} />
      </span>
    </span>
  );
}

/** One call of the match. */
export function CallRow<T extends string>({
  label,
  help,
  note,
  options,
  value,
  onPick,
  children,
}: {
  label: string;
  help?: ReactNode;
  /** Whose pick it is and what it was ("Coach: Normal"). */
  note?: string;
  options: readonly { id: T; title: string }[];
  value: T;
  onPick: (id: T) => void;
  /** What the picked one changes. */
  children?: ReactNode;
}) {
  return (
    <section className="flex min-w-0 flex-col">
      <h3 className="mb-2.5 flex flex-wrap items-center gap-x-2 text-[15px] max-sm:mb-1 font-semibold text-ink">
        {label}
        {help ? <Hint label={label}>{help}</Hint> : null}
        {note ? <span className="ml-auto text-[13px] font-normal text-sub">{note}</span> : null}
      </h3>
      <div role="radiogroup" aria-label={label} className="grid flex-none gap-1.5" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={o.id === value}
            onClick={() => onPick(o.id)}
            className={cx(
              "min-h-11 min-w-0 rounded-lg border px-1.5 py-1.5 text-center text-sm font-semibold leading-tight text-ink transition-colors [overflow-wrap:anywhere]",
              o.id === value ? "border-blue-bright bg-picked" : "border-line bg-white/[0.03] hover:border-line-strong hover:bg-white/[0.07]",
            )}
          >
            {o.title}
          </button>
        ))}
      </div>
      {children ? <div className="mt-3 max-sm:mt-1.5">{children}</div> : null}
    </section>
  );
}
