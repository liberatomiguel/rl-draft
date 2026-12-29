"use client";

/**
 * Tournament screen v3 — automatic simulation, focused on YOUR games.
 *
 * The player presses Start once; rounds then resolve on their own.
 * Playback rules (v0.5 playtest feedback):
 *  - The Match Center only ever shows the USER's series (AI series are
 *    browsable by clicking them once revealed — they never hijack the view).
 *  - Within a round the user's series plays first, game by game, then
 *    lingers so the result can be read before anything else moves.
 *  - Swiss standings only move at the END of a fully revealed round.
 *  - Upcoming opponents are hidden until the current round is fully revealed
 *    (the engine simulates ahead — revealing pairings early spoils results).
 *  - Speed toggle (1×/2×/4×) and Skip available.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { TOURNAMENT } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { lineupById } from "@/data";
import { nextPlayoffPairings, roundOrderFor } from "@/engine/playoffs";
import { displayTeamOverall } from "@/engine/rating";
import { upcomingSwissPairings } from "@/engine/swiss";
import type {
  PlayoffRoundName,
  RunState,
  SeriesResult,
  TournamentState,
  TournamentTeam,
} from "@/engine/types";
import { dailyRunTag, seriesStageLabel, teamDisplayName } from "@/lib/runLabels";
import { cx } from "@/lib/util";
import { sfx } from "@/lib/sfx";
import { useRunStore } from "@/store/runStore";
import { ANIM_TOURNAMENT_SPEED, useSettings } from "@/store/settingsStore";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Panel, SectionTitle } from "@/components/ui/Panel";
import { Tabs } from "@/components/ui/Tabs";
import { TeamLogo } from "@/components/ui/TeamLogo";
import { RunStepper } from "./RunStepper";

// ---------------------------------------------------------------------------
// Series indexing helpers
// ---------------------------------------------------------------------------

// No label stored: the screen names the stage at render time
// (`seriesStageLabel`), so a language switch mid-run relabels it (rc.29).
interface SeriesEntry {
  key: string;
  isUser: boolean;
  stage: "swiss" | "playoffs";
  roundIndex: number;
  seriesIndex: number;
}

function entryKey(stage: string, roundIndex: number, seriesIndex: number): string {
  return `${stage}:${roundIndex}:${seriesIndex}`;
}

function allEntries(t: TournamentState): SeriesEntry[] {
  const out: SeriesEntry[] = [];
  // Within each round the user's series reveals FIRST (it's the story);
  // AI series follow as quick background pops. Sort is stable, so rebuilt
  // queues keep the exact order of already-revealed entries.
  const pushRound = (entries: SeriesEntry[]) => {
    out.push(...[...entries].sort((a, b) => Number(b.isUser) - Number(a.isUser)));
  };
  t.swiss.rounds.forEach((round, ri) => {
    pushRound(
      round.series.map((s, si) => ({
        key: entryKey("swiss", ri, si),
        isUser: s.teamAId === "user" || s.teamBId === "user",
        stage: "swiss" as const,
        roundIndex: ri,
        seriesIndex: si,
      })),
    );
  });
  (t.playoffs?.rounds ?? []).forEach((round, ri) => {
    pushRound(
      round.series.map((s, si) => ({
        key: entryKey("playoffs", ri, si),
        isUser: s.teamAId === "user" || s.teamBId === "user",
        stage: "playoffs" as const,
        roundIndex: ri,
        seriesIndex: si,
      })),
    );
  });
  return out;
}

/** Playback pacing (ms at 1× — divided by the speed toggle). */
const PACE = {
  /** Between games of the user's series. */
  userGame: 950,
  /** Linger on the finished user series so the narration can be read. */
  userSeriesLinger: 2800,
  /** AI series during Swiss are invisible until standings move — near-batch. */
  aiSwiss: 90,
  /** AI series popping into the playoff bracket. */
  aiPlayoff: 420,
  /** Extra breath when a new round starts (standings just moved). */
  roundGap: 1400,
  /** Engine tick between rounds. */
  advance: 500,
} as const;

function locateSeries(t: TournamentState, entry: SeriesEntry): SeriesResult {
  return entry.stage === "swiss"
    ? t.swiss.rounds[entry.roundIndex].series[entry.seriesIndex]
    : t.playoffs!.rounds[entry.roundIndex].series[entry.seriesIndex];
}

function ratingLabel(team: TournamentTeam | undefined, showOverall: boolean): string {
  if (!team) return "";
  return showOverall ? String(displayTeamOverall(team.rating)) : "??";
}

/** AI teams are historical lineups — their logos follow the lineup's era. */
function teamSeasonId(team: TournamentTeam | undefined): string | undefined {
  return team?.lineupId ? lineupById.get(team.lineupId)?.seasonId : undefined;
}

// ---------------------------------------------------------------------------
// Screen
// ---------------------------------------------------------------------------

