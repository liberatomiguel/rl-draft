"use client";

/**
 * v2.3 friends league: the room once the teams are revealed. The organizer
 * moves the steps and can put a series on everyone's screen; the friends
 * follow (live rooms). Without a live room the organizer plays it alone and
 * hands out the league's link, which plays the same on every screen.
 *
 * A friend whose organizer is gone (page closed, connection lost) can carry on
 * alone: every team is already on their screen, so the league is the same.
 * They go back to following when the organizer returns.
 */

import { useEffect, useRef, useState } from "react";
import { useCopy } from "@/content/copy";
import { encodeLeague } from "@/engine/league/leagueCode";
import { moveCursor, setWatch } from "@/engine/league/leagueRoom";
import type { LeagueEntrant, LeagueSetup } from "@/engine/league/leagueRules";
import { revealedAt } from "@/engine/league/leagueSim";
import { trackLeague } from "@/store/leagueStore";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { CopyButtons } from "./LeagueLobby";
import { LeagueShow, useLeagueResult } from "./LeagueShow";
import { leagueUrl } from "./leagueNav";
import type { RoomHandle } from "./useLeagueRoom";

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
  const room = handle.room;
  const live = handle.status === "live";
  const hostName = room?.seats.find((s) => s.id === room.host)?.name ?? "";
  const hostHere = live && room !== null && handle.online.has(room.host);
  const hostAway = live && !handle.isHost && !hostHere;
  // A friend on their own: their cursor (null = following the organizer).
  const [solo, setSolo] = useState<number | null>(null);
  const cursor = solo ?? room?.cursor ?? 0;
  const canGoSolo = !handle.isHost && solo === null && !hostHere;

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
        <Button className="mt-3" variant="primary" onClick={() => setSolo(room?.cursor ?? 0)}>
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
      onMove={
        handle.isHost
          ? (to) => handle.act((s) => moveCursor(s, to, steps.length))
          : solo !== null
            ? (to) => setSolo(Math.min(Math.max(0, to), steps.length - 1))
            : undefined
      }
      following={handle.isHost || solo !== null ? undefined : hostAway ? L.hostAway : L.following(hostName)}
      badge={null}
      footer={footer}
      shared={live && solo === null ? (room?.watch ?? null) : null}
      onShared={handle.isHost && live ? (w) => handle.act((s) => setWatch(s, w)) : undefined}
    />
  );
}
