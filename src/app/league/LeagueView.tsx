"use client";

/**
 * /league (v2.3 friends league, docs/FRIENDS-LEAGUE.md). The league lives in
 * the URL hash, read on the client and never sent to a server:
 *
 *   no code    the start: create a league (and the leagues this browser has)
 *   #j=        a room: the lobby, the draft, then the league as it is revealed
 *   #e=        a friend's team, for the organizer's browser to seat
 *   #v=        a whole league, to watch again
 *
 * Light on purpose: the screens that draw cards and play the matches are one
 * lazy chunk (`components/league/LeagueStage`).
 */

import { lazy, Suspense, useSyncExternalStore } from "react";
import { FEATURES } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { readLeagueHash } from "@/engine/league/leagueCode";
import { DuelSkeleton } from "@/components/duel/DuelLinkError";
import { subscribeHash } from "@/components/duel/duelNav";
import { LeagueOff } from "@/components/league/LeagueOff";

const LeagueStage = lazy(() => import("@/components/league/LeagueStage").then((m) => ({ default: m.LeagueStage })));

const hashSnapshot = () => window.location.hash;
const serverHashSnapshot = () => null;

export function LeagueView() {
  const { LEAGUE_UI: L } = useCopy();
  const hash = useSyncExternalStore(subscribeHash, hashSnapshot, serverHashSnapshot);
  if (!FEATURES.friendsLeague) return <LeagueOff />;
  if (hash === null) return <DuelSkeleton label={L.loading} />;
  const link = readLeagueHash(hash);
  return (
    <Suspense fallback={<DuelSkeleton label={L.loading} />}>
      <LeagueStage link={link} />
    </Suspense>
  );
}
