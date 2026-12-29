"use client";

/**
 * The balance's history, drawn on the Finances page: the Monday balances the
 * save recorded (nothing invented), the season starts, and a dashed line to
 * where the books stand at the end of the split at today's pace. The floor is
 * drawn only when the books are near it. A crosshair follows the pointer, the
 * finger or the arrow keys. Geometry: ./balanceChart.ts (pure), at the
 * container's measured width, so text never scales.
 */

import { useCallback, useRef, useState } from "react";
import { useCareerCopy } from "@/content/careerCopy";
import { dateOfDay, firstDayOfWeek, seasonLabelFor } from "@/engine/career/calendar";
import type { MondayBalance } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { PHONE_QUERY } from "@/lib/usePhone";
import { cx } from "@/lib/util";
import { formatDateTiny } from "@/components/career/dateText";
import { balanceChartModel, nearestPoint, observeWidth } from "./balanceChart";

const MIN_HEIGHT = 190;
/** A phone's summary fits its screen: the curve reads as well at this height. */
const PHONE_MIN_HEIGHT = 112;
const minHeight = () => (typeof window !== "undefined" && window.matchMedia(PHONE_QUERY).matches ? PHONE_MIN_HEIGHT : MIN_HEIGHT);
const TOOLTIP_WIDTH = 120;
/** Narrowest season band that still gets its label (px). */
const SEASON_LABEL_MIN = 64;

/** The container's size, measured whenever the box mounts, so the chart draws 1:1 in px. */
function useBox() {
  const [size, setSize] = useState({ width: 280, height: MIN_HEIGHT });
  const boxRef = useRef<HTMLDivElement | null>(null);
  const attach = useCallback((el: HTMLDivElement | null) => {
    boxRef.current = el;
    if (!el) return undefined;
    const disconnect = observeWidth(el, (width) => setSize({ width, height: Math.max(minHeight(), el.clientHeight) }));
    return () => {
      disconnect();
      if (boxRef.current === el) boxRef.current = null;
    };
  }, []);
  return { ...size, boxRef, attach };
}

const money = (n: number) => formatMoney(n, { compact: true });

