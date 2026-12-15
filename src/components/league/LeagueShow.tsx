"use client";

/**
 * v2.3 friends league: the league once the teams are in, as a show in steps
 * (Miguel, 15/12: it runs itself, and the game between friends is the high
 * point). The teams revealed together; then each round, where everyone
 * watches their own series in the match viewer; then its results and the
 * table; then the next round, up to the champion.
 *
 * In a live room the organizer's screen moves the steps on its own
 * (`LeagueLive` passes `auto`); the replay link moves them by hand. Results
 * are `playLeague(setup, entrants)`: the same on every screen. A round's
 * results stay hidden until its results step, except the series this screen
 * has watched.
 */

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useCopy } from "@/content/copy";
import { encodeLeague } from "@/engine/league/leagueCode";
import type { LeagueEntrant, LeagueSetup } from "@/engine/league/leagueRules";
import {
  isRoundStep,
  leagueSteps,
  playLeague,
  playoffRoundName,
  revealedAt,
  roundSeries,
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
import { CopyButtons, useCountdown } from "./LeagueLobby";
import { LeagueMatch } from "./LeagueMatch";
import { clearLeagueHash, leagueUrl } from "./leagueNav";

export function useLeagueResult(setup: LeagueSetup, entrants: readonly LeagueEntrant[]): { result: LeagueResult; steps: LeagueStep[] } {
  return useMemo(() => {
    const result = playLeague(setup, entrants);
    return { result, steps: leagueSteps(result) };
  }, [setup, entrants]);
}

/**
 * The series a screen watches in a round: its own, or else the one with the
 * most friends in it (the first on a tie).
 */
export function featuredSeries(series: readonly LeagueSeries[], seats: readonly LeagueEntrant[], mine: number | null): LeagueSeries | null {
  if (!series.length) return null;
  const own = mine === null ? undefined : series.find((m) => m.a === mine || m.b === mine);
  if (own) return own;
  const humans = (m: LeagueSeries) => Number(!seats[m.a]?.bot) + Number(!seats[m.b]?.bot);
  return series.reduce((best, m) => (humans(m) > humans(best) ? m : best), series[0]);
}

/** A live room's show: it moves on by itself. */
export interface LeagueAuto {
  /** When the step moves on (epoch ms), or null (a round still being watched, the champion). */
  dueAt: number | null;
  /** Seat ids still watching their series in this round. */
  watching: readonly string[];
  /** This screen has watched its series in the round (or closed it). */
  onWatched: () => void;
  /** The organizer moves the room on now (skips the wait). */
  onSkip?: () => void;
}

export function LeagueShow({
  setup,
  result,
  steps,
  cursor,
  myId,
  auto,
  onMove,
  following,
  badge,
  footer,
}: {
  setup: LeagueSetup;
  result: LeagueResult;
  steps: LeagueStep[];
  cursor: number;
  /** This browser's seat id (null on a replay of someone else's league). */
  myId: string | null;
  /** A live room: the show runs itself. */
  auto?: LeagueAuto;
  /** Moves the steps by hand (the replay's viewer). */
  onMove?: (to: number) => void;
  /** The line for a friend who follows the organizer. */
  following?: string;
  badge?: ReactNode;
  /** Under the step (the organizer's follow link when the room is not live, a friend's way to carry on alone). */
  footer?: ReactNode;
}) {
  const { LEAGUE_UI: L } = useCopy();
  const seats = result.seats;
  const views = useTeamViews(seats, setup.rules.mode);
  const me = myId ? seats.findIndex((s) => s.id === myId) : -1;
  const mine = me >= 0 ? me : null;
  const at = Math.max(0, Math.min(cursor, steps.length - 1));
  const step = steps[at];
  const shown = revealedAt(steps, at);
  const roundNames = result.playoffs.map((r) => L.stepRound[playoffRoundName(r.length * 2)] ?? "");
  const round = roundSeries(result, step);
  const featured = isRoundStep(step) ? featuredSeries(round, seats, mine) : null;
  const allSeries = useMemo(() => [...result.groupMatches, ...result.playoffs.flat()], [result]);
  const left = useCountdown(auto?.dueAt ?? null);

  // Series this screen has watched to the end: their score shows before the round's results.
  const [seen, setSeen] = useState<ReadonlySet<string>>(() => new Set());
  const markSeen = (id: string) => setSeen((s) => (s.has(id) ? s : new Set([...s, id])));
  const iWatched = myId !== null && auto !== undefined && !auto.watching.includes(myId);

  // The series open on this screen. A new step opens the screen's own series of the round (live rooms),
  // once: closing it, or its end, does not bring it back.
  const ownDone = mine !== null && featured !== null && iWatched && (featured.a === mine || featured.b === mine);
  const autoId = auto && featured && !ownDone ? featured.id : null;
  const [open, setOpen] = useState<{ at: number; id: string | null }>({ at: -1, id: null });
  if (open.at !== at) setOpen({ at, id: autoId });
  const openId = open.at === at ? open.id : autoId;
  const openSeries = openId ? allSeries.find((m) => m.id === openId) : undefined;

  // Each step, and the way back from a series, starts at the top of the page.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [at, openId]);

  const stepLabel = (st: LeagueStep): string =>
    st.kind === "reveal"
      ? L.stepReveal
      : st.kind === "matchday"
        ? L.stepMatchday(st.index + 1)
        : st.kind === "table"
          ? L.stepAfter(L.stepMatchday(st.index + 1))
          : st.kind === "playoff"
            ? (L.stepRound[st.name] ?? "")
            : st.kind === "bracket"
              ? L.stepAfter(L.stepRound[st.name] ?? "")
              : L.stepChampion;

  const seriesLabel = (m: LeagueSeries): string => {
    if (m.stage === "playoff") return roundNames[m.round ?? 0] ?? "";
    const group = result.groups.length > 1 ? ` · ${L.groupName(m.group ?? 0)}` : "";
    return `${L.stepMatchday((m.matchday ?? 0) + 1)}${group}`;
  };
  const decided = (m: LeagueSeries): boolean =>
    seen.has(m.id) || (m.stage === "group" ? (m.matchday ?? 0) < shown.matchdays : (m.round ?? 0) < shown.playoffDecided);

  const watch = (m: LeagueSeries) => {
    sfx.click();
    setOpen({ at, id: m.id });
  };
  const isFeatured = (m: LeagueSeries | undefined) => Boolean(m && featured && m.id === featured.id && isRoundStep(step));
  // The screen's own series ends (or is closed): the round stops waiting for it.
  const doneWith = (m: LeagueSeries, toEnd: boolean) => {
    if (toEnd) markSeen(m.id);
    if (isFeatured(m)) auto?.onWatched();
  };
  const closeMatch = () => {
    if (openSeries) doneWith(openSeries, false);
    setOpen({ at, id: null });
  };

  if (openSeries) {
    return (
      <LeagueMatch
        key={openSeries.id}
        setup={setup}
        seats={seats}
        views={views}
        match={openSeries}
        label={seriesLabel(openSeries)}
        me={mine}
        spoilerFree={!decided(openSeries)}
        autoNext={Boolean(auto)}
        onDone={() => doneWith(openSeries, true)}
        onClose={closeMatch}
      />
    );
  }

  // Tables as of the matchdays whose results are out.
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
  const watchingNames = (auto?.watching ?? []).map((id) => seats.find((s) => s.id === id)?.name ?? "").filter(Boolean);

  // The line under the step's title: what happens next, and when.
  const status = auto
    ? isRoundStep(step)
      ? watchingNames.length
        ? L.waitingFor(watchingNames)
        : L.allWatched
      : left !== null && next
        ? L.nextIn(stepLabel(next), left)
        : null
    : L.stepOf(at + 1, steps.length);

  const header = (
    <Panel strong className="p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="kicker flex flex-wrap items-center gap-2">
            <span className="truncate">{setup.name}</span>
            {badge}
          </p>
          <h1 className="display mt-1 text-3xl font-bold leading-none text-ink sm:text-4xl">{stepLabel(step)}</h1>
          {status ? (
            <p className="mt-2 text-sm text-sub tabular-nums" aria-live="polite">
              {status}
            </p>
          ) : null}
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
        ) : auto?.onSkip && next ? (
          <Button variant="ghost" size="sm" onClick={auto.onSkip}>
            {isRoundStep(step) && watchingNames.length ? L.skipWait : L.next(stepLabel(next))}
          </Button>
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

  const tables = (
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
  );
  const bracket = (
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
        watching={null}
      />
    </Panel>
  );
  // Who is still on a series (a live round).
  const noteOf = (m: LeagueSeries): string | undefined => {
    if (!auto || decided(m)) return undefined;
    const ids = [seats[m.a]?.id, seats[m.b]?.id];
    return ids.some((id) => id && auto.watching.includes(id)) ? L.watchingNow : undefined;
  };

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
  } else if (isRoundStep(step)) {
    const own = mine === null ? null : (round.find((m) => m.a === mine || m.b === mine) ?? null);
    const groupsOf = step.kind === "matchday" && result.groups.length > 1 ? result.groups.map((_, gi) => round.filter((m) => m.group === gi)) : [round];
    focal = (
      <div className="space-y-4">
        {own ? (
          <Panel strong className="p-4 sm:p-5">
            <h2 className="card-title mb-1">{L.yourSeries}</h2>
            <SeriesRow match={own} seats={seats} views={views} me={mine} onWatch={watch} hidden={!decided(own)} />
          </Panel>
        ) : (
          <p className="text-sm text-sub">{L.noSeries}</p>
        )}
        <Panel className="p-4 sm:p-5">
          <h2 className="card-title mb-2">{L.roundTitle}</h2>
          {groupsOf.map((rows, gi) =>
            rows.length ? (
              <div key={gi} className={cx(gi > 0 && "mt-4")}>
                {groupsOf.length > 1 ? <p className="kicker mb-1 text-faint">{L.groupName(gi)}</p> : null}
                {rows.map((m) => (
                  <SeriesRow key={m.id} match={m} seats={seats} views={views} me={mine} onWatch={watch} hidden={!decided(m)} note={noteOf(m)} />
                ))}
              </div>
            ) : null,
          )}
        </Panel>
        {step.kind === "playoff" ? bracket : shown.matchdays > 0 ? tables : null}
      </div>
    );
  } else if (step.kind === "table") {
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
                  <SeriesRow key={m.id} match={m} seats={seats} views={views} me={mine} onWatch={watch} />
                ))}
              </div>
            );
          })}
        </Panel>
        <div className="space-y-4">{tables}</div>
      </div>
    );
  } else if (step.kind === "bracket") {
    focal = bracket;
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
  const showTables = !isRoundStep(step) && step.kind !== "table" && result.groups.length > 0 && shown.matchdays > 0;
  const showBracket = step.kind !== "bracket" && step.kind !== "playoff" && shown.playoffKnown > 0;
  const showTeams = step.kind !== "reveal";

  return (
    <div className="mx-auto max-w-6xl space-y-5 pb-10">
      {header}
      <div key={at} className="rise-in">
        {focal}
      </div>
      {footer}
      {showBracket ? bracket : null}
      {showTables ? tables : null}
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
