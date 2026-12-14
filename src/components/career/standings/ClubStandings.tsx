"use client";

/**
 * Club era (stage B, B2): the Standings screen in a club season. Four tabs —
 * the Club League (each region; the Club Finale line, with London's extra
 * seat when the region won London), the Challenger League (the playoffs
 * line), Club Points (the partners' leaderboard and its payout per place) and
 * the Finale race (the sixteen seats by region, projected until the field is
 * announced). Same material as the classic race tables: a hero for the
 * user's own race, rows under hairlines in one board, the dashed blue line as
 * the measuring stick, the user's row between two orange hairlines.
 */

import { useId, useMemo, useState } from "react";
import type { CareerSave } from "@/engine/career/types";
import type { Region } from "@/engine/types";
import { useCareerCopy, type CareerCopy } from "@/content/careerCopy";
import { cx } from "@/lib/util";
import { formatMoney } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";
import { buttonClass } from "@/components/ui/Button";
import { Panel, SectionTitle } from "@/components/ui/Panel";
import { REGION_BADGE } from "@/components/regionStyle";
import { OrgMark } from "@/components/career/OrgMark";
import { OrgSheet } from "@/components/career/OrgSheet";
import { TeamStars } from "@/components/career/TeamStars";
import { CareerHonorsTable } from "@/components/career/CareerHonorsTable";
import { nameOfRef, userStars } from "@/components/career/careerUi";
import { formatDateTiny } from "@/components/career/dateText";
import { CAREER_CLUB } from "@/config/balance";
import {
  clubFinaleViewOf,
  clubLineOf,
  clubPointsViewOf,
  clubSeatsDateOf,
  clubTableViewOf,
  userClubTableKind,
  type ClubLine,
  type ClubRaceTab,
  type ClubTableView,
} from "@/components/career/clubRaceView";
import type { ClubSeasonState } from "@/engine/career/types";
import { cupBracketViewOf, seriesTableViewOf } from "@/components/career/clubPyramidView";
import { CupBracket, CupHero, SeriesHero, SeriesTable } from "./PyramidStandings";

const REGIONS = Object.keys(CAREER_CLUB.leagueSize) as Region[];
/** rc.3 (front C): a pyramid season adds the Regional Cup and the Regional Series. */
type StandingsTab = ClubRaceTab | "cup" | "series";
const TABS: readonly StandingsTab[] = ["league", "chal", "points", "finale"];
const PYRAMID_TABS: readonly StandingsTab[] = ["league", "chal", "cup", "series", "points", "finale"];

function chipClass(selected: boolean, on = "!border-blue-bright/60 !bg-blue/15 !text-blue-bright"): string {
  return cx(buttonClass("secondary", "sm"), selected ? on : "!text-sub hover:!text-ink");
}
/** Phone: single-row scrollable underlined tabs instead of a 2-row grid. */
function phoneTab(selected: boolean): string {
  return cx(
    "max-sm:!min-h-11 max-sm:shrink-0 max-sm:!rounded-none max-sm:!border-0 max-sm:!border-b-2 max-sm:!bg-transparent max-sm:!px-3 max-sm:whitespace-nowrap",
    selected ? "max-sm:!border-orange max-sm:!text-ink" : "max-sm:!border-transparent",
  );
}
const PHONE_KEY = "max-sm:!min-w-0 max-sm:justify-center max-sm:!px-0";
const USER_ROW = "border-y border-orange/45 shadow-[inset_0_1px_0_rgb(255_106_26_/_0.45)]";
const LINE_TONE: Record<ClubLine, string> = { inside: "text-good", level: "text-ink", behind: "text-bad", over: "text-sub", unplayed: "text-sub" };

