/**
 * v2.3 friends league (docs/FRIENDS-LEAGUE.md): the rules an organizer sets and
 * the shape of the competition they make. Pure and light: no dataset import, so
 * /league can read an invite before the game's data loads.
 *
 * A league is the duel's draft for many friends: everyone drafts on the same
 * `DuelRules` (seed, mode, rerolls, overalls shown or not, region), so everyone
 * meets the same boards and two friends may take the same player. Then a group
 * stage (a round robin, in one or two groups) and playoffs. Every match is a
 * function of the seed, its id and the two teams, so every browser that holds
 * the same teams works out the same league.
 *
 * The draft is `duelDraft.ts`, the matches `leagueSim.ts`, the links
 * `leagueCode.ts`, the bots `leagueBot.ts`.
 */

import { LEAGUE } from "@/config/balance";
import { deriveSeed } from "../career/seeds";
import { makeDuelRules, type DuelMode, type DuelRules, type DuelTeamCards } from "../duelRules";
import type { Region } from "../types";

/** Everything the organizer sets. It travels in the invite. */
export interface LeagueSetup {
  /** The room's id (base 36): the live channel and the key of every local record. */
  room: string;
  name: string;
  /** The draft everyone plays (the duel's rules). The shape follows the number of teams (`planLeague`). */
  rules: DuelRules;
  /** Games in every match before the final (groups, semifinals): 1 or 3. */
  bestOf: number;
  /** Games in the final: 1, 3, 5 or 7. */
  finalBestOf: number;
}

/** A series length the organizer may pick, or the default. */
export function clampBestOf(n: number | undefined, allowed: readonly number[], fallback: number): number {
  return n !== undefined && allowed.includes(n) ? n : fallback;
}

/** A seat's team as the league knows it: a name and its drafted cards (absent until locked). */
export interface LeagueEntrant {
  /** Stable id of the seat (the player's browser id, or `bot-<n>`). */
  id: string;
  name: string;
  bot?: boolean;
  /** The drafted team; absent while the seat is still drafting. */
  team?: DuelTeamCards;
}

/** A league name as it is shown and carried: trimmed, single spaces, at most `LEAGUE.maxNameLength` units. */
export function sanitizeLeagueName(name: string): string {
  const cleaned = name.replace(/[\p{Cc}\p{Zl}\p{Zp}]/gu, " ").replace(/\s+/g, " ").trim();
  let out = "";
  for (const ch of Array.from(cleaned)) {
    if ((out + ch).length > LEAGUE.maxNameLength) break;
    out += ch;
  }
  return out;
}

/** Rerolls a league can give: the duel's, capped at `LEAGUE.maxRerolls`. */
export function clampLeagueRerolls(n: number | undefined): number {
  if (n === undefined || !Number.isFinite(n)) return LEAGUE.defaultRerolls;
  return Math.min(LEAGUE.maxRerolls, Math.max(0, Math.round(n)));
}

/** A new league. The seed and the room id come from the caller, so this stays deterministic. */
export function makeLeagueSetup(
  opts: { name?: string; mode?: DuelMode; rerolls?: number; showOverall?: boolean; region?: Region | null; bestOf?: number; finalBestOf?: number },
  seed: number,
  room: string,
): LeagueSetup {
  return {
    room,
    name: sanitizeLeagueName(opts.name ?? ""),
    // v2.3.5: every seat drafts its own boards of the seed's level (`LEAGUE.matchedBoards`).
    rules: {
      ...makeDuelRules({ mode: opts.mode, rerolls: clampLeagueRerolls(opts.rerolls), showOverall: opts.showOverall, region: opts.region }, seed),
      matched: true,
    },
    bestOf: clampBestOf(opts.bestOf, LEAGUE.format.bestOfs, LEAGUE.format.defaultBestOf),
    finalBestOf: clampBestOf(opts.finalBestOf, LEAGUE.format.finalBestOfs, LEAGUE.format.defaultFinalBestOf),
  };
}

/** A room id from a random uint32 (7 base-36 characters). */
export function roomIdOf(n: number): string {
  return (n >>> 0).toString(36).padStart(7, "0");
}

export const ROOM_ID = /^[0-9a-z]{7}$/;

// ---------------------------------------------------------------------------
// The competition's shape for a number of teams
// ---------------------------------------------------------------------------

/** The competition as it is played with `n` teams (DESIGN-DECISIONS #378: the format follows the room). */
export interface LeaguePlan {
  teams: number;
  /** Group sizes (empty when there is no group stage: two teams play the final only). */
  groups: number[];
  groupBestOf: number;
  /** Teams in the playoffs: 2 (the final) or 4 (semifinals, then the final). */
  playoffTeams: number;
  playoffBestOf: number;
  finalBestOf: number;
}

/**
 * The format for `n` teams: two teams play the final; three to five play one
 * group and its top two the final; from `LEAGUE.format.twoGroupsFrom` two groups,
 * and the top two of each play the semifinals (A1 v B2, B1 v A2). The series
 * lengths are the organizer's (`bestOf` for every match, `finalBestOf`).
 */
