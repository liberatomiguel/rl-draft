"use client";

/**
 * v2.2.4 (Miguel, 11/12): the broadcast HUD over the match viewer's picture, cut like the RLCS one, in the
 * look of the event's season (MATCH_VIEWER.hudThemes, picked by viewerThemeOf).
 *
 *  - Top centre, the scoreboard, kept small (Miguel, 11/12: it covered the game). The wide cut (most seasons):
 *    each side's crest beside its score, and the clock between them (the names, the event and the round sit above
 *    the stage); under the clock the series as one short row of segments. The compact cut (2026 Paris and Worlds): crests with the tag
 *    under them, the scores and the clock, the same row of segments under them. Upright type everywhere
 *    (Miguel, 11/12: no italics).
 *  - At the sides, the three players of each side (blue on the left, as the camera has the blue goal on the
 *    left; fewer in the smaller modes): the name, the boost as a figure and a bar, and for a few seconds the icon of what the player just
 *    did (a goal, a shot, a save, an assist, a demolition) on a chip of the side's colour. On a phone the
 *    players leave the picture: BroadcastPlayersStrip shows them under the stage instead.
 *
 * Everything here is read from the viewer at the moment on screen; nothing is decided here. A broadcast
 * graphic over the stage, it is the one place the career's chrome uses solid side colours and square
 * corners (DESIGN-DECISIONS #366).
 */

import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/lib/util";
import type { ViewerCar } from "@/components/match/viewer/viewerApi";
import type { ViewerTheme } from "@/engine/career/viewerScript";
import { tagOf } from "@/engine/career/viewerScript";
import { BallIcon, BurstIcon, HandshakeIcon, ShieldIcon, TargetIcon } from "@/components/ui/icons";

export type HudActionKind = "goal" | "shot" | "save" | "epicSave" | "assist" | "demo";

export interface HudAction {
  id: number;
  /** The viewer's car, 0..5 (blue's three, then orange's). */
  car: number;
  kind: HudActionKind;
}

export interface HudSide {
  name: string;
  crest: ReactNode;
  players: string[];
}

export interface HudWords {
  label: string;
  boost: string;
  demolished: string;
  actions: Record<HudActionKind, string>;
}

const ICON: Record<HudActionKind, (p: { className?: string }) => ReactNode> = {
  goal: BallIcon,
  shot: TargetIcon,
  save: ShieldIcon,
  epicSave: ShieldIcon,
  assist: HandshakeIcon,
  demo: BurstIcon,
};

/** The HUD's panels: near black, a touch of blue, see-through enough to keep the arena behind. */
const PANEL = "bg-[#0a0e17]/85";
const GOLD = "#e3b84c";

/** Text that reads on a side's colour: dark ink on a light colour, white on a dark one. */
function inkOn(hex: string): string {
  const v = parseInt(hex.slice(1, 7), 16);
  const lum = 0.2126 * ((v >> 16) & 255) + 0.7152 * ((v >> 8) & 255) + 0.0722 * (v & 255);
  return lum > 175 ? "#07120f" : "#ffffff";
}

/** The side colours as CSS variables, shared by the stage HUD and the phone's strip. */
function sideVars(theme: ViewerTheme): CSSProperties {
  return {
    "--hud-b": theme.teams[0],
    "--hud-o": theme.teams[1],
    "--hud-b-ink": inkOn(theme.teams[0]),
    "--hud-o-ink": inkOn(theme.teams[1]),
  } as CSSProperties;
}

interface BoardProps {
  blue: HudSide;
  orange: HudSide;
  /** [blue side, orange side]. */
  score: [number, number];
  clock: string;
  overtime: boolean;
  over: boolean;
  /** The series before this game: each side's wins and the games one side needs. Null: a single game. */
  series: { blue: number; orange: number; target: number } | null;
  theme: ViewerTheme;
  words: HudWords;
}

export function BroadcastHud({
  cars,
  actions,
  me,
  ...board
}: BoardProps & {
  cars: ViewerCar[];
  actions: HudAction[];
  /** The car the player drives (the player career): his row is marked. */
  me?: number;
}) {
  const { theme, blue, orange, words } = board;
  return (
    <div
      className={"pointer-events-none absolute inset-0 z-[5] select-none"}
      style={sideVars(theme)}
      role="group"
      aria-label={words.label}
    >
      {theme.compact ? <CompactBoard {...board} /> : <WideBoard {...board} />}
      {/* The players, from sm only: on a phone they would sit on the pitch (the strip under the stage has them). */}
      <Players side="b" names={blue.players} cars={cars.slice(0, 3)} carBase={0} actions={actions} words={words} />
      <Players side="o" names={orange.players} cars={cars.slice(3, 6)} carBase={3} actions={actions} words={words} me={me} />
    </div>
  );
}

