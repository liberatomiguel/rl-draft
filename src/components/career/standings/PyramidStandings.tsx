"use client";

/**
 * Club era rc.3 (front C, SPEC-PYRAMID §4.2): the regional pyramid on the
 * Standings screen. The Regional Cup as a bracket (the user's path across the
 * rounds, then one round's ties with the upsets marked) and the Regional
 * Series as a points table with its three cut lines (the Cup seats, the League
 * Opens seeds, the Series Finals: dashed while projected, tags once made).
 * Both are the game's own competitions, and their scope line says so.
 */

import { useState } from "react";
import { CAREER_CLUB } from "@/config/balance";
import type { CareerSave } from "@/engine/career/types";
import { dateOfDay } from "@/engine/career/calendar";
import { useCareerCopy, type CareerCopy } from "@/content/careerCopy";
import { cx } from "@/lib/util";
import { Badge } from "@/components/ui/Badge";
import { TrophyIcon } from "@/components/ui/icons";
import { OrgMark } from "@/components/career/OrgMark";
import { TeamStars } from "@/components/career/TeamStars";
import { nameOfRef } from "@/components/career/careerUi";
import { formatDateShort, formatDateTiny } from "@/components/career/dateText";
import { underlineTab, UNDERLINE_STRIP } from "@/components/career/hub/hubShared";
import { cupBracketViewOf, type CupBracketView, type CupRoundView, type CupTieView, type SeriesTableView } from "@/components/career/clubPyramidView";
import { clubSeasonOf } from "@/components/career/clubRaceView";
import { Panel } from "@/components/ui/Panel";
import type { Region } from "@/engine/types";

const USER_ROW = "border-y border-orange/45 shadow-[inset_0_1px_0_rgb(255_106_26_/_0.45)]";

const dateText = (C: CareerCopy, save: CareerSave, day: number, tiny = false) =>
  (tiny ? formatDateTiny : formatDateShort)(C.dates, dateOfDay(save.clock.seasonIndex, day, save));

// ---------------------------------------------------------------------------
// The hero: the user's own Cup run / Series standing (three figures)
// ---------------------------------------------------------------------------

function userTieOf(view: CupBracketView): { round: CupRoundView; tie: CupTieView } | null {
  const r = view.user.round ? view.rounds[view.user.round - 1] : null;
  const tie = r?.ties.find((t) => t.user);
  return r && tie ? { round: r, tie } : null;
}

export function CupHero({ save, view }: { save: CareerSave; view: CupBracketView }) {
  const C = useCareerCopy();
  const P = C.clubEra.pyramid;
  const S = P.cupStatus;
  const u = view.user;
  const roundName = (n: number | null) => (n ? P.cupRound(view.rounds[n - 1]?.left ?? 0) : "");
  const status =
    u.status === "champion"
      ? S.champion
      : u.status === "alive"
        ? S.alive(roundName(u.round))
        : u.status === "out"
          ? S.out(roundName(u.round))
          : u.status === "drawPending"
            ? S.drawPending(dateText(C, save, view.drawDay, true))
            : S.notIn;
  const tone = u.status === "champion" ? "text-amber-300" : u.status === "alive" ? "text-good" : u.status === "out" ? "text-bad" : "text-sub";
  const next = u.status === "alive" ? userTieOf(view) : null;
  const opp = next ? (next.tie.a === "user" ? next.tie.b : next.tie.a) : null;
  return (
    <dl className="grid min-w-0 grid-cols-2 items-start gap-x-4 gap-y-3 border-t border-line pt-3 sm:grid-cols-3 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
      <div className="col-span-2 min-w-0 sm:col-span-1">
        <dt className="kicker">{C.clubEra.race.tabs.cup}</dt>
        <dd className={cx("display mt-1 text-2xl font-bold leading-tight", tone)}>{status}</dd>
      </div>
      <div className="min-w-0">
        <dt className="kicker">{P.cupNext}</dt>
        {next ? (
          <dd className="mt-1 flex min-w-0 items-center gap-2">
            {opp ? <OrgMark save={save} orgRef={opp} size="sm" className="shrink-0" /> : null}
            <span className="min-w-0">
              <span className="display block truncate text-[15px] font-semibold text-ink">{opp ? nameOfRef(save, opp) : P.tbd}</span>
              <span className="block text-xs text-sub">{dateText(C, save, next.round.day)}</span>
            </span>
          </dd>
        ) : (
          <dd className="mt-1 text-sm text-sub">–</dd>
        )}
      </div>
      <div className="min-w-0">
        <dt className="kicker">{P.cupWinner}</dt>
        {view.champion ? (
          <dd className="mt-1 flex min-w-0 items-center gap-2">
            <TrophyIcon className="h-4 w-4 shrink-0 text-amber-300" />
            <span className="display truncate text-[15px] font-semibold text-ink">{nameOfRef(save, view.champion)}</span>
          </dd>
        ) : (
          <dd className="mt-1 text-sm text-sub">{dateText(C, save, view.rounds[view.rounds.length - 1].day)}</dd>
        )}
      </div>
    </dl>
  );
}

