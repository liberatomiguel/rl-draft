"use client";

/**
 * Road to Worlds rc.36 (SUN-03, R88) — /career/follow: the rest of an event
 * the user is OUT of (their regional after a lost Saturday qualifier, or a
 * Major / Worlds they are not in), from the compact copy the flow keeps when
 * it resolves (`save.followEvent`, engine/career/follow.ts).
 *
 *   Watch    the rounds revealed one at a time (a Swiss round, then each
 *            playoff round) every CAREER_SUNDAY.followRoundMs × the
 *            animation-speed scale; pause, next round or skip to the results.
 *            Reduced motion: no timer, a "Next round" button.
 *   Results  everything at once: the champion, the Swiss table, the bracket
 *            rounds and the final standings (placement, points, prize).
 *
 * Who is in (the field, the "Q" of Saturday's qualifier) heads both. Nothing
 * here touches a result: it was banked when the event resolved.
 */

import { beginCareerNavigation } from "../careerNavigation";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CAREER_PLAYBACK, CAREER_SUNDAY } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { useCareerCopy } from "@/content/careerCopy";
import { followRoundsOf, followWinnerOf } from "@/engine/career/follow";
import { prizeFor, prizeShapeOf } from "@/engine/career/economy";
import type { CareerSave, FollowEventState, FollowSeries } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { useOsReducedMotion } from "@/lib/useOsReducedMotion";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import { ANIM_SCALE, useSettings } from "@/store/settingsStore";
import { useMounted } from "@/store/useMounted";
import { playoffsDayFor } from "@/engine/career/calendar";
import { dateOfDay, useCareerSave } from "@/components/career/careerUi";
import { formatDateShort } from "@/components/career/dateText";
import { EventTierIcon, TIER_ICON_TONE } from "@/components/career/event/EventTierIcon";
import { placementRankOf } from "@/components/career/event/eventPlayback";
import { placementLabelOf, stageExitLabelOf } from "@/components/career/event/weekendView";
import { TierChip, maxPointsOf } from "@/components/career/hub/hubShared";
import { OrgMark } from "@/components/career/OrgMark";
import { EventRosters, EventTeamButton, useEventRosterOpen } from "@/components/career/event/EventRosters";
import { REGION_BADGE } from "@/components/regionStyle";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { TrophyIcon } from "@/components/ui/icons";
import { CareerBracket } from "@/components/career/event/CareerBracket";
import { CareerSwissStandings } from "@/components/career/event/CareerSwissStandings";
import { followBoardOf } from "@/components/career/event/followView";
import { Panel, SectionTitle } from "@/components/ui/Panel";
import { eventNameOf } from "@/components/career/clubEraUi";

export function FollowScreen() {
  return <EventRosters><FollowScreenContent /></EventRosters>;
}

function FollowScreenContent() {
  const mounted = useMounted();
  const save = useCareerSave();
  const C = useCareerCopy();
  const router = useRouter();
  const f = save?.followEvent ?? null;

  if (!mounted || !save) return <div className="min-h-[60vh]" aria-busy />;
  if (!f) {
    return (
      <div className="mx-auto max-w-2xl px-3 py-10 sm:px-4">
        <Panel className="rise-in px-6 py-10 text-center">
          <p className="display text-lg font-bold text-ink">{C.follow.nothing}</p>
          <p className="mx-auto mt-1.5 max-w-xs text-sm text-sub">{C.follow.nothingWhy}</p>
          <Button variant="primary" className="mt-6" onClick={() => router.push("/career")}>
            {C.follow.backToHq}
          </Button>
        </Panel>
      </div>
    );
  }
  // Keyed on the event: a new followed event starts its own playback.
  return <FollowView key={f.def.id} save={save} f={f} />;
}