/** The user's line as words (the hero and the HQ widget share it). */
export function clubLineText(C: CareerCopy, view: ClubTableView): string {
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
export function clubLineTone(view: ClubTableView): string {
  return LINE_TONE[clubLineOf(view)];
}

/** A dashed blue line across the table, labelled (the classic cut-line recipe). */
function CutRow({ label, cols }: { label: string; cols: number }) {
  return (
    <tr aria-hidden>
      <td colSpan={cols} className="border-b-2 border-dashed border-blue/60 px-3 pb-1 pt-1">
        <span className="kicker block text-right text-blue-bright">{label}</span>
      </td>
    </tr>
  );
}

function TeamCell({ save, orgRef, user, stars, tag }: { save: CareerSave; orgRef: string; user: boolean; stars: number; tag?: React.ReactNode }) {
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <OrgMark save={save} orgRef={orgRef} className="shrink-0" />
      <span className="min-w-0 flex-1">
        <span className={cx("block truncate", user ? "display text-[15px] font-bold text-ink" : "text-sm text-ink")}>{nameOfRef(save, orgRef)}</span>
        <span className="mt-1 flex items-center gap-2">
          <TeamStars stars={stars} size="xs" />
          {tag}
        </span>
      </span>
    </span>
  );
}

function rowProps(isUser: boolean, open: () => void, title: string) {
  return {
    tabIndex: isUser ? undefined : 0,
    title: isUser ? undefined : title,
    onClick: isUser ? undefined : open,
    onKeyDown: isUser
      ? undefined
      : (e: React.KeyboardEvent) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        },
    className: cx(
      "border-b transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-bright",
      isUser ? USER_ROW : "cursor-pointer border-line hover:bg-white/[0.04]",
    ),
  };
}

function LeagueTable({ save, view, stars, onOpenOrg }: { save: CareerSave; view: ClubTableView; stars: number; onOpenOrg: (ref: string) => void }) {
  const C = useCareerCopy();
  const R = C.clubEra.race;
  const lineLabel = view.kind === "league" ? R.finaleLine : R.playoffLine;
  const trs: React.ReactNode[] = [];
  for (const row of view.rows) {
    const extra = view.bonus && row.rank === view.cut;
    trs.push(
      <tr key={row.ref} {...rowProps(row.user, () => onOpenOrg(row.ref), C.orgSheet.viewTeam)}>
        <td className="w-9 px-1 py-2.5 text-center sm:w-12 sm:px-2">
          <span className={cx("display text-base font-bold leading-none", row.rank <= view.cut ? (view.complete ? "text-good" : "text-sub") : "text-faint", row.user && "text-ink")}>
            {view.started ? row.rank : "–"}
          </span>
        </td>
        <td className="w-full max-w-0 px-1 py-2.5 sm:px-2">
          <TeamCell
            save={save}
            orgRef={row.ref}
            user={row.user}
            stars={row.user ? stars : (save.world.orgs[row.ref]?.stars ?? 0)}
            tag={extra ? <Badge tone="blue" className="shrink-0">{R.londonTag}</Badge> : null}
          />
        </td>
        <td className="hidden whitespace-nowrap px-2 py-2.5 text-right text-sm tabular-nums text-sub sm:table-cell">
          {row.games > 0 ? `+${row.games}` : row.games}
        </td>
        <td className="whitespace-nowrap py-2.5 pl-2 pr-1 text-right sm:px-3">
          <span className="display text-xl font-bold tabular-nums leading-none text-ink">{row.wins}</span>
          <span className="display text-base font-semibold tabular-nums leading-none text-faint">-{row.losses}</span>
        </td>
      </tr>,
    );
    if (row.rank === view.cut && view.rows.length > view.cut) trs.push(<CutRow key={`cut:${row.ref}`} label={lineLabel} cols={4} />);
  }
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="border-b border-line-strong">
          <th className="kicker w-10 px-2 pb-2 text-center">#</th>
          <th aria-label={C.standings.title} className="px-2 pb-2" />
          <th className="kicker hidden px-2 pb-2 text-right sm:table-cell">{R.games}</th>
          <th className="kicker whitespace-nowrap px-3 pb-2 text-right">{R.record}</th>
        </tr>
      </thead>
      <tbody>{trs}</tbody>
    </table>
  );
}

