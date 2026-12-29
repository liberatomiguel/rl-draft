"use client";

/**
 * The season review: how the season ended, on the club's field, with the one
 * action (start the next season, or the ending's fork). Under it, one view at
 * a time (`?view=`): what waits before the next season, the season that was,
 * and the record. The five endings (insolvency, retired, Worlds won, final
 * whistle, a plain review) change the field only.
 */

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave, CompactEventResult, SeasonRecord } from "@/engine/career/types";
import type { Placement } from "@/engine/types";
import { CAREER_SEASONS } from "@/config/balance";
import { formatMoney } from "@/lib/format";
import { useUrlState } from "@/lib/urlState";
import { usePhone } from "@/lib/usePhone";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import { useProfileStore } from "@/store/profileStore";
import { useMounted } from "@/store/useMounted";
import { establishedOf } from "@/engine/career/established";
import { seasonGoalsViewOf } from "@/engine/career/seasonGoals";
import { ResearchInvite } from "@/components/ResearchInvite";
import { BoardSeasonPanel } from "@/components/career/board/BoardParts";
import { nameOfRef, seasonLabelFor, useCareerSave } from "@/components/career/careerUi";
import { clubPlacementLabel, eventNameOf } from "@/components/career/clubEraUi";
import { ClubField } from "@/components/career/ClubField";
import { cupBracketViewOf } from "@/components/career/clubPyramidView";
import { clubSeasonOf, clubTableViewOf, userClubTableKind } from "@/components/career/clubRaceView";
import { ContractReview, rolloverBlocked } from "@/components/career/ContractReview";
import { EventBrand, eventBrandIdOf } from "@/components/career/event/EventBrand";
import { placementRankOf } from "@/components/career/event/eventPlayback";
import { EVENT_CLASS_STYLE, EventTierIcon, eventClassOf } from "@/components/career/event/EventTierIcon";
import { MilestoneMoment } from "@/components/career/event/MilestoneMoment";
import { placementLabelOf } from "@/components/career/event/weekendView";
import { SeasonOutlook } from "@/components/career/finances/SeasonOutlook";
import { SquadCard } from "@/components/career/hub/SquadBlock";
import { useActiveCareerCopy } from "@/components/career/orgCopy";
import { OrgMark } from "@/components/career/OrgMark";
import { SeasonGoalRows } from "@/components/career/SeasonGoalRows";
import { SeasonStatistics } from "@/components/career/SeasonStatistics";
import { CareerShareButton } from "@/components/career/share/CareerShareButton";
import { cupStatusOf } from "@/components/career/standings/PyramidStandings";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Tabs } from "@/components/ui/Tabs";
import { TrophyIcon } from "@/components/ui/icons";

const VIEWS = ["next", "season", "stats"] as const;

export function SeasonScreen() {
  const mounted = useMounted();
  const save = useCareerSave();
  if (!mounted || !save) {
    return (
      <div className="mx-auto max-w-6xl space-y-4 px-3 py-4 sm:px-4 sm:py-6" aria-busy>
        <div className="h-72 animate-pulse rounded-2xl bg-white/5" />
        <div className="h-9 w-72 animate-pulse rounded-lg bg-white/5" />
        <div className="h-64 animate-pulse rounded-2xl bg-white/5" />
      </div>
    );
  }
  return <SeasonReview save={save} />;
}

