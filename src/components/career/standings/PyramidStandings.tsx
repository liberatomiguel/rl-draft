"use client";

/**
 * Club era: the regional pyramid on the Standings screen. The Regional Cup is
 * a bracket (a phone reads one round at a time) and the Regional Series a
 * points table with its cuts. The cup's event screen shows the same bracket.
 */

import { useState } from "react";
import type { CareerSave } from "@/engine/career/types";
import type { Region } from "@/engine/types";
import { dateOfDay } from "@/engine/career/calendar";
import { useCareerCopy, type CareerCopy } from "@/content/careerCopy";
import { cx } from "@/lib/util";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { TrophyIcon } from "@/components/ui/icons";
import { OrgMark } from "@/components/career/OrgMark";
import { nameOfRef } from "@/components/career/careerUi";
import { formatDateTiny } from "@/components/career/dateText";
import { cupBracketViewOf, type CupBracketView, type CupRoundView, type CupTieView, type SeriesTableView } from "@/components/career/clubPyramidView";
import { clubSeasonOf } from "@/components/career/clubRaceView";
import { ClubGrid, CutRow, LEAD_CELL, StandingsTable, TeamRow } from "./StandingsParts";

const dateText = (C: CareerCopy, save: CareerSave, day: number) => formatDateTiny(C.dates, dateOfDay(save.clock.seasonIndex, day, save));

// ---------------------------------------------------------------------------
// The club's own Cup run
// ---------------------------------------------------------------------------

export function userTieOf(view: CupBracketView): { round: CupRoundView; tie: CupTieView } | null {
  const r = view.user.round ? view.rounds[view.user.round - 1] : null;
  const tie = r?.ties.find((t) => t.user);
  return r && tie ? { round: r, tie } : null;
}

export function cupStatusOf(C: CareerCopy, save: CareerSave, view: CupBracketView): string {
  const P = C.clubEra.pyramid;
  const S = P.cupStatus;
  const round = view.user.round ? P.cupRound(view.rounds[view.user.round - 1]?.left ?? 0) : "";
  switch (view.user.status) {
    case "champion":
      return S.champion;
    case "alive":
      return S.alive(round);
    case "out":
      return S.out(round);
    case "drawPending":
      return S.drawPending(dateText(C, save, view.drawDay));
    default:
      return S.notIn;
  }
}

// ---------------------------------------------------------------------------
// The Regional Cup bracket
// ---------------------------------------------------------------------------

/** One side of a tie. A side not known yet shows the two clubs it comes from. */
function Side({ save, orgRef, tie, from, tall, onOpen }: { save: CareerSave; orgRef: string | null; tie: CupTieView; from?: [string, string] | null; tall?: boolean; onOpen: (ref: string) => void }) {
  const C = useCareerCopy();
  const P = C.clubEra.pyramid;
  const height = tall ? "h-11 gap-3 px-3 text-[15px]" : "h-8 gap-2 px-2.5 text-[13px]";
  if (!orgRef) {
    const label = from ? P.winnerOf(nameOfRef(save, from[0]), nameOfRef(save, from[1])) : undefined;
    return (
      <span className={cx("flex items-center", height)} title={label}>
        {from ? from.map((ref) => <OrgMark key={ref} save={save} orgRef={ref} size="xs" className="opacity-50" />) : null}
        <span className="sr-only">{label ?? P.tbdBracket}</span>
      </span>
    );
  }
  const lost = Boolean(tie.winner && tie.winner !== orgRef);
  return (
    <button
      type="button"
      disabled={orgRef === "user"}
      onClick={() => onOpen(orgRef)}
      className={cx("flex w-full min-w-0 items-center rounded-md text-left transition-colors enabled:hover:bg-white/[0.06]", height, lost ? "text-faint" : tie.winner ? "font-semibold text-ink" : "text-ink")}
    >
      <OrgMark save={save} orgRef={orgRef} size="xs" className={cx("shrink-0", lost && "opacity-50")} />
      <span className="min-w-0 truncate">{nameOfRef(save, orgRef)}</span>
    </button>
  );
}

