/**
 * v2.2 event formats (FORMATS-SPEC.md): how a Major / Worlds of this season
 * is played, in two lines under the lobby's format line: Saturday's stage,
 * then Sunday's bracket (with who starts where in a hybrid bracket).
 */

import type { CareerCopy } from "@/content/careerCopy";
import type { EventLayout } from "@/engine/types";

export function FormatRules({ C, layout }: { C: CareerCopy; layout: EventLayout }) {
  const F = C.event.formats;
  // Club era: a league series / the Challenger playoffs say it all in the format line.
  if (layout.bracket === "round" || layout.bracket === "single4") return null;
  // R480: eight sides straight into the bracket (a club's first Series stop, the Series Finals): the format line has it all.
  if (layout.stage === "none" && (layout.bracket === "single8" || layout.bracket === "hybrid8")) return null;
  const hybrid = layout.bracket === "hybrid8" || layout.bracket === "hybrid12";
  const sunday = [hybrid && layout.bracket === "hybrid8" ? F.hybridEntry[layout.stage] : "", F.bracketRule[layout.bracket]]
    .filter(Boolean)
    .join(" ");
  const rows = [
    { label: F.stage[layout.stage], text: layout.bracket === "double24" ? F.stageRuleDouble24 : F.stageRule[layout.stage] },
    { label: C.event.championshipSunday, text: layout.bracket === "double24" ? F.bracketSub.double24 + ". " + F.bracketRule.double16 : sunday },
  ];
  return (
    <dl className="mt-3 space-y-1.5 border-t border-line pt-3 text-xs">
      {rows.map((r) => (
        <div key={r.label} className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
          <dt className="kicker shrink-0 sm:w-36">{r.label}</dt>
          <dd className="text-sub">{r.text}</dd>
        </div>
      ))}
    </dl>
  );
}
