"use client";

/**
 * v2.3 friends league (Miguel, 17/12: show the groups and the playoffs, a
 * better champion and results, the career's stats): the boards the show adds.
 * The league's stages as a track, the groups as drawn, the leaders as four
 * figures, the final standings, every player's line, and a series' box score.
 * The stats are the duel's box score, which is the career's own.
 */

import { useState, type ReactNode } from "react";
import { useCopy } from "@/content/copy";
import type { LeagueEntrant } from "@/engine/league/leagueRules";
import type { LeagueLeaders, LeaguePlayerLine } from "@/engine/league/leagueStats";
import { cx } from "@/lib/util";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { TrophyIcon } from "@/components/ui/icons";
import { DuelMark } from "@/components/duel/DuelParts";
import type { DuelTeamView } from "@/components/duel/duelTeam";
import type { RlBox, RlLine } from "@/components/match/viewer/viewerApi";
import { seatName } from "./LeagueParts";

/** The league's stages as a track: done in the sub step, the current one in orange, the rest faint. */
export function StageTrack({ stages, current }: { stages: readonly string[]; current: number }) {
  return (
    <div>
      <ol className="flex gap-1.5">
        {stages.map((s, i) => (
          <li key={`${i}:${s}`} className="min-w-0 flex-1" aria-current={i === current ? "step" : undefined}>
            <span className={cx("block h-1 rounded-[1px]", i < current ? "bg-sub/60" : i === current ? "bg-orange" : "bg-line-strong")} aria-hidden />
            {/* A phone has no room for every name: only the current one, under the track. */}
            <span className={cx("kicker mt-1.5 hidden truncate sm:block", i === current ? "text-ink" : i < current ? "text-sub" : "text-faint")}>{s}</span>
          </li>
        ))}
      </ol>
      <p className="kicker mt-1.5 text-ink sm:hidden" aria-hidden>
        {stages[current]}
        <span className="text-faint">{` · ${current + 1}/${stages.length}`}</span>
      </p>
    </div>
  );
}