export function SeriesHero({ save, view }: { save: CareerSave; view: SeriesTableView }) {
  const C = useCareerCopy();
  const P = C.clubEra.pyramid;
  const me = view.rows.find((r) => r.user) ?? null;
  return (
    <dl className="grid min-w-0 grid-cols-2 items-start gap-x-4 gap-y-3 border-t border-line pt-3 sm:grid-cols-3 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
      <div className="col-span-2 min-w-0 sm:col-span-1">
        <dt className="kicker">{P.seriesRank}</dt>
        {view.partner || !me ? (
          <dd className="mt-1 text-sm leading-snug text-sub">{P.seriesNoPoints}</dd>
        ) : (
          <dd className="display mt-1 whitespace-nowrap text-3xl font-bold tabular-nums leading-none text-ink">
            {me.points > 0 ? P.result.place(me.rank) : "–"}
            <span className="ml-2 text-lg font-semibold text-sub">{me.points}</span>
          </dd>
        )}
      </div>
      <div className="min-w-0">
        <dt className="kicker">{P.stopWins}</dt>
        <dd className="display mt-1 text-xl font-bold tabular-nums leading-tight text-ink">{view.userWins}</dd>
      </div>
      <div className="min-w-0">
        <dt className="kicker">{P.nextStop}</dt>
        <dd className="mt-1 text-sm leading-snug text-ink">
          {view.next ? `${P.seriesStop(view.next.stop, view.stopsTotal)} · ${dateText(C, save, view.next.day, true)}` : P.seriesFinals}
        </dd>
        <dd className="mt-0.5 text-xs text-sub">{P.stopsDone(view.stopsPlayed, view.stopsTotal)}</dd>
      </div>
    </dl>
  );
}

// ---------------------------------------------------------------------------
// The Regional Cup bracket
// ---------------------------------------------------------------------------

