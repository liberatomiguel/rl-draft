"use client";

/**
 * Club era rc.3 (SPEC-PYRAMID §3.2–§3.5): what an official club series adds to
 * the plan. The team talk is a call of the plan; the dossier at the week's
 * level (basic: the probable pair; full: the style, every trait, their likely
 * plan) and the stakes are the report under it.
 */

import type { CareerCopy } from "@/content/careerCopy";
import type { TeamTalk } from "@/engine/career/clubPrep";
import { TEAM_TALKS } from "@/engine/career/clubPrep";
import { cx } from "@/lib/util";
import type { ClubSeriesBrief } from "@/store/clubPrepFlow";
import { StakesBlock } from "@/components/career/hub/ClubPrepParts";
import { Badge } from "@/components/ui/Badge";
import { Hint } from "@/components/ui/Hint";
import { Panel } from "@/components/ui/Panel";
import { OPTION, PlanSection } from "./PlanBoard";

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
export function ClubBrief({ brief, C, today }: { brief: ClubSeriesBrief; C: CareerCopy; /** The style they set for this series (a full dossier reads it). */ today?: string }) {
  const D = C.clubPrep.dossier;
  const d = brief.dossier;
  const styleName = (s: string) => (C.seriesDesk.styles as Record<string, string>)[s] ?? s;
  const style = d.style
    ? "known" in d.style
      ? today && today !== d.style.known
        ? D.knownToday(styleName(d.style.known), styleName(today))
        : D.known(styleName(d.style.known))
      : D.probable(styleName(d.style.probable[0]), styleName(d.style.probable[1]))
    : null;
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
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
          <ul className="space-y-0.5 text-[15px] text-ink">{facts.map((f) => <li key={f}>{f}</li>)}</ul>
          {d.form.length > 0 ? <FormMarks form={d.form} C={C} /> : null}
        </div>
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

/** The team talk: the coach's pick is preselected and tagged until the player picks one. */
export function TalkOptions({ brief, C, onPick }: { brief: ClubSeriesBrief; C: CareerCopy; onPick: (talk: TeamTalk) => void }) {
  const T = C.clubPrep.talk;
  return (
    <PlanSection label={T.label} help={<>{TEAM_TALKS.map((t) => <span key={t} className="mb-1.5 block last:mb-0"><span className="font-semibold">{T[t]}</span>: {T.hint[t]}</span>)}</>}>
      <div role="radiogroup" aria-label={T.label} className="grid gap-2 sm:grid-cols-3">
        {TEAM_TALKS.map((t) => (
          <button key={t} type="button" role="radio" aria-checked={brief.talk === t} onClick={() => onPick(t)} className={cx(OPTION(brief.talk === t), "flex min-h-12 items-center justify-between gap-2 px-3 py-2")}>
            <span className="text-[15px] font-semibold leading-tight text-ink">{T[t]}</span>
            {brief.talk === t && brief.talkByCoach ? <Badge className="shrink-0">{C.seriesDesk.coachPick}</Badge> : null}
          </button>
        ))}
      </div>
    </PlanSection>
  );
}
