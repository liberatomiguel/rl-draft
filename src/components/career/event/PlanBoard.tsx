"use client";

/**
 * v2.3.0 the plan board (Miguel: "mostrar o que é cada opção de forma visual
 * e o que muda"). The pieces of the series plan, drawn rather than told:
 *
 *  - StyleWheel: the five styles on their cycle, each beating the next one.
 *    Your style is the filled orange dot, theirs the blue ring, and the arrow
 *    between them turns green (yours beats theirs) or red (theirs beats yours).
 *  - EdgeMeter: what a call is worth per game, in rating points (the engine's
 *    styleValue / markValue), as a bar out of the middle and one word.
 *  - RiskRange: how much each risk call changes the game's scoring variance.
 *
 * Every number comes from the engine; this file only draws it. The cards are
 * the DESIGN.md choice pattern: a hairline that turns orange when chosen, the
 * coach's call tagged quietly, no glow.
 */

import { useId, type ReactNode } from "react";
import { CAREER_MATCHDAY } from "@/config/balance";
import { useCareerCopy } from "@/content/careerCopy";
import { PLAY_STYLES, styleBeats } from "@/engine/career/styles";
import type { KickoffPlan, PlayStyleId } from "@/engine/types";
import { cx } from "@/lib/util";

type Copy = ReturnType<typeof useCareerCopy>;
type Board = Copy["seriesDesk"]["board"];
const CENTER_TICK = "absolute -inset-y-0.5 left-1/2 z-10 w-0.5 -translate-x-1/2 rounded-full bg-ink/85";

export type EdgeWord = "big" | "small" | "even" | "cost" | "bigCost";

/** A call's worth per game (rating points) in one word. */
export function edgeWordOf(value: number): EdgeWord {
  const { evenBelow, bigFrom } = CAREER_MATCHDAY.planBoard;
  if (Math.abs(value) < evenBelow) return "even";
  if (value > 0) return value >= bigFrom ? "big" : "small";
  return value <= -bigFrom ? "bigCost" : "cost";
}

/** A section of the plan: its name, what the decision does, then its cards. */
export function PlanSection({ label, help, className, children }: { label: string; help?: string; className?: string; children: ReactNode }) {
  return (
    <section className={cx("min-w-0 space-y-2", className)}>
      <div>
        <h3 className="kicker">{label}</h3>
        {help ? <p className="mt-1 max-w-[62ch] text-sm text-sub">{help}</p> : null}
      </div>
      {children}
    </section>
  );
}

/** One option of the plan, or (without onClick) a call shown read-only. */
export function PlanCard({
  kicker,
  title,
  selected,
  tag,
  icon,
  onClick,
  children,
}: {
  kicker?: string;
  title: string;
  selected: boolean;
  /** The coach's (or the captain's) own call. */
  tag?: string | null;
  icon?: ReactNode;
  onClick?: () => void;
  children?: ReactNode;
}) {
  const body = (
    <>
      <span className="flex w-full flex-wrap items-start justify-between gap-x-2 gap-y-1">
        <span className="flex min-w-0 items-center gap-1.5">
          {icon ? <span className={cx("shrink-0", selected ? "text-orange-bright" : "text-blue-bright")}>{icon}</span> : null}
          <span className="min-w-0">
            {kicker ? <span className="kicker block">{kicker}</span> : null}
            <span className="display mt-0.5 block text-[17px] font-semibold leading-tight text-ink">{title}</span>
          </span>
        </span>
        {tag ? <span className="kicker shrink-0 rounded-[5px] border border-line-strong px-1.5 py-0.5">{tag}</span> : null}
      </span>
      {children ? <span className="mt-2 flex w-full flex-1 flex-col gap-2">{children}</span> : null}
    </>
  );
  const frame = cx(
    "flex h-full w-full min-w-0 flex-col justify-start rounded-[10px] border p-2.5 sm:p-3 text-left transition-colors",
    selected ? "border-orange bg-orange/[0.06]" : "border-line-strong",
  );
  if (!onClick) return <div className={frame}>{body}</div>;
  return (
    <button type="button" aria-pressed={selected} onClick={onClick} className={cx(frame, "min-h-11", !selected && "hover:border-blue/60")}>
      {body}
    </button>
  );
}

