"use client";

/**
 * Club era: the season's competitions, one view each (`?view=`): the Club
 * League and the Challenger League, the Regional Cup, the Regional Series,
 * Club Points, the Club Finale's field and the all-time titles. The table is
 * the screen; over it, the club's own line.
 */

import { useMemo, useState } from "react";
import { CAREER_CLUB } from "@/config/balance";
import { useCareerCopy, type CareerCopy } from "@/content/careerCopy";
import { dateOfDay } from "@/engine/career/calendar";
import type { CareerSave, ClubSeasonState } from "@/engine/career/types";
import type { Region } from "@/engine/types";
import { formatMoney } from "@/lib/format";
import { useUrlState } from "@/lib/urlState";
import { usePhone } from "@/lib/usePhone";
import { CareerPageTitle } from "@/components/career/CareerPageTitle";
import { CareerHonorsTable } from "@/components/career/CareerHonorsTable";
import { OrgSheet } from "@/components/career/OrgSheet";
import { nameOfRef, userStars } from "@/components/career/careerUi";
import { cupBracketViewOf, seriesTableViewOf } from "@/components/career/clubPyramidView";
import {
  clubFinaleViewOf,
  clubLineOf,
  clubPointsViewOf,
  clubSeatsDateOf,
  clubTableViewOf,
  userClubTableKind,
  type ClubTableView,
} from "@/components/career/clubRaceView";
import { formatDateShort, formatDateTiny } from "@/components/career/dateText";
import { OrgMark } from "@/components/career/OrgMark";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { CupBracket, SeriesTable, cupStatusOf, userTieOf } from "./PyramidStandings";
import { ClubButton, CutRow, LEAD_CELL, OwnLine, STANDINGS_REGIONS, StandingsTable, TableHead, TeamRow } from "./StandingsParts";

const VIEWS = ["league", "chal", "cup", "series", "points", "finale", "titles"] as const;
type View = (typeof VIEWS)[number];
const PYRAMID_ONLY: View[] = ["cup", "series"];

function lineText(C: CareerCopy, view: ClubTableView): string {
  const R = C.clubEra.race;
  switch (clubLineOf(view)) {
    case "inside":
      return view.kind === "league" ? R.inside : R.insidePlayoffs;
    case "level":
      return R.level;
    case "behind":
      return R.behind(view.gap);
    case "over":
      return R.over;
    default:
      return R.roundsLeft(view.roundsLeft);
  }
}

function LeagueTable({ save, view, stars, onOpen }: { save: CareerSave; view: ClubTableView; stars: number; onOpen: (ref: string) => void }) {
  const C = useCareerCopy();
  const R = C.clubEra.race;
  const rows: React.ReactNode[] = [];
  for (const row of view.rows) {
    rows.push(
      <TeamRow
        key={row.ref}
        save={save}
        orgRef={row.ref}
        rank={view.started ? row.rank : null}
        over={row.rank <= view.cut}
        stars={row.user ? stars : (save.world.orgs[row.ref]?.stars ?? 0)}
        cells={[
          { key: "games", node: row.games > 0 ? `+${row.games}` : row.games, className: "max-sm:hidden" },
          { key: "record", node: `${row.wins}-${row.losses}`, className: LEAD_CELL },
        ]}
        onOpen={onOpen}
      />,
    );
    if (row.rank === view.cut && view.rows.length > view.cut) rows.push(<CutRow key="cut" labels={[view.kind === "league" ? R.finaleLine : R.playoffLine]} cols={5} />);
  }
  return <StandingsTable columns={[{ label: R.games, className: "max-sm:hidden" }, { label: R.record }]}>{rows}</StandingsTable>;
}