/** The groups as drawn: a column each, a row per team with its mark and overall. */
export function GroupsBoard({
  groups,
  seats,
  views,
  me,
  side = false,
}: {
  groups: readonly (readonly number[])[];
  seats: readonly LeagueEntrant[];
  views: (DuelTeamView | null)[];
  me: number | null;
  /** v2.3.9: in a side column on desktop (the reveal), the groups stack there. */
  side?: boolean;
}) {
  const { LEAGUE_UI: L } = useCopy();
  return (
    <div className={cx("grid gap-4", groups.length > 1 && "md:grid-cols-2", side && "lg:grid-cols-1")}>
      {groups.map((g, gi) => (
        <section key={gi} className="panel min-w-0 rounded-[12px] p-4 sm:p-5">
          <div className="card-head">
            <h3 className="card-title">{groups.length > 1 ? L.groupName(gi) : L.tableTitle}</h3>
            <span className="text-xs text-faint">{L.teamsCount(g.length)}</span>
          </div>
          <ul>
            {g.map((seat) => (
              <li key={seat} className="flex items-center gap-3 border-t border-line py-2.5 first:border-t-0">
                <DuelMark view={views[seat]} name={seatName(seats, seat)} size="md" />
                <span className="min-w-0 flex-1">
                  <span className="display block truncate text-[15px] font-semibold text-ink">{seatName(seats, seat)}</span>
                  <span className="block text-xs text-faint">{seats[seat]?.bot ? L.bot : seat === me ? L.you : " "}</span>
                </span>
                {views[seat] ? (
                  <span className="text-right">
                    <span className="display block text-xl font-bold leading-none tabular-nums text-ink">{views[seat]!.overall}</span>
                    <span className="kicker text-faint">OVR</span>
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

/** The league's leaders: four figures, each with its player and team. */
export function LeadersBoard({
  leaders,
  seats,
  className,
}: {
  leaders: LeagueLeaders;
  seats: readonly LeagueEntrant[];
  className?: string;
}) {
  const { LEAGUE_UI: L } = useCopy();
  const tiles: { key: keyof LeagueLeaders; line: LeaguePlayerLine | null; figure: (l: LeaguePlayerLine) => string; n: (l: LeaguePlayerLine) => number }[] = [
    { key: "mvp", line: leaders.mvp, figure: (l) => L.ratingText(l.rating), n: () => 0 },
    { key: "goals", line: leaders.goals, figure: (l) => String(l.goals), n: (l) => l.goals },
    { key: "assists", line: leaders.assists, figure: (l) => String(l.assists), n: (l) => l.assists },
    { key: "saves", line: leaders.saves, figure: (l) => String(l.saves), n: (l) => l.saves },
  ];
  return (
    <section className={cx("min-w-0", className)}>
      <h2 className="card-title mb-3">{L.leadersTitle}</h2>
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[12px] border border-line bg-line lg:grid-cols-4">
        {tiles.map((t) => (
          <div key={t.key} className={cx("min-w-0 p-3 sm:p-4", t.key === "mvp" ? "bg-surface-strong" : "bg-surface")}>
            <p className="kicker text-faint">{L.leaders[t.key]}</p>
            {t.line ? (
              <>
                <p className="mt-2 flex items-baseline gap-1.5">
                  <span className="display text-3xl font-bold leading-none tabular-nums text-ink">{t.figure(t.line)}</span>
                  <span className="text-xs text-faint">{L.leaderUnit[t.key](t.n(t.line))}</span>
                </p>
                <p className="display mt-2 truncate text-[15px] font-semibold text-ink">{t.line.name}</p>
                <p className="mt-0.5 truncate text-xs text-sub">{seatName(seats, t.line.seat)}</p>
              </>
            ) : (
              <p className="display mt-2 text-3xl font-bold leading-none text-faint">-</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/** Where every team finished, the champion first. */
export function PlacingsBoard({
  placings,
  seats,
  views,
  me,
}: {
  placings: readonly { seat: number; place: number }[];
  seats: readonly LeagueEntrant[];
  views: (DuelTeamView | null)[];
  me: number | null;
}) {
  const { LEAGUE_UI: L } = useCopy();
  return (
    <section className="panel min-w-0 rounded-[12px] p-4 sm:p-5">
      <h2 className="card-title mb-2">{L.placingsTitle}</h2>
      <ol>
        {placings.map(({ seat, place }) => (
          <li key={seat} className={cx("flex items-center gap-3 border-t border-line py-2.5 first:border-t-0", seat === me && "bg-orange/[0.05]")}>
            <span className={cx("display w-9 shrink-0 text-lg font-bold tabular-nums", place === 1 ? "text-orange-bright" : place <= 3 ? "text-ink" : "text-faint")}>
              {L.place(place)}
            </span>
            <DuelMark view={views[seat]} name={seatName(seats, seat)} size="md" />
            <span className="display min-w-0 flex-1 truncate text-[15px] font-semibold text-ink">{seatName(seats, seat)}</span>
            {place === 1 ? <TrophyIcon className="h-4 w-4 shrink-0 text-orange-bright" /> : null}
            {seat === me ? <Badge tone="orange">{L.you}</Badge> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Every starter of the league, best rating first; the first ten, then all on request. */
export function PlayersTable({ lines, seats, me }: { lines: readonly LeaguePlayerLine[]; seats: readonly LeagueEntrant[]; me: number | null }) {
  const { LEAGUE_UI: L } = useCopy();
  const [all, setAll] = useState(false);
  const shown = all ? lines : lines.slice(0, 10);
  const C = L.statCols;
  const W = L.statColsLong;
  return (
    <section className="panel min-w-0 rounded-[12px] p-4 sm:p-5">
      <div className="card-head">
        <h2 className="card-title">{L.playersTitle}</h2>
      </div>
      <p className="mb-2 text-xs text-faint">{L.playersLine}</p>
      <table className="w-full table-fixed text-left">
        <thead>
          <tr className="kicker text-faint">
            <th className="w-7 py-2 font-medium" scope="col">
              <span className="sr-only">#</span>
            </th>
            <th className="py-2 font-medium" scope="col">
              {C.player}
            </th>
            <StatTh label={C.goals} title={W.goals} />
            <StatTh label={C.assists} title={W.assists} />
            <StatTh label={C.saves} title={W.saves} />
            <StatTh label={C.shots} title={W.shots} className="hidden sm:table-cell" />
            <StatTh label={C.rating} title={W.rating} wide />
          </tr>
        </thead>
        <tbody>
          {shown.map((l, i) => (
            <tr key={l.key} className={cx("border-t border-line", l.seat === me && "bg-orange/[0.05]")}>
              <td className="py-2 text-sm tabular-nums text-faint">{i + 1}</td>
              <td className="min-w-0 py-2">
                <span className="display block truncate text-[15px] font-semibold text-ink">{l.name}</span>
                <span className="block truncate text-xs text-faint">
                  {seatName(seats, l.seat)} · {L.gamesPlayed(l.games)}
                </span>
              </td>
              <StatTd value={l.goals} />
              <StatTd value={l.assists} />
              <StatTd value={l.saves} />
              <StatTd value={l.shots} className="hidden sm:table-cell" />
              <td className="display py-2 text-right text-[15px] font-bold tabular-nums text-ink">{L.ratingText(l.rating)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {lines.length > 10 ? (
        <div className="mt-3 border-t border-line pt-3">
          <Button size="sm" variant="ghost" onClick={() => setAll((v) => !v)} aria-expanded={all}>
            {all ? L.close : L.showAllPlayers(lines.length)}
          </Button>
        </div>
      ) : null}
    </section>
  );
}

function StatTh({ label, title, wide, className }: { label: string; title: string; wide?: boolean; className?: string }) {
  return (
    <th className={cx("py-2 text-right font-medium", wide ? "w-12" : "w-8 sm:w-10", className)} scope="col">
      <abbr title={title} className="no-underline">
        {label}
      </abbr>
    </th>
  );
}

function StatTd({ value, className }: { value: number; className?: string }) {
  return <td className={cx("py-2 text-right text-sm tabular-nums", value > 0 ? "text-ink" : "text-faint", className)}>{value}</td>;
}

/** One row of a box score: a player's line in a game or over the series. */
export interface BoxRow {
  name: string;
  goals: number;
  assists: number;
  saves: number;
  shots: number;
  rating: number;
  mvp: boolean;
}

/** A box score: each team under its mark and colour, a row per player, the best player tagged. */
export function BoxScoreTable({
  title,
  teams,
}: {
  title: string;
  teams: readonly { key: string; name: string; tone: "blue" | "orange"; mark: ReactNode; rows: readonly BoxRow[] }[];
}) {
  const { LEAGUE_UI: L } = useCopy();
  const C = L.statCols;
  const W = L.statColsLong;
  return (
    <section className="min-w-0">
      <h3 className="card-title mb-1">{title}</h3>
      <table className="w-full table-fixed text-left">
        <thead>
          <tr className="kicker text-faint">
            <th className="py-2 font-medium" scope="col">
              {C.player}
            </th>
            <StatTh label={C.goals} title={W.goals} />
            <StatTh label={C.assists} title={W.assists} />
            <StatTh label={C.saves} title={W.saves} />
            <StatTh label={C.shots} title={W.shots} />
            <StatTh label={C.rating} title={W.rating} wide />
          </tr>
        </thead>
        {teams.map((t) => (
          <tbody key={t.key}>
            <tr className="border-t border-line-strong">
              <th colSpan={6} scope="colgroup" className="py-2 text-left font-normal">
                <span className="flex min-w-0 items-center gap-2">
                  <span className={cx("h-3 w-1 shrink-0 rounded-[1px]", t.tone === "orange" ? "bg-orange-bright" : "bg-blue-bright")} aria-hidden />
                  {t.mark}
                  <span className="display truncate text-sm font-semibold text-sub">{t.name}</span>
                </span>
              </th>
            </tr>
            {t.rows.map((r, i) => (
              <tr key={`${t.key}:${i}`} className="border-t border-line">
                <td className="min-w-0 py-2">
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="display truncate text-[15px] font-semibold text-ink">{r.name}</span>
                    {r.mvp ? <Badge tone="gold">{L.mvpTag}</Badge> : null}
                  </span>
                </td>
                <StatTd value={r.goals} />
                <StatTd value={r.assists} />
                <StatTd value={r.saves} />
                <StatTd value={r.shots} />
                <td className="display py-2 text-right text-[15px] font-bold tabular-nums text-ink">{L.ratingText(r.rating)}</td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </section>
  );
}

/**
 * The game's numbers, live (Miguel, 18/12: the career's bars): points, shots, saves, demos and possession, blue
 * on the left and orange on the right as on the pitch, then each player's line. Counts as the viewer plays.
 */
export function GameNumbers({
  title,
  box,
  sides,
}: {
  title: string;
  box: RlBox | null;
  /** [blue, orange]: the side's name and its players in roster order. */
  sides: readonly [{ name: string; players: readonly string[] }, { name: string; players: readonly string[] }];
}) {
  const { LEAGUE_UI: L } = useCopy();
  const b = box?.teams[0];
  const o = box?.teams[1];
  const rows = [
    { key: "points", label: L.stat.points, a: b?.score ?? 0, b: o?.score ?? 0 },
    { key: "shots", label: L.stat.shots, a: b?.shots ?? 0, b: o?.shots ?? 0 },
    { key: "saves", label: L.stat.saves, a: b?.saves ?? 0, b: o?.saves ?? 0 },
    { key: "demos", label: L.stat.demos, a: b?.demos ?? 0, b: o?.demos ?? 0 },
    { key: "possession", label: L.stat.possession, a: Math.round((b?.possession ?? 0) * 100), b: Math.round((o?.possession ?? 0) * 100), pct: true },
  ];
  const C = L.statCols;
  const lines = (team: 0 | 1): (RlLine | null)[] => [0, 1, 2].map((i) => box?.players.find((l) => l.team === team && l.roster === i) ?? null);
  return (
    <section className="min-w-0 rounded-xl border border-line bg-white/[0.015] p-4">
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
        <span className="flex min-w-0 items-center gap-2">
          <span className="h-3 w-1 shrink-0 rounded-[1px] bg-blue-bright" aria-hidden />
          <span className="display truncate text-sm font-semibold text-sub">{sides[0].name}</span>
        </span>
        <h3 className="kicker text-center max-sm:order-first max-sm:col-span-3 max-sm:text-left">{title}</h3>
        <span className="flex min-w-0 items-center justify-end gap-2">
          <span className="display truncate text-sm font-semibold text-sub">{sides[1].name}</span>
          <span className="h-3 w-1 shrink-0 rounded-[1px] bg-orange-bright" aria-hidden />
        </span>
      </div>
      {/* Bars on the left, the players on the right: the panel spans the screen (Miguel, 18/12). */}
      <div className="mt-3 lg:grid lg:grid-cols-2 lg:gap-8">
        <dl className="space-y-2.5">
          {rows.map((r) => (
            <CompareRow key={r.key} label={r.label} a={r.a} b={r.b} pct={r.pct} />
          ))}
        </dl>
        <table className="mt-4 w-full table-fixed self-start text-sm lg:mt-0">
          <thead>
            <tr className="kicker text-faint max-sm:tracking-normal">
              <th scope="col" className="w-[38%] pb-1 text-left font-medium max-sm:w-[34%]">
                <span className="sr-only">{C.player}</span>
              </th>
              <th scope="col" className="pb-1 text-right font-medium">{L.liveCols.points}</th>
              <th scope="col" className="pb-1 text-right font-medium">{C.goals}</th>
              <th scope="col" className="pb-1 text-right font-medium">{C.assists}</th>
              <th scope="col" className="pb-1 text-right font-medium">{C.saves}</th>
              <th scope="col" className="pb-1 text-right font-medium">{C.shots}</th>
              <th scope="col" className="pb-1 text-right font-medium">{L.liveCols.demos}</th>
            </tr>
          </thead>
          {([0, 1] as const).map((team) => {
            const rowsOf = lines(team);
            const best = rowsOf.reduce((m, l, i) => ((l?.score ?? 0) > (rowsOf[m]?.score ?? 0) ? i : m), 0);
            return (
              <tbody key={team}>
                {rowsOf.map((l, i) => (
                  <tr key={i} className={cx("border-t", i === 0 ? "border-line-strong" : "border-line")}>
                    <td className="truncate py-1.5 pr-2">
                      <span className="flex min-w-0 items-center gap-2">
                        <span className={cx("h-2 w-2 shrink-0 rounded-[2px]", team === 0 ? "bg-blue-bright" : "bg-orange-bright")} aria-hidden />
                        <span className={cx("truncate", i === best && (l?.score ?? 0) > 0 ? "display font-semibold text-ink" : "text-ink")}>{sides[team].players[i] ?? ""}</span>
                      </span>
                    </td>
                    <td className="display py-1.5 text-right font-semibold tabular-nums text-ink">{l?.score ?? 0}</td>
                    <td className={cx("py-1.5 text-right tabular-nums", (l?.goals ?? 0) > 0 ? cx("font-semibold", team === 0 ? "text-blue-bright" : "text-orange-bright") : "text-sub")}>
                      {l?.goals ?? 0}
                    </td>
                    <td className="py-1.5 text-right tabular-nums text-sub">{l?.assists ?? 0}</td>
                    <td className="py-1.5 text-right tabular-nums text-sub">{l?.saves ?? 0}</td>
                    <td className="py-1.5 text-right tabular-nums text-sub">{l?.shots ?? 0}</td>
                    <td className="py-1.5 text-right tabular-nums text-sub">{l?.demos ?? 0}</td>
                  </tr>
                ))}
              </tbody>
            );
          })}
        </table>
      </div>
    </section>
  );
}

/** Two counts on one bar: blue's share from the left, orange's from the right (the career's compare row). */
function CompareRow({ label, a, b, pct = false }: { label: string; a: number; b: number; pct?: boolean }) {
  const total = a + b;
  const shareA = total > 0 ? a / total : 0.5;
  return (
    <div>
      <div className="grid grid-cols-[3rem_minmax(0,1fr)_3rem] items-baseline">
        <dd className={cx("display text-left text-base font-semibold tabular-nums", a > b ? "text-ink" : "text-sub")}>
          {a}
          {pct ? "%" : ""}
        </dd>
        <dt className="kicker text-center">{label}</dt>
        <dd className={cx("display text-right text-base font-semibold tabular-nums", b > a ? "text-ink" : "text-sub")}>
          {b}
          {pct ? "%" : ""}
        </dd>
      </div>
      <div className="mt-1 flex h-1 gap-0.5 overflow-hidden rounded-[1px]" aria-hidden>
        <span className={cx("h-full transition-[width] duration-300 motion-reduce:transition-none", total > 0 ? "bg-blue-bright" : "bg-line-strong")} style={{ width: `${shareA * 100}%` }} />
        <span className={cx("h-full flex-1", total > 0 ? "bg-orange-bright" : "bg-line-strong")} />
      </div>
    </div>
  );
}
