"use client";

/**
 * How the player follows a series (R245, DESIGN-DECISIONS #236), one of
 * Training's settings: the match view (v2.2.16, FEATURES.matchViewer) or,
 * without the viewer, the three matchday levels. The lobby's main button
 * follows it; each event can still be played the other way from the lobby.
 */

import { FEATURES } from "@/config/balance";
import { useCareerCopy } from "@/content/careerCopy";
import type { CareerSave, MatchView } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { matchdayLevelOf, matchViewOf, type MatchdayLevel } from "@/store/careerFlow";
import { useCareerStore } from "@/store/careerStore";
import { Hint } from "@/components/ui/Hint";

const LEVELS: readonly MatchdayLevel[] = ["result", "watch", "manage"];
const VIEWS: readonly MatchView[] = ["off", "highlights", "full"];

export function MatchdayModeSetting({ save }: { save: CareerSave }) {
  const C = useCareerCopy();
  const setView = useCareerStore((s) => s.setMatchView);
  const setLevel = useCareerStore((s) => s.setMatchdayLevel);
  if (!FEATURES.matchdayDecisions) return null;
  if (FEATURES.matchViewer) {
    const V = C.matchView;
    return (
      <Choices
        label={V.label}
        value={matchViewOf(save)}
        onChange={setView}
        options={VIEWS.map((id) => ({ id, title: V.options[id].title, line: V.options[id].line }))}
      />
    );
  }
  const M = C.club.matchdayMode;
  return <Choices label={M.label} value={matchdayLevelOf(save)} onChange={setLevel} options={LEVELS.map((id) => ({ id, title: M.levels[id], line: M.notes[id] }))} />;
}

function Choices<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: { id: T; title: string; line: string }[];
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <span className="flex items-center gap-2 text-sm font-semibold text-ink">
        {label}
        <Hint label={label}>
          <span className="grid gap-1.5">
            {options.map((o) => (
              <span key={o.id}>
                <span className="font-semibold">{o.title}</span>
                <span className="block text-sub">{o.line}</span>
              </span>
            ))}
          </span>
        </Hint>
      </span>
      <div className="grid grid-cols-3 gap-2 sm:w-96" role="radiogroup" aria-label={label}>
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={value === o.id}
            onClick={() => onChange(o.id)}
            className={cx("min-h-11 min-w-0 truncate rounded-lg px-2 text-sm font-semibold transition-colors", value === o.id ? "picked text-ink" : "bg-white/[0.04] text-sub hover:text-ink")}
          >
            {o.title}
          </button>
        ))}
      </div>
    </div>
  );
}
