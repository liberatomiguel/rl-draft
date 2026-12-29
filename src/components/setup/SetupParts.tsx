"use client";

/**
 * The setup of a draft, shared by the solo setup and the league's create
 * screen, so the two read as one family. Every option is a tile of one size on
 * one grid of four columns (difficulty, region, team); a board that needs more
 * room takes two or four of them.
 */

import { useMemo, type ReactNode } from "react";
import { DIFFICULTY } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { resolvePlayerCard } from "@/engine/cards";
import type { DuelMode } from "@/engine/duelRules";
import type { Difficulty, Region } from "@/engine/types";
import { cx } from "@/lib/util";
import { GameCard } from "@/components/cards/GameCard";
import { Hint } from "@/components/ui/Hint";
import { GlobeIcon, LegacyEmblem, LockIcon } from "@/components/ui/icons";
import { Toggle } from "@/components/ui/Toggle";
import { REGION_OPTIONS, strongestLineup } from "./regionPool";

const ORDER: Difficulty[] = ["easy", "normal", "hard", "legacy"];

/** One question of the setup: its title, an optional "?" and what is picked, then the options. */
export function SetupSection({ title, tabbed = false, hint, aside, children }: { title: string; /** A phone reads the title on the tab right above. */ tabbed?: boolean; hint?: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section className="min-w-0">
      <div className={cx("mb-2 flex min-h-5 items-center gap-2 sm:mb-2.5", tabbed && !hint && !aside && "max-sm:hidden")}>
        <h2 className="card-title">{title}</h2>
        {hint ? <Hint label={title}>{hint}</Hint> : null}
        {aside ? <span className="ml-auto min-w-0 truncate text-[13px] text-sub">{aside}</span> : null}
      </div>
      {children}
    </section>
  );
}