export function planLeague(n: number, lengths: { bestOf: number; finalBestOf: number }): LeaguePlan {
  const F = LEAGUE.format;
  const teams = Math.max(0, Math.floor(n));
  const base = { teams, groupBestOf: lengths.bestOf, playoffBestOf: lengths.bestOf, finalBestOf: lengths.finalBestOf };
  if (teams < 2) return { ...base, groups: [], playoffTeams: 0 };
  if (teams === 2) return { ...base, groups: [], playoffTeams: 2 };
  if (teams < F.twoGroupsFrom) return { ...base, groups: [teams], playoffTeams: 2 };
  return { ...base, groups: [Math.ceil(teams / 2), Math.floor(teams / 2)], playoffTeams: 4 };
}

/** Series in the group stage of a plan. */
export function groupMatchCount(plan: LeaguePlan): number {
  return plan.groups.reduce((s, g) => s + (g * (g - 1)) / 2, 0);
}

/** Matchdays of the group stage (the longest group's round robin). */
export function matchdayCount(plan: LeaguePlan): number {
  if (!plan.groups.length) return 0;
  const g = Math.max(...plan.groups);
  return g % 2 === 0 ? g - 1 : g;
}

/** Playoff rounds (quarterfinal, semifinal, final as they apply). */
export function playoffRoundCount(plan: LeaguePlan): number {
  return plan.playoffTeams >= 2 ? Math.log2(plan.playoffTeams) : 0;
}

// ---------------------------------------------------------------------------
// The schedule (pure: indices only)
// ---------------------------------------------------------------------------

/** A group fixture: two seats (indices into the league's entrant order). */
export interface Fixture {
  id: string;
  group: number;
  matchday: number;
  a: number;
  b: number;
}

/**
 * The circle method: every pair once, `n - 1` matchdays (`n` with a bye when
 * odd). Home and away alternate so nobody is always side A.
 */
export function roundRobin(seats: readonly number[]): [number, number][][] {
  const list: (number | null)[] = [...seats];
  if (list.length % 2 === 1) list.push(null);
  const n = list.length;
  const days: [number, number][][] = [];
  for (let r = 0; r < n - 1; r++) {
    const day: [number, number][] = [];
    for (let i = 0; i < n / 2; i++) {
      const x = list[i];
      const y = list[n - 1 - i];
      if (x === null || y === null) continue;
      day.push((r + i) % 2 === 0 ? [x, y] : [y, x]);
    }
    days.push(day);
    // Keep the first seat, rotate the rest one step.
    list.splice(1, 0, list.pop()!);
  }
  return days;
}

/**
 * The groups: the seats shuffled by the league's seed, then dealt like cards
 * (A, B, B, A, A, B...) so neither group is the early joiners'.
 */
export function drawGroups(seed: number, n: number, sizes: readonly number[]): number[][] {
  const order = Array.from({ length: n }, (_, i) => i);
  let h = deriveSeed(seed >>> 0, "league:groups");
  for (let i = order.length - 1; i > 0; i--) {
    h = deriveSeed(h, `swap:${i}`);
    const j = h % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  if (sizes.length <= 1) return [order];
  const groups: number[][] = sizes.map(() => []);
  let k = 0;
  for (const seat of order) {
    // Snake: 0 1 1 0 0 1 ..., skipping a group already full.
    let g = Math.floor(k / 2) % 2 === 0 ? k % 2 : 1 - (k % 2);
    if (groups[g].length >= sizes[g]) g = 1 - g;
    groups[g].push(seat);
    k += 1;
  }
  return groups;
}

/** Every group fixture, matchday by matchday. */
export function groupFixtures(seed: number, plan: LeaguePlan): { groups: number[][]; fixtures: Fixture[] } {
  if (!plan.groups.length) return { groups: [], fixtures: [] };
  const groups = drawGroups(seed, plan.teams, plan.groups);
  const fixtures: Fixture[] = [];
  groups.forEach((seats, g) => {
    roundRobin(seats).forEach((day, d) => {
      day.forEach(([a, b], i) => fixtures.push({ id: `g${g}.${d}.${i}`, group: g, matchday: d, a, b }));
    });
  });
  fixtures.sort((x, y) => x.matchday - y.matchday || x.group - y.group);
  return { groups, fixtures };
}

/**
 * Who meets whom in the first playoff round, as places in the table(s):
 * one group seeds 1 v N, 4 v 5, 2 v 7, 3 v 6 (the bracket's order); two groups
 * cross (A1 v B2, B1 v A2...). Each entry is [group, place] (place 0 = first).
 */
export function playoffSeeding(plan: LeaguePlan): [[number, number], [number, number]][] {
  const k = plan.playoffTeams;
  if (k < 2) return [];
  if (plan.groups.length <= 1) {
    const order = k === 8 ? [[0, 7], [3, 4], [1, 6], [2, 5]] : k === 4 ? [[0, 3], [1, 2]] : [[0, 1]];
    return order.map(([x, y]) => [[0, x], [0, y]]);
  }
  if (k === 2) return [[[0, 0], [1, 0]]];
  if (k === 4) return [[[0, 0], [1, 1]], [[1, 0], [0, 1]]];
  return [
    [[0, 0], [1, 3]],
    [[1, 1], [0, 2]],
    [[1, 0], [0, 3]],
    [[0, 1], [1, 2]],
  ];
}

/** Wins a best-of needs. */
export const winsNeeded = (bestOf: number): number => Math.ceil(bestOf / 2);
