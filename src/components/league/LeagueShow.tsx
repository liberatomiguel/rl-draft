"use client";

/**
 * v2.3 friends league: the league once the teams are in, as a show in steps.
 * The teams revealed together, then each matchday (its results and the table),
 * each playoff round (the pairs first, the results at the next step, so a
 * series can be watched before anyone knows it), and the champion.
 *
 * The same component plays the live room (the organizer moves the steps, the
 * others follow) and the replay link (the viewer moves them alone). Results
 * are `playLeague(setup, entrants)`: the same on every screen.
 */

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useCopy } from "@/content/copy";
import { encodeLeague } from "@/engine/league/leagueCode";
import type { LeagueEntrant, LeagueSetup } from "@/engine/league/leagueRules";
import {
  leagueSteps,
  playLeague,
  playoffRoundName,
  revealedAt,
  tableOf,
  type LeagueResult,
  type LeagueSeries,
  type LeagueStep,
} from "@/engine/league/leagueSim";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { Button } from "@/components/ui/Button";
import { TrophyIcon } from "@/components/ui/icons";
import { Panel } from "@/components/ui/Panel";
import { DuelMark, DuelRoster, RulesStrip } from "@/components/duel/DuelParts";
import { Bracket, SeriesRow, StandingsTable, TeamCard, seatName, useTeamViews } from "./LeagueParts";
import { CopyButtons } from "./LeagueLobby";
import { LeagueMatch } from "./LeagueMatch";
import { clearLeagueHash, leagueUrl } from "./leagueNav";

export interface LeagueWatch {
  match: string;
  game: number;
}

export function useLeagueResult(setup: LeagueSetup, entrants: readonly LeagueEntrant[]): { result: LeagueResult; steps: LeagueStep[] } {
  return useMemo(() => {
    const result = playLeague(setup, entrants);
    return { result, steps: leagueSteps(result) };
  }, [setup, entrants]);
}

