"use client";

/**
 * v2.3.0 the plan board: the pieces of the series plan, drawn rather than told
 * (Miguel: "mostrar o que é cada opção de forma visual e o que muda").
 *
 *  - StyleWheel: the five styles on their cycle, each beating the next one.
 *    Yours is the filled dot, theirs the ring, and the arrow between them
 *    turns green (yours beats theirs) or red (theirs beats yours).
 *  - EdgeMeter: what a call is worth per game, in rating points (the engine's
 *    styleValue / markValue), as a bar out of the middle and one word.
 *  - RiskRange: how much each risk call changes the game's scoring variance.
 *
 * Every number comes from the engine; this file only draws it. An option is
 * its name and what it changes; how a call works is in its section's Hint.
 */

import { useId, type ReactNode } from "react";
import { CAREER_MATCHDAY } from "@/config/balance";
import { useCareerCopy } from "@/content/careerCopy";
import { PLAY_STYLES, styleBeats } from "@/engine/career/styles";
import type { KickoffPlan, PlayStyleId } from "@/engine/types";
import { cx } from "@/lib/util";
import { Badge } from "@/components/ui/Badge";
import { Hint } from "@/components/ui/Hint";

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

/** The ground of an option: raised, or picked. */
export const OPTION = (selected: boolean) =>
  cx("w-full min-w-0 rounded-lg text-left transition-colors", selected ? "picked" : "bg-white/[0.04] hover:bg-white/[0.08]");

/** A call of the plan: its name, how it works one tap away, its options. */
export function PlanSection({ label, help, className, children }: { label: string; help?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <section className={cx("min-w-0", className)}>
      <h3 className="mb-2.5 flex items-center gap-2 text-[15px] font-semibold text-ink">
        {label}
        {help ? <Hint label={label}>{help}</Hint> : null}
      </h3>
      {children}
    </section>
  );
}

/** One option of the plan: its name, the coach's (or the captain's) mark, what it changes. */
export function PlanCard({ title, selected, tag, onClick, children }: { title: string; selected: boolean; tag?: string | null; onClick?: () => void; children?: ReactNode }) {
  const body = (
    <>
      <span className="flex w-full items-center justify-between gap-2">
        <span className="display min-w-0 text-lg font-bold leading-tight text-ink [overflow-wrap:anywhere]">{title}</span>
        {tag ? <Badge className="shrink-0">{tag}</Badge> : null}
      </span>
      {children ? <span className="mt-auto flex w-full flex-col gap-2 pt-2.5">{children}</span> : null}
    </>
  );
  const frame = "flex h-full flex-col justify-start p-3";
  if (!onClick) return <div className={cx(frame, "w-full min-w-0 rounded-lg bg-white/[0.04]")}>{body}</div>;
  return <button type="button" aria-pressed={selected} onClick={onClick} className={cx(OPTION(selected), frame)}>{body}</button>;
}

/** What a call is worth per game: a bar out of the middle (green right, red left) and its word. */
export function EdgeMeter({ value, B }: { value: number; B: Board }) {
  const word = edgeWordOf(value);
  const share = Math.min(1, Math.abs(value) / CAREER_MATCHDAY.planBoard.meterSpan) * 50;
  const tone = word === "even" ? "text-sub" : value > 0 ? "text-good" : "text-bad";
  return (
    <span className="block" role="img" aria-label={`${B.edge}: ${B.edgeWords[word]}`}>
      <span className="flex items-baseline justify-between gap-2 text-[13px]">
        <span className="text-sub">{B.edge}</span>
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
      <span className="flex items-baseline justify-between gap-2 text-[13px]">
        <span className="text-sub">{B.fit}</span>
        <span className="font-semibold tabular-nums text-ink">{pct}%</span>
      </span>
      <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden>
        <span className="block h-full rounded-full bg-ink/70" style={{ width: `${pct}%` }} />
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
        <span className={cx("display shrink-0 text-[15px] font-semibold leading-none tabular-nums", active ? "text-ink" : "text-sub")}>{value}</span>
      </span>
      <span className="relative mb-0.5 mt-2 block h-3.5 rounded-[3px] bg-white/[0.07]" aria-hidden>
        <span className="absolute inset-y-0 border-x border-dashed border-ink/45" style={{ left: `${standardEdge}%`, right: `${standardEdge}%` }} />
        <span
          className={cx("absolute inset-y-[2px] rounded-[2px] border-x-2", active ? "border-ink bg-ink/45" : "border-ink/50 bg-ink/20")}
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
    theirs ? `${B.them}: ${styles[theirs]}` : maybe.length ? `${B.themMaybe}: ${maybe.map((s) => styles[s]).join(", ")}` : B.theirUnknown,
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
                  fill: isOurs ? "var(--ink)" : "var(--surface)",
                  stroke: isTheirs || isMaybe || isOurs ? "var(--ink)" : "var(--line-strong)",
                }}
                strokeWidth={isTheirs || isMaybe ? 3 : 1.5}
                strokeDasharray={isMaybe ? "3 2.5" : undefined}
              />
              <text
                x={l.x}
                y={l.y + dy}
                textAnchor={anchor}
                fontSize={13.5}
                fontWeight={isOurs || isTheirs || isMaybe ? 600 : 400}
                style={{ fill: isOurs || isTheirs || isMaybe ? "var(--ink)" : "var(--sub)" }}
              >
                {styles[s]}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[13px] text-sub">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-ink" aria-hidden />
          {B.you}
        </span>
        <span className="flex items-center gap-1.5">
          <span className={cx("h-2.5 w-2.5 rounded-full border-2 border-ink", !theirs && maybe.length > 0 && "border-dashed")} aria-hidden />
          {theirs ? B.them : maybe.length ? B.themMaybe : B.theirUnknown}
        </span>
      </figcaption>
    </figure>
  );
}

/** The risk calls in the order they are shown. */
export const KICKOFFS: readonly KickoffPlan[] = ["safe", "standard", "aggressive"];
