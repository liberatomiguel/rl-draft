"use client";

/** Where the club stands: the five rows of its table around its own. */

import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { nameOfRef, raceTableOf } from "@/components/career/careerUi";
import { clubSeasonOf, clubTableViewOf, userClubTableKind } from "@/components/career/clubRaceView";
import { defaultRaceKind } from "@/components/career/raceKind";
import { OrgMark } from "@/components/career/OrgMark";
import { BoardHead } from "@/components/ui/BoardHead";

const ROWS = 5;

interface Row { ref: string; rank: number; name: string; value: string; user: boolean }

/** The club's table, or null before it has started. */
export function leagueTableOf(save: CareerSave, C: CareerCopy): { title: string; rows: Row[]; cut: number } | null {
  const region = save.identity.region;
  const club = clubSeasonOf(save);
  if (club) {
    const kind = userClubTableKind(club, region);
    const view = kind ? clubTableViewOf(club, kind, region) : null;
    if (!view?.user) return null;
    return {
      title: C.clubEra.race.tabs[view.kind],
      cut: view.cut,
      rows: view.rows.map((r) => ({ ref: r.ref, rank: r.rank, name: nameOfRef(save, r.ref), value: `${r.wins}-${r.losses}`, user: Boolean(r.user) })),
    };
  }
  const kind = defaultRaceKind(save);
  const table = raceTableOf(save, region, kind);
  if (!table.started || !table.userRow) return null;
  return {
    title: kind === "major" ? C.race.majorToggle : C.race.worldsToggle,
    cut: table.cut,
    rows: table.rows.map((r) => ({ ref: r.ref, rank: r.rank, name: r.name, value: String(r.points), user: r.side === "user" })),
  };
}

export function LeagueSnapshot({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const table = leagueTableOf(save, C);
  if (!table) return null;
  const me = table.rows.findIndex((r) => r.user);
  const from = Math.max(0, Math.min(me - Math.floor(ROWS / 2), table.rows.length - ROWS));
  return (
    <section className="panel p-4 sm:p-5">
      <BoardHead title={table.title} href="/career/standings" />
      <ol className="-mx-2">
        {table.rows.slice(from, from + ROWS).map((r) => (
          <li key={r.ref} className={cx("flex min-h-9 max-sm:min-h-8 items-center gap-3 rounded-lg px-2 text-sm", r.user ? "bg-picked font-semibold text-ink" : "text-sub")}>
            {/* A seat over the line reads in ink. */}
            <span className={cx("w-5 text-right tabular-nums", r.rank <= table.cut ? "font-semibold text-ink" : "text-faint")}>{r.rank}</span>
            <OrgMark save={save} orgRef={r.ref} size="sm" />
            <span className="min-w-0 flex-1 truncate">{r.name}</span>
            <span className="tabular-nums">{r.value}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
