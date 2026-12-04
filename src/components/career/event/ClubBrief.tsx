"use client";

/**
 * Club era rc.3 (front C, SPEC-PYRAMID §3.2–§3.5): the pre-series screen's
 * club brief, inside the plan step of an official club series
 * (`clubSeriesBriefOf`; null keeps today's report). The dossier at the
 * week's level (basic: the probable pair; full: the style, every trait,
 * their likely plan; "they studied you"), what is at stake with the match
 * weight, and the team talk as three cards.
 */

import type { CareerCopy } from "@/content/careerCopy";
import type { TeamTalk } from "@/engine/career/clubPrep";
import { TEAM_TALKS } from "@/engine/career/clubPrep";
import { cx } from "@/lib/util";
import type { ClubSeriesBrief } from "@/store/clubPrepFlow";
import { StakesBlock, WeightMark } from "@/components/career/hub/ClubPrepParts";
import { Badge } from "@/components/ui/Badge";

function FormMarks({ form, C }: { form: readonly ("W" | "L")[]; C: CareerCopy }) {
  if (!form.length) return <span className="text-sm text-faint">{C.clubPrep.dossier.formEmpty}</span>;
  const R = C.clubEra.digest;
  return (
    <span className="flex gap-1" role="img" aria-label={form.map((f) => (f === "W" ? R.won : R.lost)).join(", ")}>
      {form.map((f, i) => (
        <span
          key={i}
          aria-hidden
          className={cx(
            "display flex h-6 w-6 items-center justify-center rounded-[3px] text-xs font-semibold",
            f === "W" ? "bg-good/15 text-good" : "bg-bad/15 text-bad",
          )}
        >
          {f === "W" ? R.won.charAt(0) : R.lost.charAt(0)}
        </span>
      ))}
    </span>
  );
}

export function ClubBriefDossier({ brief, C, today }: { brief: ClubSeriesBrief; C: CareerCopy; today?: string }) {
  const P = C.clubPrep;
  const D = P.dossier;
  const d = brief.dossier;
  const styleName = (s: string) => (C.seriesDesk.styles as Record<string, string>)[s] ?? s;
  // A full dossier also reads the style they set for this series (the plan's matchup line says the same).
  const style = d.style
    ? "known" in d.style
      ? today && today !== d.style.known
        ? D.knownToday(styleName(d.style.known), styleName(today))
        : D.known(styleName(d.style.known))
      : D.probable(styleName(d.style.probable[0]), styleName(d.style.probable[1]))
    : null;
  return (
    <section aria-labelledby="club-dossier-title" className="min-w-0">
      <div className="flex flex-wrap items-center gap-2">
        <h3 id="club-dossier-title" className="card-title">{D.title}</h3>
        <Badge tone={d.level === "full" ? "blue" : "neutral"}>{d.level === "full" ? D.full : D.basic}</Badge>
      </div>
      {d.theyStudied ? <p className="mt-1.5 text-sm font-semibold text-bad">{D.theyStudied}</p> : null}

      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
        <div className="min-w-0">
          <dt className="kicker">{D.rating}</dt>
          <dd className="display mt-1 text-2xl font-bold leading-none tabular-nums text-ink">{d.rating}</dd>
        </div>
        <div className="min-w-0">
          <dt className="kicker">{D.form}</dt>
          <dd className="mt-1">
            <FormMarks form={d.form} C={C} />
          </dd>
        </div>
        {d.tablePos !== null ? (
          <div className="min-w-0">
            <dt className="kicker">{P.stakes.table}</dt>
            <dd className="mt-1 text-sm text-ink">{D.tablePos(d.tablePos)}</dd>
          </div>
        ) : null}
        {d.star ? (
          <div className="min-w-0">
            <dt className="kicker">{D.star}</dt>
            <dd className="display mt-1 truncate text-[15px] font-semibold text-ink">{d.star}</dd>
          </div>
        ) : null}
      </dl>

      {style ? (
        <p className="mt-3 text-sm">
          <span className="kicker mr-2">{D.style}</span>
          <span className={d.level === "full" ? "font-semibold text-ink" : "text-ink"}>{style}</span>
        </p>
      ) : null}

      {/* The players: their traits when known (full dossier, or faced in the last two seasons). */}
      <div className="mt-3 border-t border-line">
        {d.players.map((p) => (
          <div key={p.name} className="flex min-h-10 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-line py-1.5 last:border-b-0">
            <span className="display text-[15px] font-semibold text-ink">{p.name}</span>
            <span className="flex flex-wrap justify-end gap-1">
              {p.traits === null ? (
                <span className="text-xs text-faint">{D.traitsUnknown}</span>
              ) : p.traits.length === 0 ? (
                <span className="text-xs text-faint">{D.noTraits}</span>
              ) : (
                p.traits.map((t) => <Badge key={t}>{D.traits[t] ?? t}</Badge>)
              )}
            </span>
          </div>
        ))}
      </div>

      {d.level === "full" ? (
        <dl className="mt-3 grid gap-x-4 gap-y-2 sm:grid-cols-2">
          {d.likelyKickoff ? (
            <div>
              <dt className="kicker">{D.likelyRisk}</dt>
              <dd className="mt-0.5 text-sm text-ink">{C.seriesDesk.risks[d.likelyKickoff]}</dd>
            </div>
          ) : null}
          <div>
            <dt className="kicker">{C.seriesDesk.shutDown}</dt>
            <dd className="mt-0.5 text-sm text-ink">{d.likelyMark ? D.likelyMark(d.likelyMark) : D.noMark}</dd>
          </div>
        </dl>
      ) : (
        <p className="mt-3 text-xs text-faint">{D.upgrade}</p>
      )}
    </section>
  );
}

/** The stakes and the weight, the brief's right-hand column. */
export function ClubBriefStakes({ brief, C }: { brief: ClubSeriesBrief; C: CareerCopy }) {
  return (
    <div className="min-w-0">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="kicker">{C.clubPrep.weight.label}</span>
        <WeightMark weight={brief.weight} C={C} />
      </div>
      <StakesBlock C={C} stakes={brief.stakes} />
    </div>
  );
}

/** The team talk as three cards; the coach's pick is preselected and tagged until the player picks one. */
export function TalkCards({ brief, C, onPick }: { brief: ClubSeriesBrief; C: CareerCopy; onPick: (talk: TeamTalk) => void }) {
  const T = C.clubPrep.talk;
  return (
    <fieldset className="min-w-0">
      <legend className="kicker mb-2">{T.label}</legend>
      <div role="radiogroup" aria-label={T.label} className="grid gap-2 sm:grid-cols-3">
        {TEAM_TALKS.map((t) => {
          const active = brief.talk === t;
          return (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onPick(t)}
              className={cx(
                "card-texture flex min-h-11 min-w-0 flex-col rounded-xl border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-bright",
                active ? "border-orange bg-white/[0.04]" : "border-line-strong bg-white/[0.02] hover:border-ink/40",
              )}
            >
              <span className="flex items-start justify-between gap-2">
                <span className="display text-[15px] font-semibold leading-tight text-ink">{T[t]}</span>
                {active && brief.talkByCoach ? <span className="kicker shrink-0">{C.seriesDesk.coachPick}</span> : null}
              </span>
              <span className="mt-1.5 text-xs leading-snug text-sub">{T.hint[t]}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
