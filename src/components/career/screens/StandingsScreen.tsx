"use client";

/**
 * Standings: where the club stands against the line. The table is the screen;
 * the competition (`?view=`) and the region (`?region=`) live in the URL. A
 * club season has its own competitions (`ClubStandings`); a classic season has
 * the Major table (this split) and the Worlds table (the season), the fields
 * once they are announced, and the all-time titles.
 */

import { useMemo, useState } from "react";
import { useCareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import type { Placement, Region } from "@/engine/types";
import { cx } from "@/lib/util";
import { useUrlState } from "@/lib/urlState";
import { useMounted } from "@/store/useMounted";
import { Badge } from "@/components/ui/Badge";
import { Tabs } from "@/components/ui/Tabs";
import { CareerHonorsTable } from "@/components/career/CareerHonorsTable";
import { CareerPageTitle } from "@/components/career/CareerPageTitle";
import { OrgSheet } from "@/components/career/OrgSheet";
import { defaultRaceKind } from "@/components/career/raceKind";
import { clubSeasonOf } from "@/components/career/clubRaceView";
import { ClubStandings } from "@/components/career/standings/ClubStandings";
import { ClubGrid, CutRow, LEAD_CELL, OwnLine, STANDINGS_REGIONS, StandingsTable, TableHead, TeamRow } from "@/components/career/standings/StandingsParts";
import { raceLineOf, raceTableOf, useCareerSave, userStars, type RaceKind, type RaceTable } from "@/components/career/careerUi";

const FORM_KEPT = 3;

/** Last placements per team this season, newest last. A qualifier is Swiss only, so it never reads as form. */
function formMap(save: CareerSave): Map<string, Placement[]> {
  const map = new Map<string, Placement[]>();
  const events = save.eventResults
    .filter((ev) => ev.tier !== "qualifier" && ev.seasonIndex === save.clock.seasonIndex)
    .sort((a, b) => a.week - b.week);
  for (const ev of events) for (const row of ev.rows) map.set(row.ref, [...(map.get(row.ref) ?? []), row.placement].slice(-FORM_KEPT));
  return map;
}

/** A placement as a figure; the full label is its title. */
const FORM_CHIP: Record<Placement, string> = { champion: "1", runner_up: "2", third: "3", fourth: "4", top4: "4", top6: "6", top8: "8", top12: "12", swiss_exit: "9+" };

function Form({ placements, labels }: { placements?: Placement[]; labels: Record<string, string> }) {
  return (
    <span className="inline-flex gap-1">
      {(placements ?? []).map((p, i) => (
        <span key={i} title={labels[p]} className={cx("flex h-6 min-w-6 items-center justify-center rounded bg-white/[0.06] px-1 text-[13px]", p === "champion" ? "font-semibold text-amber-300" : "text-sub")}>{FORM_CHIP[p]}</span>
      ))}
    </span>
  );
}

function RaceRows({ save, table, line, stars, form, onOpen }: { save: CareerSave; table: RaceTable; line: string; stars: number; form: Map<string, Placement[]>; onOpen: (ref: string) => void }) {
  const C = useCareerCopy();
  const rows: React.ReactNode[] = [];
  for (const row of table.rows) {
    rows.push(
      <TeamRow
        key={row.ref}
        save={save}
        orgRef={row.ref}
        rank={table.started ? row.rank : null}
        over={row.inCut}
        stars={row.side === "local" ? null : row.side === "user" ? stars : (save.world.orgs[row.ref]?.stars ?? 0)}
        tag={
          <>
            {row.qualified ? <Badge tone="good">{C.race.qualifiedTag}</Badge> : null}
            {row.side === "local" ? <Badge>{C.race.localTag}</Badge> : null}
          </>
        }
        cells={[
          { key: "form", node: <Form placements={form.get(row.ref)} labels={C.common.placement} />, className: "max-sm:hidden" },
          { key: "points", node: row.points, className: LEAD_CELL },
        ]}
        onOpen={onOpen}
      />,
    );
    if (row.rank === table.cut && table.rows.length > table.cut) rows.push(<CutRow key="cut" labels={[line]} cols={5} />);
  }
  return <StandingsTable columns={[{ label: C.hub.form, className: "max-sm:hidden" }, { label: C.standings.ptsShort }]}>{rows}</StandingsTable>;
}

const VIEWS = ["major", "worlds", "majorField", "worldsField", "titles"] as const;
type View = (typeof VIEWS)[number];

export function StandingsScreen() {
  const mounted = useMounted();
  const save = useCareerSave();
  if (!mounted || !save) {
    return (
      <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6" aria-busy>
        <div className="mb-4 h-11 w-64 animate-pulse rounded-lg bg-white/5 sm:mb-6" />
        <div className="mb-4 h-9 w-96 max-w-full animate-pulse rounded-lg bg-white/5" />
        <div className="space-y-4">
          <div className="h-24 animate-pulse rounded-2xl bg-white/5" />
          <div className="h-[36rem] animate-pulse rounded-2xl bg-white/5" />
        </div>
      </div>
    );
  }
  const club = clubSeasonOf(save);
  return club ? <ClubStandings save={save} club={club} /> : <ClassicStandings save={save} />;
}

function ClassicStandings({ save }: { save: CareerSave }) {
  const C = useCareerCopy();
  const { majorFieldRefs, worldsFieldRefs } = save.competition;
  const views = VIEWS.filter((v) => (v !== "majorField" || majorFieldRefs) && (v !== "worldsField" || worldsFieldRefs));
  const [view, setView] = useUrlState<View>("view", views, defaultRaceKind(save));
  const home = save.identity.region;
  const [region, setRegion] = useUrlState<Region>("region", STANDINGS_REGIONS, home);
  const [sheetRef, setSheetRef] = useState<string | null>(null);

  // Team assembly is not free: only when the squad or the world can have moved.
  const starterKey = save.starterIds.join(",");
  const stars = useMemo(
    () => userStars(save),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [save.world.version, starterKey, save.reputation],
  );
  const form = useMemo(
    () => formMap(save),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [save.eventResults.length, save.clock.seasonIndex],
  );

  const labels: Record<View, string> = {
    major: C.race.majorToggle,
    worlds: C.race.worldsToggle,
    majorField: C.race.majorField,
    worldsField: C.standings.worldsField,
    titles: C.standings.titlesTab,
  };
  const kind: RaceKind | null = view === "major" || view === "worlds" ? view : null;
  const field = view === "majorField" ? majorFieldRefs : view === "worldsField" ? worldsFieldRefs : null;

  const race = () => {
    if (!kind) return null;
    const mine = raceTableOf(save, home, kind);
    const table = region === home ? mine : raceTableOf(save, region, kind);
    const line = raceLineOf(mine);
    const status =
      line === "clinched" ? C.race.status.clinched
      : line === "out" ? C.race.status.out
      : line === "inside" ? C.hub.pointsSafe
      : line === "level" ? C.hub.pointsLevel
      : line === "behind" ? C.hub.pointsGap(mine.userGap)
      : C.hub.pointsNone;
    const left = kind === "major" ? C.race.fixturesMajor(mine.fixturesLeft.regionals) : C.race.fixturesWorlds(mine.fixturesLeft.regionals, mine.fixturesLeft.majors);
    const scope = kind === "major" ? C.race.majorScope(table.split, table.cut) : C.race.worldsScope(table.cut);
    const locals = table.rows.some((r) => r.side === "local");
    return (
      <>
        {mine.userRow ? <OwnLine save={save} status={status}><span>{left}</span></OwnLine> : null}
        <section data-tour="standings-table" className="panel p-4 sm:p-5">
          <TableHead title={kind === "major" ? C.race.majorTab : C.race.worldsTab} hint={locals ? `${scope}. ${C.race.localLegend}` : `${scope}.`} region={region} onRegion={setRegion} />
          <RaceRows save={save} table={table} line={kind === "major" ? C.standings.majorLine : C.standings.worldsLine} stars={stars} form={form} onOpen={setSheetRef} />
        </section>
      </>
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
      <CareerPageTitle className="!mb-2 sm:!mb-4" />
      <div data-tour="standings-tabs" className="mb-4">
        <Tabs label={C.standings.title} items={views.map((v) => ({ value: v, label: labels[v] }))} value={view} onChange={setView} className="max-sm:-mx-3 max-sm:!max-w-[100vw] max-sm:px-3" />
      </div>
      <div className="space-y-4">
        {race()}
        {field ? (
          <section className="panel p-4 sm:p-5">
            <TableHead title={labels[view]} />
            <ClubGrid save={save} refs={field} onOpen={setSheetRef} />
          </section>
        ) : null}
        {view === "titles" ? <CareerHonorsTable save={save} C={C} /> : null}
      </div>
      <OrgSheet save={save} orgRef={sheetRef} onClose={() => setSheetRef(null)} />
    </div>
  );
}
