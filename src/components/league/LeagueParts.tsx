"use client";

/**
 * v2.3 friends league: the pieces the league's screens share. A team is its
 * mark, its name and its cards (the duel's `DuelMark` and `GameCard`), a table
 * is rows under hairlines, a series is a score with the winner in ink and the
 * loser in the faint step, the bracket is columns of series.
 */

import { useMemo, type ReactNode } from "react";
import { useCopy } from "@/content/copy";
import type { DuelMode } from "@/engine/duelRules";
import type { LeagueEntrant } from "@/engine/league/leagueRules";
import type { LeagueSeries, StandingRow } from "@/engine/league/leagueSim";
import { cx } from "@/lib/util";
import { GameCard } from "@/components/cards/GameCard";
import { Button } from "@/components/ui/Button";
import { DuelMark } from "@/components/duel/DuelParts";
import { duelTeamView, type DuelTeamView } from "@/components/duel/duelTeam";

/** The cards and figures of every seat's team (null for a seat with no team). */
export function useTeamViews(seats: readonly LeagueEntrant[], mode: DuelMode): (DuelTeamView | null)[] {
  return useMemo(
    () =>
      seats.map((s) => {
        if (!s.team) return null;
        try {
          return duelTeamView(s.team, mode);
        } catch {
          return null;
        }
      }),
    [seats, mode],
  );
}

export const seatName = (seats: readonly LeagueEntrant[], i: number): string => seats[i]?.name || `#${i + 1}`;

/** A team as the league shows it: the mark, the name, the overall, and its three players as cards. */
export function TeamCard({
  view,
  name,
  showOverall,
  tag,
  mine,
  delayMs,
  className,
}: {
  view: DuelTeamView | null;
  name: string;
  showOverall: boolean;
  tag?: ReactNode;
  mine?: boolean;
  delayMs?: number;
  className?: string;
}) {
  const { LEAGUE_UI: L } = useCopy();
  return (
    <article
      className={cx("panel-strong card-texture min-w-0 rounded-[14px] p-3 sm:p-4", mine && "border-orange", delayMs !== undefined && "rise-in", className)}
      style={delayMs !== undefined ? { animationDelay: `${delayMs}ms` } : undefined}
    >
      <header className="flex items-center gap-3">
        <DuelMark view={view} name={name} size="md" />
        <div className="min-w-0 flex-1">
          <p className="display truncate text-[17px] font-semibold leading-tight text-ink">{name}</p>
          {tag ? <div className="mt-1 flex flex-wrap gap-1.5">{tag}</div> : null}
        </div>
        {view ? (
          <div className="shrink-0 text-right">
            <p className="display text-2xl font-bold leading-none text-ink tabular-nums">{view.overall}</p>
            <p className="kicker mt-1 text-faint">{L.teamOverall}</p>
          </div>
        ) : null}
      </header>
      {view ? (
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {view.players.map((card) => (
            <div key={card.refId} className="min-w-0">
              <GameCard card={card} showOverall={showOverall} size="sm" fluid lite tilt="off" />
            </div>
          ))}
        </div>
      ) : null}
    </article>
  );
}

