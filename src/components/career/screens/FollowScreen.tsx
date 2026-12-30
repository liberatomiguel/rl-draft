"use client";

/**
 * /career/follow: the rest of an event the club is out of, from the compact
 * copy the flow keeps when it resolves (`save.followEvent`,
 * engine/career/follow.ts). Nothing here touches a result.
 *
 * "watch" reveals one round at a time every CAREER_SUNDAY.followRoundMs × the
 * animation-speed scale (reduced motion: a "Next round" button); "results"
 * shows it all at once. One view at a time (`?view=`): the boards, the final
 * results once they are out, the field.
 */

import { beginCareerNavigation } from "../careerNavigation";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { CAREER_PLAYBACK, CAREER_SUNDAY } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { useCareerCopy } from "@/content/careerCopy";
import type { CareerCopy } from "@/content/careerCopy";
import { followRoundsOf, followWinnerOf } from "@/engine/career/follow";
import { prizeFor, prizeShapeOf } from "@/engine/career/economy";
import type { CareerSave, CompactEventResult, FollowEventState, FollowSeries } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { useOsReducedMotion } from "@/lib/useOsReducedMotion";
import { useUrlState } from "@/lib/urlState";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import { ANIM_SCALE, useSettings } from "@/store/settingsStore";
import { useMounted } from "@/store/useMounted";
import { useCareerSave } from "@/components/career/careerUi";
import { placementRankOf } from "@/components/career/event/eventPlayback";
import { placementLabelOf, stageExitLabelOf } from "@/components/career/event/weekendView";
import { maxPointsOf } from "@/components/career/hub/hubShared";
import { OrgMark } from "@/components/career/OrgMark";
import { SkipGlyph } from "@/components/career/clockGlyphs";
import { EventRosters, EventTeamButton, useEventRosterOpen } from "@/components/career/event/EventRosters";
import { Button } from "@/components/ui/Button";
import { PageTitle } from "@/components/ui/PageTitle";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Tabs } from "@/components/ui/Tabs";
import { TrophyIcon } from "@/components/ui/icons";
import { CareerBracket } from "@/components/career/event/CareerBracket";
import { CareerSwissStandings } from "@/components/career/event/CareerSwissStandings";
import { followBoardOf } from "@/components/career/event/followView";
import { eventNameOf } from "@/components/career/clubEraUi";
import { prizeOf } from "@/store/sagaFlow";

const PAGE = "mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6";

export function FollowScreen() {
  return <EventRosters><FollowScreenContent /></EventRosters>;
}

function FollowScreenContent() {
  const mounted = useMounted();
  const save = useCareerSave();
  const C = useCareerCopy();
  const router = useRouter();
  const f = save?.followEvent ?? null;

  if (!mounted || !save) {
    return (
      <div className={cx(PAGE, "space-y-4")} aria-busy>
        <div className="h-11 w-72 animate-pulse rounded-lg bg-white/5" />
        <div className="h-96 animate-pulse rounded-2xl bg-white/5" />
      </div>
    );
  }
  if (!f) {
    return (
      <div className={PAGE}>
        <PageTitle title={C.follow.nothing} />
        <Button variant="primary" onClick={() => router.push("/career")}>{C.follow.backToHq}</Button>
      </div>
    );
  }
  // Keyed on the event: a new followed event starts its own playback.
  return <FollowView key={f.def.id} save={save} f={f} />;
}

