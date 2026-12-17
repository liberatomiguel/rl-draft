"use client";

/**
 * v2.3 friends league: a room. Before the reveal it is the waiting room (who
 * is in, who is ready, your team, the invite); once every team is in it starts
 * by itself and becomes the league, which plays itself round by round
 * (`LeagueLive`).
 *
 * A seat's draft is the duel's draft on the room's rules, played on this page
 * (`LeagueDraft`, Miguel 15/12; it used to leave for /play, and the
 * organizer's room closed while they drafted). The run carries the room
 * (`RunDuelMatch.league`), so the finished team lands in the room's record.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { useCopy } from "@/content/copy";
import { isKnownDuelTeam } from "@/engine/duelMatch";
import { parseTeam } from "@/engine/duelLink";
import { leaguePath } from "@/engine/league/leagueCode";
import type { LeagueEntrant, LeagueSetup } from "@/engine/league/leagueRules";
import { sfx } from "@/lib/sfx";
import { lastDuelName, saveDuelName } from "@/store/duelStore";
import { readLeagueRecord, saveLeagueRecord, trackLeague } from "@/store/leagueStore";
import { useRunStore } from "@/store/runStore";
import { LeagueDraft } from "./LeagueDraft";
import { LeagueLobby } from "./LeagueLobby";
import { LeagueLive } from "./LeagueLive";
import { useLeagueRoom } from "./useLeagueRoom";

export function LeagueRoom({ setup, invite }: { setup: LeagueSetup; invite: string }) {
  const { LEAGUE_UI: L } = useCopy();
  const run = useRunStore((s) => s.run);
  const clearRun = useRunStore((s) => s.clearRun);
  const startDuelMatch = useRunStore((s) => s.startDuelMatch);
  const [failed, setFailed] = useState(false);

  // A friend who opens the invite for the first time gets a record (a guest's).
  const [firstVisit] = useState(() => {
    if (readLeagueRecord(setup.room)) return false;
    saveLeagueRecord({ room: setup.room, role: "guest", invite, name: lastDuelName() });
    return true;
  });
  useEffect(() => {
    if (firstVisit) trackLeague("joined", setup, { role: "guest" });
  }, [firstVisit, setup]);

  const handle = useLeagueRoom(setup, invite);

  // /league keeps only this room's draft in progress. A finished one is cleared once the room has read its team.
  const reload = handle.reload;
  useEffect(() => {
    if (!run) return;
    const dm = run.duelMatch;
    if (dm?.league?.room === setup.room && dm.done) reload();
    if (!dm || dm.done || (dm.league && dm.league.room !== setup.room)) clearRun();
  }, [run, clearRun, setup.room, reload]);
  // The draft on screen while one is in progress, unless the player went back to the room.
  const [inRoom, setInRoom] = useState(false);

  // One "drafted" report per team.
  const reported = useRef<string | null>(handle.myTeam);
  useEffect(() => {
    if (handle.myTeam && handle.myTeam !== reported.current) {
      reported.current = handle.myTeam;
      trackLeague("drafted", setup, { role: handle.isHost ? "host" : "guest", live: handle.status === "live" });
    }
  }, [handle.myTeam, handle.isHost, handle.status, setup]);

  const draftInProgress = run?.duelMatch?.league?.room === setup.room && !run.duelMatch.done ? run : null;
  // The league started without this seat (it was still drafting): the draft goes.
  const live = handle.room?.phase === "live";
  useEffect(() => {
    if (live && draftInProgress) clearRun();
  }, [live, draftInProgress, clearRun]);

  const startDraft = (name: string) => {
    sfx.start();
    saveDuelName(name.trim());
    setInRoom(false);
    if (draftInProgress) return;
    if (!startDuelMatch({ rules: { ...setup.rules, order: handle.me }, role: "challenger", name: name.trim(), league: { room: setup.room, back: leaguePath("j", invite) } })) {
      setFailed(true);
    }
  };

  // The seats as the league plays them: the teams this version knows, in seat order. Keyed on the seats
  // alone: the room changes many times a round (a speed, a vote, a game's end), and new entrants would play
  // the league again and hand the viewer a new script, which reloads the game on screen.
  const seatsKey =
    handle.room?.phase === "live" ? JSON.stringify(handle.room.seats.map((s) => [s.id, s.name, s.bot ? 1 : 0, s.team ?? ""])) : "";
  const entrants: LeagueEntrant[] = useMemo(() => {
    if (!seatsKey) return [];
    const seats = JSON.parse(seatsKey) as [string, string, number, string][];
    return seats.flatMap(([id, name, bot, code]) => {
      const team = code ? parseTeam(code, setup.rules.mode) : null;
      if (!team || !isKnownDuelTeam(team, setup.rules.mode)) return [];
      return [{ id, name, ...(bot ? { bot: true } : {}), team }];
    });
  }, [seatsKey, setup.rules.mode]);

  if (live && entrants.length >= 2) {
    return <LeagueLive setup={setup} invite={invite} entrants={entrants} handle={handle} />;
  }
  if (draftInProgress && !inRoom) {
    return <LeagueDraft setup={setup} run={draftInProgress} handle={handle} onBack={() => setInRoom(true)} />;
  }
  return (
    <LeagueLobby
      setup={setup}
      invite={invite}
      handle={handle}
      draftInProgress={Boolean(draftInProgress)}
      onDraft={startDraft}
      failed={failed ? L.createFailed : null}
    />
  );
}
