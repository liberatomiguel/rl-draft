"use client";

/** The fielded team's six attributes as a shape, and what each one is worth in a match. */

import { SIMULATION } from "@/config/balance";
import { useCopy } from "@/content/copy";
import type { CareerCopy } from "@/content/careerCopy";
import { statEffectsFor } from "@/engine/statEffects";
import type { Stats } from "@/engine/types";
import { cx } from "@/lib/util";
import { STAT_ORDER } from "@/components/career/training/GrowthBoard";
import { Hint } from "@/components/ui/Hint";

const R = 74;
const LOW = 50;
const HIGH = 99;

/** The corner of attribute `i` at `share` of the radius, from the top, clockwise. */
function corner(i: number, share: number): [number, number] {
  const a = (Math.PI / 3) * i - Math.PI / 2;
  return [100 + Math.cos(a) * R * share, 100 + Math.sin(a) * R * share];
}
const ring = (shareOf: (i: number) => number) => STAT_ORDER.map((_, i) => corner(i, shareOf(i)).map((n) => n.toFixed(1)).join(",")).join(" ");

export function TeamAttributes({ stats, C }: { stats: Stats; C: CareerCopy }) {
  const t = useCopy();
  const effects = statEffectsFor(stats);
  const share = (i: number) => Math.max(0.08, Math.min(1, (stats[STAT_ORDER[i]] - LOW) / (HIGH - LOW)));
  return (
    <section className="panel flex h-full flex-col p-4 sm:p-5">
      <h2 className="card-title mb-2 flex items-center gap-2">
        {C.training.teamAttributes}
        <Hint label={C.training.effectsTitle}>
          <span className="grid gap-1">
            {effects.map((e) => (
              <span key={e.key}>
                <span className="font-semibold">{t.STAT_LABELS[e.key]}</span>{" "}
                <span className="font-semibold sm:hidden">{e.unit === "rating" ? C.training.effectRating(e.value) : C.training.effectPct(e.value)}</span> <span className="text-sub">{C.training.effectDescription[e.key]}</span>
              </span>
            ))}
            <span>{C.training.effectBaseline(SIMULATION.statBaseline)}</span>
          </span>
        </Hint>
      </h2>
      <div className="flex flex-1 flex-row items-center gap-x-4 gap-y-2 sm:gap-x-6">
        <svg viewBox="0 0 200 200" className="size-40 shrink-0 max-sm:-ml-2 sm:size-48 xl:size-56" aria-hidden>
          {[1, 0.66, 0.33].map((s) => <polygon key={s} points={ring(() => s)} fill={s === 1 ? "rgba(255,255,255,0.03)" : "none"} stroke="var(--line)" />)}
          {STAT_ORDER.map((k, i) => {
            const [x, y] = corner(i, 1);
            return <line key={k} x1="100" y1="100" x2={x} y2={y} stroke="var(--line)" />;
          })}
          <polygon points={ring(share)} fill="var(--blue)" fillOpacity="0.4" stroke="var(--blue-bright)" strokeWidth="1.5" strokeLinejoin="round" />
          {STAT_ORDER.map((k, i) => {
            const [x, y] = corner(i, 1.2);
            return <text key={k} x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--sub)">{t.STAT_SHORT[k]}</text>;
          })}
        </svg>
        <dl className="w-full min-w-0 flex-1">
          {STAT_ORDER.map((k) => {
            const e = effects.find((x) => x.key === k)!;
            return (
              <div key={k} className="grid min-h-9 grid-cols-[minmax(0,1fr)_2rem] max-sm:min-h-7 max-sm:gap-x-2 sm:grid-cols-[minmax(0,1fr)_2rem_minmax(0,1.5fr)] items-center gap-x-3 border-t border-line py-1 text-[13px] first:border-t-0">
                <dt className="truncate text-ink">{t.STAT_LABELS[k]}</dt>
                <dd className="text-right text-[15px] font-semibold tabular-nums text-ink">{Math.round(stats[k])}</dd>
                <dd className="leading-tight text-sub max-sm:hidden">
                  <span className={cx("font-semibold tabular-nums", e.value > 0 ? "text-good" : e.value < 0 ? "text-bad" : "text-sub")}>
                    {e.unit === "rating" ? C.training.effectRating(e.value) : C.training.effectPct(e.value)}
                  </span>{" "}
                  {C.training.effectWhen[e.when]}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