/** Before the draw: the partner clubs hold their seats, the rest are open. */
function OpenSeats({ save, club, region, onOpen }: { save: CareerSave; club: ClubSeasonState; region: Region; onOpen: (ref: string) => void }) {
  const C = useCareerCopy();
  const partners = club.partners[region] ?? [];
  const open = Math.max(0, (CAREER_CLUB.leagueSize[region] ?? 0) - partners.length);
  return (
    <div className="pt-1">
      <p className="mb-4 text-[15px] text-sub">{C.clubEra.race.seatsPending(formatDateTiny(C.dates, clubSeatsDateOf(save)))}</p>
      <ul className="grid grid-cols-4 gap-1.5 sm:grid-cols-3 sm:gap-2 lg:grid-cols-4">
        {partners.map((ref) => {
          const user = ref === "user";
          return (
            <li key={ref} className="min-w-0">
              <button type="button" disabled={user} onClick={() => onOpen(ref)} className={`flex h-32 w-full min-w-0 flex-col items-center justify-center gap-3 rounded-xl border border-line px-3 text-center text-[15px] max-sm:h-[5.25rem] max-sm:gap-1.5 max-sm:px-1 max-sm:text-xs ${user ? "bg-picked font-semibold text-ink" : "bg-white/[0.03] text-sub transition-colors hover:border-line-strong hover:text-ink"}`}>
                <OrgMark save={save} orgRef={ref} size="lg" className="max-sm:!size-9" />
                <span className="w-full truncate">{nameOfRef(save, ref)}</span>
              </button>
            </li>
          );
        })}
        {Array.from({ length: open }, (_, i) => (
          <li key={i} className="flex h-32 items-center justify-center rounded-xl border border-dashed border-line text-center text-[15px] text-faint max-sm:h-[5.25rem] max-sm:px-1 max-sm:text-xs">{C.standings.openSeat}</li>
        ))}
      </ul>
    </div>
  );
}

/** A phone opens the points on the top ten and the club's own row. */
const POINTS_CAP_PHONE = 10;

function PointsTable({ save, club, stars, onOpen }: { save: CareerSave; club: ClubSeasonState; stars: number; onOpen: (ref: string) => void }) {
  const C = useCareerCopy();
  const R = C.clubEra.race;
  const phone = usePhone();
  const [all, setAll] = useState(false);
  const every = clubPointsViewOf(save, club);
  const rows = phone && !all ? every.filter((r) => r.rank <= POINTS_CAP_PHONE || r.user) : every;
  const started = every.some((r) => r.points > 0);
  return (
    <>
    <StandingsTable columns={[{ label: R.payout }, { label: R.pts }]}>
      {rows.map((row) => (
        <TeamRow
          key={row.ref}
          save={save}
          orgRef={row.ref}
          rank={started ? row.rank : null}
          over
          stars={row.user ? stars : (save.world.orgs[row.ref]?.stars ?? 0)}
          cells={[
            { key: "payout", node: formatMoney(row.payout, { compact: true }) },
            { key: "points", node: row.points, className: LEAD_CELL },
          ]}
          onOpen={onOpen}
        />
      ))}
    </StandingsTable>
    {rows.length < every.length ? <Button full className="mt-3" onClick={() => setAll(true)}>{C.common.showMore}</Button> : null}
    </>
  );
}