/** The user's path: one step per round, its opponent and result (won green, lost red, next orange). */
function CupPath({ save, view }: { save: CareerSave; view: CupBracketView }) {
  const C = useCareerCopy();
  const P = C.clubEra.pyramid;
  if (view.user.status === "notIn" || view.user.status === "drawPending") return null;
  return (
    <ol className="mb-5 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${view.rounds.length}, minmax(0, 1fr))` }} aria-label={C.clubEra.race.tabs.cup}>
      {view.rounds.map((r) => {
        const tie = r.ties.find((t) => t.user) ?? null;
        const opp = tie ? (tie.a === "user" ? tie.b : tie.a) : null;
        const won = tie?.winner === "user";
        const lost = Boolean(tie?.winner && tie.winner !== "user");
        const next = !tie?.winner && r.round === view.user.round && view.user.status === "alive";
        return (
          <li
            key={r.round}
            className={cx(
              "flex min-w-0 flex-col items-center gap-1 rounded-lg border px-1 py-2 text-center",
              won ? "border-good/40 bg-good/[0.06]" : lost ? "border-bad/40 bg-bad/[0.06]" : next ? "border-orange bg-white/[0.04]" : "border-line bg-white/[0.02]",
            )}
            title={opp ? nameOfRef(save, opp) : undefined}
          >
            <span className="kicker">{P.cupShort(r.left)}</span>
            {opp ? <OrgMark save={save} orgRef={opp} size="sm" /> : <span className="h-8 w-8 rounded-full border border-dashed border-line-strong" aria-hidden />}
            <span className={cx("display text-[11px] font-semibold uppercase", won ? "text-good" : lost ? "text-bad" : next ? "text-orange-bright" : "text-faint")}>
              {won ? P.won : lost ? P.lost : next ? dateText(C, save, r.day, true) : "–"}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function TieSide({ save, ref, tie, from, round, onOpenOrg }: { save: CareerSave; ref: string | null; tie: CupTieView; from?: [string, string] | null; round: number; onOpenOrg: (ref: string) => void }) {
  if (!ref) return <FromSide save={save} from={from} round={round} className="min-h-9 text-sm" />;
  const lost = Boolean(tie.winner && tie.winner !== ref);
  const won = tie.winner === ref;
  const user = ref === "user";
  return (
    <button
      type="button"
      disabled={user}
      onClick={() => onOpenOrg(ref)}
      className="flex min-h-9 w-full min-w-0 items-center gap-2 px-2 text-left hover:bg-white/[0.04] disabled:hover:bg-transparent"
    >
      <OrgMark save={save} orgRef={ref} size="xs" className={cx("shrink-0", lost && "opacity-50")} />
      <span
        className={cx(
          "min-w-0 flex-1 truncate text-sm",
          user ? "display font-bold text-ink" : won ? "font-semibold text-ink" : lost ? "text-faint" : "text-sub",
        )}
      >
        {nameOfRef(save, ref)}
      </span>
      {won ? <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-good" aria-hidden /> : null}
    </button>
  );
}

/** rc4 F1 (R369): one side of a tie on the whole bracket (compact: the mark, the name, the winner's dot). */
/**
 * rc.5 (R438): a side not known yet. On the fixed bracket it names the tie it
 * comes from (both marks, "A / B"); deeper, "To be decided"; on an open draw, "To be drawn".
 */
function FromSide({ save, from, round, className }: { save: CareerSave; from?: [string, string] | null; round: number; className: string }) {
  const C = useCareerCopy();
  const P = C.clubEra.pyramid;
  if (!from) return <span className={cx("flex items-center px-2 text-faint", className)}>{CAREER_CLUB.pyramid.cup.fixedBracket && round > 1 ? P.tbdBracket : P.tbd}</span>;
  const [a, b] = from.map((r) => nameOfRef(save, r));
  return (
    <span className={cx("flex min-w-0 items-center gap-1.5 px-2 text-faint", className)} title={P.winnerOf(a, b)}>
      <span className="flex shrink-0 -space-x-1.5" aria-hidden>
        <OrgMark save={save} orgRef={from[0]} size="xs" className="opacity-60" />
        <OrgMark save={save} orgRef={from[1]} size="xs" className="opacity-60" />
      </span>
      <span className="sr-only">{P.winnerOf(a, b)}</span>
      <span className="min-w-0 flex-1 truncate" aria-hidden>
        {a} / {b}
      </span>
    </span>
  );
}

function BoardSide({ save, ref, tie, from, round, onOpenOrg }: { save: CareerSave; ref: string | null; tie: CupTieView; from?: [string, string] | null; round: number; onOpenOrg: (ref: string) => void }) {
  if (!ref) return <FromSide save={save} from={from} round={round} className="h-7 text-xs" />;
  const won = tie.winner === ref;
  const lost = Boolean(tie.winner && !won);
  const user = ref === "user";
  return (
    <button
      type="button"
      disabled={user}
      onClick={() => onOpenOrg(ref)}
      className="flex h-7 w-full min-w-0 items-center gap-1.5 px-2 text-left hover:bg-white/[0.04] disabled:hover:bg-transparent"
    >
      <OrgMark save={save} orgRef={ref} size="xs" className={cx("shrink-0", lost && "opacity-50")} />
      <span className={cx("min-w-0 flex-1 truncate text-xs", user ? "display font-bold text-ink" : won ? "font-semibold text-ink" : lost ? "text-faint" : "text-sub")}>
        {nameOfRef(save, ref)}
      </span>
      {won ? <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-good" aria-hidden /> : null}
    </button>
  );
}

/**
 * rc4 F1 (R369): the whole Regional Cup, first round to final, side by side.
 * rc.5 (R438): the bracket is fixed, so a side not known yet names the tie it
 * comes from ("A / B") and the path to the final reads from round 1. The
 * user's ties carry the orange hairline; the winners their dot; an upset its
 * tag. Scrolls sideways on a phone. Exported: the cup's event screen shows it too.
 */
export function CupBoard({ save, view, onOpenOrg }: { save: CareerSave; view: CupBracketView; onOpenOrg: (ref: string) => void }) {
  const C = useCareerCopy();
  const P = C.clubEra.pyramid;
  return (
    <div className="-mx-1 overflow-x-auto px-1 pb-2">
      <ol className="flex min-w-max items-stretch gap-3" aria-label={C.clubEra.race.tabs.cup}>
        {view.rounds.map((r) => (
          <li key={r.round} className="flex w-40 shrink-0 flex-col">
            <div className="mb-2">
              <p className={cx("kicker", r.round === view.user.round && view.user.status === "alive" && "text-orange-bright")}>{P.cupRound(r.left)}</p>
              <p className="text-[11px] text-faint">{dateText(C, save, r.day, true)}</p>
            </div>
            <ul className="flex flex-1 flex-col justify-around gap-1.5">
              {r.ties.map((tie, i) => (
                <li
                  key={i}
                  className={cx(
                    "relative divide-y divide-line rounded-md border bg-white/[0.02]",
                    tie.user ? "border-orange/70 shadow-[inset_0_0_0_1px_rgb(255_106_26_/_0.25)]" : r.drawn ? "border-line" : "border-dashed border-line",
                  )}
                >
                  <BoardSide save={save} ref={tie.a} tie={tie} from={tie.fromA} round={r.round} onOpenOrg={onOpenOrg} />
                  <BoardSide save={save} ref={tie.b} tie={tie} from={tie.fromB} round={r.round} onOpenOrg={onOpenOrg} />
                  {tie.upset ? (
                    <span className="display absolute -top-2 right-1.5 rounded-sm bg-raised px-1 text-[9px] font-bold uppercase tracking-wider text-orange-bright">{P.upset}</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </li>
        ))}
        {/* The champion's slot closes the bracket. */}
        <li className="flex w-36 shrink-0 flex-col">
          <p className="kicker mb-2">{P.cupWinner}</p>
          <div className="flex flex-1 items-center">
            {view.champion ? (
              <span className="flex min-w-0 items-center gap-2 rounded-md border border-amber-400/50 px-2 py-1.5">
                <TrophyIcon className="h-4 w-4 shrink-0 text-amber-300" />
                <OrgMark save={save} orgRef={view.champion} size="xs" className="shrink-0" />
                <span className="display min-w-0 truncate text-xs font-bold text-ink">{nameOfRef(save, view.champion)}</span>
              </span>
            ) : (
              <span className="flex h-8 w-full items-center justify-center rounded-md border border-dashed border-line text-[11px] text-faint">
                {dateText(C, save, view.rounds[view.rounds.length - 1].day, true)}
              </span>
            )}
          </div>
        </li>
      </ol>
    </div>
  );
}

/**
 * rc.5 (R438, Miguel 07/12: "pense em um jogo de copa do brasil, você joga
 * sabendo qual o chaveamento completo"): the cup tie's lobby shows the whole
 * bracket, this tie in it, the way to the final after it.
 */
export function CupEventBoard({ save, region, onOpenOrg }: { save: CareerSave; region: Region; onOpenOrg: (ref: string) => void }) {
  const C = useCareerCopy();
  const club = clubSeasonOf(save);
  const view = club ? cupBracketViewOf(save, club, region) : null;
  if (!view || view.rounds.length === 0) return null;
  return (
    <Panel className="rise-in p-4">
      <p className="kicker mb-3">{C.clubEra.race.tabs.cup}</p>
      <CupBoard save={save} view={view} onOpenOrg={onOpenOrg} />
    </Panel>
  );
}

export function CupBracket({ save, view, onOpenOrg }: { save: CareerSave; view: CupBracketView; onOpenOrg: (ref: string) => void }) {
  const C = useCareerCopy();
  const P = C.clubEra.pyramid;
  const lastPlayed = view.rounds.filter((r) => r.played).length;
  const fallback = view.user.round ?? Math.min(view.rounds.length, Math.max(1, lastPlayed + (view.rounds[lastPlayed]?.drawn ? 1 : 0)));
  const [picked, setPicked] = useState<number | null>(null);
  const shown = view.rounds[(picked ?? fallback) - 1] ?? view.rounds[0];
  return (
    <div>
      <CupPath save={save} view={view} />
      {/* rc4 F1 (R369): the whole bracket, first round to final, before one round's detail. */}
      <CupBoard save={save} view={view} onOpenOrg={onOpenOrg} />
      <div className={cx(UNDERLINE_STRIP, "mb-3 mt-5 gap-3 overflow-x-auto sm:gap-5")} role="tablist" aria-label={C.clubEra.race.tabs.cup}>
        {view.rounds.map((r) => (
          <button
            key={r.round}
            type="button"
            role="tab"
            aria-selected={r.round === shown.round}
            onClick={() => setPicked(r.round)}
            className={cx(underlineTab(r.round === shown.round), "shrink-0 max-sm:min-h-11")}
          >
            <span className="sm:hidden">{P.cupShort(r.left)}</span>
            <span className="max-sm:hidden">{P.cupRound(r.left)}</span>
          </button>
        ))}
      </div>
      <p className="mb-3 text-xs text-sub">{dateText(C, save, shown.day)}</p>
      {!shown.drawn ? (
        <div>
          <p className="text-sm text-sub">{P.tbd}</p>
          {/* The clubs still in, waiting for the draw. */}
          {shown.pool.length > 0 ? (
            <ul className="mt-3 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
              {shown.pool.map((ref) => (
                <li key={ref} className={cx("flex min-h-9 min-w-0 items-center gap-2 border-b border-line px-1", ref === "user" && USER_ROW)}>
                  <OrgMark save={save} orgRef={ref} size="xs" className="shrink-0" />
                  <span className={cx("min-w-0 truncate text-sm", ref === "user" ? "display font-bold text-ink" : "text-sub")}>{nameOfRef(save, ref)}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : (
        <ul className={cx("grid gap-x-6 gap-y-2", shown.ties.length > 1 && "sm:grid-cols-2")}>
          {shown.ties.map((tie, i) => (
            <li
              key={i}
              className={cx(
                "relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-lg border py-1",
                tie.user ? cx(USER_ROW, "border-x-0 rounded-none") : "border-line",
              )}
            >
              <div className="min-w-0 divide-y divide-line">
                <TieSide save={save} ref={tie.a} tie={tie} from={tie.fromA} round={shown.round} onOpenOrg={onOpenOrg} />
                <TieSide save={save} ref={tie.b} tie={tie} from={tie.fromB} round={shown.round} onOpenOrg={onOpenOrg} />
              </div>
              <div className="pr-2">{tie.upset ? <Badge tone="orange">{P.upset}</Badge> : null}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// The Regional Series points table
// ---------------------------------------------------------------------------

const SERIES_CAP = 16;

function SeriesCut({ labels }: { labels: string[] }) {
  return (
    <tr aria-hidden>
      <td colSpan={4} className="border-b-2 border-dashed border-blue/60 px-3 pb-1 pt-1">
        <span className="kicker block text-right text-blue-bright">{labels.join(" · ")}</span>
      </td>
    </tr>
  );
}

export function SeriesTable({ save, view, stars, onOpenOrg }: { save: CareerSave; view: SeriesTableView; stars: number; onOpenOrg: (ref: string) => void }) {
  const C = useCareerCopy();
  const P = C.clubEra.pyramid;
  const [all, setAll] = useState(false);
  const started = view.rows.some((r) => r.points > 0);
  // The projected lines, by the rank they are drawn under (two can share one).
  const cuts = new Map<number, string[]>();
  for (const key of ["opens", "cup", "finals"] as const) {
    const at = view.lines[key];
    if (at) cuts.set(at, [...(cuts.get(at) ?? []), P.seriesLines[key]]);
  }
  const me = view.rows.find((r) => r.user);
  const capped = !all && view.rows.length > SERIES_CAP + 2;
  const rows = capped ? view.rows.filter((r) => r.rank <= SERIES_CAP || r.user) : view.rows;
  const trs: React.ReactNode[] = [];
  let prev = 0;
  for (const row of rows) {
    if (capped && row.rank > prev + 1) {
      trs.push(
        <tr key={`gap:${row.ref}`} aria-hidden>
          <td colSpan={4} className="py-1 text-center text-xs text-faint">···</td>
        </tr>,
      );
    }
    prev = row.rank;
    const tags = (["cup", "seeded", "finals"] as const).filter((k) => row[k]);
    trs.push(
      <tr
        key={row.ref}
        tabIndex={row.user ? undefined : 0}
        onClick={row.user ? undefined : () => onOpenOrg(row.ref)}
        onKeyDown={
          row.user
            ? undefined
            : (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onOpenOrg(row.ref);
                }
              }
        }
        className={cx(
          "border-b transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-bright",
          row.user ? USER_ROW : "cursor-pointer border-line hover:bg-white/[0.04]",
        )}
      >
        <td className="w-9 px-1 py-2.5 text-center sm:w-12 sm:px-2">
          <span className={cx("display text-base font-bold leading-none", row.user ? "text-ink" : "text-sub")}>{started ? row.rank : "–"}</span>
        </td>
        <td className="w-full max-w-0 px-1 py-2.5 sm:px-2">
          <span className="flex min-w-0 items-center gap-2.5">
            <OrgMark save={save} orgRef={row.ref} className="shrink-0" />
            <span className="min-w-0 flex-1">
              <span className={cx("block truncate", row.user ? "display text-[15px] font-bold text-ink" : "text-sm text-ink")}>{nameOfRef(save, row.ref)}</span>
              <span className="mt-1 flex flex-wrap items-center gap-1.5">
                <TeamStars stars={row.user ? stars : (save.world.orgs[row.ref]?.stars ?? 0)} size="xs" />
                {view.champion === row.ref ? <TrophyIcon className="h-3.5 w-3.5 text-amber-300" /> : null}
                {tags.map((k) => (
                  <Badge key={k} tone={k === "finals" ? "gold" : "blue"} className="shrink-0">
                    {P.seriesTags[k]}
                  </Badge>
                ))}
              </span>
            </span>
          </span>
        </td>
        <td className="hidden whitespace-nowrap px-2 py-2.5 text-right text-sm tabular-nums text-sub sm:table-cell">{row.wins > 0 ? row.wins : "–"}</td>
        <td className="whitespace-nowrap py-2.5 pl-2 pr-1 text-right sm:px-3">
          <span className="display text-xl font-bold tabular-nums leading-none text-ink">{row.points}</span>
        </td>
      </tr>,
    );
    const cut = cuts.get(row.rank);
    if (cut && row.rank < view.rows.length) trs.push(<SeriesCut key={`cut:${row.rank}`} labels={cut} />);
  }
  return (
    <div>
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-line-strong">
            <th className="kicker w-10 px-2 pb-2 text-center">#</th>
            <th aria-label={C.standings.title} className="px-2 pb-2" />
            <th className="kicker hidden whitespace-nowrap px-2 pb-2 text-right sm:table-cell">{P.stopWins}</th>
            <th className="kicker px-3 pb-2 text-right">{C.clubEra.race.pts}</th>
          </tr>
        </thead>
        <tbody>{trs}</tbody>
      </table>
      {view.rows.length > SERIES_CAP + 2 ? (
        <button type="button" onClick={() => setAll((v) => !v)} className="mt-3 min-h-11 text-xs font-semibold text-blue-bright underline-offset-4 hover:underline sm:min-h-0">
          {all ? P.showLess : P.showAll(view.rows.length)}
        </button>
      ) : null}
      {!started && !me ? <p className="mt-3 text-sm text-sub">{P.noPoints}</p> : null}
    </div>
  );
}
