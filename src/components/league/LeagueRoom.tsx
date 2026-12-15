"use client";

/**
 * v2.3 friends league: a room. Before the reveal it is the lobby (seats, the
 * invite, your team, the organizer's controls); once the organizer reveals the
 * teams it is the league itself, step by step (`LeagueLive`).
 *
 * A seat's draft is the duel's draft on the room's rules, played on /play; the
 * run carries the room (`RunDuelMatch.league`), so the finished team lands in
 * the room's record and the player comes back here.
 */

import { useRouter } from "next/navigation";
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
import { LeagueLobby } from "./LeagueLobby";
import { LeagueLive } from "./LeagueLive";
import { useLeagueRoom } from "./useLeagueRoom";

export function LeagueRoom({ setup, invite }: { setup: LeagueSetup; invite: string }) {
  const { LEAGUE_UI: L } = useCopy();
  const router = useRouter();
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

  // /league keeps only this room's draft in progress; a finished league draft is cleared (its team is in the record).
  useEffect(() => {
    if (!run) return;
    const mine = run.duelMatch?.league?.room === setup.room;
    if (!run.duelMatch || run.duelMatch.done || (run.duelMatch.league && !mine)) clearRun();
  }, [run, clearRun, setup.room]);

  // One "drafted" report per team.
  const reported = useRef<string | null>(handle.myTeam);
  useEffect(() => {
    if (handle.myTeam && handle.myTeam !== reported.current) {
      reported.current = handle.myTeam;
      trackLeague("drafted", setup, { role: handle.isHost ? "host" : "guest", live: handle.status === "live" });
    }
  }, [handle.myTeam, handle.isHost, handle.status, setup]);

  const draftInProgress = run?.duelMatch?.league?.room === setup.room && !run.duelMatch.done ? run : null;

  const startDraft = (name: string) => {
    sfx.start();
    saveDuelName(name.trim());
    if (!startDuelMatch({ rules: setup.rules, role: "challenger", name: name.trim(), league: { room: setup.room, back: leaguePath("j", invite) } })) {
      setFailed(true);
      return;
    }
    router.push("/play");
  };

  // The seats as the league plays them: the teams this version knows, in seat order.
  const entrants: LeagueEntrant[] = useMemo(() => {
    if (!handle.room || handle.room.phase !== "live") return [];
    return handle.room.seats.flatMap((s) => {
      const team = s.team ? parseTeam(s.team, setup.rules.mode) : null;
      if (!team || !isKnownDuelTeam(team, setup.rules.mode)) return [];
      return [{ id: s.id, name: s.name, ...(s.bot ? { bot: true } : {}), team }];
    });
  }, [handle.room, setup.rules.mode]);

  if (handle.room?.phase === "live" && entrants.length >= 2) {
    return <LeagueLive setup={setup} invite={invite} entrants={entrants} handle={handle} />;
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