function FollowView({ save, f }: { save: CareerSave; f: FollowEventState }) {
  const rosterOpen = useEventRosterOpen();
  const C = useCareerCopy();
  const T = useCopy().TOURNAMENT_UI;
  const router = useRouter();
  const dismissFollow = useCareerStore((s) => s.dismissFollow);
  const reduced = useOsReducedMotion();
  const animSpeed = useSettings((s) => s.animSpeed);

  const rounds = useMemo(() => followRoundsOf(f), [f]);
  const total = rounds.length;
  const mode = f.view ?? "watch";
  const [speed, setSpeed] = useState<1 | 2 | 4>(1);
  const [shown, setShown] = useState(mode === "results" ? total : 0);
  const [playing, setPlaying] = useState(!reduced);
  const [mobileTab, setMobileTab] = useState<"board" | "results" | "field">("board");
  const revealed = mode === "results" ? total : shown;
  const done = revealed >= total;

  // Watch: one round every followRoundMs (× the animation-speed scale); never under reduced motion.
  useEffect(() => {
    if (mode !== "watch" || !playing || rosterOpen || reduced || shown >= total) return;
    const ms = Math.round(CAREER_SUNDAY.followRoundMs * ANIM_SCALE[animSpeed] / speed);
    const timer = window.setTimeout(() => setShown((n) => Math.min(total, n + 1)), ms);
    return () => window.clearTimeout(timer);
  }, [mode, playing, rosterOpen, reduced, shown, total, animSpeed, speed]);

  const board = followBoardOf(f, revealed);
  const showPlayoffs = board.swissShown >= f.swiss.length && f.playoffs.length > 0;
  const current = revealed > 0 ? rounds[revealed - 1] : null;
  const qualified = new Set(f.qualifiedIds);
  const nameOf = (id: string) => f.teams.find((t) => t.id === id)?.name ?? id;
  const result = save.eventResults.find((r) => r.eventId === f.def.id) ?? null;
  const labels = { placement: C.common.placement, qualifierOutcome: C.common.qualifierOutcome };
  const showPoints = maxPointsOf(f.def.tier) !== null;
  const roundTitle = (label: number | string) =>
    typeof label === "number" ? C.follow.swissRound(label) : (T.roundNames[label] ?? label);

  // who is in
  const fieldPanel = (
    <Panel className="rise-in p-4 sm:p-5" style={{ animationDelay: "40ms" }}>
      <div className="card-head"><h2 className="card-title">{C.follow.field}</h2><span className="text-xs text-faint">{C.follow.teams(f.teams.length)}</span></div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-4">
        {f.teams.map((t) => (
          <li key={t.id} className="flex min-h-9 min-w-0 items-center gap-1.5 text-[13px]">
            <EventTeamButton teamId={t.id} name={t.name} className="flex-1">
            <OrgMark save={save} orgRef={t.id} size="xs" className="shrink-0" />
            <span className="min-w-0 truncate text-ink" title={t.name}>
              {t.name}
            </span>
            </EventTeamButton>
            {qualified.has(t.id) ? (
              <span title={C.event.qualifiedTagHint} className="display shrink-0 rounded bg-cyan/20 px-1 text-[11px] font-bold text-cyan">
                {C.event.qualifiedTag}
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </Panel>
  );
  // the round just revealed (watch)
  const roundPanel =
    mode === "watch" && !showPlayoffs && f.swiss.length > 0 && !done ? (
      <Panel key={current?.key ?? "waiting"} className="pop-in p-4 sm:p-5" data-follow-games>
        <p className="kicker mb-2.5 text-cyan">{roundTitle(current?.label ?? 1)}</p>
        {current?.stage === "swiss" ? <SeriesList save={save} f={f} series={current.series} /> : <p className="text-xs text-faint">{C.event.nextUp}…</p>}
      </Panel>
    ) : null;
  // The same standings and bracket used in a played event, with reveal-safe records.
  const boards = (
    <div className={cx("grid items-start gap-4", f.swiss.length > 0 && (showPlayoffs || roundPanel) && "lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]")}>
      {roundPanel}
      {showPlayoffs ? <div className="min-w-0"><CareerBracket save={save} t={board.tournament} revealed={board.revealed} liveKey={null} showUpcoming={false} layout="wide" /></div> : null}
      {f.swiss.length > 0 ? <div className="min-w-0"><CareerSwissStandings title={C.follow.swissStandings} save={save} t={board.tournament} records={board.records} throughRound={board.swissShown} stage={followStageOf(f)} /></div> : null}
    </div>
  );
  // the readable results: placement, points, prize
  const resultsPanel =
    done && result ? (
      <Panel className="rise-in p-4 sm:p-5">
        <div className="card-head"><h2 className="card-title">{C.follow.results}</h2></div>
        <table className="w-full table-fixed text-left text-[13px]">
          <thead>
            <tr>
              <th className="kicker hidden w-32 pb-2 sm:table-cell" scope="col">{C.event.digestPlacement}</th>
              <th className="kicker pb-2" scope="col">{T.team}</th>
              {showPoints ? (
                <th className="kicker w-12 pb-2 text-right" scope="col">{C.standings.ptsShort}</th>
              ) : null}
              <th className="kicker w-16 pb-2 text-right" scope="col">{C.common.prize}</th>
            </tr>
          </thead>
          <tbody>
            {[...result.rows]
              .sort((a, b) => placementRankOf(a.placement) - placementRankOf(b.placement))
              .map((row) => {
                const label = placementLabelOf(labels, f.def.tier, row.placement, stageExitLabelOf(C, f.def));
                const prize = row.prize || prizeFor(f.def.tier, row.placement, prizeShapeOf(f.def), save.difficulty, f.def.seasonIndex);
                return (
                  <tr key={row.ref} className={cx("border-t border-line", row.placement === "champion" && "bg-amber-400/5")}>
                    <td className="hidden truncate py-2.5 pr-2 text-sub sm:table-cell" title={label}>
                      {label}
                    </td>
                    <td className="py-2.5 pr-2">
                      <EventTeamButton teamId={row.ref} name={nameOf(row.ref)} className="flex min-w-0 items-center gap-1.5">
                        <OrgMark save={save} orgRef={row.ref} size="xs" className="shrink-0" />
                        <span className="min-w-0 truncate text-ink">{row.name}</span>
                      </EventTeamButton>
                      <span className="mt-0.5 block truncate text-[11px] leading-tight text-sub sm:hidden">{label}</span>
                    </td>
                    {showPoints ? (
                      <td className="display py-2.5 text-right font-bold text-ink">{row.points > 0 ? row.points : "-"}</td>
                    ) : null}
                    <td className="display py-2.5 text-right font-bold tabular-nums text-ink">
                      {prize > 0 ? formatMoney(prize, { compact: true }) : "-"}
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </Panel>
    ) : null;

  const back = () => {
    beginCareerNavigation("/career");
    dismissFollow();
    router.push("/career");
  };

  const hasResults = Boolean(done && result);
  const activeMobileTab: "board" | "results" | "field" =
    mobileTab === "results" && !hasResults ? "board" : mobileTab;

  return (
    <div className="mx-auto max-w-6xl space-y-3.5 px-3 py-3 sm:space-y-4 sm:px-4 sm:py-5">
      <SectionTitle kicker={C.follow.kicker} title={eventNameOf(C, f.def)} />

      {/* header: the event, why the user follows from outside, the champion once revealed */}
      <Panel className="rise-in p-3.5 sm:p-5">
        <div className="relative flex flex-wrap items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center">
            <EventTierIcon tier={f.def.tier} className={cx("h-5 w-5", TIER_ICON_TONE[f.def.tier])} />
          </span>
          <TierChip tier={f.def.tier} club={f.def.club} />
          {f.def.region ? <Badge className={REGION_BADGE[f.def.region]}>{f.def.region}</Badge> : null}
          <Badge tone="blue">{f.reason === "eliminated" ? C.follow.reasonEliminated : C.follow.reasonNotQualified}</Badge>
          <span className="text-[11px] text-faint">
            {formatDateShort(C.dates, dateOfDay(f.def.seasonIndex, playoffsDayFor(f.def), save))} · {C.follow.teams(f.teams.length)}
          </span>
        </div>
        {done && f.champion ? (
          <div className="pop-in relative mt-4 flex items-center gap-4 rounded-xl border border-amber-300/30 bg-amber-300/[0.07] px-4 py-4">
            <TrophyIcon className="h-6 w-6 shrink-0 text-amber-300" />
            <div className="min-w-0">
              <p className="kicker text-amber-300">{C.follow.champion}</p>
              <p className="flex min-w-0 items-center gap-2">
                <EventTeamButton teamId={f.champion} name={nameOf(f.champion)}>
                <OrgMark save={save} orgRef={f.champion} size="sm" className="shrink-0" />
                <span className="display min-w-0 truncate text-2xl font-bold text-ink">
                  {nameOf(f.champion)}
                </span>
                </EventTeamButton>
              </p>
            </div>
          </div>
        ) : null}

        {mode === "watch" ? (
          <div className="relative mt-3">
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="font-semibold text-sub">{C.follow.progress(revealed, total)}</span>
              {current ? <span className="text-faint">{roundTitle(current.label)}</span> : null}
            </div>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10" aria-hidden>
              <div
                className="h-full origin-left rounded-full bg-white/30 transition-transform duration-300 motion-reduce:transition-none"
                style={{ transform: `scaleX(${total ? revealed / total : 0})` }}
              />
            </div>
            {!done ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {reduced ? (
                  <Button variant="secondary" size="md" className="min-h-11" onClick={() => setShown((n) => Math.min(total, n + 1))}>
                    {C.follow.nextRound}
                  </Button>
                ) : (
                  <Button variant="secondary" size="md" className="min-h-11" onClick={() => setPlaying((p) => !p)}>
                    {playing ? C.follow.pause : C.follow.play}
                  </Button>
                )}
                {!reduced ? <div className="flex items-center gap-1" aria-label={C.event.speed}>{CAREER_PLAYBACK.speeds.map(n => <Button key={n} size="sm" variant={speed === n ? "secondary" : "ghost"} aria-pressed={speed === n} onClick={() => setSpeed(n)}>{n}×</Button>)}</div> : null}
                <Button variant="ghost" size="sm" className="text-faint" onClick={() => setShown(total)}>
                  {C.follow.skipToResults}
                </Button>
              </div>
            ) : null}
          </div>
        ) : null}
      </Panel>

      {/* Mobile tab switcher (Standings | Results | Field) */}
      <div role="tablist" aria-label={eventNameOf(C, f.def)} className="mobile-tabs-scroll flex border-b border-line sm:hidden">
        {(
          [
            { key: "board" as const, label: C.nav.standings },
            ...(hasResults ? [{ key: "results" as const, label: C.follow.results }] : []),
            { key: "field" as const, label: C.nav.field },
          ]
        ).map((item) => {
          const active = activeMobileTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setMobileTab(item.key)}
              className={cx(
                "display flex min-h-11 flex-1 items-center justify-center whitespace-nowrap border-b-2 px-3 text-xs font-bold uppercase tracking-[0.06em] transition-colors !min-w-0",
                active ? "-mb-px border-orange text-ink" : "border-transparent text-sub",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className={cx(activeMobileTab !== "board" && "max-sm:hidden")}>{boards}</div>
      {resultsPanel ? <div className={cx(activeMobileTab !== "results" && "max-sm:hidden")}>{resultsPanel}</div> : null}
      <div className={cx(activeMobileTab !== "field" && "max-sm:hidden")}>{fieldPanel}</div>

      <div className="flex justify-center pb-2">
        <Button variant="primary" size="lg" className="w-full sm:w-auto" onClick={back}>
          {C.follow.backToHq}
        </Button>
      </div>
    </div>
  );
}

/** One round's series: the two sides with crests and the score; the winner reads bold. */
function SeriesList({ save, f, series }: { save: CareerSave; f: FollowEventState; series: FollowSeries[] }) {
  const nameOf = (id: string) => f.teams.find((t) => t.id === id)?.name ?? id;
  return (
    <ul className="space-y-1.5">
      {series.map((s) => {
        const winner = followWinnerOf(s);
        return (
          <li key={`${s.a}-${s.b}`} className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-lg border border-line bg-white/[0.03] px-2 py-1.5 text-xs">
            <EventTeamButton teamId={s.a} name={nameOf(s.a)} className="flex min-w-0 items-center gap-1.5">
              <OrgMark save={save} orgRef={s.a} size="xs" className="shrink-0" />
              <span className={cx("min-w-0 truncate", winner === s.a ? "font-bold text-ink" : "text-sub")}>{nameOf(s.a)}</span>
            </EventTeamButton>
            <span className="display shrink-0 rounded bg-black/30 px-2 py-0.5 text-sm font-bold tabular-nums text-ink">
              {s.sa}–{s.sb}
            </span>
            <EventTeamButton teamId={s.b} name={nameOf(s.b)} className="flex min-w-0 items-center justify-end gap-1.5">
              <span className={cx("min-w-0 truncate text-right", winner === s.b ? "font-bold text-ink" : "text-sub")}>{nameOf(s.b)}</span>
              <OrgMark save={save} orgRef={s.b} size="xs" className="shrink-0" />
            </EventTeamButton>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * v2.2 event formats: a recorded group stage for the standings (its groups,
 * never "finished": a follow record keeps no table statuses, so a group of
 * four is ordered by its revealed records and tagged only by the 2-win rule).
 */
function followStageOf(f: FollowEventState) {
  const kind = f.def.layout?.stage;
  if (!f.groups || (kind !== "groups4" && kind !== "gsl8")) return undefined;
  return { kind, groups: f.groups, records: [], rounds: [], finished: false };
}
