"use client";

/**
 * v2.3 friends league: the room once the teams are revealed. The show runs
 * itself (Miguel, 15/12): the organizer's screen moves the room on when a
 * step is due (`stepDueAt`): the teams for a few seconds, each round once
 * every connected friend has watched their series, the results for a few
 * seconds. The friends follow. Without a live room the organizer's screen
 * plays it alone and hands out the league's link, which plays the same on
 * every screen.
 *
 * A friend whose organizer is gone (page closed, connection lost) can carry
 * on alone: every team is already on their screen, so the league is the
 * same, and their screen runs the steps itself. They go back to following
 * when the organizer returns.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { LEAGUE } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { encodeLeague } from "@/engine/league/leagueCode";
import { moveCursor, stepDueAt } from "@/engine/league/leagueRoom";
import type { LeagueEntrant, LeagueSetup } from "@/engine/league/leagueRules";
import { revealedAt, roundSeries } from "@/engine/league/leagueSim";
import { trackLeague } from "@/store/leagueStore";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { CopyButtons } from "./LeagueLobby";
import { LeagueShow, useLeagueResult } from "./LeagueShow";
import { leagueUrl } from "./leagueNav";
import type { RoomHandle } from "./useLeagueRoom";

/** A friend's own step when they carry on without the organizer. */
interface SoloStep {
  cursor: number;
  stepAt: number;
  watched: boolean;
}

export function LeagueLive({
  setup,
  entrants,
  handle,
}: {
  setup: LeagueSetup;
  invite: string;
  entrants: LeagueEntrant[];
  handle: RoomHandle;
}) {
  const { LEAGUE_UI: L } = useCopy();
  const { result, steps } = useLeagueResult(setup, entrants);
  const room = handle.room!;
  const live = handle.status === "live";
  const hostName = room.seats.find((s) => s.id === room.host)?.name ?? "";
  const hostHere = live && handle.online.has(room.host);
  const hostAway = live && !handle.isHost && !hostHere;
  const [solo, setSolo] = useState<SoloStep | null>(null);
  const canGoSolo = !handle.isHost && solo === null && !hostHere;

  // The step on this screen: the room's, or this friend's own.
  const cursor = solo ? solo.cursor : room.cursor;
  const stepAt = solo ? solo.stepAt : room.stepAt;
  const watched = useMemo(() => (solo ? (solo.watched ? [handle.me] : []) : room.watched), [solo, room.watched, handle.me]);
  const step = steps[Math.min(cursor, steps.length - 1)];
  const series = useMemo(() => roundSeries(result, step), [result, step]);

  // Who the round waits for: the friends with a series in it who are on screen (the organizer, connected
  // friends; on your own, you). With nobody (bots only, or no friend connected) the screen that drives
  // waits for itself on the round's featured series.
  const driverId = solo ? handle.me : room.host;
  const waitOn = useMemo(() => {
    const onScreen = (id: string) => (solo ? id === handle.me : id === room.host || (live && handle.online.has(id)));
    const ids = series.flatMap((m) => [result.seats[m.a], result.seats[m.b]]).filter((s) => s && !s.bot && onScreen(s.id)).map((s) => s.id);
    return ids.length ? [...new Set(ids)] : series.length ? [driverId] : [];
  }, [series, result.seats, solo, handle.me, handle.online, room.host, live, driverId]);
  const watching = waitOn.filter((id) => !watched.includes(id));
  const dueAt = stepDueAt({ stepAt, watched }, step, series, waitOn);

  const drives = handle.isHost || solo !== null;
  const advance = (to: number) => {
    if (to >= steps.length || to < 0) return;
    if (solo) setSolo({ cursor: to, stepAt: Date.now(), watched: false });
    else if (handle.isHost) handle.act((s) => moveCursor(s, to, steps.length, Date.now()));
  };
  const advanceRef = useRef(advance);
  useEffect(() => {
    advanceRef.current = advance;
  });

  // The driver: the step moves on when it is due (a finished round after a short grace).
  const roundDone = series.length > 0 && watching.length === 0;
  useEffect(() => {
    if (!drives || dueAt === null) return;
    const wait = Math.max(dueAt - Date.now(), roundDone ? LEAGUE.show.doneGraceMs : 0);
    const t = window.setTimeout(() => advanceRef.current(cursor + 1), wait);
    return () => window.clearTimeout(t);
  }, [drives, dueAt, roundDone, cursor]);

  const onWatched = () => {
    if (solo) setSolo((s) => (s ? { ...s, watched: true } : s));
    else handle.watched(cursor);
  };

  // The league's end, once per screen.
  const tracked = useRef(false);
  const champion = revealedAt(steps, cursor).champion;
  useEffect(() => {
    if (!champion || tracked.current) return;
    tracked.current = true;
    trackLeague("finished", setup, {
      role: handle.isHost ? "host" : "guest",
      teams: entrants.length,
      bots: entrants.filter((e) => e.bot).length,
      live,
    });
  }, [champion, setup, handle.isHost, entrants, live]);

  const footer =
    handle.isHost && !live && !champion ? (
      <Panel className="p-4 sm:p-5">
        <h2 className="card-title">{L.shareLeague}</h2>
        <p className="mt-1 text-sm text-sub">{L.shareLeagueLine}</p>
        <CopyButtons url={leagueUrl("v", encodeLeague(setup, result.seats))} shareText={setup.name} />
      </Panel>
    ) : canGoSolo && !champion ? (
      <Panel className="p-4 sm:p-5">
        <h2 className="card-title">{L.soloTitle}</h2>
        <p className="mt-1 text-sm text-sub">{L.soloLine}</p>
        <Button className="mt-3" variant="primary" onClick={() => setSolo({ cursor: room.cursor, stepAt: Date.now(), watched: false })}>
          {L.soloGo}
        </Button>
      </Panel>
    ) : solo !== null && hostHere ? (
      <Panel className="p-4 sm:p-5">
        <p className="text-sm text-sub">{L.soloBackLine}</p>
        <Button className="mt-3" variant="ghost" onClick={() => setSolo(null)}>
          {L.soloBack}
        </Button>
      </Panel>
    ) : null;

  return (
    <LeagueShow
      setup={setup}
      result={result}
      steps={steps}
      cursor={cursor}
      myId={handle.me}
      auto={{
        dueAt,
        watching,
        onWatched,
        onSkip: drives ? () => advance(cursor + 1) : undefined,
      }}
      following={drives ? undefined : hostAway ? L.hostAway : L.following(hostName)}
      badge={null}
      footer={footer}
    />
  );
}
