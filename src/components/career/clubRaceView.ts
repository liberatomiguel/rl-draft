/**
 * Club era (stage B, B2): the club season's race as the screens read it —
 * the Club League and Challenger League tables with their lines, the Club
 * Points leaderboard with its payout, and the Club Finale race. Pure reads
 * of `save.competition.club` (engine/career/clubEra); the Standings tabs and
 * the HQ race widget share them.
 */

import { CAREER_CLUB } from "@/config/balance";
import { clubLeagueRoundsFor, clubLeagueWeekOf, dateOfDay, firstDayOfWeek, seasonModelOf } from "@/engine/career/calendar";
import {
  clubLeaderboard,
  clubLeaderboardPrize,
  clubTableKey,
  clubUserStatus,
  finaleRefsFor,
  sortTable,
  tableComplete,
} from "@/engine/career/clubEra";
import type { CareerDate } from "@/engine/career/calendar";
import type { CareerSave, ClubSeasonState } from "@/engine/career/types";
import type { Region } from "@/engine/types";
import { prizeOf } from "@/store/sagaFlow";

export type ClubRaceTab = "league" | "chal" | "points" | "finale";

/** The club season's state on the save's clock (null outside a club season, or before it is drawn). */
export function clubSeasonOf(save: CareerSave): ClubSeasonState | null {
  if (seasonModelOf(save) !== "club") return null;
  const club = save.competition.club;
  return club && club.seasonIndex === save.clock.seasonIndex ? club : null;
}

export interface ClubTableRowView {
  ref: string;
  rank: number;
  played: number;
  wins: number;
  losses: number;
  /** Game difference (series games won minus lost). */
  games: number;
  user: boolean;
}

export interface ClubTableView {
  kind: "league" | "chal";
  region: Region;
  rows: ClubTableRowView[];
  /** The last place over the line: the Finale seats (league) or the playoffs (Challenger). */
  cut: number;
  /** League only: London's extra seat when the region won London (the place under `cut`). */
  bonus: boolean;
  /** At least one matchday played. */
  started: boolean;
  complete: boolean;
  roundsLeft: number;
  user: ClubTableRowView | null;
  /** Below the line: the wins the user trails its last place by (0 = level on wins, or inside). */
  gap: number;
}

/** A league / Challenger League table (null: no seats yet in that region). */
export function clubTableViewOf(club: ClubSeasonState, kind: "league" | "chal", region: Region): ClubTableView | null {
  const table = club.tables[clubTableKey(kind, region)];
  const seats = (kind === "league" ? club.league : club.challenger)[region];
  if (!table && !seats?.length) return null;
  const sorted = table ? sortTable(table) : (seats ?? []).map((ref, i) => ({ ref, seed: i + 1, played: 0, wins: 0, losses: 0, gameWins: 0, gameLosses: 0, goalsFor: 0, goalsAgainst: 0 }));
  const rows = sorted.map((r, i) => ({
    ref: r.ref,
    rank: i + 1,
    played: r.played,
    wins: r.wins,
    losses: r.losses,
    games: r.gameWins - r.gameLosses,
    user: r.ref === "user",
  }));
  const bonus = kind === "league" && club.londonWinnerRegion === region;
  const cut = kind === "league" ? (CAREER_CLUB.finaleSlots[region] ?? 0) + (bonus ? CAREER_CLUB.finaleLondonBonus : 0) : 4;
  const rounds = clubLeagueRoundsFor(region);
  const minPlayed = rows.reduce((m, r) => Math.min(m, r.played), rounds);
  const user = rows.find((r) => r.user) ?? null;
  const line = rows[cut - 1];
  const gap = user && line && user.rank > cut ? line.wins - user.wins : 0;
  return {
    kind,
    region,
    rows,
    cut,
    bonus,
    started: rows.some((r) => r.played > 0),
    complete: Boolean(table && tableComplete(table)),
    roundsLeft: Math.max(0, rounds - (user?.played ?? minPlayed)),
    user,
    gap,
  };
}

/** The user's line against the table's cut, as the HQ and the hero say it. */
export type ClubLine = "inside" | "level" | "behind" | "over" | "unplayed";
export function clubLineOf(view: ClubTableView): ClubLine {
  if (!view.user || !view.started) return "unplayed";
  if (view.complete) return "over";
  if (view.user.rank <= view.cut) return "inside";
  return view.gap <= 0 ? "level" : "behind";
}

/** The table the user plays in (league, Challenger League, or none). */
export function userClubTableKind(club: ClubSeasonState, region: Region): "league" | "chal" | null {
  const status = clubUserStatus(club, region);
  return status === "partner" || status === "league" ? "league" : status === "challenger" ? "chal" : null;
}

export interface ClubPointsRow {
  ref: string;
  rank: number;
  points: number;
  payout: number;
  user: boolean;
}

/** The partners' Club Points leaderboard with the org payout per place. */
export function clubPointsViewOf(save: CareerSave, club: ClubSeasonState): ClubPointsRow[] {
  return clubLeaderboard(club).map((r, i) => ({
    ref: r.ref,
    rank: i + 1,
    points: r.points,
    payout: prizeOf(save, clubLeaderboardPrize(i + 1, club.seasonIndex, save.difficulty), club.seasonIndex),
    user: r.ref === "user",
  }));
}

export interface ClubFinaleRegion {
  region: Region;
  seats: number;
  bonus: boolean;
  refs: string[];
}

/** The Club Finale field by region: the announced field, or today's projection from the league tables. */
export function clubFinaleViewOf(club: ClubSeasonState): { confirmed: boolean; regions: ClubFinaleRegion[] } {
  const confirmed = Boolean(club.finaleRefs);
  const refs = club.finaleRefs ?? finaleRefsFor(club);
  const regionOf = (ref: string): Region | null => {
    for (const [r, seats] of Object.entries(club.league)) if (seats?.includes(ref)) return r as Region;
    return null;
  };
  const regions = (Object.keys(CAREER_CLUB.finaleSlots) as Region[]).map((region) => {
    const bonus = club.londonWinnerRegion === region;
    return {
      region,
      seats: (CAREER_CLUB.finaleSlots[region] ?? 0) + (bonus ? CAREER_CLUB.finaleLondonBonus : 0),
      bonus,
      refs: refs.filter((ref) => regionOf(ref) === region),
    };
  });
  return { confirmed, regions };
}

/** The Monday the league seats are drawn (the first league week), as a date on the club calendar. */
export function clubSeatsDateOf(save: CareerSave): CareerDate {
  return dateOfDay(save.clock.seasonIndex, firstDayOfWeek(clubLeagueWeekOf(1)), "club");
}
