"use client";

/**
 * v2.3 friends league: the pieces the league's screens share. A team is its
 * mark, its name and its cards (the duel's `DuelMark` and `GameCard`), a table
 * is rows under hairlines, a series is a score with the winner in ink and the
 * loser in the faint step, the bracket is columns of series.
 */

import { useMemo, useState, type ReactNode } from "react";
import { useCopy } from "@/content/copy";
import { parseTeam } from "@/engine/duelLink";
import { isKnownDuelTeam } from "@/engine/duelMatch";
import type { DuelMode, DuelTeamCards } from "@/engine/duelRules";
import type { LeagueEntrant, LeagueSetup } from "@/engine/league/leagueRules";
import type { LeagueSeries, StandingRow } from "@/engine/league/leagueSim";
import { cx } from "@/lib/util";
import { GameCard } from "@/components/cards/GameCard";
import { rosterSlots } from "@/components/cards/rosterView";
import { Button } from "@/components/ui/Button";
import { TrophyIcon } from "@/components/ui/icons";
import { Modal } from "@/components/ui/Modal";
import { DuelMark } from "@/components/duel/DuelParts";
import { duelTeamRoster, duelTeamView, type DuelTeamView } from "@/components/duel/duelTeam";

/**
 * A team as the classic draft's results show it (Miguel, 18/12): the three player cards whole on the pitch, the
 * middle one raised, then the coach, the sub and the org in the same columns (none in Quick).
 */
