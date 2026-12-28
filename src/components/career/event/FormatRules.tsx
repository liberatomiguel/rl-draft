/**
 * How a Major / Worlds of this season is played: Saturday's stage, then
 * Sunday's bracket (with who starts where in a hybrid one). Read in a `Hint`.
 */

import type { CareerCopy } from "@/content/careerCopy";
import type { EventLayout } from "@/engine/types";

/** False when the format line already says it all (a league series, the Challenger playoffs, an eight-team bracket). */
export function hasFormatRules(layout: EventLayout): boolean {
  // R480: eight sides straight into the bracket (a club's first Series stop, the Series Finals).
  if (layout.stage === "none" && (layout.bracket === "single8" || layout.bracket === "hybrid8")) return false;
  return layout.bracket !== "round" && layout.bracket !== "single4";
}

export function FormatRules({ C, layout }: { C: CareerCopy; layout: EventLayout }) {
  const F = C.event.formats;
  if (!hasFormatRules(layout)) return null;
  const sunday = [layout.bracket === "hybrid8" ? F.hybridEntry[layout.stage] : "", F.bracketRule[layout.bracket]].filter(Boolean).join(" ");
  const rows = [
    { label: F.stage[layout.stage], text: layout.bracket === "double24" ? F.stageRuleDouble24 : F.stageRule[layout.stage] },
    { label: C.event.championshipSunday, text: layout.bracket === "double24" ? F.bracketSub.double24 + ". " + F.bracketRule.double16 : sunday },
  ];
  return (
    <span className="block space-y-2">
      {rows.map((r) => (
        <span key={r.label} className="block">
          <span className="block font-semibold">{r.label}</span>
          <span className="block text-sub">{r.text}</span>
        </span>
      ))}
    </span>
  );
}