/** A table: place, mark and name, then the figures; the places that go on are marked. */
export function StandingsTable({
  title,
  rows,
  seats,
  views,
  qualify,
  me,
}: {
  title: string;
  rows: StandingRow[];
  seats: readonly LeagueEntrant[];
  views: (DuelTeamView | null)[];
  qualify: number;
  me: number | null;
}) {
  const { LEAGUE_UI: L } = useCopy();
  const signed = (n: number) => (n > 0 ? `+${n}` : String(n));
  return (
    <div className="min-w-0">
      <div className="card-head">
        <h3 className="card-title">{title}</h3>
        {qualify > 0 ? (
          <span className="flex items-center gap-1.5 text-xs text-faint">
            <span className="h-2 w-2 rounded-[1px] bg-good" aria-hidden /> {L.qualifies}
          </span>
        ) : null}
      </div>
      <table className="w-full table-fixed text-left">
        <thead>
          <tr className="kicker text-faint">
            <th className="w-7 py-2 font-medium" scope="col">
              <span className="sr-only">#</span>
            </th>
            <th className="py-2 font-medium" scope="col">
              {L.col.team}
            </th>
            <th className="w-8 py-2 text-right font-medium" scope="col">
              {L.col.played}
            </th>
            <th className="w-8 py-2 text-right font-medium" scope="col">
              {L.col.wins}
            </th>
            <th className="w-8 py-2 text-right font-medium" scope="col">
              {L.col.losses}
            </th>
            <th className="w-10 py-2 text-right font-medium" scope="col">
              {L.col.games}
            </th>
            <th className="hidden w-11 py-2 text-right font-medium sm:table-cell" scope="col">
              {L.col.goals}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => {
            const q = i < qualify;
            return (
              <tr key={r.seat} className={cx("border-t border-line", me === r.seat && "bg-orange/[0.05]")}>
                <td className="py-2.5">
                  <span className={cx("display inline-flex h-6 w-6 items-center justify-center rounded-[3px] text-xs font-semibold tabular-nums", q ? "bg-good/15 text-good" : "text-faint")}>
                    {i + 1}
                  </span>
                </td>
                <td className="min-w-0 py-2.5">
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="hidden sm:inline-flex">
                      <DuelMark view={views[r.seat]} name={seatName(seats, r.seat)} size="md" />
                    </span>
                    <span className="display truncate text-[15px] font-semibold text-ink">{seatName(seats, r.seat)}</span>
                  </span>
                </td>
                <td className="py-2.5 text-right text-sm tabular-nums text-sub">{r.played}</td>
                <td className="display py-2.5 text-right text-[15px] font-semibold tabular-nums text-ink">{r.wins}</td>
                <td className="py-2.5 text-right text-sm tabular-nums text-sub">{r.losses}</td>
                <td className="py-2.5 text-right text-sm tabular-nums text-sub">{signed(r.gamesFor - r.gamesAgainst)}</td>
                <td className="hidden py-2.5 text-right text-sm tabular-nums text-faint sm:table-cell">{signed(r.goalsFor - r.goalsAgainst)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** One series as a row: both sides, the score (games, or goals in a single game), and Watch. */
export function SeriesRow({
  match,
  seats,
  views,
  me,
  onWatch,
  live,
  hidden,
  note,
}: {
  match: LeagueSeries;
  seats: readonly LeagueEntrant[];
  views: (DuelTeamView | null)[];
  me: number | null;
  onWatch?: (m: LeagueSeries) => void;
  /** Playing right now (a live round). */
  live?: boolean;
  /** Not revealed yet: no score. */
  hidden?: boolean;
  /** A short state beside the watch button (the game on now, finished). */
  note?: ReactNode;
}) {
  const { LEAGUE_UI: L } = useCopy();
  const single = match.bestOf === 1;
  const g = match.series.games[0];
  const score: [number, number] = single && g ? g.final : match.score;
  const won = (seat: number) => !hidden && match.winner === seat;
  const side = (seat: number, align: "left" | "right") => (
    <span className={cx("flex min-w-0 items-center gap-2", align === "right" && "flex-row-reverse text-right")}>
      <DuelMark view={views[seat]} name={seatName(seats, seat)} size="md" />
      <span
        className={cx(
          "display min-w-0 truncate text-[15px] font-semibold",
          hidden ? "text-ink" : won(seat) ? "text-ink" : "text-faint",
          me === seat && "underline decoration-orange decoration-2 underline-offset-4",
        )}
      >
        {seatName(seats, seat)}
      </span>
    </span>
  );
  return (
    <div className={cx("grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 border-t border-line py-2.5 sm:gap-4", live && "bg-blue/[0.06]")}>
      {side(match.a, "left")}
      <span className="flex flex-col items-center">
        <span className="display min-w-[4.5rem] text-center text-xl font-bold tabular-nums text-ink">
          {hidden ? "-" : (
            <>
              <span className={match.winner === match.a ? "text-ink" : "text-faint"}>{score[0]}</span>
              <span className="px-1.5 text-faint">-</span>
              <span className={match.winner === match.b ? "text-ink" : "text-faint"}>{score[1]}</span>
            </>
          )}
        </span>
        <span className="kicker text-faint">
          {L.bo(match.bestOf)}
          {!hidden && single && g?.overtime ? ` · OT` : ""}
        </span>
      </span>
      <span className="flex min-w-0 items-center justify-end gap-2">
        {side(match.b, "right")}
      </span>
      {/* An undecided series is the one to watch: its button stays (the viewer hides the result). */}
      {onWatch || note ? (
        <div className="col-span-3 flex items-center justify-center gap-3">
          {note ? <span className="text-xs text-faint">{note}</span> : null}
          {onWatch ? (
            <Button size="sm" variant={live ? "primary" : "ghost"} onClick={() => onWatch(match)}>
              {L.watch}
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/** The playoffs as columns of series; rounds not revealed show their slots empty. */
export function Bracket({
  rounds,
  known: knownRounds,
  decided,
  names,
  seats,
  views,
  me,
  onWatch,
  watching,
}: {
  rounds: LeagueSeries[][];
  /** Rounds whose sides are shown. */
  known: number;
  /** Rounds whose results are shown. */
  decided: number;
  names: string[];
  seats: readonly LeagueEntrant[];
  views: (DuelTeamView | null)[];
  me: number | null;
  onWatch?: (m: LeagueSeries) => void;
  watching?: string | null;
}) {
  const { LEAGUE_UI: L } = useCopy();
  return (
    <div className="-mx-1 overflow-x-auto px-1 pb-1">
      <div className="grid min-w-[36rem] gap-3" style={{ gridTemplateColumns: `repeat(${rounds.length}, minmax(0, 1fr))` }}>
        {rounds.map((round, ri) => {
          const shown = ri < decided;
          const known = ri < knownRounds;
          return (
            <section key={ri} className="flex min-w-0 flex-col">
              <h4 className="kicker mb-2 text-faint">{names[ri]}</h4>
              <div className="flex flex-1 flex-col justify-around gap-3">
                {round.map((m) => (
                  <BracketCell
                    key={m.id}
                    match={m}
                    shown={shown}
                    known={known}
                    seats={seats}
                    views={views}
                    me={me}
                    tbd={L.tbd}
                    onWatch={known ? onWatch : undefined}
                    live={watching === m.id}
                    watchLabel={L.watch}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function BracketCell({
  match,
  shown,
  known,
  seats,
  views,
  me,
  tbd,
  onWatch,
  live,
  watchLabel,
}: {
  match: LeagueSeries;
  shown: boolean;
  known: boolean;
  seats: readonly LeagueEntrant[];
  views: (DuelTeamView | null)[];
  me: number | null;
  tbd: string;
  onWatch?: (m: LeagueSeries) => void;
  live: boolean;
  watchLabel: string;
}) {
  const line = (seat: number, games: number) => (
    <div className="flex items-center gap-2 px-3 py-2">
      {known ? (
        <>
          <DuelMark view={views[seat]} name={seatName(seats, seat)} size="md" />
          <span className={cx("display min-w-0 flex-1 truncate text-sm font-semibold", !shown || match.winner === seat ? "text-ink" : "text-faint", me === seat && "underline decoration-orange decoration-2 underline-offset-4")}>
            {seatName(seats, seat)}
          </span>
        </>
      ) : (
        <span className="min-w-0 flex-1 truncate text-sm text-faint">{tbd}</span>
      )}
      <span className={cx("display w-5 text-right text-lg font-bold tabular-nums", shown && match.winner === seat ? "text-ink" : "text-faint")}>{shown ? games : ""}</span>
    </div>
  );
  return (
    <div className={cx("overflow-hidden rounded-xl border bg-surface", live ? "border-blue-bright" : "border-line")}>
      {line(match.a, match.score[0])}
      <div className="border-t border-line" />
      {line(match.b, match.score[1])}
      {onWatch ? (
        <button
          type="button"
          onClick={() => onWatch(match)}
          className="kicker flex min-h-11 w-full items-center justify-center border-t border-line text-blue-bright hover:bg-white/[0.03]"
        >
          {watchLabel}
        </button>
      ) : null}
    </div>
  );
}

/** A series as pips: each side's wins in its colour up to the wins it needs. */
export function LeaguePips({ a, b, bestOf, label }: { a: number; b: number; bestOf: number; label: string }) {
  const target = Math.ceil(bestOf / 2);
  const row = (wins: number, tone: "blue" | "orange", reverse?: boolean) => (
    <span className={cx("flex gap-1", reverse && "flex-row-reverse")}>
      {Array.from({ length: target }, (_, i) => (
        <span key={i} className={cx("h-2 w-4 rounded-[1px]", i < wins ? (tone === "orange" ? "bg-orange-bright" : "bg-blue-bright") : "bg-line-strong")} />
      ))}
    </span>
  );
  return (
    <span className="flex items-center gap-3" role="img" aria-label={label}>
      {row(a, "blue", true)}
      <span className="display text-sm font-bold tabular-nums text-ink" aria-hidden>
        {a}-{b}
      </span>
      {row(b, "orange")}
    </span>
  );
}

/** A row of options, one pressed (the league's speeds, series lengths). */
export function Segmented<T extends string | number>({
  label,
  options,
  value,
  onChange,
  disabled = false,
  className,
}: {
  label: string;
  options: readonly { id: T; text: string; hint?: string }[];
  value: T;
  onChange: (v: T) => void;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <div className={cx("flex overflow-hidden rounded-[7px] border border-line", disabled && "opacity-60", className)} role="group" aria-label={label}>
      {options.map((o) => (
        <button
          key={String(o.id)}
          type="button"
          aria-pressed={value === o.id}
          aria-label={o.hint ? `${o.text}. ${o.hint}` : undefined}
          disabled={disabled}
          onClick={() => onChange(o.id)}
          className={cx(
            "display min-h-11 min-w-11 flex-1 px-3 text-sm font-semibold tabular-nums transition-colors",
            value === o.id ? "bg-white/[0.08] text-ink" : "text-sub hover:text-ink",
            disabled && "cursor-not-allowed hover:text-sub",
          )}
        >
          {o.text}
        </button>
      ))}
    </div>
  );
}