/** Phone: the six players under the stage, two columns (blue left, orange right), in the HUD's look. */
export function BroadcastPlayersStrip({
  blue,
  orange,
  cars,
  actions,
  theme,
  words,
  me,
}: {
  blue: HudSide;
  orange: HudSide;
  cars: ViewerCar[];
  actions: HudAction[];
  theme: ViewerTheme;
  words: HudWords;
  me?: number;
}) {
  return (
    <div className={"grid grid-cols-2 gap-1.5 sm:hidden"} style={sideVars(theme)}>
      <Players strip side="b" names={blue.players} cars={cars.slice(0, 3)} carBase={0} actions={actions} words={words} />
      <Players strip side="o" names={orange.players} cars={cars.slice(3, 6)} carBase={3} actions={actions} words={words} me={me} />
    </div>
  );
}

// ---------------------------------------------------------------------------
// The wide scoreboard
// ---------------------------------------------------------------------------

function WideBoard({ blue, orange, score, clock, overtime, over, series, theme }: BoardProps) {
  return (
    <div className="absolute left-1/2 top-1.5 flex -translate-x-1/2 flex-col items-center sm:top-[0.8cqw]">
      {/* Each crest beside its side's score, the clock between them (the names are above the stage). */}
      <div className="flex h-7 items-stretch sm:h-[2.9cqw]">
        <Crest>{blue.crest}</Crest>
        <ScoreBox value={score[0]} side="b" dim={over && score[0] < score[1]} />
        <Clock clock={clock} theme={theme} overtime={overtime && !over} />
        <ScoreBox value={score[1]} side="o" dim={over && score[1] < score[0]} />
        <Crest>{orange.crest}</Crest>
      </div>
      {/* The series, under the scores and the clock. */}
      {series ? <SeriesStrip series={series} className="w-[calc(2*1.75rem+3.75rem)] px-1.5 sm:w-[calc(2*2.7cqw+5.8cqw)] sm:px-[0.5cqw]" /> : null}
    </div>
  );
}

function Crest({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        "flex w-8 shrink-0 items-center justify-center overflow-hidden bg-[#0a0e17] sm:w-[2.9cqw] [&>*]:max-h-[80%] [&>*]:max-w-[80%] max-sm:[&>*]:scale-75",
        className,
      )}
    >
      {children}
    </div>
  );
}

function ScoreBox({ value, side, dim, className }: { value: number; side: "b" | "o"; dim: boolean; className?: string }) {
  return (
    <div
      className={cx(
        "display flex w-7 shrink-0 items-center justify-center text-[18px] font-bold tabular-nums leading-none sm:w-[2.7cqw] sm:text-[2.2cqw]",
        dim && "opacity-60",
        className,
      )}
      style={{ background: `var(--hud-${side})`, color: `var(--hud-${side}-ink)` }}
    >
      {/* Re-keyed per value so a goal lands on it. */}
      <span key={value} className="rise-in">
        {value}
      </span>
    </div>
  );
}

function Clock({ clock, theme, overtime, className }: { clock: string; theme: ViewerTheme; overtime: boolean; className?: string }) {
  const dark = theme.clock === "dark";
  return (
    <div
      className={cx(
        "display flex w-[3.5rem] shrink-0 items-center justify-center text-[17px] font-bold tabular-nums leading-none sm:w-[5.8cqw] sm:text-[2cqw]",
        overtime && theme.compact
          ? "bg-[#c8141e] text-white"
          : dark
            ? cx("bg-[#0b1020]", overtime ? "text-[#ff6b5e]" : "text-white")
            : cx("bg-paper", overtime ? "text-[#c2410c]" : "text-paper-ink"),
        className,
      )}
      role="timer"
    >
      {clock}
    </div>
  );
}

