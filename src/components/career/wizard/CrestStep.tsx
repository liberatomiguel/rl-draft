"use client";

/**
 * The founding wizard's crest step (UX-04, R88): every part of the crest on one
 * page (colours, shape, symbol, pattern, layout), each a grid of the crest
 * itself with that part changed. The crest as it stands lives beside it, on the
 * club's field (`SetupFrame`). Colours come from the curated kits and palette;
 * a saved custom colour stays readable.
 */

import type { CareerCopy } from "@/content/careerCopy";
import type { CareerColors } from "@/engine/career/types";
import { cx } from "@/lib/util";
import {
  WIZARD_CREST_IDS,
  WIZARD_PATTERN_IDS,
  WIZARD_SYMBOL_IDS,
  composeCrestId,
  CREST_PALETTE,
  CREST_WIZARD_KITS,
  CREST_WIZARD_PALETTE,
  LAYOUT_IDS,
  UserCrest,
  type CrestId,
  type LayoutId,
  type PatternId,
  type SymbolId,
} from "@/components/career/UserCrest";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { ChoiceTile } from "./SetupFrame";

export interface CrestPick {
  shape: CrestId;
  symbol: SymbolId | null;
  pattern: PatternId | null;
  layout: LayoutId;
  iconColor?: "primary" | "secondary" | "tertiary";
}

const sameHex = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();
/** The palette id of a hex (the colour's name key), or the hex itself for a free pick. */
const idOfHex = (hex: string): string =>
  CREST_WIZARD_PALETTE.find((c) => sameHex(c.hex, hex))?.id ?? CREST_PALETTE.find((c) => sameHex(c.hex, hex))?.id ?? hex;

export function CrestStep({
  C,
  abbrev,
  pick,
  onPick,
  colors,
  onColors,
  onRandomize,
}: {
  C: CareerCopy;
  abbrev: string;
  pick: CrestPick;
  onPick: (next: Partial<CrestPick>) => void;
  colors: CareerColors;
  onColors: (next: CareerColors) => void;
  onRandomize: () => void;
}) {
  const W = C.wizard;
  const nameOf = (id: string) => W.colorNames[id] ?? id;
  // An older saved option remains visible and selected while editing it.
  const shapeChoices: readonly CrestId[] = (WIZARD_CREST_IDS as readonly CrestId[]).includes(pick.shape)
    ? WIZARD_CREST_IDS : [...WIZARD_CREST_IDS, pick.shape];
  const symbolChoices: readonly SymbolId[] = !pick.symbol || (WIZARD_SYMBOL_IDS as readonly SymbolId[]).includes(pick.symbol)
    ? WIZARD_SYMBOL_IDS : [...WIZARD_SYMBOL_IDS, pick.symbol];
  const patternChoices: readonly PatternId[] = !pick.pattern || (WIZARD_PATTERN_IDS as readonly PatternId[]).includes(pick.pattern)
    ? WIZARD_PATTERN_IDS : [...WIZARD_PATTERN_IDS, pick.pattern];

  const showTertiary = Boolean((pick.symbol && pick.iconColor === "tertiary") || (pick.pattern && ["tricolor", "yoke", "club-tri", "ball"].includes(pick.pattern)));

  return (
    <div className="space-y-6">
      <section>
        <div className="mb-3 flex items-center justify-between gap-4">
          <h2 className="section-title">{W.crestColors}</h2>
          <Button variant="secondary" size="sm" onClick={onRandomize}>{W.randomizeCrest}</Button>
        </div>
        <div className="space-y-4">
          <Swatches label={W.kits} kits>
            {CREST_WIZARD_KITS.map((k) => (
              <Swatch
                key={k.id}
                active={sameHex(colors.primary, k.primary) && sameHex(colors.secondary, k.secondary)}
                label={`${nameOf(idOfHex(k.primary))}, ${nameOf(idOfHex(k.secondary))}`}
                background={`linear-gradient(135deg, ${k.primary} 0 55%, ${k.secondary} 55% 100%)`}
                onPick={() => onColors({ primary: k.primary, secondary: k.secondary, tertiary: colors.tertiary ?? "#f5f7fa" })}
              />
            ))}
          </Swatches>
          <ColorRow label={W.primaryColor} value={colors.primary} nameOf={nameOf} onPick={(hex) => onColors({ ...colors, primary: hex })} />
          <ColorRow label={W.secondaryColor} value={colors.secondary} nameOf={nameOf} onPick={(hex) => onColors({ ...colors, secondary: hex })} />
          {showTertiary ? (
            <ColorRow label={W.tertiaryColor} value={colors.tertiary ?? "#f5f7fa"} nameOf={nameOf} onPick={(hex) => onColors({ ...colors, tertiary: hex })} />
          ) : null}
        </div>
      </section>

      <CrestGrid label={W.crestLabel}>
        {shapeChoices.map((id) => (
          <CrestTile key={id} active={pick.shape === id} label={id} onPick={() => onPick({ shape: id })}>
            <UserCrest crestId={composeCrestId({ shape: id, build: 2 })} colors={colors} size="lg" className={ART} />
          </CrestTile>
        ))}
      </CrestGrid>

      <CrestGrid
        label={W.crestSymbol}
        end={
          pick.symbol ? (
            <Tabs
              items={(["primary", "secondary", "tertiary"] as const).map((role) => ({
                value: role,
                label: role === "primary" ? W.primaryColor : role === "tertiary" ? W.tertiaryColor : W.secondaryColor,
              }))}
              value={pick.iconColor ?? "secondary"}
              onChange={(iconColor) => onPick({ iconColor })}
              label={W.iconColor}
            />
          ) : null
        }
      >
        <NoneTile active={pick.symbol === null} onPick={() => onPick({ symbol: null })}>{W.crestNone}</NoneTile>
        {symbolChoices.map((sy) => (
          <CrestTile key={sy} active={pick.symbol === sy} label={sy} onPick={() => onPick({ symbol: sy })}>
            <UserCrest crestId={composeCrestId({ shape: pick.shape, symbol: sy, iconColor: pick.iconColor, build: 2 })} colors={colors} size="lg" className={ART} />
          </CrestTile>
        ))}
      </CrestGrid>

      <CrestGrid label={W.crestPattern}>
        <NoneTile active={pick.pattern === null} onPick={() => onPick({ pattern: null })}>{W.crestNone}</NoneTile>
        {patternChoices.map((pt) => (
          <CrestTile key={pt} active={pick.pattern === pt} label={pt} onPick={() => onPick({ pattern: pt })}>
            <UserCrest crestId={composeCrestId({ shape: pick.shape, pattern: pt, build: 2 })} colors={colors} size="lg" className={ART} />
          </CrestTile>
        ))}
      </CrestGrid>

      <CrestGrid label={W.crestLayout} wide>
        {LAYOUT_IDS.map((ly) => (
          <ChoiceTile key={ly} active={pick.layout === ly} label={W.crestLayouts[ly]} onPick={() => onPick({ layout: ly })} className="flex flex-col items-center gap-2 !p-3 sm:flex-row sm:gap-3">
            <UserCrest crestId={composeCrestId({ ...pick, layout: ly, build: 2 })} colors={colors} abbrev={abbrev || "ORG"} size="lg" className="!size-14 shrink-0" />
            <span className="text-center text-sm font-semibold leading-tight text-ink sm:text-left sm:text-[15px]">{W.crestLayouts[ly]}</span>
          </ChoiceTile>
        ))}
      </CrestGrid>
    </div>
  );
}

