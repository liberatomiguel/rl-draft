"use client";

/**
 * Club era rc.3 (SPEC-PYRAMID §3.2–§3.5): the report under the plan of an
 * official club series: the dossier at the week's level (their form and
 * players; full: every trait and their likely calls) and the stakes. What they
 * play is read on the plan itself (PlanStep).
 */

import type { CareerCopy } from "@/content/careerCopy";
import type { StylePick } from "@/engine/types";
import { cx } from "@/lib/util";
import type { ClubSeriesBrief } from "@/store/clubPrepFlow";
import { StakesBlock } from "@/components/career/hub/ClubPrepParts";
import { pickText } from "@/components/career/plan/planParts";
import { Badge } from "@/components/ui/Badge";
import { Hint } from "@/components/ui/Hint";
import { Panel } from "@/components/ui/Panel";

function FormMarks({ form, C }: { form: readonly ("W" | "L")[]; C: CareerCopy }) {
  const R = C.clubEra.digest;
  return (
    <span className="flex gap-1" role="img" aria-label={form.map((f) => (f === "W" ? R.won : R.lost)).join(", ")}>
      {form.map((f, i) => (
        <span key={i} aria-hidden className={cx("display flex size-7 items-center justify-center rounded text-sm font-semibold", f === "W" ? "bg-good/15 text-good" : "bg-bad/15 text-bad")}>
          {(f === "W" ? R.won : R.lost).charAt(0)}
        </span>
      ))}
    </span>
  );
}

/** The opponent on one side, what the series pays on the other. */
export function ClubBrief({ brief, C, today }: { brief: ClubSeriesBrief; C: CareerCopy; /** What they play in this series, when it is known. */ today?: StylePick }) {
  const D = C.clubPrep.dossier;
  const d = brief.dossier;
  // What they play is on the plan above: here only that today's plan is not their usual one.
  const usual = d.style && d.style.plays.length === 1 ? { game: d.style.game, plays: d.style.plays[0] } : null;
  const style = usual && today && (today.game !== usual.game || today.plays !== usual.plays) ? D.knownToday(pickText(C, usual), pickText(C, today)) : null;
  const facts = [
    style,
    d.level === "full" && d.likelyKickoff ? `${D.likelyRisk}: ${C.seriesDesk.risks[d.likelyKickoff]}` : null,
    d.level === "full" && d.likelyMark ? D.likelyMark(d.likelyMark) : null,
  ].filter((f): f is string => f !== null);
  return (
    <div className="grid items-start gap-4 lg:grid-cols-2">
      <Panel className="p-4 sm:p-5" aria-labelledby="club-dossier-title">
        <div className="card-head">
          <h2 id="club-dossier-title" className="card-title flex items-center gap-2">
            {D.title}
            {d.level === "full" ? null : <Hint label={D.title}>{D.upgrade}</Hint>}
          </h2>
          {d.tablePos !== null ? <span className="text-sm text-sub">{D.tablePos(d.tablePos)}</span> : null}
        </div>
        {d.theyStudied ? <p className="mb-3 text-[15px] font-semibold text-bad">{D.theyStudied}</p> : null}
        {facts.length > 0 ? <ul className="mb-3 space-y-0.5 text-[15px] text-ink">{facts.map((f) => <li key={f}>{f}</li>)}</ul> : null}
        {d.form.length > 0 ? (
          <div className="flex items-center justify-between gap-x-6 text-[15px] text-sub">
            {D.form}
            <FormMarks form={d.form} C={C} />
          </div>
        ) : null}
        <ul className="mt-3">
          {d.players.map((p) => (
            <li key={p.name} className="flex min-h-10 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-line py-1.5">
              <span className="text-[15px] font-semibold text-ink">{p.name}</span>
              {p.traits?.length ? <span className="flex flex-wrap justify-end gap-1">{p.traits.map((t) => <Badge key={t}>{D.traits[t] ?? t}</Badge>)}</span> : null}
            </li>
          ))}
        </ul>
      </Panel>
      <Panel className="p-4 sm:p-5"><StakesBlock C={C} stakes={brief.stakes} /></Panel>
    </div>
  );
}