export function LeagueShow({
  setup,
  result,
  steps,
  cursor,
  myId,
  onMove,
  following,
  badge,
  footer,
  shared,
  onShared,
}: {
  setup: LeagueSetup;
  result: LeagueResult;
  steps: LeagueStep[];
  cursor: number;
  /** This browser's seat id (null on a replay of someone else's league). */
  myId: string | null;
  /** Moves the steps (the organizer, or the replay's viewer); absent for the others. */
  onMove?: (to: number) => void;
  /** The line for a friend who follows the organizer. */
  following?: string;
  badge?: ReactNode;
  /** Under the step (the organizer's follow link when the room is not live). */
  footer?: ReactNode;
  /** The series on everyone's screen (live rooms): followers open it. */
  shared?: LeagueWatch | null;
  /** The organizer puts a series on everyone's screen (null takes it down). */
  onShared?: (w: LeagueWatch | null) => void;
}) {
  const { LEAGUE_UI: L } = useCopy();
  const seats = result.seats;
  const views = useTeamViews(seats, setup.rules.mode);
  const me = myId ? seats.findIndex((s) => s.id === myId) : -1;
  const mine = me >= 0 ? me : null;
  const at = Math.max(0, Math.min(cursor, steps.length - 1));
  const step = steps[at];
  const shown = revealedAt(steps, at);
  const allSeries = useMemo(() => [...result.groupMatches, ...result.playoffs.flat()], [result]);
  const roundNames = result.playoffs.map((r) => L.stepRound[playoffRoundName(r.length * 2)] ?? "");

  // The series open on this screen: one picked here, or the one the organizer shares.
  const [picked, setPicked] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState<string | null>(null);
  const sharedKey = shared ? shared.match : null;
  // A follower who closed the shared series keeps it closed until the organizer shares another one.
  const followShared = !onShared && sharedKey !== null && dismissed !== sharedKey;
  const openId = followShared ? sharedKey : picked;
  const open = openId ? allSeries.find((m) => m.id === openId) : undefined;

  // Each step, and the way back from a series, starts at the top of the page.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [at, openId]);

  const stepLabel = (st: LeagueStep): string =>
    st.kind === "reveal"
      ? L.stepReveal
      : st.kind === "matchday"
        ? L.stepMatchday(st.index + 1)
        : st.kind === "playoff"
          ? (L.stepRound[st.name] ?? "")
          : L.stepChampion;

  const seriesLabel = (m: LeagueSeries): string => {
    if (m.stage === "playoff") return roundNames[m.round ?? 0] ?? "";
    const group = result.groups.length > 1 ? ` · ${L.groupName(m.group ?? 0)}` : "";
    return `${L.stepMatchday((m.matchday ?? 0) + 1)}${group}`;
  };
  const decidedOnScreen = (m: LeagueSeries): boolean =>
    m.stage === "group" ? (m.matchday ?? 0) < shown.matchdays : (m.round ?? 0) < shown.playoffDecided;

  const watch = (m: LeagueSeries) => {
    sfx.click();
    setPicked(m.id);
    onShared?.({ match: m.id, game: 0 });
  };
  const closeMatch = () => {
    if (followShared && sharedKey) setDismissed(sharedKey);
    setPicked(null);
    onShared?.(null);
  };

  if (open) {
    return (
      <LeagueMatch
        key={open.id}
        setup={setup}
        seats={seats}
        views={views}
        match={open}
        label={seriesLabel(open)}
        me={mine}
        spoilerFree={!decidedOnScreen(open)}
        game={followShared ? shared?.game : undefined}
        onGame={onShared ? (g) => onShared({ match: open.id, game: g }) : undefined}
        onClose={closeMatch}
      />
    );
  }

  // Tables as of the matchdays shown.
  const tablesNow = result.groups.map((g, gi) =>
    tableOf(
      setup.rules.seed,
      g,
      result.groupMatches.filter((m) => m.group === gi && (m.matchday ?? 0) < shown.matchdays),
    ),
  );
  const qualify = result.plan.playoffTeams ? Math.floor(result.plan.playoffTeams / Math.max(1, result.groups.length)) : 1;
  const next = at + 1 < steps.length ? steps[at + 1] : null;
  const championSeat = result.champion;

  const header = (
    <Panel strong className="p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="kicker flex flex-wrap items-center gap-2">
            <span className="truncate">{setup.name}</span>
            {badge}
          </p>
          <h1 className="display mt-1 text-3xl font-bold leading-none text-ink sm:text-4xl">{stepLabel(step)}</h1>
          <p className="mt-2 text-sm text-faint tabular-nums">{L.stepOf(at + 1, steps.length)}</p>
        </div>
        {onMove ? (
          <div className="flex flex-wrap items-center gap-2">
            {at > 0 ? (
              <Button variant="ghost" size="sm" onClick={() => onMove(at - 1)}>
                {L.back}
              </Button>
            ) : null}
            {next ? (
              <Button
                variant="primary"
                onClick={() => {
                  sfx.start();
                  onMove(at + 1);
                }}
              >
                {L.next(stepLabel(next))}
              </Button>
            ) : null}
          </div>
        ) : following ? (
          <p className="max-w-xs text-sm text-sub">{following}</p>
        ) : null}
      </div>
      {/* The steps as a thin progress line. */}
      <div className="mt-4 flex gap-1" aria-hidden>
        {steps.map((_, i) => (
          <span key={i} className={cx("h-1 flex-1 rounded-[1px]", i <= at ? "bg-orange" : "bg-line-strong")} />
        ))}
      </div>
    </Panel>
  );

  let focal: ReactNode = null;
  if (step.kind === "reveal") {
    focal = (
      <section>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {seats.map((s, i) => (
            <TeamCard
              key={s.id}
              view={views[i]}
              name={seatName(seats, i)}
              showOverall={setup.rules.showOverall}
              mine={i === mine}
              tag={s.bot ? L.bot : i === mine ? L.you : undefined}
              delayMs={i * 140}
            />
          ))}
        </div>
      </section>
    );
  } else if (step.kind === "matchday") {
    const day = result.groupMatches.filter((m) => m.matchday === step.index);
    focal = (
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Panel className="p-4 sm:p-5">
          <h2 className="card-title mb-2">{L.resultsTitle}</h2>
          {result.groups.map((_, gi) => {
            const rows = day.filter((m) => m.group === gi);
            if (!rows.length) return null;
            return (
              <div key={gi} className={cx(gi > 0 && "mt-4")}>
                {result.groups.length > 1 ? <p className="kicker mb-1 text-faint">{L.groupName(gi)}</p> : null}
                {rows.map((m) => (
                  <SeriesRow key={m.id} match={m} seats={seats} views={views} me={mine} onWatch={watch} live={shared?.match === m.id} />
                ))}
              </div>
            );
          })}
        </Panel>
        <div className="space-y-4">
          {tablesNow.map((rows, gi) => (
            <StandingsTable
              key={gi}
              title={result.groups.length > 1 ? L.groupName(gi) : L.tableTitle}
              rows={rows}
              seats={seats}
              views={views}
              qualify={qualify}
              me={mine}
            />
          ))}
        </div>
      </div>
    );
  } else if (step.kind === "playoff") {
    const round = result.playoffs[step.round] ?? [];
    focal = (
      <div className="space-y-4">
        <Panel className="p-4 sm:p-5">
          <h2 className="card-title mb-2">{L.upcoming}</h2>
          {round.map((m) => (
            <SeriesRow key={m.id} match={m} seats={seats} views={views} me={mine} onWatch={watch} live={shared?.match === m.id} hidden />
          ))}
        </Panel>
        <Panel className="p-4 sm:p-5">
          <h2 className="card-title mb-3">{L.bracketTitle}</h2>
          <Bracket
            rounds={result.playoffs}
            known={shown.playoffKnown}
            decided={shown.playoffDecided}
            names={roundNames}
            seats={seats}
            views={views}
            me={mine}
            onWatch={watch}
            watching={shared?.match ?? null}
          />
        </Panel>
      </div>
    );
  } else if (championSeat !== null) {
    const final = result.playoffs.length ? result.playoffs[result.playoffs.length - 1][0] : null;
    const mvp = final?.series.box.mvp ?? null;
    const mvpName = mvp ? final?.series.sides[mvp.side].playerNames[mvp.playerIdx] : null;
    const view = views[championSeat];
    const replayUrl = leagueUrl("v", encodeLeague(setup, seats));
    focal = (
      <div className="space-y-4">
        <Panel strong glow="orange" className="relative overflow-hidden p-5 text-center sm:p-8 rise-in">
          <TrophyIcon className="mx-auto h-10 w-10 text-orange-bright" />
          <p className="kicker mt-3">{L.championTitle}</p>
          <div className="mt-3 flex items-center justify-center gap-3">
            <DuelMark view={view} name={seatName(seats, championSeat)} size="lg" />
            <h2 className="display min-w-0 truncate text-4xl font-bold leading-none text-ink sm:text-6xl">{seatName(seats, championSeat)}</h2>
          </div>
          <p className="mt-3 text-sub">{L.championLine(seatName(seats, championSeat))}</p>
          <div className="mx-auto mt-5 flex max-w-lg flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            {final ? (
              <span>
                <span className="kicker mr-2 text-faint">{roundNames[roundNames.length - 1]}</span>
                <span className="display font-bold tabular-nums text-ink">
                  {final.winner === final.a ? `${final.score[0]}-${final.score[1]}` : `${final.score[1]}-${final.score[0]}`}
                </span>
              </span>
            ) : null}
            {result.runnerUp !== null ? (
              <span>
                <span className="kicker mr-2 text-faint">{L.runnerUp}</span>
                <span className="text-ink">{seatName(seats, result.runnerUp)}</span>
              </span>
            ) : null}
            {mvpName ? (
              <span>
                <span className="kicker mr-2 text-faint">{L.finalMvp}</span>
                <span className="text-ink">{mvpName}</span>
              </span>
            ) : null}
          </div>
          {view ? <DuelRoster view={view} showOverall={setup.rules.showOverall} className="mx-auto mt-6 max-w-2xl text-left" /> : null}
        </Panel>
        <Panel className="p-4 sm:p-5">
          <h2 className="card-title">{L.shareLeague}</h2>
          <p className="mt-1 text-sm text-sub">{L.shareLeagueLine}</p>
          <CopyButtons url={replayUrl} shareText={`${setup.name}: ${L.championLine(seatName(seats, championSeat))}`} />
          <div className="mt-4 border-t border-line pt-4">
            <Button variant="secondary" size="sm" onClick={() => clearLeagueHash()}>
              {L.newLeague}
            </Button>
          </div>
        </Panel>
      </div>
    );
  }

  // The rest of the league so far, under the step.
  const showTables = step.kind !== "matchday" && result.groups.length > 0 && shown.matchdays > 0;
  const showBracket = step.kind !== "playoff" && shown.playoffKnown > 0;
  const showTeams = step.kind !== "reveal";

  return (
    <div className="mx-auto max-w-6xl space-y-5 pb-10">
      {header}
      <div key={at} className="rise-in">
        {focal}
      </div>
      {footer}
      {showBracket ? (
        <Panel className="p-4 sm:p-5">
          <h2 className="card-title mb-3">{L.bracketTitle}</h2>
          <Bracket
            rounds={result.playoffs}
            known={shown.playoffKnown}
            decided={shown.playoffDecided}
            names={roundNames}
            seats={seats}
            views={views}
            me={mine}
            onWatch={watch}
            watching={shared?.match ?? null}
          />
        </Panel>
      ) : null}
      {showTables ? (
        <div className={cx("grid gap-4", tablesNow.length > 1 && "lg:grid-cols-2")}>
          {tablesNow.map((rows, gi) => (
            <StandingsTable
              key={gi}
              title={result.groups.length > 1 ? L.groupName(gi) : L.tableTitle}
              rows={rows}
              seats={seats}
              views={views}
              qualify={qualify}
              me={mine}
            />
          ))}
        </div>
      ) : null}
      {showTeams ? (
        <section>
          <h2 className="card-title mb-3">{L.teamsTitle}</h2>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {seats.map((s, i) => (
              <TeamCard
                key={s.id}
                view={views[i]}
                name={seatName(seats, i)}
                showOverall={setup.rules.showOverall}
                mine={i === mine}
                tag={s.bot ? L.bot : i === mine ? L.you : undefined}
              />
            ))}
          </div>
        </section>
      ) : null}
      <RulesStrip rules={setup.rules} />
      <p className="text-xs text-faint">{L.exhibition}</p>
    </div>
  );
}
