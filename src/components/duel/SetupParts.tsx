"use client";

/**
 * v2.3 friends league (Miguel, 18/12: the duel's and the league's setup in one
 * style, with hierarchy): the pieces both setup screens are built from. The
 * draft's choices are cards to press, each with a small figure of what it
 * means (the slots a draft fills, a card with its overall or without), so the
 * pick reads without a sentence; the rerolls are one big number; the region a
 * select. Light: no dataset.
 */

import type { ReactNode } from "react";
import { REGION_LOCK } from "@/config/balance";
import { useCopy } from "@/content/copy";
import type { DuelMode } from "@/engine/duelRules";
import type { Region } from "@/engine/types";
import { cx } from "@/lib/util";
import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/icons";
import { Panel } from "@/components/ui/Panel";
import { useRegionName } from "./DuelParts";

/** A setup block: its title, an aside on the right (a note, a count), then its content. */
export function SetupCard({ title, aside, children, className }: { title: string; aside?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <Panel strong className={cx("p-4 sm:p-6", className)}>
      <div className="card-head">
        <h2 className="card-title">{title}</h2>
        {aside ? <span className="text-xs text-faint">{aside}</span> : null}
      </div>
      {children}
    </Panel>
  );
}

/** One choice as a card: a figure of what it means, its name, one short line. Pressed: an orange hairline and a check. */
export function ChoiceCard({
  pressed,
  onClick,
  figure,
  title,
  hint,
}: {
  pressed: boolean;
  onClick: () => void;
  figure: ReactNode;
  title: string;
  hint?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      aria-label={hint ? `${title}. ${hint}` : title}
      onClick={onClick}
      className={cx(
        "card-texture relative flex min-h-11 min-w-0 flex-col items-start gap-3 rounded-xl border p-3.5 text-left max-sm:gap-1.5 max-sm:p-2.5 transition-colors sm:p-4",
        pressed ? "border-orange bg-orange/[0.06]" : "border-line bg-surface hover:border-line-strong",
      )}
    >
      <span aria-hidden className={cx("flex h-12 items-end max-sm:h-8", pressed ? "text-ink" : "text-sub")}>
        {figure}
      </span>
      <span className="min-w-0">
        <span className={cx("display block text-[17px] font-semibold leading-tight", pressed ? "text-ink" : "text-sub")}>{title}</span>
        {hint ? <span className="mt-1 block text-xs leading-snug text-faint max-sm:mt-0.5">{hint}</span> : null}
      </span>
      {pressed ? (
        <span className="absolute right-3 top-3 inline-flex h-5 w-5 items-center justify-center rounded-full bg-orange text-white" aria-hidden>
          <CheckIcon className="h-3.5 w-3.5" />
        </span>
      ) : null}
    </button>
  );
}

/** The slots a draft fills: three players, then the coach, the sub and the org (Classic). */
function SlotsFigure({ mode }: { mode: DuelMode }) {
  return (
    <span className="flex max-w-full items-end gap-[3px]">
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-8 w-4 shrink-0 rounded-[3px] border border-current bg-white/[0.04]" />
      ))}
      {mode === "classic"
        ? [0, 1, 2].map((i) => <span key={`s${i}`} className={cx("h-5 w-2.5 shrink-0 rounded-[2px] border border-current opacity-60", i === 0 && "ml-1")} />)
        : null}
    </span>
  );
}

/** A card with its overall on it, or with a question mark. */
function OverallFigure({ shown }: { shown: boolean }) {
  return (
    <span className="relative inline-flex h-12 w-9 items-start max-sm:h-8 max-sm:w-7 justify-start rounded-[5px] border border-current bg-white/[0.04] p-1">
      <span className="display text-[13px] font-bold leading-none tabular-nums">{shown ? "87" : "?"}</span>
    </span>
  );
}

export function ModeChoice({ value, onChange }: { value: DuelMode; onChange: (m: DuelMode) => void }) {
  const { DUEL_MATCH_UI: D, LEAGUE_UI: L } = useCopy();
  return (
    <fieldset>
      <legend className="kicker mb-2 text-faint">{L.teamLegend}</legend>
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <ChoiceCard pressed={value === "classic"} onClick={() => onChange("classic")} figure={<SlotsFigure mode="classic" />} title={D.modeClassicShort} hint={D.modeClassicHint} />
        <ChoiceCard pressed={value === "quick"} onClick={() => onChange("quick")} figure={<SlotsFigure mode="quick" />} title={D.modeQuickShort} hint={D.modeQuickHint} />
      </div>
    </fieldset>
  );
}

export function OverallChoice({ value, onChange, hints }: { value: boolean; onChange: (shown: boolean) => void; hints: [string, string] }) {
  const { DUEL_MATCH_UI: D } = useCopy();
  return (
    <fieldset>
      <legend className="kicker mb-2 text-faint">{D.overallLabel}</legend>
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <ChoiceCard pressed={value} onClick={() => onChange(true)} figure={<OverallFigure shown />} title={D.overallVisible} hint={hints[0]} />
        <ChoiceCard pressed={!value} onClick={() => onChange(false)} figure={<OverallFigure shown={false} />} title={D.overallSecret} hint={hints[1]} />
      </div>
    </fieldset>
  );
}

/** The rerolls: one big number between minus and plus. */
export function RerollStepper({ value, max, onChange, hint }: { value: number; max: number; onChange: (n: number) => void; hint: string }) {
  const { DUEL_MATCH_UI: D } = useCopy();
  return (
    // Phone: one row, the words on the left and the count on the right.
    <div className="max-sm:grid max-sm:grid-cols-[minmax(0,1fr)_auto] max-sm:items-center max-sm:gap-x-3">
      <p className="kicker mb-2 text-faint max-sm:mb-0 max-sm:self-end">{D.rerollsLabel}</p>
      <div className="flex items-center gap-2 max-sm:col-start-2 max-sm:row-span-2 max-sm:row-start-1 max-sm:gap-0">
        <Button size="lg" variant="secondary" aria-label={`${D.rerollsLabel} -1`} disabled={value <= 0} onClick={() => onChange(Math.max(0, value - 1))}>
          -
        </Button>
        <output className="display w-16 text-center text-4xl font-bold max-sm:w-14 max-sm:text-3xl leading-none tabular-nums text-ink" aria-live="polite">
          {value}
        </output>
        <Button size="lg" variant="secondary" aria-label={`${D.rerollsLabel} +1`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}>
          +
        </Button>
      </div>
      <p className="mt-2 text-xs text-faint max-sm:mt-0.5 max-sm:self-start">{hint}</p>
    </div>
  );
}

export function RegionField({ value, onChange }: { value: Region | null; onChange: (r: Region | null) => void }) {
  const { DUEL_MATCH_UI: D } = useCopy();
  const regionName = useRegionName();
  return (
    <label className="block min-w-0 max-sm:flex max-sm:items-center max-sm:gap-4">
      <span className="kicker mb-2 block text-faint max-sm:mb-0">{D.regionLabel}</span>
      <select
        value={value ?? ""}
        onChange={(e) => onChange((e.target.value || null) as Region | null)}
        className="min-h-11 w-full rounded-[7px] border border-line-strong bg-surface px-3 text-[15px] text-ink"
      >
        <option value="">{regionName(null)}</option>
        {REGION_LOCK.regions.map((r) => (
          <option key={r} value={r}>
            {regionName(r)}
          </option>
        ))}
      </select>
    </label>
  );
}