const VIEWS = ["board", "results", "field"] as const;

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
  const [speed, setSpeed] = useState<number>(1);
  const [shown, setShown] = useState(mode === "results" ? total : 0);
  const [playing, setPlaying] = useState(!reduced);
  const revealed = mode === "results" ? total : shown;
  const done = revealed >= total;
  const result = save.eventResults.find((r) => r.eventId === f.def.id) ?? null;
  const views = VIEWS.filter((v) => v !== "results" || (done && result));
  const [view, setView] = useUrlState<(typeof VIEWS)[number]>("view", views, "board");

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
  const roundTitle = (label: number | string) =>
    typeof label === "number" ? C.follow.swissRound(label) : (T.roundNames[label] ?? label);
  const showRound = mode === "watch" && !showPlayoffs && !done && current?.stage === "swiss";

  // On a phone the games of the round and the standings are two views.
  const part = usePhoneView(["round", "table"] as const, "follow");
  const split = showRound && f.swiss.length > 0;
  const phoneView = view === "board" && split ? part.view : view;

  const back = () => {
    beginCareerNavigation("/career");
    dismissFollow();
    router.push("/career");
  };

  return (
    <div className={PAGE}>
      <PageTitle title={eventNameOf(C, f.def)} className="max-sm:!mb-3" right={<Button variant={done ? "primary" : "ghost"} className={done ? "max-sm:w-full" : "max-sm:hidden"} onClick={back}>{C.follow.backToHq}</Button>} />

      {done && f.champion ? (
        <div className="pop-in mb-5 flex items-center gap-4">
          <OrgMark save={save} orgRef={f.champion} size="lg" className="shrink-0" />
          <div className="min-w-0">
            <EventTeamButton teamId={f.champion} name={teamName(f, f.champion)}>
              <span className="display truncate text-3xl font-bold uppercase leading-none text-ink sm:text-5xl">{teamName(f, f.champion)}</span>
            </EventTeamButton>
            <p className="mt-2 flex items-center gap-2 text-[15px] font-semibold text-amber-300"><TrophyIcon className="size-4" />{C.follow.champion}</p>
          </div>
        </div>
      ) : null}

      {!done ? (
        <div className="mb-5 max-sm:mb-3">
          <div className="flex items-center gap-2 sm:flex-wrap">
            <p className="display mr-auto min-w-0 text-xl font-bold uppercase leading-none text-ink sm:text-2xl">{roundTitle((current ?? rounds[0]).label)}</p>
            {reduced ? (
              <Button className="min-h-11 sm:min-h-0" onClick={() => setShown((n) => Math.min(total, n + 1))}>{C.follow.nextRound}</Button>
            ) : (
              <>
                <Tabs size="sm" label={C.event.speed} value={String(speed)} onChange={(v) => setSpeed(Number(v))} items={CAREER_PLAYBACK.speeds.map((n) => ({ value: String(n), label: `${n}×` }))} />
                <Button className="min-h-11 min-w-20 sm:min-h-0" onClick={() => setPlaying((p) => !p)}>{playing ? C.follow.pause : C.follow.play}</Button>
              </>
            )}
            <Button variant="ghost" className="min-h-11 max-sm:!w-11 max-sm:shrink-0 max-sm:!px-0 sm:min-h-0" aria-label={C.follow.skipToResults} onClick={() => setShown(total)}>
              <span className="sm:hidden"><SkipGlyph /></span>
              <span className="max-sm:hidden">{C.follow.skipToResults}</span>
            </Button>
          </div>
          <ProgressBar className="mt-4 max-sm:mt-2" value={total ? revealed / total : 0} label={C.follow.progress(revealed, total)} />
        </div>
      ) : null}

      <Tabs
        label={eventNameOf(C, f.def)}
        value={view}
        onChange={setView}
        items={views.map((v) => ({ value: v, label: v === "board" ? C.nav.standings : v === "results" ? C.follow.results : C.nav.field }))}
        className="mb-4 max-sm:hidden"
      />
      <PhoneTabs
        label={eventNameOf(C, f.def)}
        value={phoneView}
        onChange={(v) => {
          if (v === "round" || v === "table") part.setView(v);
          setView(v === "round" || v === "table" ? "board" : v);
        }}
        keepScroll
        items={[
          ...(split ? [{ value: "round" as const, label: C.follow.games }, { value: "table" as const, label: C.nav.standings }] : [{ value: "board" as const, label: C.nav.standings }]),
          ...views.filter((v) => v !== "board").map((v) => ({ value: v, label: v === "results" ? C.follow.results : C.nav.field })),
        ]}
      />

      {view === "field" ? (
        <Field save={save} f={f} C={C} />
      ) : view === "results" && result ? (
        <Results save={save} f={f} result={result} C={C} />
      ) : (
        // The same standings and bracket used in a played event, with reveal-safe records.
        <div className="space-y-4">
          {showPlayoffs ? <CareerBracket save={save} t={board.tournament} revealed={board.revealed} liveKey={null} showUpcoming={false} layout="wide" /> : null}
          <div className={cx("grid items-start gap-4", showRound && "lg:grid-cols-2")}>
            {showRound && current ? <div className={split ? part.only("round") : undefined}><RoundSeries key={current.key} save={save} f={f} series={current.series} /></div> : null}
            {f.swiss.length > 0 ? <div className={split ? part.only("table") : undefined}><CareerSwissStandings title={C.follow.swissStandings} save={save} t={board.tournament} records={board.records} throughRound={board.swissShown} stage={followStageOf(f)} /></div> : null}
          </div>
        </div>
      )}
    </div>
  );
}

function teamName(f: FollowEventState, id: string): string {
  return f.teams.find((t) => t.id === id)?.name ?? id;
}