export function BalanceHistory({ ring, ahead }: { ring: readonly MondayBalance[]; ahead: MondayBalance | null }) {
  const C = useCareerCopy();
  const D = C.dates;
  const { width, height, boxRef, attach } = useBox();
  const [active, setActive] = useState<number | null>(null);
  // The floor only matters when the books get near zero; far from it, it would flatten the line.
  const nearFloor = Math.min(...ring.map((m) => m.b), ahead?.b ?? Infinity) < 0;
  // On a Monday the ring holds the day twice (after payday, and now): the later one stands.
  const days = ring.filter((m, i) => {
    const next = ring[i + 1];
    return !next || next.s !== m.s || (next.d ?? firstDayOfWeek(next.w)) !== (m.d ?? firstDayOfWeek(m.w));
  });
  const model = balanceChartModel(nearFloor ? days : days.map(({ s, w, d, b }) => ({ s, w, d, b })), width, height, ahead);
  if (!model || (model.points.length < 2 && !model.ahead)) return null;

  const when = (p: { s: number; w: number; d?: number }) => formatDateTiny(D, dateOfDay(p.s, p.d ?? firstDayOfWeek(p.w)));
  const { points, plot } = model;
  const first = points[0];
  const last = points[points.length - 1];
  const act = active === null ? null : (points[active] ?? null);

  const pointAt = (clientX: number) => {
    const box = boxRef.current?.getBoundingClientRect();
    if (box) setActive(nearestPoint(model, clientX - box.left));
  };
  const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const at = active ?? points.length - 1;
    const step: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, Home: -points.length, End: points.length };
    if (!(e.key in step)) return;
    e.preventDefault();
    setActive(Math.max(0, Math.min(points.length - 1, at + step[e.key])));
  };
  const tipLeft = act ? Math.max(0, Math.min(width - TOOLTIP_WIDTH, act.x - TOOLTIP_WIDTH / 2)) : 0;

  return (
    <div
      ref={attach}
      role="group"
      aria-label={C.finances.chartSummary(points.length, money(first.balance), money(last.balance), money(points[model.low].balance), money(points[model.high].balance))}
      tabIndex={0}
      className="relative min-h-[7rem] w-full flex-1 touch-pan-y select-none rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ink/60 sm:min-h-[11.875rem]"
      onPointerMove={(e) => pointAt(e.clientX)}
      onPointerDown={(e) => pointAt(e.clientX)}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setActive(null);
      }}
      onKeyDown={onKey}
      onBlur={() => setActive(null)}
    >
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden className="absolute inset-0">
        {model.yTicks.map((t) => (
          <g key={`y${t.v}`}>
            <line x1={plot.left} x2={plot.right} y1={t.y} y2={t.y} stroke={t.v === 0 ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.07)"} />
            <text x={plot.left - 8} y={t.y} textAnchor="end" dominantBaseline="middle" fontSize="12" className="fill-faint">
              {money(t.v)}
            </text>
          </g>
        ))}

        {model.seasonStarts.map((b) => (
          <line key={`s${b.s}`} x1={b.x} x2={b.x} y1={plot.top - 6} y2={plot.bottom} stroke="rgba(255,255,255,0.14)" />
        ))}
        {model.seasonStarts.length > 0
          ? model.seasonBands
              .filter((band) => band.x1 - band.x0 >= SEASON_LABEL_MIN)
              .map((band) => (
                <text key={`l${band.s}`} x={band.x0 + 5} y={12} fontSize="12" className="fill-faint">
                  {seasonLabelFor(band.s)}
                </text>
              ))
          : null}

        {/* The balance: a flat fill under one line, so a short history still has weight. */}
        {model.lines.map((pts, k) => {
          const run = pts.split(" ");
          if (run.length < 2) return null;
          const x0 = run[0].split(",")[0];
          const x1 = run[run.length - 1].split(",")[0];
          return <polygon key={`f${k}`} points={`${x0},${model.zeroY} ${pts} ${x1},${model.zeroY}`} className="fill-blue" opacity="0.22" />;
        })}
        {model.floorPath ? <path d={model.floorPath} fill="none" className="stroke-bad" strokeWidth="1.5" strokeDasharray="4 3" /> : null}
        {model.lines.map((pts, k) => (
          <polyline key={`b${k}`} points={pts} fill="none" className="stroke-blue-bright" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        ))}
        {model.ahead ? (
          <g>
            <line x1={last.x} y1={last.y} x2={model.ahead.x} y2={model.ahead.y} className={model.ahead.balance < 0 ? "stroke-bad" : "stroke-sub"} strokeWidth="2" strokeDasharray="2 5" strokeLinecap="round" />
            <circle cx={model.ahead.x} cy={model.ahead.y} r="3" className={model.ahead.balance < 0 ? "fill-bad" : "fill-sub"} />
          </g>
        ) : null}

        {act ? <line x1={act.x} x2={act.x} y1={plot.top} y2={plot.bottom} stroke="rgba(255,255,255,0.4)" /> : null}
        <circle cx={(act ?? last).x} cy={(act ?? last).y} r="4.5" className="fill-ink" style={{ stroke: "var(--surface)" }} strokeWidth="2" />
      </svg>

      {act ? (
        <div className="pointer-events-none absolute top-0 rounded-lg bg-picked px-2.5 py-1.5 text-[13px] leading-snug" style={{ left: tipLeft, width: TOOLTIP_WIDTH }}>
          <p className="text-sub">{when(act)}</p>
          <p className={cx("font-semibold tabular-nums", act.balance < 0 ? "text-bad" : "text-ink")}>{money(act.balance)}</p>
        </div>
      ) : null}
      <p className="sr-only" aria-live="polite">
        {act ? `${when(act)}, ${seasonLabelFor(act.s)}: ${money(act.balance)}` : ""}
      </p>
    </div>
  );
}