function PointsTable({ save, club, stars, onOpenOrg }: { save: CareerSave; club: ClubSeasonState; stars: number; onOpenOrg: (ref: string) => void }) {
  const C = useCareerCopy();
  const R = C.clubEra.race;
  const rows = clubPointsViewOf(save, club);
  const started = rows.some((r) => r.points > 0);
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="border-b border-line-strong">
          <th className="kicker w-10 px-2 pb-2 text-center">#</th>
          <th aria-label={C.standings.title} className="px-2 pb-2" />
          <th className="kicker whitespace-nowrap px-2 pb-2 text-right">{R.payout}</th>
          <th className="kicker px-3 pb-2 text-right">{R.pts}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.ref} {...rowProps(row.user, () => onOpenOrg(row.ref), C.orgSheet.viewTeam)}>
            <td className="w-9 px-1 py-2.5 text-center sm:w-12 sm:px-2">
              <span className={cx("display text-base font-bold leading-none", row.user ? "text-ink" : "text-sub")}>{started ? row.rank : "–"}</span>
            </td>
            <td className="w-full max-w-0 px-1 py-2.5 sm:px-2">
              <TeamCell save={save} orgRef={row.ref} user={row.user} stars={row.user ? stars : (save.world.orgs[row.ref]?.stars ?? 0)} />
            </td>
            <td className="whitespace-nowrap px-2 py-2.5 text-right text-sm tabular-nums text-sub">{formatMoney(row.payout, { compact: true })}</td>
            <td className="whitespace-nowrap py-2.5 pl-2 pr-1 text-right sm:px-3">
              <span className="display text-xl font-bold tabular-nums leading-none text-ink">{row.points}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function FinaleRace({ save, club, onOpenOrg }: { save: CareerSave; club: ClubSeasonState; onOpenOrg: (ref: string) => void }) {
  const C = useCareerCopy();
  const R = C.clubEra.race;
  const { confirmed, regions } = clubFinaleViewOf(club);
  return (
    <div>
      <p className="kicker mb-3">{confirmed ? R.confirmed : R.projected}</p>
      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
        {regions.map((g) => (
          <section key={g.region} className="min-w-0">
            <div className="mb-1.5 flex items-center gap-2 border-b border-line-strong pb-1.5">
              <h4 className="display text-sm font-semibold uppercase tracking-[0.05em] text-ink">{R.seats(g.region, g.seats)}</h4>
              {g.bonus ? <Badge tone="blue">{R.londonTag}</Badge> : null}
            </div>
            <ul>
              {Array.from({ length: g.seats }, (_, i) => g.refs[i] ?? null).map((ref, i) =>
                ref ? (
                  <li key={ref}>
                    <button
                      type="button"
                      disabled={ref === "user"}
                      onClick={() => onOpenOrg(ref)}
                      className={cx("flex w-full min-w-0 items-center gap-2 px-1 py-1.5 text-left", ref === "user" ? USER_ROW : "border-b border-line hover:bg-white/[0.04]")}
                    >
                      <span className="display w-4 shrink-0 text-right text-xs font-bold text-faint">{i + 1}</span>
                      <OrgMark save={save} orgRef={ref} size="xs" />
                      <span className={cx("min-w-0 flex-1 truncate text-sm", ref === "user" ? "display font-bold text-ink" : "text-sub")}>{nameOfRef(save, ref)}</span>
                    </button>
                  </li>
                ) : (
                  <li key={`empty:${i}`} className="border-b border-line px-1 py-1.5 text-sm text-faint">–</li>
                ),
              )}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

export function ClubStandings({ save, club }: { save: CareerSave; club: ClubSeasonState }) {
  const copy = useCareerCopy();
  const R = copy.clubEra.race;
  const home = save.identity.region;
  const userKind = userClubTableKind(club, home);
  const [picked, setPicked] = useState<StandingsTab | "honors" | null>(null);
  const [pickedRegion, setPickedRegion] = useState<Region | null>(null);
  const [sheetRef, setSheetRef] = useState<string | null>(null);
  const tabIds = useId();
  const starterKey = save.starterIds.join(",");
  const stars = useMemo(
    () => userStars(save),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [save.world.version, starterKey, save.reputation],
  );
  const tabs = club.pyramid ? PYRAMID_TABS : TABS;
  const mobileHonors = picked === "honors";
  const tab: StandingsTab = picked && picked !== "honors" ? picked : (club.finaleRefs ? "finale" : (userKind ?? "league"));
  const region = pickedRegion ?? home;
  const P = copy.clubEra.pyramid;
  const regional = tab === "league" || tab === "chal" || tab === "cup" || tab === "series";
  const cupView = tab === "cup" ? cupBracketViewOf(save, club, region) : null;
  const seriesView = tab === "series" ? seriesTableViewOf(save, club, region) : null;
  // The hero is always the user's own region.
  const cupMine = tab === "cup" ? (region === home ? cupView : cupBracketViewOf(save, club, home)) : null;
  const seriesMine = tab === "series" ? (region === home ? seriesView : seriesTableViewOf(save, club, home)) : null;
  const tableKind = tab === "chal" ? "chal" : "league";
  const view = tab === "league" || tab === "chal" ? clubTableViewOf(club, tableKind, region) : null;
  const mine = userKind ? clubTableViewOf(club, userKind, home) : null;
  const scope =
    tab === "league"
      ? R.scopeLeague(region, CAREER_CLUB.finaleSlots[region] ?? 0, club.londonWinnerRegion === region)
      : tab === "cup"
        ? P.scopeCup(region, cupView?.size ?? 0)
        : tab === "series"
          ? P.scopeSeries(region)
          : tab === "chal"
        ? R.scopeChal
        : tab === "points"
          ? R.scopePoints
          : R.scopeFinale;
  const isPartner = (club.partners[home] ?? []).includes("user");

  return (
    <div className="rise-in mx-auto max-w-6xl px-3 py-3 sm:px-4 sm:py-6">
      <SectionTitle title={copy.standings.title} className="mb-3 sm:mb-4" />

      <div className="mb-3 flex min-w-0 max-w-full flex-wrap items-center gap-x-6 gap-y-2.5 sm:gap-y-3">
        {/* Single-row horizontal scrollable tab strip on mobile (+ Honors tab) */}
        <div
          className="mobile-tabs-scroll flex min-w-0 max-w-full gap-1.5 max-sm:w-full max-sm:flex-nowrap max-sm:gap-0 max-sm:border-b max-sm:border-line sm:flex-wrap sm:overflow-visible"
          role="tablist"
          aria-label={copy.standings.title}
        >
          {tabs.map((key) => (
            <button
              key={key}
              id={`${tabIds}-tab-${key}`}
              type="button"
              role="tab"
              aria-selected={!mobileHonors && tab === key}
              aria-controls={`${tabIds}-panel`}
              onClick={() => setPicked(key)}
              className={cx(chipClass(!mobileHonors && tab === key), phoneTab(!mobileHonors && tab === key), "max-sm:!text-[11px]")}
            >
              {tabs.length > 4 ? (
                <>
                  <span className="sm:hidden">{P.tabsShort[key]}</span>
                  <span className="max-sm:hidden">{R.tabs[key]}</span>
                </>
              ) : (
                R.tabs[key]
              )}
            </button>
          ))}
          <button
            id={`${tabIds}-tab-honors`}
            type="button"
            role="tab"
            aria-selected={mobileHonors}
            onClick={() => setPicked("honors")}
            className={cx("sm:hidden", chipClass(mobileHonors), phoneTab(mobileHonors), "max-sm:!text-[11px]")}
          >
            {copy.nav.honors}
          </button>
        </div>
        {regional ? (
          <div className={cx("flex flex-wrap gap-1.5 max-sm:grid max-sm:w-full max-sm:grid-cols-7 max-sm:gap-1", mobileHonors && "max-sm:hidden")} role="group" aria-label={copy.standings.regionLabel}>
            {REGIONS.map((r) => (
              <button key={r} type="button" onClick={() => setPickedRegion(r)} aria-pressed={region === r} className={cx(chipClass(region === r, REGION_BADGE[r]), PHONE_KEY)}>
                {r}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div id={`${tabIds}-panel`} role="tabpanel" aria-labelledby={`${tabIds}-tab-${mobileHonors ? "honors" : tab}`} className={cx(mobileHonors && "max-sm:hidden")}>
        <p className="mb-3 text-xs text-sub sm:mb-4 sm:text-sm">{scope}</p>

        {/* The user's own race: compact mobile KPI bar so the table starts above the fold. */}
        <Panel strong className="mb-3 p-3 sm:mb-4 sm:p-5">
          <div className="grid items-center gap-x-8 gap-y-2.5 sm:gap-y-4 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
            <div className="flex min-w-0 items-center justify-between gap-2.5 sm:justify-start sm:gap-3">
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <OrgMark save={save} orgRef="user" size="md" className="max-sm:!h-8 max-sm:!w-8" />
                <div className="min-w-0">
                  <h3 className="display truncate text-base font-bold leading-none text-ink sm:text-xl">{save.identity.orgName}</h3>
                  <TeamStars stars={stars} size="sm" className="mt-1 sm:mt-1.5" />
                </div>
              </div>
              {tab !== "cup" && tab !== "series" && mine && mine.user ? (
                <span className="display shrink-0 whitespace-nowrap text-2xl font-bold tabular-nums leading-none text-ink sm:hidden">
                  {mine.started ? R.rank(mine.user.rank, mine.user.wins, mine.user.losses) : "–"}
                </span>
              ) : null}
            </div>
            {tab === "cup" && cupMine ? (
              <CupHero save={save} view={cupMine} />
            ) : tab === "series" && seriesMine ? (
              <SeriesHero save={save} view={seriesMine} />
            ) : mine && mine.user ? (
              <dl className="grid min-w-0 grid-cols-2 items-start gap-x-3 gap-y-2 border-t border-line pt-2.5 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-3 sm:pt-3 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
                <div className="min-w-0 max-sm:hidden sm:col-span-1">
                  <dt className="kicker">{R.tabs[mine.kind]}</dt>
                  <dd className="display mt-1 whitespace-nowrap text-3xl font-bold tabular-nums leading-none text-ink">
                    {mine.started ? R.rank(mine.user.rank, mine.user.wins, mine.user.losses) : "–"}
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="kicker">{mine.kind === "league" ? R.finaleLine : R.playoffLine}</dt>
                  <dd className={cx("display mt-0.5 text-base font-bold leading-tight sm:mt-1 sm:text-xl", clubLineTone(mine))}>{clubLineText(copy, mine)}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="kicker">{copy.race.fixturesLabel}</dt>
                  <dd className="mt-0.5 text-xs leading-snug text-ink sm:mt-1 sm:text-sm">{R.roundsLeft(mine.roundsLeft)}</dd>
                  {!isPartner ? <dd className="mt-0.5 text-[11px] text-sub sm:text-xs">{R.notPartner}</dd> : null}
                </div>
              </dl>
            ) : (
              <p className="border-t border-line pt-2.5 text-xs text-sub sm:pt-3 sm:text-sm lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
                {Object.keys(club.league).length === 0 ? R.seatsPending(formatDateTiny(copy.dates, clubSeatsDateOf(save))) : R.noSeat}
              </p>
            )}
          </div>
        </Panel>

        <Panel className="p-3 sm:p-5">
          <div className="card-head">
            <h3 className="card-title">{regional ? `${R.tabs[tab]} · ${region}` : R.tabs[tab]}</h3>
            {view && region !== home ? <span className="text-xs text-sub">{R.roundsLeft(view.roundsLeft)}</span> : null}
            {seriesView ? <span className="text-xs text-sub">{P.stopsDone(seriesView.stopsPlayed, seriesView.stopsTotal)}</span> : null}
          </div>
          {tab === "cup" ? (
            cupView ? <CupBracket key={region} save={save} view={cupView} onOpenOrg={setSheetRef} /> : null
          ) : tab === "series" ? (
            seriesView ? <SeriesTable key={region} save={save} view={seriesView} stars={stars} onOpenOrg={setSheetRef} /> : null
          ) : tab === "points" ? (
            <PointsTable save={save} club={club} stars={stars} onOpenOrg={setSheetRef} />
          ) : tab === "finale" ? (
            Object.keys(club.league).length === 0 ? (
              <p className="text-sm text-sub">{R.seatsPending(formatDateTiny(copy.dates, clubSeatsDateOf(save)))}</p>
            ) : (
              <FinaleRace save={save} club={club} onOpenOrg={setSheetRef} />
            )
          ) : view ? (
            <LeagueTable key={`${tab}:${region}`} save={save} view={view} stars={stars} onOpenOrg={setSheetRef} />
          ) : (
            <p className="text-sm text-sub">{R.seatsPending(formatDateTiny(copy.dates, clubSeatsDateOf(save)))}</p>
          )}
        </Panel>
      </div>

      <div className={cx("mt-4 sm:mt-8", !mobileHonors && "max-sm:hidden")}>
        <CareerHonorsTable save={save} C={copy} />
      </div>

      <OrgSheet save={save} orgRef={sheetRef} onClose={() => setSheetRef(null)} />
    </div>
  );
}