function Tie({ save, tie, tall, onOpen }: { save: CareerSave; tie: CupTieView; tall?: boolean; onOpen: (ref: string) => void }) {
  const C = useCareerCopy();
  return (
    <div className={cx("relative rounded-lg border border-line", tie.user ? "bg-picked" : "bg-white/[0.03]")}>
      <Side save={save} orgRef={tie.a} tie={tie} from={tie.fromA} tall={tall} onOpen={onOpen} />
      <Side save={save} orgRef={tie.b} tie={tie} from={tie.fromB} tall={tall} onOpen={onOpen} />
      {tie.upset ? <Badge tone="orange" className="absolute right-1.5 top-1.5">{C.clubEra.pyramid.upset}</Badge> : null}
    </div>
  );
}

/** A phone opens a big round on this many ties, the club's own half first. */
const TIES_PHONE = 8;

/** The Cup on a phone: one round at a time, its ties two by two. */
function CupRounds({ save, view, onOpen }: { save: CareerSave; view: CupBracketView; onOpen: (ref: string) => void }) {
  const C = useCareerCopy();
  const P = C.clubEra.pyramid;
  const played = view.rounds.filter((r) => r.played).length;
  const [picked, setPicked] = useState<string>(String(view.user.round ?? Math.min(view.rounds.length, played + 1)));
  const [all, setAll] = useState(false);
  const shown = view.rounds[Number(picked) - 1] ?? view.rounds[0];
  if (!shown) return null;
  const mine = Math.max(0, shown.ties.findIndex((t) => t.user));
  const from = Math.floor(mine / TIES_PHONE) * TIES_PHONE;
  const ties = all ? shown.ties : shown.ties.slice(from, from + TIES_PHONE);
  const two = shown.ties.length > 2;
  return (
    <div className="sm:hidden">
      <Tabs size="sm" label={C.clubEra.race.tabs.cup} value={picked} onChange={setPicked} full items={view.rounds.map((r) => ({ value: String(r.round), label: P.cupShort(r.left) }))} />
      <p className="my-1.5 px-1 text-[13px] text-faint">{dateText(C, save, shown.day)}</p>
      <ul className={cx("grid gap-1.5", two ? "grid-cols-2" : "grid-cols-1")}>
        {ties.map((tie, i) => <li key={i} className="min-w-0"><Tie save={save} tie={tie} tall={!two} onOpen={onOpen} /></li>)}
      </ul>
      {ties.length < shown.ties.length ? <Button full className="mt-2" onClick={() => setAll(true)}>{C.common.showMore}</Button> : null}
    </div>
  );
}

/** The whole Cup, first round to final, side by side. */
function CupBoard({ save, view, onOpen }: { save: CareerSave; view: CupBracketView; onOpen: (ref: string) => void }) {
  const C = useCareerCopy();
  const P = C.clubEra.pyramid;
  return (
    <div className="overflow-x-auto pb-1">
      <ol className="flex min-w-max items-stretch gap-4" aria-label={C.clubEra.race.tabs.cup}>
        {view.rounds.map((r) => (
          <li key={r.round} className="flex min-w-44 flex-1 flex-col">
            <div className="mb-3 flex items-baseline justify-between gap-2 px-2.5">
              <span className="text-[13px] font-semibold text-ink">{P.cupRound(r.left)}</span>
              <span className="text-[13px] text-faint">{dateText(C, save, r.day)}</span>
            </div>
            <ul className="flex flex-1 flex-col justify-around gap-2">
              {r.ties.map((tie, i) => <li key={i}><Tie save={save} tie={tie} onOpen={onOpen} /></li>)}
            </ul>
          </li>
        ))}
        {view.champion ? (
          <li className="flex min-w-40 flex-col items-center justify-center gap-3 text-center">
            <TrophyIcon className="size-8 text-amber-300" />
            <OrgMark save={save} orgRef={view.champion} size="lg" />
            <span className="display text-lg font-bold uppercase text-ink">{nameOfRef(save, view.champion)}</span>
          </li>
        ) : null}
      </ol>
    </div>
  );
}