/** The crest inside a tile. */
const ART = "!size-10 sm:!size-11";

/** One part of the crest: its name and every option, all in view. */
function CrestGrid({ label, end, wide, children }: { label: string; end?: React.ReactNode; wide?: boolean; children: React.ReactNode }) {
  return (
    <section>
      <div className="mb-2 flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2 className="section-title">{label}</h2>
        {end}
      </div>
      <div className={cx("grid gap-1.5 sm:gap-2", wide ? "grid-cols-3" : "grid-cols-6 sm:grid-cols-10")} role="radiogroup" aria-label={label}>{children}</div>
    </section>
  );
}

function CrestTile({ active, label, onPick, children }: { active: boolean; label: string; onPick: () => void; children: React.ReactNode }) {
  return <ChoiceTile active={active} onPick={onPick} label={label} className="grid aspect-square !min-h-0 place-items-center !p-0.5">{children}</ChoiceTile>;
}

function NoneTile({ active, onPick, children }: { active: boolean; onPick: () => void; children: React.ReactNode }) {
  return <ChoiceTile active={active} onPick={onPick} className="grid aspect-square !min-h-0 place-items-center !p-0.5 text-[13px] font-semibold text-ink">{children}</ChoiceTile>;
}

function Swatches({ label, kits, children }: { label: string; kits?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[15px] font-semibold text-ink">{label}</h3>
      <div className={cx("mt-2 grid gap-1.5 sm:gap-2 sm:grid-cols-[repeat(13,minmax(0,1fr))]", kits ? "grid-cols-5" : "grid-cols-7")} role="radiogroup" aria-label={label}>{children}</div>
    </div>
  );
}

/** One colour (or pair): the picked one takes the ink ring, clear of the swatch. */
function Swatch({ active, label, background, onPick }: { active: boolean; label: string; background: string; onPick: () => void }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      aria-label={label}
      title={label}
      onClick={onPick}
      className={cx("h-10 !min-w-0 rounded-lg sm:h-8 outline-2 outline-offset-2 transition-[outline-color]", active ? "outline outline-ink" : "outline outline-transparent hover:outline-white/40")}
      style={{ background }}
    />
  );
}

/** One colour role, picked from the predefined palette. */
function ColorRow({ label, value, nameOf, onPick }: { label: string; value: string; nameOf: (id: string) => string; onPick: (hex: string) => void }) {
  return (
    <Swatches label={label}>
      {CREST_WIZARD_PALETTE.map((c) => <Swatch key={c.id} active={sameHex(value, c.hex)} label={nameOf(c.id)} background={c.hex} onPick={() => onPick(c.hex)} />)}
    </Swatches>
  );
}
