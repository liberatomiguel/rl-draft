"use client";

/**
 * v2.2.16 (FEATURES.matchViewer): the three ways to follow a series, as cards (the difficulty cards' shape):
 * Results (no viewer, the coach decides), Highlights (the viewer's goals and big saves, the approach is
 * yours), Full match (the whole game, the whole plan and the timeout). Each card says what is on screen,
 * which calls are the user's and how long a game takes. The wizard, the takeover and Training show it.
 *
 * `layout="row"`: three columns from `sm` (the wizard). `layout="stack"`: one under the other (a side rail).
 */

import type { ComponentType } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import type { MatchView } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { Badge } from "@/components/ui/Badge";
import { BoltIcon, ClipboardIcon, MonitorIcon } from "@/components/ui/icons";

const OPTIONS: readonly { id: MatchView; Icon: ComponentType<{ className?: string }>; tone: string }[] = [
  { id: "off", Icon: ClipboardIcon, tone: "text-sub" },
  { id: "highlights", Icon: BoltIcon, tone: "text-blue-bright" },
  { id: "full", Icon: MonitorIcon, tone: "text-orange-bright" },
];

/** The choice a new career starts on. */
export const MATCH_VIEW_DEFAULT: MatchView = "highlights";

export function MatchViewChoices({
  C,
  label,
  value,
  onChange,
  layout = "row",
}: {
  C: CareerCopy;
  label: string;
  value: MatchView;
  onChange: (view: MatchView) => void;
  layout?: "row" | "stack";
}) {
  const V = C.matchView;
  const stack = layout === "stack";
  return (
    <div className={cx("grid gap-3", stack ? "grid-cols-1 gap-2" : "sm:grid-cols-3")} role="radiogroup" aria-label={label}>
      {OPTIONS.map(({ id, Icon, tone }) => {
        const active = value === id;
        const o = V.options[id];
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(id)}
            className={cx(
              "panel flex flex-col text-left transition-colors",
              stack ? "p-3.5" : "p-4",
              active ? "panel-glow-orange" : "hover:!border-line-strong",
            )}
          >
            <span className="flex min-h-6 items-center gap-2">
              <Icon className={cx("size-5 shrink-0", tone)} />
              <span className="display text-base font-bold text-ink">{o.title}</span>
              {id === MATCH_VIEW_DEFAULT && !stack ? (
                <Badge tone="blue" className="ml-auto">
                  {V.recommended}
                </Badge>
              ) : stack ? (
                <span className="display ml-auto text-xs font-semibold tabular-nums text-sub">{o.time}</span>
              ) : null}
            </span>
            <span className={cx("block leading-snug text-ink/85", stack ? "mt-1.5 text-[13px]" : "mt-2 text-sm")}>{o.line}</span>
            {stack ? (
              <span className="mt-2 flex items-baseline gap-2 text-[13px]">
                <span className="text-faint">{V.rows.calls}</span>
                <span className="display font-semibold text-ink">{o.calls}</span>
              </span>
            ) : (
              <dl className="mt-3 w-full space-y-1.5 border-t border-line pt-3 text-sm">
                {(["watch", "calls", "time"] as const).map((k) => (
                  <div key={k} className="flex items-baseline justify-between gap-3">
                    <dt className="text-sub">{V.rows[k]}</dt>
                    <dd className="display text-right font-semibold text-ink">{o[k]}</dd>
                  </div>
                ))}
              </dl>
            )}
          </button>
        );
      })}
    </div>
  );
}