/** Who plays: the crests of the field, a click opens the roster. */
function Field({ save, f, C }: { save: CareerSave; f: FollowEventState; C: CareerCopy }) {
  const qualified = new Set(f.qualifiedIds);
  return (
    <ul className="panel grid grid-cols-2 gap-x-4 gap-y-2 p-4 sm:grid-cols-4 sm:p-5">
      {f.teams.map((t) => (
        <li key={t.id} className="flex min-w-0">
          <EventTeamButton teamId={t.id} name={t.name} className="flex min-h-12 flex-1 gap-3">
            <OrgMark save={save} orgRef={t.id} size="sm" className="shrink-0" />
            <span className="min-w-0">
              <span className="block truncate text-[15px] font-semibold text-ink" title={t.name}>{t.name}</span>
              {qualified.has(t.id) ? <span className="block truncate text-[13px] text-sub">{C.event.qualifiedTagHint}</span> : null}
            </span>
          </EventTeamButton>
        </li>
      ))}
    </ul>
  );
}

/** Where everyone finished, with the points and the prize. */
function Results({ save, f, result, C }: { save: CareerSave; f: FollowEventState; result: CompactEventResult; C: CareerCopy }) {
  const T = useCopy().TOURNAMENT_UI;
  const labels = { placement: C.common.placement, qualifierOutcome: C.common.qualifierOutcome };
  const showPoints = maxPointsOf(f.def.tier) !== null;
  const rows = [...result.rows].sort((a, b) => placementRankOf(a.placement) - placementRankOf(b.placement));
  return (
    <section className="panel p-4 sm:p-5">
      <table className="w-full table-fixed text-left text-[15px]">
        <thead>
          <tr className="text-[13px] text-faint">
            <th className="hidden w-40 pb-2 font-normal sm:table-cell" scope="col">{C.event.digestPlacement}</th>
            <th className="pb-2 font-normal" scope="col">{T.team}</th>
            {showPoints ? <th className="w-14 pb-2 text-right font-normal" scope="col">{C.standings.ptsShort}</th> : null}
            <th className="w-20 pb-2 text-right font-normal" scope="col">{C.common.prize}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const label = placementLabelOf(labels, f.def.tier, row.placement, stageExitLabelOf(C, f.def));
            const prize = row.prize || prizeOf(save, prizeFor(f.def.tier, row.placement, prizeShapeOf(f.def), save.difficulty, f.def.seasonIndex), f.def.seasonIndex);
            return (
              <tr key={row.ref} className="h-12 border-t border-line">
                <td className="hidden truncate pr-2 text-sub sm:table-cell" title={label}>{label}</td>
                <td className="pr-2">
                  <EventTeamButton teamId={row.ref} name={row.name} className="flex min-w-0 max-w-full gap-3">
                    <OrgMark save={save} orgRef={row.ref} size="sm" className="shrink-0" />
                    <span className="min-w-0">
                      <span className="block truncate font-semibold text-ink">{row.name}</span>
                      <span className="block truncate text-[13px] text-sub sm:hidden">{label}</span>
                    </span>
                  </EventTeamButton>
                </td>
                {showPoints ? <td className="text-right font-semibold tabular-nums text-ink">{row.points > 0 ? row.points : "-"}</td> : null}
                <td className="text-right tabular-nums text-ink">{prize > 0 ? formatMoney(prize, { compact: true }) : "-"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

/** The series of the round just revealed. */
function RoundSeries({ save, f, series }: { save: CareerSave; f: FollowEventState; series: FollowSeries[] }) {
  return (
    <ul className="panel rise-in p-4 max-sm:px-3 max-sm:py-1.5 sm:p-5" data-follow-games>
      {series.map((s) => {
        const winner = followWinnerOf(s);
        return (
          <li key={`${s.a}-${s.b}`} className="grid min-h-12 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 max-sm:min-h-9 max-sm:gap-2 border-b border-line text-[15px] last:border-b-0">
            <EventTeamButton teamId={s.a} name={teamName(f, s.a)} className="flex gap-2">
              <OrgMark save={save} orgRef={s.a} size="sm" className="shrink-0" />
              <span className={cx("min-w-0 truncate font-semibold", winner === s.a ? "text-ink" : "text-faint")}>{teamName(f, s.a)}</span>
            </EventTeamButton>
            <span className="display text-xl font-bold tabular-nums text-ink">{s.sa}-{s.sb}</span>
            <EventTeamButton teamId={s.b} name={teamName(f, s.b)} className="flex justify-end gap-2">
              <span className={cx("min-w-0 truncate text-right font-semibold", winner === s.b ? "text-ink" : "text-faint")}>{teamName(f, s.b)}</span>
              <OrgMark save={save} orgRef={s.b} size="sm" className="shrink-0" />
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
