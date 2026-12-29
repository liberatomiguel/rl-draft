"use client";

/** What every table of the Standings screen is made of: the club's own line, the region filter, a row, the cut. */

import { CAREER_CLUB } from "@/config/balance";
import type { CareerSave } from "@/engine/career/types";
import type { Region } from "@/engine/types";
import { cx } from "@/lib/util";
import { useCareerCopy } from "@/content/careerCopy";
import { ClubField } from "@/components/career/ClubField";
import { OrgMark } from "@/components/career/OrgMark";
import { TeamStars } from "@/components/career/TeamStars";
import { nameOfRef } from "@/components/career/careerUi";
import { Hint } from "@/components/ui/Hint";
import { Tabs } from "@/components/ui/Tabs";
import { ChevronRightIcon } from "@/components/ui/icons";

export const STANDINGS_REGIONS = Object.keys(CAREER_CLUB.leagueSize) as Region[];

/** Where the club stands against the line, on its own field; `children` are the facts beside it. */
export function OwnLine({ save, status, children }: { save: CareerSave; status: string; children?: React.ReactNode }) {
  const C = useCareerCopy();
  return (
    <section aria-label={C.standings.ownPlace}>
      <ClubField
        identity={save.identity}
        className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 px-4 py-3 sm:min-h-24 sm:gap-y-2 sm:px-6 sm:py-4"
        markClassName="-right-4 -top-6 size-28 sm:-top-14 sm:right-80 sm:size-52"
      >
        <p className="display text-balance text-xl font-bold uppercase leading-none sm:text-[2rem]">{status}</p>
        {children ? <div className="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-1 text-[13px] font-semibold sm:text-[15px]">{children}</div> : null}
      </ClubField>
    </section>
  );
}

/** A table's head: its name with what it decides behind the "?", and the region filter. */
export function TableHead({ title, hint, region, onRegion }: { title: string; hint?: string; region?: Region; onRegion?: (r: Region) => void }) {
  const C = useCareerCopy();
  return (
    <div className={cx("mb-2 flex items-center justify-between gap-x-4 gap-y-1 sm:min-h-9 sm:flex-wrap", region && "max-sm:-mt-2 max-sm:mb-0 max-sm:flex-row-reverse max-sm:gap-x-1")}>
      {/* On a phone the view's tab right above already names a table with regions. */}
      <h2 className="card-title flex items-center gap-2">
        <span className={cx(region && "max-sm:sr-only")}>{title}</span>
        {hint ? <Hint label={title}>{hint}</Hint> : null}
      </h2>
      {region && onRegion ? (
        <Tabs
          size="sm"
          label={C.standings.regionLabel}
          items={STANDINGS_REGIONS.map((r) => ({ value: r, label: r }))}
          value={region}
          onChange={onRegion}
          className="max-sm:-ml-2 max-sm:min-w-0 max-sm:flex-1"
        />
      ) : null}
    </div>
  );
}

export interface Column {
  label: string;
  className?: string;
}

export function StandingsTable({ columns, children }: { columns: Column[]; children: React.ReactNode }) {
  const C = useCareerCopy();
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="border-b border-line text-[13px] text-faint">
          <th scope="col" className="w-10 pb-2 pr-3 text-right font-normal sm:w-12">#</th>
          <th scope="col" aria-label={C.standings.title} className="pb-2" />
          {columns.map((c) => (
            <th key={c.label} scope="col" className={cx("whitespace-nowrap px-2 pb-2 text-right font-normal sm:px-4", c.className)}>{c.label}</th>
          ))}
          <th aria-hidden className="w-8" />
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  );
}