function SeasonReview({ save }: { save: CareerSave }) {
  const C = useActiveCareerCopy();
  const router = useRouter();
  const continueToNextSeason = useCareerStore((s) => s.continueToNextSeason);
  const continueInfinite = useCareerStore((s) => s.continueInfinite);
  const retireCareer = useCareerStore((s) => s.retireCareer);
  const activeDays = useProfileStore((s) => s.login.total);
  const runsCompleted = useProfileStore((s) => s.runsCompleted);
  const [infoOpen, setInfoOpen] = useState(false);
  const phone = usePhone();

  const last = save.history[save.history.length - 1];
  const ended = save.end.ended;
  const reason = save.end.reason;
  const wonWorlds = reason === "worlds_won";
  const isInsolvent = reason === "insolvency";
  const isRetired = reason === "retired";
  const goesOn = !isInsolvent && !isRetired;
  const views = goesOn ? VIEWS : VIEWS.filter((v) => v !== "next");
  const [view, setView] = useUrlState<(typeof VIEWS)[number]>("view", views, goesOn ? "next" : "season");

  const canContinueSeasons = save.clock.seasonIndex < CAREER_SEASONS.length - 1;
  // rc.34 (UX-06b): the rollover never passes a needed decision (the contract review, a bid at HQ).
  const blocked = rolloverBlocked(save);
  const defends = wonWorlds && canContinueSeasons;
  const club = clubSeasonOf(save);
  const outcome = useMemo(() => outcomeOf(save, C), [save, C]);
  const seasonLabel = last?.label ?? seasonLabelFor(save.clock.seasonIndex);
  const title = isInsolvent
    ? C.ceremonies.insolvencyTitle
    : isRetired
      ? save.end.legacyGrade ? C.ceremonies.legacyGrade[save.end.legacyGrade] : C.ceremonies.legacyTitle
      : reason === "timeline_complete"
        ? C.ceremonies.finalWhistle
        : outcome.title;
  const body = isInsolvent
    ? save.end.moneyCause === "deadline" ? C.ceremonies.insolvencyBodyDeadline : C.ceremonies.insolvencyBody
    : isRetired ? C.ceremonies.retireDesc
    : reason === "timeline_complete" ? C.ceremonies.finalWhistleBody(seasonLabel.replace(/^RLCS /, ""))
    : null;
  const nextSeason = () => {
    continueToNextSeason();
    router.push("/career");
  };

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-3 px-3 py-4 sm:gap-4 sm:px-4 sm:py-6">
      <ClubField identity={save.identity} className="flex flex-col justify-between gap-4 p-4 sm:min-h-80 sm:gap-8 sm:p-8" markClassName="-right-12 -top-8 size-56 sm:-top-16 sm:right-40 sm:size-[30rem]">
        <div className="flex items-start justify-between gap-6">
          <div className="min-w-0">
            {wonWorlds ? (
              <MilestoneMoment title={C.launch.worldsChampion} kind="worlds" />
            ) : (
              <h1 className="display text-balance text-[1.75rem] font-bold uppercase leading-[0.92] sm:text-[4.5rem]">{title}</h1>
            )}
            <p className="mt-2 flex flex-wrap gap-x-5 text-[15px] font-semibold sm:mt-3 sm:text-lg">
              {goesOn && !wonWorlds && outcome.where ? <span>{outcome.where}</span> : null}
              <span>{seasonLabel}</span>
            </p>
            {body ? <p className="mt-3 text-[15px]">{body}</p> : null}
          </div>
          {last ? (
            <div className="shrink-0 text-right" role="img" aria-label={C.ceremonies.seasonGrade(last.grade)}>
              <p className="display text-[2.5rem] font-bold leading-[0.8] sm:text-[6rem]">{last.grade}</p>
              <p className="mt-2 text-[13px] font-semibold sm:mt-3 sm:text-[15px]">{C.ceremonies.grade}</p>
            </div>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-2 max-sm:[&>*]:flex-1">
          {!ended ? (
            <button type="button" className="club-button" disabled={blocked} onClick={nextSeason}>{C.ceremonies.startSeason(seasonLabelFor(save.clock.seasonIndex + 1))}</button>
          ) : (
            <>
              {/* ECO-02 (R46): an insolvency is final, only the archive remains. */}
              {goesOn ? (
                <button type="button" className="club-button" disabled={blocked} onClick={() => (defends ? nextSeason() : setInfoOpen(true))}>
                  {defends ? C.ceremonies.defendTitle : C.ceremonies.infinite}
                </button>
              ) : null}
              <button type="button" className={cx("club-button", goesOn && "club-button-quiet")} onClick={() => { retireCareer(); router.push("/career/saves"); }}>{C.ceremonies.retire}</button>
            </>
          )}
          {!isInsolvent ? <CareerShareButton save={save} label={wonWorlds ? C.share.buttonTitle : phone ? C.share.buttonShort : undefined} promptAt="season" className="club-button club-button-quiet" /> : null}
        </div>
      </ClubField>

      <Tabs
        label={C.ceremonies.seasonReview}
        value={view}
        onChange={setView}
        items={views.map((v) => ({ value: v, label: v === "next" ? C.ceremonies.nextTab : v === "season" ? C.ceremonies.seasonTab : C.nav.stats }))}
        className="max-sm:-mx-3 max-sm:!max-w-[100vw] max-sm:px-3"
      />

      {view === "next" ? (
        <>
          <ContractReview save={save} C={C} />
          <BoardSeasonPanel save={save} C={C} />
          <SeasonOutlook save={save} C={C} />
        </>
      ) : view === "season" ? (
        <>
          <SquadGrowth save={save} C={C} />
          <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-3 sm:gap-4 lg:grid-cols-2">
            <SeasonResults save={save} C={C} earnings={last?.earnings ?? 0} />
            <div className="grid grid-cols-1 gap-3 sm:gap-4">
              {last ? <FinalTable save={save} C={C} last={last} /> : null}
              {save.board ? null : <SettledGoals save={save} C={C} />}
              {last?.worldsChampionRef && last.worldsChampionRef !== "user" && last.worldsChampionName ? (
                <section className="panel flex items-center gap-3 p-4 max-sm:!py-2.5 sm:p-5">
                  <TrophyIcon className="size-5 shrink-0 text-amber-300" />
                  <OrgMark save={save} orgRef={last.worldsChampionRef} size="sm" className="shrink-0" />
                  <p className="min-w-0 text-[15px] text-ink">{club ? C.clubEra.review.finaleChampion(last.worldsChampionName) : C.ceremonies.worldsChampion(last.worldsChampionName)}</p>
                </section>
              ) : null}
            </div>
          </div>
        </>
      ) : (
        <SeasonStatistics save={save} C={C} />
      )}

      <Modal
        open={infoOpen}
        onClose={() => setInfoOpen(false)}
        title={C.ceremonies.infinite}
        actions={<Button variant="primary" onClick={() => { continueInfinite(); router.push("/career"); }}>{C.common.confirm}</Button>}
      >
        <p className="text-[15px] text-ink">{C.ceremonies.infiniteDesc}</p>
        <p className="mt-2 text-[15px] text-sub">{C.ceremonies.infiniteExplainer}</p>
      </Modal>

      {/* v2.0.31: the research form, for returning players, at the season's close
          (not on an insolvency, not while the explainer is open). */}
      <ResearchInvite
        surface="career"
        ready={(save.phase === "seasonReview" || ended) && !isInsolvent && !infoOpen}
        signals={{ activeDays, runsCompleted, careerSeasons: save.history.length }}
        text={C.research}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// How the season ended
// ---------------------------------------------------------------------------

/** The events the club played in the reviewed season. Qualifiers and single matchdays have no result of their own. */
function playedOf(save: CareerSave): (CompactEventResult & { userPlacement: Placement })[] {
  const season = save.history.at(-1)?.seasonIndex ?? save.clock.seasonIndex;
  return save.eventResults.filter(
    (e): e is CompactEventResult & { userPlacement: Placement } => e.seasonIndex === season && e.tier !== "qualifier" && Boolean(e.userPlacement) && !/:club:(league|chal|cup):/.test(e.eventId),
  );
}

const TIER_WEIGHT: Record<string, number> = { worlds: 0, major: 1, regional: 2, t2: 3, t3: 4 };

/**
 * The season in one line: a title at the season's end or at a Major (London),
 * else how the season's last event went, else the place in the region's table.
 */
function outcomeOf(save: CareerSave, C: CareerCopy): { title: string; where: string | null } {
  const labels = { placement: C.common.placement, qualifierOutcome: C.common.qualifierOutcome };
  const big = playedOf(save).filter((e) => e.tier === "worlds" || e.tier === "major").sort((a, b) => TIER_WEIGHT[a.tier] - TIER_WEIGHT[b.tier] || b.week - a.week);
  const best = big.find((e) => e.userPlacement === "champion") ?? big.find((e) => e.tier === "worlds");
  if (best) return { title: placementLabelOf(labels, best.tier, best.userPlacement), where: eventNameOf(C, best) };
  const region = save.identity.region;
  const club = clubSeasonOf(save);
  if (club) {
    const finale = club.finalePlacements?.user;
    if (finale) return { title: clubPlacementLabel(C, "finale", finale), where: C.clubEra.review.finale };
    const kind = userClubTableKind(club, region);
    const table = kind ? clubTableViewOf(club, kind, region) : null;
    if (table?.user) return { title: C.ceremonies.inRegion(table.user.rank, region), where: C.clubEra.race.tabs[table.kind] };
    return { title: C.ceremonies.seasonReview, where: null };
  }
  const last = save.history.at(-1);
  return last ? { title: C.ceremonies.inRegion(last.userRegionRank, region), where: null } : { title: C.ceremonies.seasonReview, where: null };
}

// ---------------------------------------------------------------------------
// The season that was
// ---------------------------------------------------------------------------

/** The squad as its cards, each with what the season added. */
function SquadGrowth({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const players = [...save.squad].sort((a, b) => b.overall - a.overall);
  if (players.length === 0) return null;
  return (
    <section className="panel p-4 max-sm:!py-3 sm:p-5">
      <h2 className="card-title mb-2 sm:mb-3">{C.ceremonies.devRecap}</h2>
      <ul className={cx("grid gap-2 sm:gap-3", players.length > 3 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-2 min-[360px]:grid-cols-3")}>
        {players.map((p) => {
          const gain = Math.round(p.gainedThisSeason * 10) / 10;
          return (
            <li key={p.id} className="min-w-0 max-sm:grid max-sm:grid-cols-[auto_1fr] max-sm:items-baseline max-sm:gap-x-1.5">
              {/* A phone says it in one line: the squad's cards are HQ's. */}
              <span className="col-span-2 min-w-0 truncate text-[13px] text-sub sm:hidden">{p.name}</span>
              <span className="display text-lg font-bold leading-tight tabular-nums text-ink sm:hidden">{Math.round(p.overall)}</span>
              <SquadCard save={save} p={p} C={C} className="max-sm:hidden" />
              <p className={cx("display text-[15px] sm:mt-2 sm:text-center sm:text-lg font-bold tabular-nums", gain > 0 ? "text-good" : "text-faint")}>{gain > 0 ? `+${gain.toFixed(1)}` : "–"}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

const RESULTS_FIRST = 6;
const RESULTS_FIRST_PHONE = 4;

function SeasonResults({ save, C, earnings }: { save: CareerSave; C: CareerCopy; earnings: number }) {
  const [all, setAll] = useState(false);
  const first = usePhone() ? RESULTS_FIRST_PHONE : RESULTS_FIRST;
  const labels = { placement: C.common.placement, qualifierOutcome: C.common.qualifierOutcome };
  const events = playedOf(save).sort((a, b) => placementRankOf(a.userPlacement) - placementRankOf(b.userPlacement) || (TIER_WEIGHT[a.tier] ?? 9) - (TIER_WEIGHT[b.tier] ?? 9) || a.week - b.week);
  const club = clubSeasonOf(save);
  const cup = club ? cupBracketViewOf(save, club, save.identity.region) : null;
  const cupRow = cup && cup.user.status !== "notIn" ? cupStatusOf(C, save, cup) : null;
  if (events.length === 0 && !cupRow) return null;
  return (
    <section className="panel p-4 sm:p-5">
      <div className="card-head">
        <h2 className="card-title">{C.ceremonies.seasonResults}</h2>
        {earnings > 0 ? <span className="flex gap-2 text-[15px] text-sub">{C.ceremonies.prize}<span className="font-semibold tabular-nums text-ink">{formatMoney(earnings, { compact: true })}</span></span> : null}
      </div>
      <ul>
        {(all ? events : events.slice(0, first)).map((e) => {
          const won = e.userPlacement === "champion";
          return (
            <li key={e.eventId} className="flex min-h-10 sm:min-h-12 items-center gap-3 border-b border-line text-[15px] last:border-b-0">
              <span className="flex w-6 shrink-0 justify-center">
                {eventBrandIdOf(e.name) ? <EventBrand name={e.name} size="xs" className="!rounded" /> : <EventTierIcon tier={e.tier} className={cx("size-5", EVENT_CLASS_STYLE[eventClassOf(e)].icon)} />}
              </span>
              <span className="min-w-0 flex-1 truncate text-ink">{eventNameOf(C, e).replace(`${save.identity.region} `, "")}</span>
              {won ? <TrophyIcon className="size-4 shrink-0 text-amber-300" /> : null}
              <span className={cx("shrink-0", won ? "font-semibold text-ink max-sm:sr-only" : "text-sub")}>{placementLabelOf(labels, e.tier, e.userPlacement)}</span>
            </li>
          );
        })}
        {cupRow ? (
          <li className="flex min-h-10 items-center gap-3 text-[15px] sm:min-h-12">
            <span className="flex w-6 shrink-0 justify-center"><EventTierIcon tier="regional" club={{ kind: "cup" }} className={cx("size-5", EVENT_CLASS_STYLE.minor.icon)} /></span>
            <span className="min-w-0 flex-1 truncate text-ink">{C.clubEra.race.tabs.cup}</span>
            {cup?.user.status === "champion" ? <TrophyIcon className="size-4 shrink-0 text-amber-300" /> : null}
            <span className={cx("shrink-0", cup?.user.status === "champion" ? "font-semibold text-ink max-sm:sr-only" : "text-sub")}>{cupRow}</span>
          </li>
        ) : null}
      </ul>
      {!all && events.length > first ? <Button full className="mt-3" onClick={() => setAll(true)}>{C.common.showMore}</Button> : null}
    </section>
  );
}

const TABLE_ROWS = 5;
const TABLE_ROWS_PHONE = 3;

/** The region's final table: its top and the club's own row. */
function FinalTable({ save, C, last }: { save: CareerSave; C: CareerCopy; last: SeasonRecord }) {
  const top = usePhone() ? TABLE_ROWS_PHONE : TABLE_ROWS;
  const club = clubSeasonOf(save);
  const kind = club ? userClubTableKind(club, save.identity.region) : null;
  const league = club && kind ? clubTableViewOf(club, kind, save.identity.region) : null;
  const rows: { ref: string; rank: number; name: string; value: string }[] = league
    ? league.rows.map((r) => ({ ref: r.ref, rank: r.rank, name: nameOfRef(save, r.ref), value: `${r.wins}-${r.losses}` }))
    : club ? [] : last.regionTable.map((r, i) => ({ ref: r.ref, rank: i + 1, name: r.name, value: String(r.points) }));
  if (rows.length === 0) return null;
  if (!rows.some((r) => r.ref === "user")) rows.push({ ref: "user", rank: last.userRegionRank, name: save.identity.orgName, value: String(last.userSeasonPoints) });
  return (
    <section className="panel p-4 sm:p-5">
      <div className="card-head">
        <h2 className="card-title">{league ? C.clubEra.race.tabs[league.kind] : C.standings.title}</h2>
        <span className="text-[13px] text-faint">{league ? C.clubEra.race.record : C.standings.ptsShort}</span>
      </div>
      <ol className="-mx-2">
        {rows.filter((r) => r.rank <= top || r.ref === "user").map((r) => {
          const user = r.ref === "user";
          return (
            <li key={r.ref} className={cx("flex min-h-9 items-center gap-3 rounded-lg px-2 text-[15px] sm:min-h-11", user ? "bg-picked font-semibold text-ink" : "text-sub")}>
              <span className="w-6 text-right tabular-nums">{r.rank}</span>
              <OrgMark save={save} orgRef={r.ref} size="sm" className="shrink-0" />
              <span className="min-w-0 flex-1 truncate">{r.name}</span>
              <span className="font-semibold tabular-nums text-ink">{r.value}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** The season goal once settled; with a board its verdict stands with the next season. */
function SettledGoals({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const view = seasonGoalsViewOf(save);
  if (!view || save.seasonGoals?.targetMet === null || save.seasonGoals?.targetMet === undefined) return null;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title mb-3">{C.hub.seasonGoal}</h2>
      <SeasonGoalRows view={view} C={C} seasonIndex={save.clock.seasonIndex} totals={establishedOf(save)} />
    </section>
  );
}
