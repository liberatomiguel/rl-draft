"use client";

/**
 * v2.3.0: the career setup's summary card (Miguel: "as escolhas na esquerda e na direita um card com
 * o resumo das suas escolhas, como na página play do classic draft"). The org being created or taken
 * over, the picks made on the earlier steps, then what the difficulty and the match view mean, and
 * the one filled button. Sticky beside the choices from `md`; under them on a phone, where the
 * screen's own action dock keeps the button in reach (`action` is hidden there).
 */

import type { ReactNode } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerDifficulty, MatchView } from "@/engine/career/types";
import { PresetEffects } from "./PresetEffects";

export function CareerSetupSummary({
  C,
  head,
  rows = [],
  difficulty,
  matchView,
  footer,
  action,
}: {
  C: CareerCopy;
  /** The org: its crest and name. */
  head: ReactNode;
  /** The picks of the earlier steps, label → value. */
  rows?: readonly { label: string; value: ReactNode }[];
  difficulty: CareerDifficulty;
  /** Null while the match viewer is off in this build. */
  matchView: MatchView | null;
  footer?: ReactNode;
  action?: ReactNode;
}) {
  const V = C.matchView;
  const view = matchView ? V.options[matchView] : null;
  return (
    <aside className="panel min-w-0 p-4 md:sticky md:top-20" aria-label={C.wizard.summaryTitle}>
      <h2 className="card-title">{C.wizard.summaryTitle}</h2>
      <div className="mt-3">{head}</div>
      {rows.length > 0 ? (
        <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
          {rows.map((r) => (
            <div key={r.label} className="flex justify-between gap-3 py-2">
              <dt className="shrink-0 text-faint">{r.label}</dt>
              <dd className="min-w-0 text-right font-medium text-ink">{r.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      <section className="mt-4" aria-label={C.wizard.finalTitle}>
        <p className="flex items-baseline justify-between gap-3">
          <span className="kicker">{C.wizard.finalTitle}</span>
          <span className="display font-semibold text-ink">{C.wizard.presets[difficulty].label}</span>
        </p>
        <PresetEffects difficulty={difficulty} C={C} />
      </section>

      {view ? (
        <section className="mt-4 border-t border-line pt-3" aria-label={V.label}>
          <p className="flex items-baseline justify-between gap-3">
            <span className="kicker">{V.label}</span>
            <span className="display font-semibold text-ink">{view.title}</span>
          </p>
          <p className="mt-1.5 text-[13px] leading-snug text-sub">{view.line}</p>
          <dl className="mt-2 space-y-1 text-[13px]">
            {(["calls", "time"] as const).map((k) => (
              <div key={k} className="flex items-baseline justify-between gap-3">
                <dt className="text-faint">{V.rows[k]}</dt>
                <dd className="display text-right font-semibold text-ink">{view[k]}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-xs text-faint">{V.note}</p>
        </section>
      ) : null}

      {footer}
      {action ? <div className="mt-4 max-md:hidden">{action}</div> : null}
    </aside>
  );
}