/** The cup tie's lobby shows the whole bracket, this tie in it. */
export function CupEventBoard({ save, region, onOpenOrg }: { save: CareerSave; region: Region; onOpenOrg: (ref: string) => void }) {
  const C = useCareerCopy();
  const club = clubSeasonOf(save);
  const view = club ? cupBracketViewOf(save, club, region) : null;
  if (!view || view.rounds.length === 0) return null;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title mb-3 max-sm:mb-1">{C.clubEra.race.tabs.cup}</h2>
      <div className="max-sm:hidden"><CupBoard save={save} view={view} onOpen={onOpenOrg} /></div>
      <CupRounds save={save} view={view} onOpen={onOpenOrg} />
    </section>
  );
}

export function CupBracket({ save, view, onOpen }: { save: CareerSave; view: CupBracketView; onOpen: (ref: string) => void }) {
  const C = useCareerCopy();
  const P = C.clubEra.pyramid;
  const first = view.rounds[0];
  if (!first) return null;
  if (!first.drawn) {
    return (
      <div className="py-2">
        <p className="mb-3 text-[15px] text-sub">{P.cupStatus.drawPending(dateText(C, save, view.drawDay))}</p>
        {first.pool.length > 0 ? <ClubGrid save={save} refs={first.pool} onOpen={onOpen} /> : null}
      </div>
    );
  }
  return (
    <>
      <div className="mt-3 max-sm:hidden"><CupBoard save={save} view={view} onOpen={onOpen} /></div>
      <CupRounds save={save} view={view} onOpen={onOpen} />
    </>
  );
}

// ---------------------------------------------------------------------------
// The Regional Series points table
// ---------------------------------------------------------------------------

const SERIES_CAP = 12;

export function SeriesTable({ save, view, stars, onOpen }: { save: CareerSave; view: SeriesTableView; stars: number; onOpen: (ref: string) => void }) {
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
  const best = Math.max(0, ...cuts.keys());
  const rows = all ? view.rows : view.rows.filter((r) => r.rank <= SERIES_CAP || r.user);
  const trs: React.ReactNode[] = [];
  for (const row of rows) {
    // A Cup seat is not a tag: most of the table has one, and the Cup view shows the field.
    const tags = (["seeded", "finals"] as const).filter((k) => row[k]);
    trs.push(
      <TeamRow
        key={row.ref}
        save={save}
        orgRef={row.ref}
        rank={started ? row.rank : null}
        over={row.rank <= best}
        stars={row.user ? stars : (save.world.orgs[row.ref]?.stars ?? 0)}
        tag={
          <>
            {view.champion === row.ref ? <TrophyIcon className="size-4 text-amber-300" /> : null}
            {tags.map((k) => <Badge key={k} className="max-sm:hidden">{P.seriesTags[k]}</Badge>)}
          </>
        }
        cells={[
          { key: "wins", node: row.wins || "–", className: "max-sm:hidden" },
          { key: "points", node: row.points, className: LEAD_CELL },
        ]}
        onOpen={onOpen}
      />,
    );
    const cut = cuts.get(row.rank);
    if (cut && row.rank < view.rows.length) trs.push(<CutRow key={`cut:${row.rank}`} labels={cut} cols={5} />);
  }
  return (
    <>
      <StandingsTable columns={[{ label: P.stopWins, className: "max-sm:hidden" }, { label: C.clubEra.race.pts }]}>{trs}</StandingsTable>
      {!all && view.rows.length > rows.length ? <Button full className="mt-3" onClick={() => setAll(true)}>{C.common.showMore}</Button> : null}
    </>
  );
}