/** One team: the row opens its sheet; the club's own row stands on the picked ground. */
export function TeamRow({
  save,
  orgRef,
  rank,
  over,
  stars,
  tag,
  cells,
  onOpen,
}: {
  save: CareerSave;
  orgRef: string;
  rank: number | null;
  /** Over the line: the place reads in ink. */
  over?: boolean;
  stars?: number | null;
  tag?: React.ReactNode;
  cells: { key: string; node: React.ReactNode; className?: string }[];
  onOpen: (ref: string) => void;
}) {
  const C = useCareerCopy();
  const user = orgRef === "user";
  return (
    <tr
      tabIndex={user ? undefined : 0}
      title={user ? undefined : C.orgSheet.viewTeam}
      onClick={user ? undefined : () => onOpen(orgRef)}
      onKeyDown={user ? undefined : (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        onOpen(orgRef);
      }}
      className={cx(
        "group h-11 border-b border-line sm:h-12 last:border-b-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink",
        user ? "[&>td]:bg-picked [&>td:first-child]:rounded-l-lg [&>td:last-child]:rounded-r-lg" : "cursor-pointer transition-colors hover:bg-white/[0.035]",
      )}
    >
      <td className={cx("display pr-3 text-right text-base font-bold tabular-nums", over || user ? "text-ink" : "text-faint")}>{rank ?? "–"}</td>
      <td className="w-full max-w-0">
        <span className="flex min-w-0 items-center gap-3">
          <OrgMark save={save} orgRef={orgRef} size="sm" className="shrink-0" />
          <span className={cx("min-w-0 truncate text-[15px]", user ? "font-semibold text-ink" : over ? "text-ink" : "text-sub")}>{nameOfRef(save, orgRef)}</span>
          {tag ? <span className="flex shrink-0 items-center gap-1.5">{tag}</span> : null}
          {stars != null ? <TeamStars stars={stars} size="xs" className="ml-auto shrink-0 pl-4 max-sm:hidden" /> : null}
        </span>
      </td>
      {cells.map((c) => (
        <td key={c.key} className={cx("whitespace-nowrap px-2 text-right text-[15px] tabular-nums text-sub sm:px-4", c.className)}>{c.node}</td>
      ))}
      <td className="w-8 pr-2">{user ? null : <ChevronRightIcon className="ml-auto size-4 text-faint group-hover:text-ink" />}</td>
    </tr>
  );
}

/** The figure a table is ordered by. */
export const LEAD_CELL = "display !text-xl font-bold !text-ink";

/** The line a season is measured by. */
export function CutRow({ labels, cols }: { labels: string[]; cols: number }) {
  return (
    <tr aria-hidden>
      <td colSpan={cols} className="py-1.5">
        <span className="flex items-center gap-4 pl-3 text-[13px] font-semibold text-ink">
          {labels.map((l) => <span key={l}>{l}</span>)}
          <span className="h-0.5 flex-1 rounded-full bg-ink/70" />
        </span>
      </td>
    </tr>
  );
}

/** A list of clubs as crests and names, in columns (a field, a draw's pool, a region's seats). */
export function ClubGrid({ save, refs, onOpen, className }: { save: CareerSave; refs: string[]; onOpen: (ref: string) => void; className?: string }) {
  return (
    <ul className={cx("grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-4", className)}>
      {refs.map((ref) => (
        <li key={ref} className="min-w-0"><ClubButton save={save} orgRef={ref} onOpen={onOpen} /></li>
      ))}
    </ul>
  );
}

export function ClubButton({ save, orgRef, onOpen }: { save: CareerSave; orgRef: string; onOpen: (ref: string) => void }) {
  const user = orgRef === "user";
  return (
    <button
      type="button"
      disabled={user}
      onClick={() => onOpen(orgRef)}
      className={cx("flex min-h-11 w-full min-w-0 items-center gap-3 rounded-lg px-2 text-left text-[15px]", user ? "bg-picked font-semibold text-ink" : "text-sub transition-colors hover:bg-white/[0.04] hover:text-ink")}
    >
      <OrgMark save={save} orgRef={orgRef} size="sm" className="shrink-0" />
      <span className="min-w-0 truncate">{nameOfRef(save, orgRef)}</span>
    </button>
  );
}
