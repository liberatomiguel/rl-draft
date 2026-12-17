"use client";

/**
 * v2.3 friends league: the room once the teams are revealed. The show runs
 * itself on the room's clock (Miguel, 15/12 and 17/12): the organizer's screen
 * moves the room on when a step is due (`stepDueAt`): the teams for a few
 * seconds; each round once the last game on air has ended (every series is a
 * broadcast, the same moment on every screen); the results for a few seconds.
 * The friends follow. Without a live room the organizer's screen plays it alone
 * and hands out the league's link, which plays the same on every screen.
 *
 * A friend whose organizer is gone (page closed, connection lost) can carry
 * on alone: every team is already on their screen, so the league is the
 * same, and their screen runs the steps itself, from where the room was. They
 * go back to following when the organizer returns.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useCopy } from "@/content/copy";
import { encodeLeague } from "@/engine/league/leagueCode";
import { applyCtl, moveCursor, seriesLive, stepDueAt, type CtlContext, type SeriesCtl, type SeriesLive } from "@/engine/league/leagueRoom";
import type { LeagueEntrant, LeagueSetup } from "@/engine/league/leagueRules";
import { revealedAt, roundSeries, type LeagueSeries } from "@/engine/league/leagueSim";
import { roomNow } from "@/lib/roomClock";
import { trackLeague } from "@/store/leagueStore";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { CopyButtons } from "./LeagueLobby";
import { LeagueShow, featuredSeries, useLeagueResult } from "./LeagueShow";
import { leagueUrl } from "./leagueNav";
import type { RoomHandle } from "./useLeagueRoom";

/** A friend's own show when they carry on without the organizer. */
interface SoloShow {
  cursor: number;
  stepAt: number;
  live: Record<string, SeriesLive>;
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
  const [solo, setSolo] = useState<SoloShow | null>(null);
  const canGoSolo = !handle.isHost && solo === null && !hostHere;

  // The show on this screen: the room's, or this friend's own.
  const cursor = solo ? solo.cursor : room.cursor;
  const stepAt = solo ? solo.stepAt : room.stepAt;
  const liveMap = solo ? solo.live : room.live;
  const step = steps[Math.min(cursor, steps.length - 1)];
  const series = useMemo(() => roundSeries(result, step), [result, step]);
  // On its own (a friend alone, an organizer without a live room) this screen steers every series.
  const steerAll = solo !== null || (handle.isHost && !live);

  // Who steers each series of the round: its friends (on its own, this screen).
  const humansOf = useCallback(
    (m: LeagueSeries) => [result.seats[m.a], result.seats[m.b]].filter((s) => s && !s.bot).map((s) => s.id),
    [result.seats],
  );
  const players = useCallback(
    (id: string): readonly string[] | null => {
      const m = series.find((x) => x.id === id);
      return m ? (steerAll ? [handle.me] : humansOf(m)) : null;
    },
    [series, steerAll, handle.me, humansOf],
  );
  const setPlayers = handle.setPlayers;
  useEffect(() => {
    setPlayers(players);
    return () => setPlayers(null);
  }, [players, setPlayers]);

  // The round waits for the series someone is on: any with a friend on screen, the one everyone without a
  // series opens, and any a screen has timed. Bots against bots nobody watches come out with the results.
  const watched = useMemo(() => {
    const onScreen = (id: string) => (solo ? id === handle.me : id === room.host || (live && handle.online.has(id)));
    const featured = featuredSeries(series, result.seats, null);
    return series
      .filter((m) => m === featured || humansOf(m).some(onScreen) || seriesLive({ live: liveMap }, m.id).ends.some((e) => e !== null))
      .map((m) => ({ id: m.id, games: m.series.games.length }));
  }, [series, result.seats, solo, handle.me, handle.online, room.host, live, liveMap, humansOf]);
  const dueAt = stepDueAt({ stepAt, live: liveMap }, step, watched);

  const drives = handle.isHost || solo !== null;
  const advance = (to: number) => {
    if (to >= steps.length || to < 0) return;
    if (solo) setSolo({ cursor: to, stepAt: roomNow(), live: {} });
    else if (handle.isHost) handle.act((s) => moveCursor(s, to, steps.length, roomNow()));
  };
  const advanceRef = useRef(advance);
  useEffect(() => {
    advanceRef.current = advance;
  });

  // The driver: the step moves on when it is due (checked again when a hidden tab comes back).
  useEffect(() => {
    if (!drives || dueAt === null) return;
    const check = () => {
      if (roomNow() >= dueAt) advanceRef.current(cursor + 1);
    };
    const t = window.setTimeout(check, Math.max(0, dueAt - roomNow()) + 20);
    const onVisible = () => {
      if (document.visibilityState === "visible") check();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [drives, dueAt, cursor]);

  // A series control: to the room, or applied here when on its own.
  const ctl = (c: SeriesCtl) => {
    if (!solo) {
      handle.ctl(c);
      return;
    }
    setSolo((s) => {
      if (!s) return s;
      const ctx: CtlContext = { now: roomNow(), players, online: [handle.me] };
      const view = { ...room, phase: "live" as const, cursor: s.cursor, stepAt: s.stepAt, live: s.live };
      const next = applyCtl(view, handle.me, c, ctx);
      return next === view ? s : { ...s, live: next.live };
    });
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
        <Button className="mt-3" variant="primary" onClick={() => setSolo({ cursor: room.cursor, stepAt: room.stepAt, live: room.live })}>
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
      broadcast={{
        dueAt,
        stepAt,
        live: liveMap,
        me: handle.me,
        online: handle.online,
        steerAll,
        ctl,
        onSkip: drives ? () => advance(cursor + 1) : undefined,
      }}
      following={drives ? undefined : hostAway ? L.hostAway : L.following(hostName)}
      badge={null}
      footer={footer}
    />
  );
}
