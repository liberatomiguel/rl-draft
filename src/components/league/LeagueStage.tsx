"use client";

/**
 * v2.3 friends league: the league's screens behind /league's light router (the
 * lazy chunk with the dataset, the run store and the series engine). It checks
 * what the link parser cannot (a region and cards this version knows) and
 * picks the screen: the start, a room, a friend's team for the organizer, or a
 * whole league to watch again.
 */

import { useEffect, useMemo } from "react";
import { REGION_LOCK } from "@/config/balance";
import { lineupPoolForRegion } from "@/data";
import { isKnownDuelTeam } from "@/engine/duelMatch";
import { parseEntry, parseInvite, parseLeague, type LeagueCodeError, type LeagueHashKey } from "@/engine/league/leagueCode";
import { isRoomState, setSeatTeam } from "@/engine/league/leagueRoom";
import type { LeagueSetup } from "@/engine/league/leagueRules";
import { encodeTeam } from "@/engine/duelLink";
import { readLeagueRecord, readLeagueTab, saveLeagueTab, trackLeague } from "@/store/leagueStore";
import { LeagueCreate } from "./LeagueCreate";
import { LeagueLinkError } from "./LeagueLinkError";
import { LeagueRoom } from "./LeagueRoom";
import { LeagueReplay } from "./LeagueReplay";
import { openLeagueHash } from "./leagueNav";

const regionProblem = (setup: LeagueSetup): boolean =>
  Boolean(setup.rules.region && (!REGION_LOCK.regions.includes(setup.rules.region) || lineupPoolForRegion(setup.rules.region).length === 0));

export function LeagueStage({ link }: { link: { key: LeagueHashKey; code: string } | null }) {
  const parsed = useMemo(() => {
    if (!link) return null;
    if (link.key === "j") return { key: "j" as const, r: parseInvite(link.code) };
    if (link.key === "v") return { key: "v" as const, r: parseLeague(link.code) };
    return { key: "e" as const, code: link.code };
  }, [link]);

  const error: LeagueCodeError | "region" | "unknownCards" | null = useMemo(() => {
    if (!parsed || parsed.key === "e") return null;
    if (!parsed.r.ok) return parsed.r.reason;
    const setup = parsed.key === "j" ? parsed.r.value : parsed.r.value.setup;
    if (regionProblem(setup)) return "region";
    if (parsed.key === "v" && !parsed.r.value.entrants.every((e) => isKnownDuelTeam(e.team!, setup.rules.mode))) return "unknownCards";
    return null;
  }, [parsed]);

  useEffect(() => {
    if (error) trackLeague("invalid", null, { reason: error });
  }, [error]);

  if (!parsed) return <LeagueCreate />;
  if (error) return <LeagueLinkError reason={error} />;
  if (parsed.key === "e") return <EntryLanding code={parsed.code} />;
  if (parsed.key === "j" && parsed.r.ok) return <LeagueRoom key={link!.code} setup={parsed.r.value} invite={link!.code} />;
  if (parsed.key === "v" && parsed.r.ok) return <LeagueReplay key={link!.code} setup={parsed.r.value.setup} entrants={parsed.r.value.entrants} code={link!.code} />;
  return null;
}

/**
 * A friend's team sent as a link (`#e=`). In the league's own tab (the
 * organizer's) it takes its seat and the room opens; anywhere else it says to
 * paste it in the room.
 */
function EntryLanding({ code }: { code: string }) {
  const room = code.split(".")[1] ?? "";
  const rec = readLeagueRecord(room);
  const invite = rec?.role === "host" ? parseInvite(rec.invite) : null;
  const entry = invite?.ok ? parseEntry(code, invite.value.rules.mode) : null;
  const state = readLeagueTab(room)?.state;
  const ok = Boolean(
    rec && invite?.ok && entry?.ok && entry.value.room === room && isKnownDuelTeam(entry.value.team, invite.value.rules.mode) && isRoomState(state),
  );

  useEffect(() => {
    if (!ok || !rec || !invite?.ok || !entry?.ok || !isRoomState(state)) return;
    const e = entry.value;
    const next = setSeatTeam(state, e.id, e.name, encodeTeam(e.team));
    saveLeagueTab(room, next);
    openLeagueHash("j", rec.invite);
  }, [ok, rec, invite, entry, room, state]);

  if (ok) return null;
  return <LeagueLinkError reason={entry && !entry.ok ? entry.reason : "entry"} />;
}