function FinaleField({ save, club, onOpen }: { save: CareerSave; club: ClubSeasonState; onOpen: (ref: string) => void }) {
  const C = useCareerCopy();
  return (
    <div className="grid gap-x-8 gap-y-6 pt-2 sm:grid-cols-2 lg:grid-cols-3">
      {clubFinaleViewOf(club).regions.map((g) => (
        <section key={g.region} className="min-w-0">
          <h3 className="mb-1 px-2 text-[15px] font-semibold text-ink">{g.region}</h3>
          <ul>
            {Array.from({ length: g.seats }, (_, i) => g.refs[i] ?? null).map((ref, i) => (
              <li key={ref ?? `open:${i}`}>
                {ref ? <ClubButton save={save} orgRef={ref} onOpen={onOpen} /> : <p className="flex min-h-11 items-center px-2 text-[15px] text-faint">{C.standings.openSeat}</p>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function ClubStandings({ save, club }: { save: CareerSave; club: ClubSeasonState }) {
  const C = useCareerCopy();
  const R = C.clubEra.race;
  const P = C.clubEra.pyramid;
  const home = save.identity.region;
  const userKind = userClubTableKind(club, home);
  const views = club.pyramid ? VIEWS : VIEWS.filter((v) => !PYRAMID_ONLY.includes(v));
  const [view, setView] = useUrlState<View>("view", views, club.finaleRefs ? "finale" : (userKind ?? "league"));
  const [region, setRegion] = useUrlState<Region>("region", STANDINGS_REGIONS, home);
  const [sheetRef, setSheetRef] = useState<string | null>(null);
  const starterKey = save.starterIds.join(",");
  const stars = useMemo(
    () => userStars(save),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [save.world.version, starterKey, save.reputation],
  );
  const day = (d: number) => formatDateShort(C.dates, dateOfDay(save.clock.seasonIndex, d, save));

  const table = view === "league" || view === "chal" ? clubTableViewOf(club, view, region) : null;
  const cup = view === "cup" ? cupBracketViewOf(save, club, region) : null;
  const series = view === "series" ? seriesTableViewOf(save, club, region) : null;
  const drawn = Object.keys(club.league).length > 0;

  // The club's own line is always its own region's.
  const mine = userKind && (view === "league" || view === "chal" || view === "finale") ? clubTableViewOf(club, userKind, home) : null;
  const myCup = view === "cup" ? cupBracketViewOf(save, club, home) : null;
  const mySeries = view === "series" ? seriesTableViewOf(save, club, home) : null;
  const tie = myCup?.user.status === "alive" ? userTieOf(myCup) : null;
  const opponent = tie ? (tie.tie.a === "user" ? tie.tie.b : tie.tie.a) : null;

  const own = mine?.user ? (
    <OwnLine save={save} status={lineText(C, mine)}>
      {mine.started && !mine.complete ? <span>{R.roundsLeft(mine.roundsLeft)}</span> : null}
    </OwnLine>
  ) : myCup && myCup.user.status !== "notIn" ? (
    <OwnLine save={save} status={cupStatusOf(C, save, myCup)}>
      {tie ? (
        <>
          {opponent ? <span className="flex min-w-0 items-center gap-2"><OrgMark save={save} orgRef={opponent} size="sm" /><span className="truncate">{nameOfRef(save, opponent)}</span></span> : <span>{P.tbd}</span>}
          <span>{day(tie.round.day)}</span>
        </>
      ) : null}
    </OwnLine>
  ) : mySeries?.next && !mySeries.partner ? (
    <OwnLine save={save} status={P.seriesStop(mySeries.next.stop, mySeries.stopsTotal)}>
      <span>{day(mySeries.next.day)}</span>
    </OwnLine>
  ) : null;

  const hint: Partial<Record<View, string>> = {
    league: R.scopeLeague(region, CAREER_CLUB.finaleSlots[region] ?? 0, club.londonWinnerRegion === region),
    chal: R.scopeChal,
    cup: P.scopeCup(region, cup?.size ?? 0),
    series: `${P.scopeSeries(region)}${series?.partner ? ` ${P.seriesNoPoints}.` : ""}`,
    points: R.scopePoints,
    finale: R.scopeFinale,
  };
  const regional = view !== "points" && view !== "finale" && view !== "titles";

  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
      <CareerPageTitle className="!mb-2 sm:!mb-4" />
      <Tabs
        label={C.standings.title}
        items={views.map((v) => ({ value: v, label: v === "titles" ? C.standings.titlesTab : P.tabsShort[v] }))}
        value={view}
        onChange={setView}
        className="mb-4 max-sm:-mx-3 max-sm:!max-w-[100vw] max-sm:px-3"
      />
      <div className="grid grid-cols-1 gap-3 sm:gap-4">
        {own}
        {view === "titles" ? (
          <CareerHonorsTable save={save} C={C} />
        ) : (
          <section className="panel p-4 sm:p-5">
            <TableHead title={view === "finale" && club.finaleRefs ? C.clubEra.review.finale : R.tabs[view]} hint={hint[view]} region={regional ? region : undefined} onRegion={setRegion} />
            {view === "cup" ? (
              cup ? <CupBracket key={region} save={save} view={cup} onOpen={setSheetRef} /> : null
            ) : view === "series" ? (
              series ? <SeriesTable key={region} save={save} view={series} stars={stars} onOpen={setSheetRef} /> : null
            ) : view === "points" ? (
              <PointsTable save={save} club={club} stars={stars} onOpen={setSheetRef} />
            ) : view === "finale" ? (
              drawn ? <FinaleField save={save} club={club} onOpen={setSheetRef} /> : <p className="py-4 text-[15px] text-sub">{R.seatsPending(formatDateTiny(C.dates, clubSeatsDateOf(save)))}</p>
            ) : table ? (
              <LeagueTable save={save} view={table} stars={stars} onOpen={setSheetRef} />
            ) : view === "league" ? (
              <OpenSeats save={save} club={club} region={region} onOpen={setSheetRef} />
            ) : (
              <p className="py-4 text-[15px] text-sub">{R.seatsPending(formatDateTiny(C.dates, clubSeatsDateOf(save)))}</p>
            )}
          </section>
        )}
      </div>
      <OrgSheet save={save} orgRef={sheetRef} onClose={() => setSheetRef(null)} />
    </div>
  );
}
