"use client";

/**
 * The profile's numbers. The season: the rating's line with what the season
 * has given. Every season: the four figures that sum a player up, the titles
 * by difficulty as bars, then the rest in three short lists.
 */

import { SEASON_RATING } from "@/config/balance";
import { useCopy } from "@/content/copy";
import type { Difficulty } from "@/engine/types";
import { cx } from "@/lib/util";
import type { PlayerProfile } from "./profileTypes";

const DIFFICULTIES: readonly Difficulty[] = ["easy", "normal", "hard", "legacy"];

const n0 = (n: number) => String(n);

/** The season's rating: its line, and its figures beside it. */
export function SeasonBoard({ profile }: { profile: PlayerProfile }) {
  const { PROFILE_UI: P } = useCopy();
  const { season } = profile;
  return (
    <div className="panel p-4 sm:p-5">
      <h3 className="card-title">{P.ratingHistory}</h3>
      <div className="mt-4 flex flex-col justify-center">
        {season.ratingHistory.length < 2 ? <p className="text-sm text-sub">{P.ratingHistoryEmpty}</p> : <RatingLine history={season.ratingHistory} />}
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-3">
        <Small label={P.peakRating} value={n0(Math.max(season.peakMmr, profile.mmr))} />
        <Small label={P.seasonRuns} value={n0(season.runs)} />
        <Small label={P.seasonTitles} value={n0(season.titles)} gold />
      </dl>
    </div>
  );
}

function Small({ label, value, gold }: { label: string; value: string; gold?: boolean }) {
  return (
    <div className="flex min-w-0 flex-col-reverse justify-end">
      <dt className="mt-1.5 text-[13px] leading-tight text-sub">{label}</dt>
      <dd className={cx("display text-2xl font-bold leading-none tabular-nums sm:text-3xl", gold ? "text-amber-300" : "text-ink")}>{value}</dd>
    </div>
  );
}

/** The season's rating, oldest to newest, with its lowest and highest at the edge. */
function RatingLine({ history }: { history: PlayerProfile["season"]["ratingHistory"] }) {
  const values = [SEASON_RATING.start, ...[...history].reverse().slice(-30).map((p) => p.mmr)];
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(1, max - min);
  const w = 300;
  const h = 100;
  const d = values.map((v, i) => `${i === 0 ? "M" : "L"}${((i / Math.max(1, values.length - 1)) * w).toFixed(1)},${(h - 3 - ((v - min) / span) * (h - 6)).toFixed(1)}`).join(" ");
  return (
    <div className="flex min-h-0 flex-1 gap-3">
      <svg viewBox={`0 0 ${w} ${h}`} className="h-24 min-w-0 flex-1" preserveAspectRatio="none" aria-hidden>
        <path d={d} fill="none" stroke="var(--orange)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="flex shrink-0 flex-col justify-between text-right text-[13px] leading-none tabular-nums text-sub">
        <span>{max}</span>
        <span>{min}</span>
      </div>
    </div>
  );
}

export function LifetimeStats({ profile, titles, extras }: { profile: PlayerProfile; titles: number; extras: boolean }) {
  const { PROFILE_UI: P, DIFFICULTY_LABELS } = useCopy();
  const pct = (n: number) => (profile.runsCompleted > 0 ? `${Math.round((n / profile.runsCompleted) * 100)}%` : P.none);
  const best = [...DIFFICULTIES].reverse().find((d) => profile.wins[d] > 0);
  const most = Math.max(1, ...DIFFICULTIES.map((d) => profile.wins[d]));
  const lists: { title: string; rows: [string, string][] }[] = [
    {
      title: P.statsTournaments,
      rows: [
        [P.playoffRate, pct(profile.playoffAppearances)],
        [P.podiums, n0(profile.podiums)],
        [P.bestClear, best ? DIFFICULTY_LABELS[best].label : P.none],
      ],
    },
    {
      title: P.statsGames,
      rows: [
        [P.gamesWon, n0(profile.gamesWon)],
        [P.swissWins, n0(profile.swissWinsTotal)],
        [P.goals, n0(profile.goalsScored)],
      ],
    },
    {
      title: P.statsActivity,
      rows: extras
        ? [
            [P.missionsDone, n0(profile.missions.completedTotal)],
            [P.quizSolved, n0(profile.quiz.solved)],
            [P.loginBest, n0(profile.login.best)],
            [P.lifetimeXp, n0(profile.lifetime.xp)],
          ]
        : [[P.lifetimeXp, n0(profile.lifetime.xp)]],
    },
  ];
  return (
    <div className="panel overflow-hidden">
      <div className="grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <dl className="grid grid-cols-3 content-center gap-x-3 bg-surface-strong p-4 sm:p-6">
          <Big label={P.runs} value={n0(profile.runsCompleted)} />
          <Big label={P.titles} value={n0(titles)} gold />
          <Big label={P.titleRate} value={pct(titles)} />
        </dl>
        <div className="p-4 max-sm:pb-3 sm:p-6">
          <h3 className="text-[15px] font-semibold text-ink">{P.winsBy}</h3>
          <dl className="mt-3 space-y-2 max-sm:mt-2 max-sm:space-y-1.5">
            {DIFFICULTIES.map((d) => (
              <div key={d} className="grid grid-cols-[5rem_minmax(0,1fr)_2rem] items-center gap-3 text-sm">
                <dt className="text-sub">{DIFFICULTY_LABELS[d].label}</dt>
                <dd className="order-last text-right font-semibold tabular-nums text-ink">{profile.wins[d]}</dd>
                <span aria-hidden className="h-2 overflow-hidden rounded-sm bg-white/[0.07]">
                  <span className="block h-full bg-amber-300" style={{ width: `${(profile.wins[d] / most) * 100}%` }} />
                </span>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="grid gap-x-10 gap-y-6 p-4 max-sm:gap-y-3 max-sm:pt-0 sm:grid-cols-3 sm:p-6">
        {lists.map((l) => (
          <section key={l.title}>
            <h3 className="text-[15px] font-semibold text-ink">{l.title}</h3>
            <dl className="mt-1.5 max-sm:mt-0.5 max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-6">
              {l.rows.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-4 py-1.5 max-sm:gap-2 max-sm:py-1">
                  <dt className="min-w-0 text-sm text-sub">{label}</dt>
                  <dd className="display shrink-0 text-lg font-bold leading-none tabular-nums text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}

function Big({ label, value, gold }: { label: string; value: string; gold?: boolean }) {
  return (
    <div className="flex min-w-0 flex-col-reverse justify-end">
      <dt className="mt-2 text-[13px] max-sm:mt-1 leading-tight text-sub sm:text-[15px]">{label}</dt>
      <dd className={cx("display truncate text-4xl font-bold leading-none tabular-nums max-sm:text-3xl sm:text-6xl", gold ? "text-amber-300" : "text-ink")}>{value}</dd>
    </div>
  );
}