/** The whole series in one row: blue's wins from the left, orange's from the right, this game outlined in gold. */
function SeriesStrip({ series, className }: { series: NonNullable<BoardProps["series"]>; className?: string }) {
  const games = Math.max(1, series.target * 2 - 1);
  const current = series.blue + series.orange;
  return (
    <div className={cx("flex items-center gap-[3px] py-[3px] sm:gap-[0.3cqw] sm:py-[0.32cqw]", PANEL, className)} aria-hidden>
      {Array.from({ length: games }, (_, i) => {
        const b = i < series.blue;
        const o = i >= games - series.orange;
        const now = !b && !o && i === current;
        return (
          <span
            key={i}
            className={cx("h-[3px] flex-1 sm:h-[0.36cqw]", !b && !o && "bg-white/20")}
            style={b ? { background: "var(--hud-b)" } : o ? { background: "var(--hud-o)" } : now ? { outline: `1px solid ${GOLD}` } : undefined}
          />
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// The compact scoreboard (2026 Paris, 2026 Worlds)
// ---------------------------------------------------------------------------

function CompactBoard({ blue, orange, score, clock, overtime, over, series, theme }: BoardProps) {
  return (
    <div className="absolute left-1/2 top-1.5 w-[min(80%,16rem)] -translate-x-1/2 sm:top-[0.8cqw] sm:w-[21cqw]">
      <div className={cx("grid grid-cols-[auto_1fr_auto]", PANEL)}>
        <CompactCrest crest={blue.crest} name={blue.name} />
        <div className="flex h-8 items-stretch sm:h-[3cqw]">
          <ScoreBox value={score[0]} side="b" dim={over && score[0] < score[1]} className="flex-1 sm:w-auto" />
          <Clock clock={clock} theme={theme} overtime={overtime && !over} className="w-[3.75rem] sm:w-[6.2cqw]" />
          <ScoreBox value={score[1]} side="o" dim={over && score[1] < score[0]} className="flex-1 sm:w-auto" />
        </div>
        <CompactCrest crest={orange.crest} name={orange.name} />
        {series ? <SeriesStrip series={series} className="col-start-2 bg-transparent" /> : null}
      </div>
    </div>
  );
}

/** A compact board's end: the crest, the tag under it (the tag's row is the segments'). */
function CompactCrest({ crest, name }: { crest: ReactNode; name: string }) {
  return (
    <div className="row-span-2 flex w-9 flex-col items-center justify-start sm:w-[3.6cqw]">
      <Crest className="h-8 w-full bg-transparent sm:h-[3cqw] sm:w-full">{crest}</Crest>
      <span
        className="display text-[9px] font-semibold leading-[13px] text-ink sm:text-[max(9px,0.85cqw)] sm:leading-[1.3cqw]"
        title={name}
      >
        {tagOf(name)}
      </span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// The players
// ---------------------------------------------------------------------------

function Players({
  side,
  names,
  cars,
  carBase,
  actions,
  words,
  me,
  strip = false,
}: {
  side: "b" | "o";
  names: string[];
  cars: ViewerCar[];
  carBase: number;
  actions: HudAction[];
  words: HudWords;
  me?: number;
  /** Under the stage on a phone, rather than over the picture. */
  strip?: boolean;
}) {
  const left = side === "b";
  return (
    <ul
      className={cx(
        "flex flex-col",
        strip
          ? "gap-[2px]"
          : cx("absolute top-[1.12cqw] hidden w-[15.62cqw] gap-[0.38cqw] sm:flex", left ? "left-[1cqw]" : "right-[1cqw]"),
      )}
    >
      {names.slice(0, 3).map((name, i) => {
        const car = cars[i];
        const boost = car ? Math.round(car.boost) : 0;
        const out = car?.demolished ?? false;
        const mine = actions.filter((a) => a.car === carBase + i);
        return (
          <li key={i} className="relative">
            <div className={strip ? "bg-[#0a0e17]" : PANEL} style={carBase + i === me ? { boxShadow: `inset ${left ? "" : "-"}3px 0 0 ${GOLD}` } : undefined}>
              <div className={cx("flex items-center gap-2", strip ? "px-2 pt-1" : "px-[0.75cqw] pt-[0.31cqw]", !left && "flex-row-reverse")}>
                <span
                  className={cx(
                    "display min-w-0 flex-1 truncate font-semibold leading-tight",
                    strip ? "text-[11px]" : "text-[max(10px,1.31cqw)]",
                    out ? "text-faint line-through decoration-1" : "text-ink",
                    !left && "text-right",
                  )}
                >
                  {name}
                </span>
                <span
                  className={cx("display shrink-0 font-bold tabular-nums leading-tight text-ink", strip ? "text-[11px]" : "text-[max(10px,1.38cqw)]")}
                  aria-label={out ? words.demolished : `${words.boost} ${boost}`}
                >
                  {out ? "–" : boost}
                </span>
              </div>
              <div
                className={cx(
                  "bg-white/10",
                  strip ? "mx-2 mb-1 mt-[2px] h-[3px]" : "mx-[0.75cqw] mb-[0.38cqw] mt-[0.25cqw] h-[0.33cqw] min-h-[2px]",
                  !left && "flex justify-end",
                )}
              >
                <div
                  className="h-full transition-[width] duration-200 ease-linear"
                  style={{ width: `${out ? 0 : boost}%`, background: `var(--hud-${side})` }}
                />
              </div>
            </div>
            {mine.length ? (
              <div
                className={cx("absolute inset-y-0 flex items-center", strip ? "gap-1 px-1.5" : "gap-[0.44cqw] px-[0.69cqw]", left ? "right-0" : "left-0")}
                style={{ background: `var(--hud-${side})`, color: `var(--hud-${side}-ink)` }}
              >
                {mine.slice(-3).map((a) => {
                  const Icon = ICON[a.kind];
                  return (
                    <span key={a.id} className="rise-in flex" title={words.actions[a.kind]} aria-label={words.actions[a.kind]}>
                      <Icon className={strip ? "h-3.5 w-3.5" : "h-[1.69cqw] min-h-3 w-[1.69cqw] min-w-3"} />
                    </span>
                  );
                })}
              </div>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