export function TournamentScreen({ run }: { run: RunState }) {
  const { TOURNAMENT_UI: T, DAILY_TEXT } = useCopy();
  const playRound = useRunStore((s) => s.playRound);
  const finishRun = useRunStore((s) => s.finishRun);
  const awardRevealedAchievements = useRunStore((s) => s.awardRevealedAchievements);
  const t = run.tournament;

  // Playback state. On mount (or refresh) everything already simulated is
  // treated as revealed. A FRESH tournament (straight from team review)
  // auto-starts — no extra click needed.
  const [queue, setQueue] = useState<SeriesEntry[]>(() => (t ? allEntries(t) : []));
  const [cursor, setCursor] = useState<number>(() => (t ? allEntries(t).length : 0));
  const [gamesShown, setGamesShown] = useState(0);
  const [running, setRunning] = useState(
    () => Boolean(t) && allEntries(t!).length === 0 && t!.stage !== "finished",
  );
  // Default playback speed follows the Settings → Animation speed preference.
  const [speed, setSpeed] = useState<1 | 2 | 4>(
    () => ANIM_TOURNAMENT_SPEED[useSettings.getState().animSpeed],
  );
  const [inspectKey, setInspectKey] = useState<string | null>(null);
  const [mobileTab, setMobileTab] = useState<"path" | "standings" | "bracket" | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // User series whose "match complete" cue already played (once each).
  const cuedRef = useRef<Set<string>>(new Set());

  const revealedKeys = useMemo(
    () => new Set(queue.slice(0, cursor).map((e) => e.key)),
    [queue, cursor],
  );
  const current = cursor < queue.length ? queue[cursor] : null;
  const allRevealed = cursor >= queue.length;
  const finished = t?.stage === "finished";

  const advanceRound = useCallback(() => {
    playRound();
    const fresh = useRunStore.getState().run?.tournament;
    if (!fresh) return;
    const entries = allEntries(fresh);
    setQueue(entries); // cursor stays — new entries are beyond it
  }, [playRound]);

  // The autoplay engine. Pace depends on what is being revealed: the user's
  // series plays game by game then lingers; AI series pop quickly; crossing
  // into a new round adds a breath so the standings update can be read.
  useEffect(() => {
    if (!running || !t) return;
    const tick = (ms: number, fn: () => void) => {
      timerRef.current = setTimeout(fn, ms / speed);
    };

    if (current) {
      const prev = cursor > 0 ? queue[cursor - 1] : null;
      const crossesRound =
        prev !== null &&
        (prev.stage !== current.stage || prev.roundIndex !== current.roundIndex);
      const roundGap = crossesRound ? PACE.roundGap : 0;

      const series = locateSeries(t, current);
      if (current.isUser && gamesShown < series.games.length) {
        tick(PACE.userGame + (gamesShown === 0 ? roundGap : 0), () =>
          setGamesShown((g) => g + 1),
        );
      } else {
        // The user's series just finished resolving on screen — light cue, and
        // award its in-match / series feats NOW (at reveal time), scoped to the
        // user series revealed so far so nothing pops ahead of its animation.
        if (current.isUser && !cuedRef.current.has(current.key)) {
          cuedRef.current.add(current.key);
          if (series.winnerTeamId === "user") sfx.matchWin();
          else sfx.matchLose();
          const revealedUserSeries = queue
            .slice(0, cursor + 1)
            .filter((e) => e.isUser).length;
          awardRevealedAchievements(revealedUserSeries);
        }
        const base = current.isUser
          ? PACE.userSeriesLinger
          : (current.stage === "swiss" ? PACE.aiSwiss : PACE.aiPlayoff) + roundGap;
        tick(base, () => {
          setCursor((c) => c + 1);
          setGamesShown(0);
        });
      }
    } else if (t.stage !== "finished") {
      tick(PACE.advance, advanceRound);
    } else {
      // Everything revealed and the tournament is done — park the clock.
      tick(0, () => setRunning(false));
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [running, t, current, cursor, queue, gamesShown, speed, advanceRound, awardRevealedAchievements]);

  if (!t) return null;

  const skipAll = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    let guard = 0;
    while (useRunStore.getState().run?.tournament?.stage !== "finished" && guard < 20) {
      playRound();
      guard += 1;
    }
    const fresh = useRunStore.getState().run?.tournament;
    if (fresh) {
      const entries = allEntries(fresh);
      setQueue(entries);
      setCursor(entries.length);
      // Everything is revealed at once on skip — award all live feats now.
      awardRevealedAchievements(entries.filter((e) => e.isUser).length);
    }
    setGamesShown(0);
    setRunning(false);
  };

  // What the Match Center shows: inspected > the user's LIVE series > the
  // last revealed user series. AI series never hijack the center (v0.5).
  const inspected = inspectKey ? queue.find((e) => e.key === inspectKey) ?? null : null;
  const liveEntry = running && current ? current : null;
  const liveUserEntry = liveEntry?.isUser ? liveEntry : null;
  const lastRevealedUser = [...queue.slice(0, cursor)].reverse().find((e) => e.isUser) ?? null;
  const centerEntry = inspected ?? liveUserEntry ?? lastRevealedUser;
  const centerLive = Boolean(liveUserEntry && centerEntry?.key === liveUserEntry.key);

  // Swiss rounds fully revealed → the ONLY thing that moves the standings.
  const revealedSwissRounds = countRevealedSwissRounds(t, revealedKeys);
  const standingsRecords = swissRecordsThroughRounds(t, revealedSwissRounds);
  // The header badge tracks the user's own revealed series immediately.
  const userRecord =
    deriveSwissRecords(t, revealedKeys).get("user") ?? { wins: 0, losses: 0, gameDiff: 0 };

  const stageLabel = playoffsOnScreen(run.mode, t, revealedSwissRounds) ? T.playoffs : T.swiss;
  const recordBadge =
    run.mode !== "quick" ? (
      <Badge tone="blue" className="!text-sm">
        {T.record(userRecord.wins, userRecord.losses)}
      </Badge>
    ) : null;

  // The playback controls. Desktop: a row above the series. Phone: the same
  // controls on the bottom edge (`.action-dock`), under the thumb, so the live
  // series is the first thing on the screen instead of the fourth.
  const controls = (phone: boolean) =>
    !finished || !allRevealed ? (
      <>
        {!running ? (
          <Button variant="primary" className={cx(phone && "flex-1")} onClick={() => setRunning(true)}>
            <PlayGlyph /> {queue.length === 0 ? T.start : T.resume}
          </Button>
        ) : (
          <Button variant="secondary" className={cx(phone && "flex-1")} onClick={() => setRunning(false)}>
            <PauseGlyph /> {T.pause}
          </Button>
        )}
        <div className="flex shrink-0 overflow-hidden rounded-lg border border-line">
          {([1, 2, 4] as const).map((s) => (
            <button
              key={s}
              onClick={() => setSpeed(s)}
              aria-pressed={speed === s}
              className={cx(
                "display px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors",
                speed === s ? "bg-blue/20 text-blue-bright" : "text-sub hover:text-ink",
              )}
            >
              {T.speed(s)}
            </button>
          ))}
        </div>
        {phone ? (
          // 44px key: the words would take the play button's room at 375px.
          <button
            type="button"
            onClick={skipAll}
            aria-label={T.skipAll}
            title={T.skipAll}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line text-sub"
          >
            <SkipGlyph />
          </button>
        ) : (
          <Button heavy variant="ghost" size="sm" className="shrink-0" onClick={skipAll}>
            {T.skipAll}
          </Button>
        )}
      </>
    ) : (
      <>
        <Button heavy variant="primary" size="lg" className={phone ? "w-full" : "min-w-64"} onClick={finishRun}>
          {T.toResults}
        </Button>
      </>
    );

  const playoffsVisible = Boolean(
    t.playoffs &&
      (run.mode === "quick" ||
        (t.swiss.finished && revealedSwissRounds >= t.swiss.rounds.length)),
  );
  const activeMobileTab: "path" | "standings" | "bracket" =
    run.mode === "quick"
      ? "bracket"
      : mobileTab && (mobileTab !== "bracket" || playoffsVisible)
        ? mobileTab
        : playoffsVisible
          ? "bracket"
          : "path";
  const mobileTournamentTabs: { key: "path" | "standings" | "bracket"; label: string }[] = [
    ...(playoffsVisible ? [{ key: "bracket" as const, label: T.playoffs }] : []),
    { key: "path", label: T.yourPath },
    { key: "standings", label: T.standings },
  ];

  return (
    <div className="rise-in">
      <RunStepper run={run} />

      <SectionTitle
        kicker={stageLabel}
        title={run.daily ? dailyRunTag(run.daily, DAILY_TEXT) : T.title}
        right={recordBadge}
        className="mb-4 max-sm:hidden"
      />
      {/* Phone: no head. The stepper says "Tournament", the series names its
          own stage and round, and the record sits on the Swiss path. Only a
          daily run keeps a line, for the day it belongs to. */}
      {run.daily ? (
        <p className="kicker mb-2 sm:hidden">{dailyRunTag(run.daily, DAILY_TEXT)}</p>
      ) : null}

      {/* Controls */}
      <div className="mb-6 flex flex-wrap items-center gap-2 max-sm:hidden">{controls(false)}</div>

      <div className="grid grid-cols-1 gap-3 sm:gap-6 xl:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-3 sm:space-y-6">
          {/* Match center */}
          {centerEntry ? (
            <MatchCenter
              t={t}
              entry={centerEntry}
              live={centerLive}
              gamesShown={centerLive ? gamesShown : Infinity}
              onClose={inspected ? () => setInspectKey(null) : undefined}
            />
          ) : (
            <Panel className="flex items-center justify-center p-5 text-center text-sm text-sub max-sm:min-h-[20.2rem] sm:p-6">
              {T.matchCenter}: {queue.length === 0 ? T.start : T.upcoming}
            </Panel>
          )}

          {/* Phone tab bar directly below Match Center: never stack Swiss Path + Bracket + Standings */}
          {run.mode !== "quick" ? (
            <div role="tablist" aria-label={T.title} className="mobile-tabs-scroll flex min-w-0 max-w-full border-b border-line sm:hidden">
              {mobileTournamentTabs.map((item) => {
                const active = activeMobileTab === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMobileTab(item.key)}
                    className={cx(
                      "display flex min-h-11 flex-1 items-center justify-center whitespace-nowrap border-b-2 px-2.5 text-xs font-bold uppercase tracking-[0.06em] transition-colors !min-w-0",
                      active ? "-mb-px border-orange text-ink" : "border-transparent text-sub",
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          ) : null}

          {/* Swiss: your path (classic/daily only) */}
          {run.mode !== "quick" ? (
            <div className={cx(activeMobileTab !== "path" && "max-sm:hidden")}>
              <SwissPath
                run={run}
                t={t}
                revealed={revealedKeys}
                revealedRounds={revealedSwissRounds}
                liveKey={liveEntry?.key ?? null}
                onInspect={setInspectKey}
                record={recordBadge}
              />
            </div>
          ) : null}

          {/* Playoffs bracket — only after the whole Swiss stage is revealed */}
          {playoffsVisible ? (
            <div className={cx(run.mode !== "quick" && activeMobileTab !== "bracket" && "max-sm:hidden")}>
              <PlayoffBracketView
                run={run}
                t={t}
                revealed={revealedKeys}
                liveKey={liveEntry?.key ?? null}
                allRevealed={allRevealed}
                onInspect={setInspectKey}
              />
            </div>
          ) : null}

          {/* Bottom shortcut to results — long pages shouldn't need a scroll back up.
              The phone has the dock for that. */}
          {finished && allRevealed ? (
            <Button heavy variant="primary" size="lg" full className="max-sm:hidden" onClick={finishRun}>
              {T.toResults}
            </Button>
          ) : null}
        </div>

        {/* Standings (move only at the end of each revealed round) */}
        {run.mode !== "quick" ? (
          <div className={cx(activeMobileTab !== "standings" && "max-sm:hidden")}>
            <SwissStandings
              run={run}
              t={t}
              records={standingsRecords}
              throughRound={revealedSwissRounds}
            />
          </div>
        ) : null}
      </div>

      {/* Phone: the controls, a direct child of the root (see `.action-dock`). */}
      <div className="action-dock mt-4 flex items-center gap-2 sm:hidden">{controls(true)}</div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Derived (spoiler-safe) swiss records
// ---------------------------------------------------------------------------

interface DerivedRecord {
  wins: number;
  losses: number;
  gameDiff: number;
}

/**
 * rc.29 spoiler guard: the stage kicker reads what the viewer has SEEN. The
 * engine resolves the AI-only rounds the moment the user's last Swiss series
 * is simulated — before its first game is shown — so `t.stage` flipped to
 * playoffs at the start of the deciding series and gave the result away.
 */
export function playoffsOnScreen(
  mode: RunState["mode"],
  t: TournamentState,
  revealedSwissRounds: number,
): boolean {
  return mode === "quick" || (t.swiss.finished && revealedSwissRounds >= t.swiss.rounds.length);
}

/** Whether the user's Swiss is over as far as the viewer knows (revealed series only). */
export function userSwissOverOnScreen(t: TournamentState, revealed: Set<string>): boolean {
  const shown = deriveSwissRecords(t, revealed).get("user");
  return (
    (shown?.wins ?? 0) >= TOURNAMENT.swiss.winsToAdvance ||
    (shown?.losses ?? 0) >= TOURNAMENT.swiss.lossesToEliminate
  );
}

function deriveSwissRecords(
  t: TournamentState,
  revealed: Set<string>,
): Map<string, DerivedRecord> {
  const map = new Map<string, DerivedRecord>();
  for (const id of Object.keys(t.teams)) {
    map.set(id, { wins: 0, losses: 0, gameDiff: 0 });
  }
  t.swiss.rounds.forEach((round, ri) => {
    round.series.forEach((s, si) => {
      if (!revealed.has(entryKey("swiss", ri, si))) return;
      const margin = Math.abs(s.score[0] - s.score[1]);
      const loserId = s.winnerTeamId === s.teamAId ? s.teamBId : s.teamAId;
      const w = map.get(s.winnerTeamId)!;
      const l = map.get(loserId)!;
      w.wins += 1;
      w.gameDiff += margin;
      l.losses += 1;
      l.gameDiff -= margin;
    });
  });
  return map;
}

/** How many Swiss rounds are COMPLETELY revealed (standings granularity). */
function countRevealedSwissRounds(t: TournamentState, revealed: Set<string>): number {
  let count = 0;
  for (let ri = 0; ri < t.swiss.rounds.length; ri++) {
    const whole = t.swiss.rounds[ri].series.every((_, si) =>
      revealed.has(entryKey("swiss", ri, si)),
    );
    if (!whole) break;
    count += 1;
  }
  return count;
}

/** Records counting only the first `rounds` Swiss rounds (end-of-round steps). */
function swissRecordsThroughRounds(
  t: TournamentState,
  rounds: number,
): Map<string, DerivedRecord> {
  const keys = new Set<string>();
  t.swiss.rounds.slice(0, rounds).forEach((round, ri) => {
    round.series.forEach((_, si) => keys.add(entryKey("swiss", ri, si)));
  });
  return deriveSwissRecords(t, keys);
}

// ---------------------------------------------------------------------------
// Match Center
// ---------------------------------------------------------------------------

/** A team name on the scoreline: two centred lines on a phone, one cut line from 640px. */
const TEAM_NAME =
  "display min-w-0 font-bold uppercase tracking-wide max-sm:line-clamp-2 max-sm:w-full max-sm:text-center max-sm:text-sm max-sm:leading-tight max-sm:[overflow-wrap:anywhere] sm:truncate sm:text-base md:text-lg";

function MatchCenter({
  t,
  entry,
  live,
  gamesShown,
  onClose,
}: {
  t: TournamentState;
  entry: SeriesEntry;
  live: boolean;
  gamesShown: number;
  onClose?: () => void;
}) {
  const { TOURNAMENT_UI: T, NARRATION } = useCopy();
  const series = locateSeries(t, entry);
  const teamA = t.teams[series.teamAId];
  const teamB = t.teams[series.teamBId];
  const visible = series.games.slice(0, Math.min(gamesShown, series.games.length));
  const done = visible.length === series.games.length;
  const bestOf =
    entry.stage === "swiss"
      ? TOURNAMENT.swiss.bestOf
      : t.playoffs?.format === "single"
        ? TOURNAMENT.quick.bestOf
        : TOURNAMENT.playoffs.bestOf;
  /** The wins that take the series: a live series draws that many slots a side, so the board keeps
   *  its height from the first game to the last (v2.3.13; it grew by a row a game and dropped 190px
   *  at the next series, moving everything under it). */
  const slots = live ? Math.ceil(bestOf / 2) : 0;

  let winsA = 0;
  let winsB = 0;
  for (const g of visible) {
    if (g.winnerTeamId === series.teamAId) winsA += 1;
    else winsB += 1;
  }

  const isUserSeries = entry.isUser;
  const userWon = series.winnerTeamId === "user";

  // Plain derivation: the React Compiler memoizes it (a manual useMemo here made
  // the compiler skip the whole component — preserve-manual-memoization).
  const narration = (() => {
    if (!done || !isUserSeries) return null;
    const margin = Math.abs(series.score[0] - series.score[1]);
    const userDiff = series.teamAId === "user" ? series.ratingDiff : -series.ratingDiff;
    const idx = series.games.length;
    const pick = (arr: readonly string[]) => arr[idx % arr.length];
    const lines: string[] = [];
    if (userWon && userDiff <= -3) lines.push(pick(NARRATION.upsetWin));
    else if (userWon && margin === 1) lines.push(pick(NARRATION.seriesWinClose));
    else if (userWon) lines.push(pick(NARRATION.seriesWin));
    else if (!userWon && userDiff >= 3) lines.push(pick(NARRATION.upsetLoss));
    else if (margin === 1) lines.push(pick(NARRATION.seriesLossClose));
    else lines.push(pick(NARRATION.seriesLoss));

    // Name the series star: most game-stars on the winning side.
    const counts = new Map<string, number>();
    for (const g of series.games) {
      if (g.winnerTeamId === series.winnerTeamId && g.starName) {
        counts.set(g.starName, (counts.get(g.starName) ?? 0) + 1);
      }
    }
    const star = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
    if (star) {
      lines.push(
        userWon ? NARRATION.starLine(star) : NARRATION.starLineOpponent(star),
      );
    }

    if (series.games.some((g) => g.deciding && g.notes.includes("special_clutch"))) {
      lines.push(NARRATION.specialNote);
    } else if (series.games.some((g) => g.overtime && g.deciding)) {
      lines.push(NARRATION.overtimeNote);
    }
    return lines;
  })();

  return (
    <Panel strong glow={live ? "orange" : undefined} className="p-3 sm:p-5">
      <div className="mb-1 flex items-center justify-between gap-3 max-sm:mb-2">
        <p className="kicker">
          {seriesStageLabel(t, entry, T)} ·{" "}
          {T.bestOf(bestOf)}
        </p>
        <div className="flex items-center gap-2">
          {live ? (
            <span className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[11px] font-bold uppercase tracking-wider text-orange-bright">
              <span className="live-dot h-2 w-2 rounded-full bg-orange" /> {T.live}
            </span>
          ) : null}
          {onClose ? (
            <button onClick={onClose} aria-label="Close" className="rounded p-1 text-sub hover:bg-white/10 hover:text-ink">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
              </svg>
            </button>
          ) : null}
        </div>
      </div>

      {/* Scoreline */}
      {/* Phone: each side is the crest over the name, and the name wraps to
          two lines instead of being cut ("SEU TI…", "HOGA…" at 375px). */}
      <div className="mb-2.5 grid min-h-[4.25rem] grid-cols-[1fr_auto_1fr] items-center gap-2 sm:mb-4 sm:min-h-0 sm:gap-3">
        <div className="flex min-w-0 flex-col items-center gap-1.5 sm:flex-row sm:gap-2">
          <TeamLogo orgId={teamA.orgId} seasonId={teamSeasonId(teamA)} size="sm" />
          <p className={cx(TEAM_NAME, teamA.isUser ? "text-orange-bright" : "text-ink")}>
            {teamDisplayName(teamA, T)}
          </p>
        </div>
        <p className="display shrink-0 text-3xl font-bold">
          <span className={cx(done && winsA > winsB ? "text-good" : "text-ink")}>{winsA}</span>
          <span className="mx-2 text-faint">–</span>
          <span className={cx(done && winsB > winsA ? "text-good" : "text-ink")}>{winsB}</span>
        </p>
        <div className="flex min-w-0 flex-col-reverse items-center gap-1.5 sm:flex-row sm:justify-end sm:gap-2">
          <p className={cx(TEAM_NAME, "sm:text-right", teamB.isUser ? "text-orange-bright" : "text-ink")}>
            {teamDisplayName(teamB, T)}
          </p>
          <TeamLogo orgId={teamB.orgId} seasonId={teamSeasonId(teamB)} size="sm" />
        </div>
      </div>

      {/* Games — v1.3: split by outcome instead of chronological flow. Each
          game card lands in the WINNER's column (teamA left, teamB right —
          mirroring the scoreline above), so a 4-2 series stacks 4 cards under
          one team and 2 under the other. For the user's series this reads as
          "my wins on my side, my losses on the other". */}
      {(() => {
        const renderGame = (game: (typeof visible)[number]) => {
          const wonByUser = isUserSeries && game.winnerTeamId === "user";
          const lostByUser = isUserSeries && game.winnerTeamId !== "user";
          return (
            <li
              key={game.index}
              className={cx(
                "rise-in flex items-center justify-between rounded-md border px-3 py-1.5 text-xs",
                wonByUser
                  ? "border-good/30 bg-good/5"
                  : lostByUser
                    ? "border-bad/30 bg-bad/5"
                    : "border-line bg-white/3",
              )}
            >
              <span className="min-w-0 truncate uppercase tracking-wider text-sub">
                {T.game(game.index)}
                {game.overtime ? <span className="ml-1.5 font-bold text-orange-bright">{T.overtime}</span> : null}
                {game.deciding ? <span className="ml-1.5 font-bold text-cyan">{T.matchPoint}</span> : null}
                {game.starName && (game.overtime || game.deciding || game.notes.includes("high_roll")) ? (
                  <span className="ml-1.5 normal-case text-faint">★ {game.starName}</span>
                ) : null}
              </span>
              {/* game.score is [winnerGoals, loserGoals]; the card sits in the
                  winner's column, so showing it as-is reads "win score first". */}
              <span className="display ml-2 shrink-0 whitespace-nowrap font-bold text-ink">
                {game.score[0]}–{game.score[1]}
              </span>
            </li>
          );
        };
        const leftGames = visible.filter((g) => g.winnerTeamId === series.teamAId);
        const rightGames = visible.filter((g) => g.winnerTeamId === series.teamBId);
        const openSlots = (won: number) =>
          Array.from({ length: Math.max(0, slots - won) }, (_, i) => (
            <li key={`open-${won + i}`} aria-hidden className="rounded-md border border-dashed border-line px-3 py-1.5 text-xs">
              &nbsp;
            </li>
          ));
        return (
          <div className="grid grid-cols-2 gap-1.5" aria-live={live ? "polite" : undefined}>
            <ol className="flex flex-col gap-1.5">{leftGames.map(renderGame)}{openSlots(leftGames.length)}</ol>
            <ol className="flex flex-col gap-1.5">{rightGames.map(renderGame)}{openSlots(rightGames.length)}</ol>
          </div>
        );
      })()}

      {done && narration ? (
        <div key="verdict" className="pop-in mt-4 min-h-[4.625rem] rounded-lg border border-line bg-white/4 px-4 py-3">
          {narration.map((line, i) => (
            <p key={i} className={cx("text-sm leading-relaxed", i === 0 ? (userWon ? "font-semibold text-good" : "font-semibold text-bad") : "text-sub")}>
              {line}
            </p>
          ))}
        </div>
      ) : live && isUserSeries ? (
        // The verdict's place, kept while the series is on (same height, so nothing under it moves).
        <div key="open" className="mt-4 flex min-h-[4.625rem] items-center justify-center rounded-lg border border-dashed border-line px-4 py-3">
          <span className="display text-xs font-medium uppercase tracking-[0.08em] text-faint">{T.game(visible.length + 1)}</span>
        </div>
      ) : null}
    </Panel>
  );
}

// ---------------------------------------------------------------------------
// Swiss path (the user's bracket-style round cards)
// ---------------------------------------------------------------------------

function SwissPath({
  run,
  t,
  revealed,
  revealedRounds,
  liveKey,
  onInspect,
  record,
}: {
  run: RunState;
  t: TournamentState;
  revealed: Set<string>;
  /** Fully revealed Swiss rounds — opponents beyond this stay hidden. */
  revealedRounds: number;
  liveKey: string | null;
  onInspect: (key: string) => void;
  /** The user's W-L badge: shown here on a phone (desktop has it in the head). */
  record?: React.ReactNode;
}) {
  const { TOURNAMENT_UI: T } = useCopy();
  // The user's series per swiss round, with reveal state.
  const cells: {
    key: string | null;
    round: number;
    series: SeriesResult | null;
    state: "revealed" | "live" | "upcoming" | "none";
    opponentId?: string;
    /** Swiss pairs by record — a future opponent leaks the current result. */
    hideOpponent?: boolean;
  }[] = [];

  t.swiss.rounds.forEach((round, ri) => {
    const si = round.series.findIndex((s) => s.teamAId === "user" || s.teamBId === "user");
    if (si === -1) return;
    const key = entryKey("swiss", ri, si);
    cells.push({
      key,
      round: round.round,
      series: round.series[si],
      state: revealed.has(key) ? "revealed" : key === liveKey ? "live" : "upcoming",
      hideOpponent: ri > revealedRounds,
    });
  });

  // Upcoming pairing (known one round ahead) — only once every simulated
  // round has been revealed; earlier it spoils the round still animating.
  const upcomingPair =
    revealedRounds >= t.swiss.rounds.length
      ? upcomingSwissPairings(t.swiss)?.find(([a, b]) => a === "user" || b === "user")
      : undefined;
  if (upcomingPair) {
    cells.push({
      key: null,
      round: t.swiss.rounds.length + 1,
      series: null,
      state: "upcoming",
      opponentId: upcomingPair[0] === "user" ? upcomingPair[1] : upcomingPair[0],
    });
  }

  // Placeholders up to the 5-round cap while the user's Swiss is still open
  // as far as the viewer knows (3 cells = a win, 5 = a loss used to leak).
  const swissOver = userSwissOverOnScreen(t, revealed);
  while (cells.length < 5 && cells.length > 0 && !swissOver) {
    cells.push({ key: null, round: cells.length + 1, series: null, state: "none" });
  }

  if (cells.length === 0) return null;

  return (
    <Panel className="p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="display text-sm font-bold uppercase tracking-[0.16em] text-ink">
          {T.yourPath}: {T.swiss}
        </h3>
        {record ? <span className="shrink-0 sm:hidden">{record}</span> : null}
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
        {cells.map((cell, i) => {
          if (cell.state === "none") {
            return (
              <div key={i} className="flex min-h-14 items-center justify-center rounded-lg border border-dashed border-line text-[10px] uppercase tracking-widest text-faint sm:min-h-[72px]">
                {T.round(cell.round)}
              </div>
            );
          }
          if (!cell.series || (cell.state === "upcoming" && !cell.key)) {
            const opp = cell.opponentId ? t.teams[cell.opponentId] : null;
            return (
              <div key={i} className="rounded-lg border border-blue/35 bg-blue/5 p-2">
                <p className="kicker mb-1 !text-[9px]">{T.round(cell.round)} · {T.upcoming}</p>
                {opp ? (
                  <span className="flex items-center gap-1.5">
                    <TeamLogo orgId={opp.orgId} seasonId={teamSeasonId(opp)} size="xs" />
                    <span className="display min-w-0 truncate text-[11px] font-bold uppercase text-ink">{opp.name}</span>
                  </span>
                ) : (
                  <span className="text-[11px] italic text-faint">{T.tbd}</span>
                )}
              </div>
            );
          }
          const s = cell.series;
          const userWon = s.winnerTeamId === "user";
          const oppId = s.teamAId === "user" ? s.teamBId : s.teamAId;
          const opp = t.teams[oppId];
          const userScore = s.teamAId === "user" ? s.score : [s.score[1], s.score[0]];
          const isLive = cell.state === "live";
          const isRevealed = cell.state === "revealed";
          // Future rounds the engine already simulated: opponent stays hidden
          // (Swiss pairs by record — naming them spoils the current round).
          const showOpponent = isRevealed || isLive || !cell.hideOpponent;
          return (
            <button
              key={i}
              disabled={!isRevealed}
              onClick={() => cell.key && onInspect(cell.key)}
              className={cx(
                "rounded-lg border p-2 text-left transition-colors",
                isLive && "border-orange bg-orange/10",
                isRevealed && (userWon ? "border-good/60 bg-good/5 hover:bg-good/10" : "border-bad/60 bg-bad/5 hover:bg-bad/10"),
                !isLive && !isRevealed && "border-blue/35 bg-blue/5",
              )}
            >
              <p className="kicker mb-1 !text-[9px]">
                {T.round(cell.round)}
                {isLive ? <span className="ml-1 text-orange-bright">· {T.live}</span> : null}
              </p>
              {showOpponent ? (
                <span className="flex items-center gap-1.5">
                  <TeamLogo orgId={opp.orgId} seasonId={teamSeasonId(opp)} size="xs" />
                  <span className="display min-w-0 flex-1 truncate text-[11px] font-bold uppercase text-ink">
                    {opp.name}
                  </span>
                  {isRevealed ? (
                    <span className={cx("display shrink-0 text-xs font-bold", userWon ? "text-good" : "text-bad")}>
                      {userScore[0]}–{userScore[1]}
                    </span>
                  ) : null}
                </span>
              ) : (
                <span className="text-[11px] italic text-faint">{T.tbd}</span>
              )}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-[10px] text-faint">{run.showOverall ? "" : T.opponentHidden}</p>
    </Panel>
  );
}

// ---------------------------------------------------------------------------
// Double elimination bracket
// ---------------------------------------------------------------------------

/** Number of leading rounds whose every series is revealed (the round at this
 *  index is the one animating, or the next to simulate). Shared with the career
 *  bracket through the same rule. */
export function countRevealedRounds(
  seriesPerRound: number[],
  isRevealed: (roundIndex: number, seriesIndex: number) => boolean,
): number {
  let n = 0;
  for (let ri = 0; ri < seriesPerRound.length; ri++) {
    for (let si = 0; si < seriesPerRound[ri]; si++) if (!isRevealed(ri, si)) return n;
    n += 1;
  }
  return n;
}

const UPPER_COLUMNS: PlayoffRoundName[] = ["ub_quarterfinal", "ub_semifinal", "ub_final", "grand_final"];
const LOWER_COLUMNS: PlayoffRoundName[] = ["lb_round1", "lb_round2", "lb_semifinal", "lb_final", "third_place"];
const SINGLE_COLUMNS: PlayoffRoundName[] = ["quarterfinal", "semifinal", "final"];
const SLOTS: Record<PlayoffRoundName, number> = {
  ub_quarterfinal: 4,
  lb_round1: 2,
  ub_semifinal: 2,
  lb_round2: 2,
  ub_final: 1,
  lb_semifinal: 1,
  lb_final: 1,
  third_place: 1,
  grand_final: 1,
  quarterfinal: 4,
  semifinal: 2,
  final: 1,
  // v2.2 event formats (career-only brackets)
  upper_round: 2,
  lower_round1: 4,
  lower_round2: 2,
  ko_round1: 4,
  ub_round1: 8,
  lb_round3: 2,
  lb_round4: 2,
  // Club era (London, a league matchday)
  ub_round2: 8,
  lb_round5: 2,
  matchday: 6,
};

function PlayoffBracketView({
  run,
  t,
  revealed,
  liveKey,
  allRevealed,
  onInspect,
}: {
  run: RunState;
  t: TournamentState;
  revealed: Set<string>;
  liveKey: string | null;
  allRevealed: boolean;
  onInspect: (key: string) => void;
}) {
  const { TOURNAMENT_UI: T } = useCopy();
  const [picked, setPicked] = useState<"upper" | "lower" | null>(null);
  const p = t.playoffs!;
  const roundIndexByName = new Map(p.rounds.map((r, i) => [r.name, i]));
  const nextRoundName = roundOrderFor(p.format)[p.rounds.length] ?? null;
  const upcomingPairs = !p.finished && allRevealed && nextRoundName ? nextPlayoffPairings(p) : null;
  // Spoiler guard (v2.0): when several rounds were simulated in one go (the user
  // went out, so the AI rounds auto-resolved), the pairings of a LATER round give
  // away the result of the round still animating (the user is missing from them).
  // Only rounds up to the first not-fully-revealed one show their pairings.
  const revealedRounds = countRevealedRounds(p.rounds.map((r) => r.series.length), (ri, si) =>
    revealed.has(entryKey("playoffs", ri, si)),
  );

  const renderColumn = (name: PlayoffRoundName) => {
    const ri = roundIndexByName.get(name);
    const spoiler = ri !== undefined && ri > revealedRounds;
    const series = ri !== undefined && !spoiler ? p.rounds[ri].series : null;
    return (
      // rc.29: 132 px columns keep the five lower-bracket columns (third place
      // included) inside the 1280 px layout instead of clipping the last one.
      <div key={name} className={cx("flex min-w-0 flex-1 flex-col justify-around gap-2 sm:min-w-[132px]", SLOTS[name] > 1 && "max-sm:grid max-sm:grid-cols-2 max-sm:gap-1.5")}>
        <p className="kicker text-center !text-[9px] max-sm:col-span-2 max-sm:!text-[11px]">{T.roundNames[name]}</p>
        {Array.from({ length: SLOTS[name] }).map((_, si) => {
          const s = series?.[si] ?? null;
          const key = ri !== undefined ? entryKey("playoffs", ri, si) : null;
          const isRevealed = Boolean(key && revealed.has(key));
          const isLive = Boolean(key && key === liveKey);
          const pair = !s && name === nextRoundName && upcomingPairs ? upcomingPairs[si] : null;
          return (
            <BracketCell
              key={si}
              run={run}
              t={t}
              // v1.3: pass the series for EVERY match of a simulated round so the
              // whole round's pairings show at once (teams + overalls). BracketCell
              // keeps the SCORE hidden until `revealed`, so results still reveal
              // one-by-one after the user's match plays — the matchups just aren't
              // a surprise anymore. Future (un-simulated) rounds: s is null → TBD.
              series={s}
              revealed={isRevealed}
              live={isLive}
              pair={pair ?? undefined}
              onClick={isRevealed && key ? () => onInspect(key) : undefined}
            />
          );
        })}
      </div>
    );
  };

  const isSingle = p.format === "single";
  // A phone shows one half at a time, the one the player is in (as far as it is revealed) until they choose.
  const userLower = p.rounds.some((r, ri) => ri <= revealedRounds && LOWER_COLUMNS.includes(r.name) && r.series.some((s) => s.teamAId === "user" || s.teamBId === "user"));
  const half = picked ?? (userLower ? "lower" : "upper");

  return (
    <Panel className="p-4">
      <h3 className="display mb-4 max-sm:mb-2 text-sm font-bold uppercase tracking-[0.16em] text-ink">
        {T.bracket} ·{" "}
        {T.bestOf(isSingle ? TOURNAMENT.quick.bestOf : TOURNAMENT.playoffs.bestOf)}
      </h3>
      <div className="pb-1 sm:space-y-5 sm:overflow-x-auto">
        {isSingle ? (
          <div className="mobile-bracket flex gap-3 sm:min-w-[520px]">{SINGLE_COLUMNS.map(renderColumn)}</div>
        ) : (
          <>
            <Tabs full className="mb-3 sm:hidden" label={T.bracket} value={half} onChange={setPicked} items={[{ value: "upper", label: T.upperBracket }, { value: "lower", label: T.lowerBracket }]} />
            <div className={half === "upper" ? undefined : "max-sm:hidden"}>
              <p className="max-sm:hidden mb-2 text-[11px] font-bold uppercase tracking-[0.06em] text-cyan">{T.upperBracket}</p>
              <div className="mobile-bracket flex gap-3 sm:min-w-[640px]">{UPPER_COLUMNS.map(renderColumn)}</div>
            </div>
            <div className={half === "lower" ? undefined : "max-sm:hidden"}>
              <p className="max-sm:hidden mb-2 text-[11px] font-bold uppercase tracking-[0.06em] text-orange-bright">{T.lowerBracket}</p>
              <div className="mobile-bracket flex gap-3 sm:min-w-[640px]">{LOWER_COLUMNS.map(renderColumn)}</div>
            </div>
          </>
        )}
      </div>
    </Panel>
  );
}

function BracketCell({
  run,
  t,
  series,
  revealed,
  live,
  pair,
  onClick,
}: {
  run: RunState;
  t: TournamentState;
  series: SeriesResult | null;
  revealed: boolean;
  live: boolean;
  pair?: [string, string];
  onClick?: () => void;
}) {
  const { TOURNAMENT_UI: T } = useCopy();
  const userIn = series
    ? series.teamAId === "user" || series.teamBId === "user"
    : pair
      ? pair.includes("user")
      : false;
  const userWon = series?.winnerTeamId === "user";

  const outline = revealed && userIn
    ? userWon
      ? "border-good/70"
      : "border-bad/70"
    : live
      ? "border-orange"
      : userIn
        ? "border-orange/50"
        : "border-line";

  const row = (teamId: string | null, score: number | null, won: boolean | null) => {
    const team = teamId ? t.teams[teamId] : null;
    return (
      <p className={cx("flex items-center gap-1.5 py-0.5 text-xs", won === false && "opacity-45")}>
        {team ? <TeamLogo orgId={team.orgId} seasonId={teamSeasonId(team)} size="xs" /> : <span className="h-4 w-4 rounded bg-white/5" />}
        <span className={cx("min-w-0 flex-1 truncate", team?.isUser ? "font-bold text-orange-bright" : team ? "text-ink" : "italic text-faint")}>
          {team ? teamDisplayName(team, T) : T.tbd}
        </span>
        {score !== null ? (
          <span className={cx("display shrink-0 font-bold", won ? "text-good" : "text-sub")}>{score}</span>
        ) : team ? (
          <span className="display shrink-0 text-[10px] text-faint">{ratingLabel(team, run.showOverall)}</span>
        ) : null}
      </p>
    );
  };

  const body = series ? (
    <>
      {row(series.teamAId, revealed ? series.score[0] : null, revealed ? series.winnerTeamId === series.teamAId : null)}
      {row(series.teamBId, revealed ? series.score[1] : null, revealed ? series.winnerTeamId === series.teamBId : null)}
    </>
  ) : pair ? (
    <>
      {row(pair[0], null, null)}
      {row(pair[1], null, null)}
    </>
  ) : (
    <>
      {row(null, null, null)}
      {row(null, null, null)}
    </>
  );

  const className = cx(
    "rounded-lg border bg-white/3 px-2.5 py-1.5 text-left transition-colors",
    outline,
    onClick && "cursor-pointer hover:bg-white/6",
    live && "bg-orange/8",
  );

  return onClick ? (
    <button type="button" onClick={onClick} className={className}>
      {body}
    </button>
  ) : (
    <div className={className}>{body}</div>
  );
}

// ---------------------------------------------------------------------------
// Standings
// ---------------------------------------------------------------------------

function SwissStandings({
  run,
  t,
  records,
  throughRound,
}: {
  run: RunState;
  t: TournamentState;
  records: Map<string, DerivedRecord>;
  /** Standings reflect rounds 1..throughRound only (end-of-round updates). */
  throughRound: number;
}) {
  const { TOURNAMENT_UI: T } = useCopy();
  const sorted = Object.keys(t.teams).sort((a, b) => {
    const ra = records.get(a)!;
    const rb = records.get(b)!;
    return (
      rb.wins - ra.wins ||
      ra.losses - rb.losses ||
      rb.gameDiff - ra.gameDiff ||
      t.teams[b].rating.total - t.teams[a].rating.total
    );
  });

  return (
    <aside aria-label={T.standings}>
      <Panel className="p-4">
        <div className="mb-3 flex items-baseline justify-between gap-2">
          <h3 className="display text-sm font-bold uppercase tracking-[0.16em] text-ink">
            {T.standings}: {T.swiss}
          </h3>
          {throughRound > 0 ? (
            <span className="shrink-0 text-[10px] uppercase tracking-wider text-faint">
              {T.throughRound(throughRound)}
            </span>
          ) : null}
        </div>
        {/* Fixed numeric columns: the team name gets every spare pixel (rc.29). */}
        <table className="w-full table-fixed text-left text-xs">
          <colgroup>
            <col />
            <col className="w-11" />
            <col className="w-9" />
            <col className="w-9" />
          </colgroup>
          <thead>
            <tr className="text-[10px] uppercase tracking-wider text-faint">
              <th className="pb-2 font-semibold">{T.team}</th>
              <th className="pb-2 text-center font-semibold">W–L</th>
              <th className="pb-2 text-center font-semibold">GD</th>
              <th className="pb-2 text-right font-semibold">OVR</th>
            </tr>
          </thead>
          {/* keyed by round → the whole body re-enters when standings step */}
          <tbody key={throughRound} className="rise-in">
            {sorted.map((teamId) => {
              const team = t.teams[teamId];
              const r = records.get(teamId)!;
              const isUser = teamId === "user";
              const out = r.losses >= 3;
              const through = r.wins >= 3;
              return (
                <tr key={teamId} className={cx("border-t border-line", isUser && "bg-orange/8", out && "opacity-45")}>
                  <td className="max-w-0 truncate py-1.5 pr-2">
                    <span className="flex items-center gap-1.5">
                      <TeamLogo orgId={team.orgId} seasonId={teamSeasonId(team)} size="xs" />
                      <span className={cx("min-w-0 truncate", isUser ? "font-bold text-orange-bright" : "text-ink")}>
                        {teamDisplayName(team, T)}
                      </span>
                      {through ? <span className="text-[9px] font-bold text-good">✓</span> : null}
                    </span>
                  </td>
                  <td className="display whitespace-nowrap py-1.5 text-center font-bold">
                    {r.wins}–{r.losses}
                  </td>
                  <td className={cx("py-1.5 text-center", r.gameDiff > 0 ? "text-good" : r.gameDiff < 0 ? "text-bad" : "text-sub")}>
                    {r.gameDiff > 0 ? `+${r.gameDiff}` : r.gameDiff}
                  </td>
                  <td className="display py-1.5 text-right font-bold text-cyan">
                    {ratingLabel(team, run.showOverall)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Panel>
    </aside>
  );
}

function SkipGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M5 5.5v13l9-6.5-9-6.5Z" />
      <rect x="16" y="5.5" width="2.5" height="13" rx="0.5" />
    </svg>
  );
}

function PlayGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
      <path d="M8 5.5v13l11-6.5Z" />
    </svg>
  );
}

function PauseGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
      <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
    </svg>
  );
}