/** What a call is worth per game: a bar out of the middle (green right, red left) and its word. */
export function EdgeMeter({ value, B }: { value: number; B: Board }) {
  const word = edgeWordOf(value);
  const share = Math.min(1, Math.abs(value) / CAREER_MATCHDAY.planBoard.meterSpan) * 50;
  const tone = word === "even" ? "text-sub" : value > 0 ? "text-good" : "text-bad";
  return (
    <span className="block" role="img" aria-label={`${B.edge}: ${B.edgeWords[word]}`}>
      <span className="flex items-baseline justify-between gap-2 text-xs">
        <span className="text-faint">{B.edge}</span>
        <span className={cx("font-semibold", tone)}>{B.edgeWords[word]}</span>
      </span>
      <span className="relative mt-1.5 block h-2 rounded-full bg-white/[0.07]" aria-hidden>
        <span className="absolute inset-y-0 left-0 w-1/2 rounded-l-full bg-bad/[0.08]" />
        <span className="absolute inset-y-0 right-0 w-1/2 rounded-r-full bg-good/[0.08]" />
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

/** The squad's fit in a style, 0..1. */
export function FitBar({ fit, B }: { fit: number; B: Board }) {
  const pct = Math.round(Math.max(0, Math.min(1, fit)) * 100);
  return (
    <span className="block">
      <span className="flex items-baseline justify-between gap-2 text-xs">
        <span className="text-faint">{B.fit}</span>
        <span className="font-semibold tabular-nums text-ink">{pct}%</span>
      </span>
      <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden>
        <span className="block h-full rounded-full bg-blue-bright/80" style={{ width: `${pct}%` }} />
      </span>
    </span>
  );
}

/** "On the pitch": what the call changes in the viewer. */
export function PitchLine({ label, text }: { label: string; text: string }) {
  return (
    <span className="block text-sm text-ink/85">
      <span className="kicker mr-2 !text-orange-bright">{label}</span>
      {text}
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
      <span className="flex items-baseline justify-between gap-2 text-xs" aria-hidden>
        <span className="text-faint">{label}</span>
        <span className={cx("display shrink-0 text-[15px] font-semibold leading-none tabular-nums", active ? "text-orange-bright" : "text-ink")}>{value}</span>
      </span>
      <span className="relative mb-0.5 mt-2 block h-3.5 rounded-[3px] border border-line bg-bg/55" aria-hidden>
        <span className="absolute inset-y-0 border-x border-dashed border-ink/45" style={{ left: `${standardEdge}%`, right: `${standardEdge}%` }} />
        <span
          className={cx("absolute inset-y-[2px] rounded-[2px] border-x-2", active ? "border-orange-bright bg-orange/45" : "border-blue-bright/80 bg-blue-bright/25")}
          style={{ left: `${start}%`, right: `${start}%` }}
        />
        <span className={CENTER_TICK} />
      </span>
    </span>
  );
}

/**
 * The five styles on their cycle. `ours` is the style the plan plays;
 * `theirs` the one they play (undefined while it is not known).
 */
export function StyleWheel({
  C,
  ours,
  theirs,
  maybe = [],
}: {
  C: Copy;
  ours: PlayStyleId | undefined;
  theirs: PlayStyleId | undefined;
  /** A basic dossier's probable pair (one of them is right): dashed rings. */
  maybe?: readonly PlayStyleId[];
}) {
  const B = C.seriesDesk.board;
  const styles = C.seriesDesk.styles as Record<PlayStyleId, string>;
  const uid = useId().replace(/:/g, "");
  const W = 300;
  const H = 214;
  const cx0 = W / 2;
  const cy0 = 104;
  const R = 64;
  const node = 7;
  const at = (i: number, r: number) => {
    const a = ((-90 + i * 72) * Math.PI) / 180;
    return { x: cx0 + r * Math.cos(a), y: cy0 + r * Math.sin(a) };
  };
  // The arrows that matter: ours onto theirs (green), theirs onto ours (red); a probable pair counts both.
  const targets: readonly PlayStyleId[] = theirs ? [theirs] : maybe;
  const arrowTone = (from: PlayStyleId): "good" | "bad" | "idle" => {
    if (!ours) return "idle";
    if (from === ours && targets.includes(styleBeats(ours))) return "good";
    if (targets.includes(from) && styleBeats(from) === ours) return "bad";
    return "idle";
  };
  const stroke = { good: "var(--good)", bad: "var(--bad)", idle: "var(--line-strong)" } as const;
  const summary = [
    ours ? `${B.you}: ${styles[ours]}` : null,
    theirs ? `${B.them}: ${styles[theirs]}` : maybe.length ? `${B.themMaybe}: ${maybe.map((s) => styles[s]).join(" / ")}` : B.theirUnknown,
  ]
    .filter(Boolean)
    .join(". ");

  return (
    <figure className="m-0">
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto block w-full max-w-[19rem]" role="img" aria-label={`${B.wheel}. ${B.wheelNote} ${summary}.`}>
        <defs>
          {(["good", "bad", "idle"] as const).map((t) => (
            <marker key={t} id={`${uid}-${t}`} viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0.5 L7.5,4 L0,7.5 Z" style={{ fill: stroke[t] }} />
            </marker>
          ))}
        </defs>
        {PLAY_STYLES.map((s, i) => {
          const a = at(i, R);
          const b = at((i + 1) % PLAY_STYLES.length, R);
          const len = Math.hypot(b.x - a.x, b.y - a.y);
          const ux = (b.x - a.x) / len;
          const uy = (b.y - a.y) / len;
          const gap = node + 4;
          const tone = arrowTone(s);
          return (
            <line
              key={s}
              x1={a.x + ux * gap}
              y1={a.y + uy * gap}
              x2={b.x - ux * gap}
              y2={b.y - uy * gap}
              style={{ stroke: stroke[tone] }}
              strokeWidth={tone === "idle" ? 1.5 : 2.5}
              markerEnd={`url(#${uid}-${tone})`}
            />
          );
        })}
        {PLAY_STYLES.map((s, i) => {
          const p = at(i, R);
          const l = at(i, R + 17);
          const anchor = l.x > cx0 + 6 ? "start" : l.x < cx0 - 6 ? "end" : "middle";
          const dy = i === 0 ? -4 : l.y > cy0 + R * 0.5 ? 12 : 4;
          const isOurs = s === ours;
          const isTheirs = s === theirs;
          const isMaybe = !theirs && maybe.includes(s);
          return (
            <g key={s}>
              <circle
                cx={p.x}
                cy={p.y}
                r={node}
                style={{
                  fill: isOurs ? "var(--orange)" : "var(--bg-raised)",
                  stroke: isTheirs || isMaybe ? "var(--blue-bright)" : isOurs ? "var(--orange)" : "var(--line-strong)",
                }}
                strokeWidth={isTheirs || isMaybe ? 3 : 1.5}
                strokeDasharray={isMaybe ? "3 2.5" : undefined}
              />
              <text
                x={l.x}
                y={l.y + dy}
                textAnchor={anchor}
                fontSize={12}
                fontWeight={isOurs || isTheirs || isMaybe ? 600 : 400}
                style={{ fill: isOurs ? "var(--orange-bright)" : isTheirs || isMaybe ? "var(--blue-bright)" : "var(--sub)" }}
              >
                {styles[s]}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-sub">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-orange" aria-hidden />
          {B.you}
        </span>
        <span className="flex items-center gap-1.5">
          <span className={cx("h-2.5 w-2.5 rounded-full border-2 border-blue-bright", !theirs && maybe.length > 0 && "border-dashed")} aria-hidden />
          {theirs ? B.them : maybe.length ? B.themMaybe : B.theirUnknown}
        </span>
      </figcaption>
      <p className="mt-1 text-center text-xs text-faint">{B.wheelNote}</p>
    </figure>
  );
}

/** The risk calls in the order they are shown. */
export const KICKOFFS: readonly KickoffPlan[] = ["safe", "standard", "aggressive"];
