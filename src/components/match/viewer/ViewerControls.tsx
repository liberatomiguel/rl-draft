"use client";

/**
 * The match viewer's controls, one set for the manager career and the Friends League (R474): the actions on
 * one row (pause, timeout, skips), then every choice under its own name (what to watch, camera, speed, replays).
 *
 * They stay docked to the bottom of the screen while the stage is on it: no ancestor may hide its overflow (use
 * `overflow-clip`). From sm up everything is in view, the `main` choices (highlights or the whole game, the replays) first. A phone
 * always shows the main ones, side by side over the actions; the others open with one button, one per row and 44 px tall.
 *
 * The page owns the state and the words (`rows`); the league adds its votes (`notes`, `pending`).
 */

import { useId, useState, type ReactNode } from "react";
import { cx } from "@/lib/util";
import { Button } from "@/components/ui/Button";
import type { ViewerCamera } from "@/store/settingsStore";

/** The cameras offered, the default first. */
export const CAMERAS: readonly ViewerCamera[] = ["director", "3d", "tactical"];

export interface ChoiceRow {
  label: string;
  options: readonly { id: string; text: string }[];
  /** Null: none of them yet. */
  value: string | null;
  onChange: (id: string) => void;
  disabled?: boolean;
  /** Changed often: first, and always in view on a phone. */
  main?: boolean;
  /** A short note in an option's corner (a vote count, "1/2"). */
  notes?: Partial<Record<string, string>>;
  /** The option this screen asked for and is waiting on. */
  pending?: string | null;
}

/** A typed row: the page keeps its own ids, the controls read strings. */
export function choiceRow<T extends string | number>(
  row: Omit<ChoiceRow, "options" | "value" | "onChange" | "pending"> & {
    options: readonly { id: T; text: string }[];
    value: T | null;
    onChange: (id: T) => void;
    pending?: T | null;
  },
): ChoiceRow {
  return {
    ...row,
    options: row.options.map((o) => ({ id: String(o.id), text: o.text })),
    value: row.value === null ? null : String(row.value),
    pending: row.pending == null ? null : String(row.pending),
    onChange: (id) => {
      const o = row.options.find((x) => String(x.id) === id);
      if (o) row.onChange(o.id);
    },
  };
}

/** One choice: its name, then its options side by side. `stacked`: the name over them at every width. */
export function ViewerChoice({ row, stacked = false, className }: { row: ChoiceRow; stacked?: boolean; className?: string }) {
  return (
    <div className={cx("flex min-w-0", stacked ? "flex-col gap-1.5" : "items-center gap-3 sm:flex-col sm:items-stretch sm:gap-1.5", className)}>
      <span className={cx("text-left text-[13px] font-semibold leading-tight text-sub", !stacked && "w-[4.75rem] shrink-0 sm:w-auto")} aria-hidden>
        {row.label}
      </span>
      <div role="group" aria-label={row.label} className={cx("flex min-w-0 flex-1 gap-0.5 rounded-lg bg-white/[0.06] p-0.5", row.disabled && "opacity-60")}>
        {row.options.map((o) => {
          const on = row.value === o.id;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={on}
              disabled={row.disabled}
              onClick={() => row.onChange(o.id)}
              className={cx(
                "display relative min-h-11 min-w-11 flex-auto rounded-md px-2 text-sm font-semibold leading-tight tabular-nums transition-colors disabled:cursor-not-allowed sm:min-h-10 sm:whitespace-nowrap sm:px-3",
                on ? "bg-picked text-ink shadow-[inset_0_0_0_1.5px_var(--ink)]" : "text-sub enabled:hover:text-ink",
                row.pending === o.id && !on && "shadow-[inset_0_0_0_2px_var(--orange)]",
              )}
            >
              {o.text}
              {row.notes?.[o.id] ? <span className="pointer-events-none absolute right-1 top-1 text-[10px] leading-none text-orange-bright">{row.notes[o.id]}</span> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ViewerControls({
  rows,
  optionsLabel,
  actions,
  skips,
  note,
}: {
  rows: readonly ChoiceRow[];
  /** The phone's button that opens the choices. */
  optionsLabel: string;
  /** What acts on the game now: pause, the timeout, this replay's skip. */
  actions?: ReactNode;
  /** The ways out of the game or the series. */
  skips?: ReactNode;
  note?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const main = rows.filter((r) => r.main);
  const rest = rows.filter((r) => !r.main);
  return (
    <div className={cx("action-dock mt-3 flex flex-col gap-2.5 sm:sticky sm:bottom-0 sm:z-20 sm:mt-2 sm:gap-3 sm:bg-[#141f45] sm:py-3", !skips && "sm:flex-row sm:flex-wrap sm:items-end sm:gap-x-5")}>
      {main.length ? (
        <div className={cx("grid gap-2 sm:hidden", main.length > 1 && "grid-cols-[minmax(0,3fr)_minmax(0,2fr)]")}>
          {main.map((r) => (
            <ViewerChoice key={r.label} row={r} stacked />
          ))}
        </div>
      ) : null}
      {/* Phone: over the main choices and the actions, so the button that opens them never moves. */}
      <div id={id} className={cx("flex-col gap-2 max-sm:-order-1 sm:order-2 sm:flex sm:flex-row sm:flex-wrap sm:gap-x-5 sm:gap-y-3", !skips && "sm:flex-1", open ? "flex" : "hidden")}>
        {[...main, ...rest].map((r, i) => (
          <ViewerChoice key={r.label} row={r} className={cx(r.main && "max-sm:hidden", rows.length > 4 && i === rows.length - 1 ? "sm:flex-none" : "sm:flex-auto")} />
        ))}
      </div>
      <div className={cx("flex flex-wrap items-center gap-2 max-sm:[&>*]:flex-auto sm:order-1", !actions && !skips && "sm:hidden")}>
        {actions}
        <Button variant="secondary" size="sm" className={cx("sm:hidden", !rest.length && "hidden")} aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
          {optionsLabel}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={cx("size-3.5 transition-transform", !open && "rotate-180")} aria-hidden>
            <path d="m6 9 6 6 6-6" />
          </svg>
        </Button>
        {skips ? <span className="flex gap-2 max-sm:w-full max-sm:[&>*]:flex-1 sm:ml-auto">{skips}</span> : null}
      </div>
      {note ? <div className="sm:order-3 sm:w-full">{note}</div> : null}
    </div>
  );
}