/** An option of the setup. The picked one takes the lighter ground and its ink ring. */
export function SetupTile({ picked, disabled, onPick, label, className, children }: { picked: boolean; disabled?: boolean; onPick: () => void; label?: string; className?: string; children: ReactNode }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={picked}
      aria-label={label}
      disabled={disabled}
      onClick={onPick}
      className={cx(
        "panel flex min-w-0 flex-col text-left transition-colors",
        picked ? "picked" : !disabled && "sm:hover:!border-line-strong",
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      {children}
    </button>
  );
}

const TILE_NAME = "display text-sm font-bold uppercase leading-tight text-ink sm:text-base";

export function DifficultyPicker({ value, onChange, isLocked }: { value: Difficulty; onChange: (d: Difficulty) => void; isLocked: (d: Difficulty) => boolean }) {
  const { SETUP, DIFFICULTY_LABELS } = useCopy();
  return (
    <SetupSection title={SETUP.difficulty}>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4" role="radiogroup" aria-label={SETUP.difficulty}>
        {ORDER.map((id) => {
          const d = DIFFICULTY[id];
          const locked = isLocked(id);
          return (
            <SetupTile key={id} picked={value === id} disabled={locked} onPick={() => onChange(id)} className="min-h-16 justify-center px-3 py-2.5 sm:min-h-[4.75rem]">
              <span className={cx(TILE_NAME, "flex items-center gap-2")}>
                {id === "legacy" ? <LegacyEmblem className="h-5 w-5 shrink-0" gradientId="legacyGradSetup" /> : null}
                {DIFFICULTY_LABELS[id].label}
              </span>
              <span className="mt-1 flex items-start gap-1.5 text-xs leading-snug text-sub sm:text-[13px]">
                {locked ? <LockIcon className="mt-0.5 size-3 shrink-0" /> : null}
                {locked ? (id === "legacy" ? SETUP.legacyLocked : SETUP.hardLocked) : d.overallLockedHidden ? SETUP.ovrHidden : SETUP.rerolls(d.rerolls)}
              </span>
            </SetupTile>
          );
        })}
      </div>
    </SetupSection>
  );
}

/** The world and the seven regions: eight tiles of one size. On a phone a tile is its code, and the head names the pick. */
export function RegionPicker({ value, onChange }: { value: Region | null; onChange: (r: Region | null) => void }) {
  const { SETUP } = useCopy();
  const tile = "min-h-12 items-center justify-center gap-1 px-1 py-2 text-center sm:min-h-[4.75rem] sm:items-start sm:px-3 sm:py-2.5 sm:text-left";
  return (
    <SetupSection title={SETUP.region} hint={SETUP.regionNote} aside={<span className="sm:hidden">{value ? SETUP.regionNames[value] : SETUP.regionWorldwide}</span>}>
      <div className="grid grid-cols-4 gap-2" role="radiogroup" aria-label={SETUP.region}>
        <SetupTile picked={value === null} onPick={() => onChange(null)} label={SETUP.regionWorldwide} className={tile}>
          <span className={cx(TILE_NAME, "flex items-center gap-1.5")}>
            <GlobeIcon className="size-5 shrink-0 text-sub sm:size-4" />
            <span className="max-sm:hidden">{SETUP.regionWorldwide}</span>
          </span>
          <span className="text-[13px] leading-snug text-sub max-sm:hidden">{SETUP.regionTop}</span>
        </SetupTile>
        {REGION_OPTIONS.map(({ id, available, rosters }) => (
          <SetupTile key={id} picked={value === id} disabled={!available} onPick={() => onChange(id)} label={SETUP.regionNames[id]} className={tile}>
            <span className={TILE_NAME}>{id}</span>
            <span className="w-full truncate text-[13px] leading-snug text-sub max-sm:hidden">{SETUP.regionNames[id] === id ? "\u00a0" : SETUP.regionNames[id]}</span>
            <span className="text-xs leading-snug text-faint max-sm:hidden">{available ? SETUP.rosters(rosters) : SETUP.regionComingSoon}</span>
          </SetupTile>
        ))}
      </div>
    </SetupSection>
  );
}

/** The switch and what it does: three cards of the region's best roster, with or without their numbers. */
export function OverallsBoard({ checked, onChange, locked = false, hint, region }: { checked: boolean; onChange: (shown: boolean) => void; locked?: boolean; hint: string; region: Region | null }) {
  const { SETUP } = useCopy();
  const shown = !locked && checked;
  const cards = useMemo(() => strongestLineup(region)?.playerCardIds.map((id) => resolvePlayerCard(id)) ?? [], [region]);
  return (
    <SetupSection title={SETUP.overalls}>
      <div className="panel grid items-center gap-4 p-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6 sm:p-4">
        <Toggle checked={shown} onChange={onChange} disabled={locked} label={SETUP.showOverall} hint={hint} />
        <div className="grid grid-cols-3 gap-2 max-sm:hidden sm:gap-3" aria-hidden>
          {cards.map((card, i) => (
            <GameCard key={i} card={card} showOverall={shown} size="sm" fluid tilt="off" />
          ))}
        </div>
      </div>
    </SetupSection>
  );
}

/** The slots a draft fills: three players, then the coach, the sub and the org (Classic). */
export function SlotsFigure({ mode, large }: { mode: DuelMode; large?: boolean }) {
  return (
    <span className={cx("flex max-w-full items-end", large ? "gap-2" : "gap-[3px]")} aria-hidden>
      {[0, 1, 2].map((i) => (
        <span key={i} className={cx("shrink-0 border border-current bg-white/[0.04]", large ? "h-16 w-11 rounded-md" : "h-8 w-[22px] rounded-[3px]")} />
      ))}
      {mode === "classic"
        ? [0, 1, 2].map((i) => <span key={`s${i}`} className={cx("shrink-0 border border-current opacity-60", large ? "h-10 w-7 rounded" : "h-5 w-3.5 rounded-[2px]", i === 0 && "ml-1")} />)
        : null}
    </span>
  );
}

/** Classic or Quick, as two tiles of the same grid. */
export function ModePicker({ value, onChange, label }: { value: DuelMode; onChange: (m: DuelMode) => void; label: string }) {
  const { DUEL_MATCH_UI: D } = useCopy();
  const options = [
    { id: "classic" as const, name: D.modeClassicShort, hint: D.modeClassicHint },
    { id: "quick" as const, name: D.modeQuickShort, hint: D.modeQuickHint },
  ];
  return (
    <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <SetupTile key={o.id} picked={value === o.id} onPick={() => onChange(o.id)} className="gap-3 p-3 max-sm:gap-1.5 max-sm:p-2.5">
          <span className={value === o.id ? "text-ink" : "text-sub"}>
            <SlotsFigure mode={o.id} />
          </span>
          <span className="min-w-0">
            <span className={cx(TILE_NAME, "block")}>{o.name}</span>
            <span className="mt-0.5 block text-xs leading-snug text-sub sm:text-[13px]">{o.hint}</span>
          </span>
        </SetupTile>
      ))}
    </div>
  );
}

/** The two columns of a setup: the choices, and beside them the board with the one action. */
export function SetupLayout({ children, side, sideFirst }: { children: ReactNode; side: ReactNode; /** On a phone the side comes before the choices. */ sideFirst?: boolean }) {
  return (
    <div className="grid grid-cols-1 items-start gap-5 max-sm:gap-3 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-6">
      <div className={cx("min-w-0 lg:sticky lg:top-20 lg:order-2", !sideFirst && "max-lg:hidden")}>{side}</div>
      <div className="min-w-0 space-y-5 max-sm:space-y-3 sm:space-y-6">{children}</div>
    </div>
  );
}