export function TeamField({
  team,
  setup,
  showOverall,
  className,
  bench: withBench = true,
  cards = "fluid",
}: {
  team: string | DuelTeamCards | null | undefined;
  setup: LeagueSetup;
  /** Defaults to the league's rule (a hidden-overall league hides them until the reveal). */
  showOverall?: boolean;
  className?: string;
  /** v2.3.9: the players only (the matchup before game 1 has no room for the staff). */
  bench?: boolean;
  /** v2.3.9 (Miguel, 19/12: "as cartas estão pequenas e o número enorme, deve mostrar a carta normal"): `fixed` lays the
   *  cards at their own small size (`GameCard size="sm"`, 8 rem) instead of stretching them to the column, so the
   *  card keeps its proportions wherever the field sits. */
  cards?: "fluid" | "fixed";
}) {
  const mode = setup.rules.mode;
  const slots = useMemo(() => {
    if (!team) return null;
    const t = typeof team === "string" ? parseTeam(team, mode) : team;
    return t && isKnownDuelTeam(t, mode) ? rosterSlots(duelTeamRoster(t)) : null;
  }, [team, mode]);
  if (!slots) return null;
  const ovr = showOverall ?? setup.rules.showOverall;
  const bench = withBench ? slots.slice(3) : [];
  if (cards === "fixed") {
    return (
      <div className={cx("w-fit", className)}>
        <div className="field rounded-2xl px-3 pb-3 pt-2">
          <div className="relative z-[1] grid grid-cols-[repeat(3,8rem)] items-start gap-2">
            {slots.slice(0, 3).map((s, i) => (
              <div key={s.slot} className={cx(i !== 1 && "mt-6")}>
                {s.card ? <GameCard card={s.card} showOverall={ovr} size="sm" /> : null}
              </div>
            ))}
          </div>
        </div>
        {bench.some((s) => s.card) ? (
          <div className="mt-2 grid grid-cols-[repeat(3,8rem)] items-start gap-2 px-3">
            {bench.map((s) => (
              <div key={s.slot}>{s.card ? <GameCard card={s.card} showOverall={ovr} size="sm" /> : null}</div>
            ))}
          </div>
        ) : null}
      </div>
    );
  }
  return (
    <div className={className}>
      <div className="field rounded-2xl p-2 sm:p-5">
        {/* Above the pitch's lines and goal boxes (the field's pseudo-elements are positioned). */}
        <div className="relative z-[1] grid grid-cols-3 items-start gap-1.5 sm:gap-3">
          {slots.slice(0, 3).map((s, i) => (
            <div key={s.slot} className={cx(i !== 1 && "mt-5 sm:mt-8")}>
              {s.card ? <GameCard card={s.card} showOverall={ovr} size="md" fluid /> : null}
            </div>
          ))}
        </div>
      </div>
      {bench.some((s) => s.card) ? (
        // The staff a size below the players (Miguel, 18/12: the players are the team's highlight).
        <div className="mx-auto mt-3 grid w-4/5 grid-cols-3 items-start gap-1.5 sm:gap-3">
          {bench.map((s) => (
            <div key={s.slot}>{s.card ? <GameCard card={s.card} showOverall={ovr} size="md" fluid /> : null}</div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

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

/** One series as a row: both sides, the score in a small box (games, or goals in a single game), and Watch. */
export function SeriesRow({
  match,
  seats,
  views,
  me,
  onWatch,
  live,
  hidden,
  note,
  liveScore,
}: {
  match: LeagueSeries;
  seats: readonly LeagueEntrant[];
  views: (DuelTeamView | null)[];
  me: number | null;
  onWatch?: (m: LeagueSeries) => void;
  /** Playing right now (a live round): the score box turns blue. */
  live?: boolean;
  /** Not revealed yet: no score. */
  hidden?: boolean;
  /** A short state beside the watch button (the game on now, finished). */
  note?: ReactNode;
  /** v2.3.7: the score so far of a series on air (seat A first), shown while its result is still hidden. */
  liveScore?: [number, number] | null;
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
  const action = Boolean(onWatch) || Boolean(note);
  return (
    <div
      className={cx(
        "grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-2 gap-y-2 border-t border-line py-3 first:border-t-0 sm:gap-x-4",
        action && "sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_8.5rem]",
      )}
    >
      {side(match.a, "left")}
      <span className={cx("flex min-w-[4.75rem] flex-col items-center rounded-[7px] border px-2 py-1", live ? "border-blue-bright" : "border-line")}>
        <span className="display text-xl font-bold leading-tight tabular-nums text-ink">
          {hidden && liveScore ? (
            <>
              <span>{liveScore[0]}</span>
              <span className="px-1 text-faint">-</span>
              <span>{liveScore[1]}</span>
            </>
          ) : hidden ? (
            <span className="text-faint">-</span>
          ) : (
            <>
              <span className={match.winner === match.a ? "text-ink" : "text-faint"}>{score[0]}</span>
              <span className="px-1 text-faint">-</span>
              <span className={match.winner === match.b ? "text-ink" : "text-faint"}>{score[1]}</span>
            </>
          )}
        </span>
        <span className="kicker text-faint">
          {L.bo(match.bestOf)}
          {!hidden && single && g?.overtime ? " · OT" : ""}
        </span>
      </span>
      {side(match.b, "right")}
      {action ? (
        <div className="col-span-3 flex items-center justify-center gap-3 sm:col-span-1 sm:flex-col sm:items-end sm:gap-1">
          {onWatch ? (
            <Button size="sm" variant={live ? "primary" : "ghost"} onClick={() => onWatch(match)}>
              {L.watch}
            </Button>
          ) : null}
          {note ? <span className="text-xs text-faint">{note}</span> : null}
        </div>
      ) : null}
    </div>
  );
}

/**
 * The playoffs as a bracket: a column per round joined by hairlines, and the champion's slot at the end.
 * Rounds not revealed show their slots empty. On a phone the rounds stack, one under the other.
 */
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
  champion = null,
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
  /** The champion, once the final is out. */
  champion?: number | null;
}) {
  const { LEAGUE_UI: L } = useCopy();
  const cell = (m: LeagueSeries, ri: number) => (
    <BracketCell
      key={m.id}
      match={m}
      shown={ri < decided}
      known={ri < knownRounds}
      seats={seats}
      views={views}
      me={me}
      tbd={L.tbd}
      onWatch={ri < knownRounds ? onWatch : undefined}
      live={watching === m.id}
      watchLabel={L.watch}
    />
  );
  const championSlot = (
    <div className={cx("rounded-xl border bg-surface px-3 py-3", champion !== null ? "border-orange" : "border-line")}>
      <TrophyIcon className={cx("h-5 w-5", champion !== null ? "text-orange-bright" : "text-faint")} />
      {champion !== null ? (
        <span className="mt-2 flex min-w-0 items-center gap-2">
          <DuelMark view={views[champion]} name={seatName(seats, champion)} size="md" />
          <span className="display min-w-0 truncate text-[15px] font-semibold text-ink">{seatName(seats, champion)}</span>
        </span>
      ) : (
        <span className="mt-2 block text-sm text-faint">{L.tbd}</span>
      )}
    </div>
  );
  return (
    <>
      {/* Phone: the rounds one under the other. */}
      <div className="space-y-4 sm:hidden">
        {rounds.map((round, ri) => (
          <section key={ri}>
            <h4 className="kicker mb-2 text-faint">{names[ri]}</h4>
            <div className="space-y-2">{round.map((m) => cell(m, ri))}</div>
          </section>
        ))}
        <section>
          <h4 className="kicker mb-2 text-faint">{L.championTitle}</h4>
          {championSlot}
        </section>
      </div>
      {/* From sm: columns joined by hairlines. */}
      <div className="hidden overflow-x-auto pb-1 sm:block">
        <div className="grid min-w-[36rem] gap-6" style={{ gridTemplateColumns: `repeat(${rounds.length}, minmax(0, 1fr)) minmax(0, 0.8fr)` }}>
          {rounds.map((round, ri) => (
            <section key={ri} className="flex min-w-0 flex-col">
              <h4 className="kicker mb-2 text-faint">{names[ri]}</h4>
              <div className="flex flex-1 flex-col">
                {round.map((m, i) => (
                  <div key={m.id} className="relative flex flex-1 items-center py-1.5">
                    {ri > 0 ? <span className="absolute -left-3 top-1/2 w-3 border-t border-line-strong" aria-hidden /> : null}
                    <div className="w-full">{cell(m, ri)}</div>
                    <span className="absolute -right-3 top-1/2 w-3 border-t border-line-strong" aria-hidden />
                    {i % 2 === 0 && round.length > 1 ? <span className="absolute -right-3 top-1/2 h-full w-3 border-r border-line-strong" aria-hidden /> : null}
                  </div>
                ))}
              </div>
            </section>
          ))}
          <section className="flex min-w-0 flex-col">
            <h4 className="kicker mb-2 text-faint">{L.championTitle}</h4>
            <div className="relative flex flex-1 items-center py-1.5">
              <span className="absolute -left-3 top-1/2 w-3 border-t border-line-strong" aria-hidden />
              <div className="w-full">{championSlot}</div>
            </div>
          </section>
        </div>
      </div>
    </>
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
    <div className="flex min-h-11 items-center gap-2 px-3 py-1.5">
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
  notes,
  pending = null,
}: {
  label: string;
  options: readonly { id: T; text: string; hint?: string }[];
  value: T;
  onChange: (v: T) => void;
  disabled?: boolean;
  className?: string;
  /** A short note in an option's corner (a vote count, "1/2"). */
  notes?: Partial<Record<string, string>>;
  /** The option this screen asked for and is waiting on (an orange hairline). */
  pending?: T | null;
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
            "display relative min-h-11 min-w-11 flex-auto px-3 text-sm font-semibold tabular-nums whitespace-nowrap transition-colors",
            value === o.id ? "bg-white/[0.08] text-ink" : "text-sub hover:text-ink",
            pending === o.id && "shadow-[inset_0_0_0_1px_var(--orange)] text-ink",
            disabled && "cursor-not-allowed hover:text-sub",
          )}
        >
          {o.text}
          {/* A vote count sits in the corner: the option keeps its width (Miguel, 18/12: the votes broke the row). */}
          {notes?.[String(o.id)] ? (
            <span className="pointer-events-none absolute right-1 top-1 text-[10px] font-semibold leading-none text-orange-bright">{notes[String(o.id)]}</span>
          ) : null}
        </button>
      ))}
    </div>
  );
}

/**
 * v2.3.7 (Miguel, 19/12: "see the other people's teams and cards"): the teams as rows (mark, name, players,
 * overall); a row opens that team on the field, whole cards, in a dialog. `grid` lays the rows in columns.
 */
export function TeamsList({
  seats,
  views,
  order,
  mine,
  title,
  setup,
  showOverall,
  grid = false,
}: {
  seats: readonly LeagueEntrant[];
  views: (DuelTeamView | null)[];
  order: readonly number[];
  mine: number | null;
  title: string;
  setup: LeagueSetup;
  /** Defaults to the league's rule (a hidden-overall league hides them until the reveal). */
  showOverall?: boolean;
  grid?: boolean;
}) {
  const { LEAGUE_UI: L } = useCopy();
  const [open, setOpen] = useState<number | null>(null);
  const ovr = showOverall ?? setup.rules.showOverall;
  const shown = open !== null ? seats[open] : null;
  return (
    <section className="panel min-w-0 rounded-[12px] p-4 sm:p-5">
      <h2 className="card-title mb-1">{title}</h2>
      <ul className={cx(grid && "grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3")}>
        {order.map((i) => (
          <li key={seats[i].id} className={cx("border-t border-line", !grid && "first:border-t-0")}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={L.seeTeam(seatName(seats, i))}
              className="flex w-full items-center gap-3 rounded-[7px] py-2.5 text-left transition-colors hover:bg-white/[0.03] focus-visible:bg-white/[0.04]"
            >
              <DuelMark view={views[i]} name={seatName(seats, i)} size="md" />
              <span className="min-w-0 flex-1">
                <span className="display block truncate text-[15px] font-semibold text-ink">
                  {seatName(seats, i)}
                  {i === mine ? <span className="ml-2 text-xs font-medium text-orange-bright">{L.you}</span> : null}
                  {seats[i].bot ? <span className="ml-2 text-xs font-medium text-faint">{L.bot}</span> : null}
                </span>
                <span className="block truncate text-xs text-faint">{views[i]?.players.map((c) => c.name).join(" · ") ?? ""}</span>
              </span>
              {views[i] && ovr ? <span className="display text-lg font-bold tabular-nums text-ink">{views[i]!.overall}</span> : null}
              <span className="kicker shrink-0 text-faint">{L.seeCards}</span>
            </button>
          </li>
        ))}
      </ul>
      <Modal open={shown !== null} title={shown ? seatName(seats, open!) : ""} onClose={() => setOpen(null)} wide>
        {shown ? (
          <div>
            {views[open!] && ovr ? (
              <p className="mb-3 text-sm text-sub">
                <span className="display text-2xl font-bold tabular-nums text-ink">{views[open!]!.overall}</span> {L.overallLabel}
              </p>
            ) : null}
            <TeamField team={shown.team} setup={setup} showOverall={ovr} />
          </div>
        ) : null}
      </Modal>
    </section>
  );
}

/**
 * v2.3.9 (Miguel, 19/12: "no lugar da tabela, em grid, todos os times, com o campo e as cartas"): every team on
 * its field, the viewer's own first and framed in orange. The reveal's main column.
 */
export function TeamsFieldGrid({
  seats,
  views,
  mine,
  setup,
}: {
  seats: readonly LeagueEntrant[];
  views: (DuelTeamView | null)[];
  mine: number | null;
  setup: LeagueSetup;
}) {
  const { LEAGUE_UI: L } = useCopy();
  const order = mine === null ? seats.map((_, i) => i) : [mine, ...seats.map((_, i) => i).filter((i) => i !== mine)];
  return (
    <div className="grid gap-4 sm:grid-cols-[repeat(auto-fill,minmax(24.5rem,1fr))]">
      {order.map((i) => (
        <section key={seats[i].id} className={cx("panel min-w-0 rounded-[12px] p-3 sm:p-4", i === mine && "border-orange")}>
          <div className="mb-2.5 flex items-center gap-2.5">
            <DuelMark view={views[i]} name={seatName(seats, i)} size="md" />
            <h3 className="display min-w-0 flex-1 truncate text-lg font-semibold text-ink">
              {seatName(seats, i)}
              {i === mine ? <span className="ml-2 text-xs font-medium text-orange-bright">{L.you}</span> : null}
              {seats[i].bot ? <span className="ml-2 text-xs font-medium text-faint">{L.bot}</span> : null}
            </h3>
            {views[i] ? <span className="display text-2xl font-bold tabular-nums text-ink">{views[i]!.overall}</span> : null}
          </div>
          {/* Fixed-size cards from 640 px, the whole field at 85 % (`zoom` keeps the card's proportions), so two teams
              sit in a row of the reveal's 849 px column; a phone keeps the field across. */}
          <div className="hidden sm:block [zoom:0.85]">
            <TeamField team={seats[i].team} setup={setup} showOverall cards="fixed" className="mx-auto" />
          </div>
          <TeamField team={seats[i].team} setup={setup} showOverall className="sm:hidden" />
        </section>
      ))}
    </div>
  );
}
