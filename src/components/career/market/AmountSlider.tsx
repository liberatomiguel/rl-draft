"use client";

/** One amount on a slider: its label, the amount, and the range it moves in. */

import { useId } from "react";

export function AmountSlider({
  label,
  display,
  side,
  min,
  max,
  step,
  value,
  onChange,
  disabled,
}: {
  label: string;
  display: string;
  /** What the amount is measured against (a share of the asking fee). */
  side?: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  disabled?: boolean;
}) {
  const id = useId();
  const pct = max > min ? Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100)) : 0;
  return (
    <div>
      <label htmlFor={id} className="text-sm text-sub">
        {label}
      </label>
      <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1.5">
        <span className="display text-4xl font-bold leading-none tabular-nums text-ink">{display}</span>
        {side ? <span className="whitespace-nowrap text-sm tabular-nums text-sub">{side}</span> : null}
      </div>
      <div className="relative mt-2 h-11">
        <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-ink" style={{ width: `${pct}%` }} />
        </div>
        <input
          id={id}
          type="range"
          min={min}
          max={Math.max(min, max)}
          step={step}
          value={value}
          disabled={disabled || max <= min}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent disabled:cursor-default [&::-webkit-slider-thumb]:size-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-ink [&::-moz-range-thumb]:size-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-ink"
        />
      </div>
    </div>
  );
}
