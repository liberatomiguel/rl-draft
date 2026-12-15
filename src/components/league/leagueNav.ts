/**
 * v2.3 friends league: moving between the league's screens. /league is one
 * static page and the league lives in the hash, so a step is a hash change
 * (`hashchange`, which LeagueView listens to through the duel's `subscribeHash`).
 */

import { leaguePath, type LeagueHashKey } from "@/engine/league/leagueCode";

/** Open a league code on this page. */
export function openLeagueHash(key: LeagueHashKey, code: string): void {
  window.location.hash = `${key}=${code}`;
  window.scrollTo({ top: 0, left: 0 });
}

/** Back to /league's own start. */
export function clearLeagueHash(): void {
  window.location.hash = "";
  window.scrollTo({ top: 0, left: 0 });
}

/** The full link of a league code, on this site. */
export function leagueUrl(key: LeagueHashKey, code: string): string {
  return `${window.location.origin}${leaguePath(key, code)}`;
}
