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
import { makeDuelRules, type DuelRules, type DuelTeamCards } from "../duelRules";
import type { Region } from "../types";

export interface LeagueFormat {
  /** Groups in the group stage (two only from `LEAGUE.twoGroupsFrom` teams). */
  groups: 1 | 2;
  groupBestOf: number;
  /** Teams that reach the playoffs; 0 = the table decides the title. */
  playoffTeams: number;
  playoffBestOf: number;
  finalBestOf: number;
}

/** Everything the organizer sets. It travels in the invite. */
export interface LeagueSetup {
  /** The room's id (base 36): the live channel and the key of every local record. */
  room: string;
  name: string;
  /** The draft everyone plays (the duel's rules). */
  rules: DuelRules;
  format: LeagueFormat;
  maxTeams: number;
  /** Draft clock in minutes (0 = none). */
  draftMinutes: number;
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

const clampIn = (n: number, list: readonly number[], fallback: number): number => (list.includes(n) ? n : fallback);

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

/** A format with every field on an allowed value. */
export function normalizeFormat(f: Partial<LeagueFormat>): LeagueFormat {
  const d = LEAGUE.defaults;
  return {
    groups: f.groups === 2 ? 2 : 1,
    groupBestOf: clampIn(f.groupBestOf ?? d.groupBestOf, LEAGUE.groupBestOf, d.groupBestOf),
    playoffTeams: clampIn(f.playoffTeams ?? d.playoffTeams, LEAGUE.playoffTeams, d.playoffTeams),
    playoffBestOf: clampIn(f.playoffBestOf ?? d.playoffBestOf, LEAGUE.playoffBestOf, d.playoffBestOf),
    finalBestOf: clampIn(f.finalBestOf ?? d.finalBestOf, LEAGUE.finalBestOf, d.finalBestOf),
  };
}

/**
 * A new league. The seed and the room id come from the caller, so this stays
 * deterministic. A league is always the full team (the classic draft: three
 * players, a sub, a coach and an org; Miguel, 15/12): invites of the quick
 * draft made before still read.
 */
export function makeLeagueSetup(
  opts: {
    name?: string;
    rerolls?: number;
    showOverall?: boolean;
    region?: Region | null;
    format?: Partial<LeagueFormat>;
    maxTeams?: number;
    draftMinutes?: number;
  },
  seed: number,
  room: string,
): LeagueSetup {
  return {
    room,
    name: sanitizeLeagueName(opts.name ?? ""),
    rules: makeDuelRules({ mode: "classic", rerolls: opts.rerolls, showOverall: opts.showOverall, region: opts.region }, seed),
    format: normalizeFormat(opts.format ?? {}),
    maxTeams: Math.min(LEAGUE.maxTeams, Math.max(LEAGUE.minTeams, Math.round(opts.maxTeams ?? LEAGUE.defaultMaxTeams))),
    draftMinutes: clampIn(opts.draftMinutes ?? LEAGUE.defaultDraftMinutes, LEAGUE.draftMinutes, LEAGUE.defaultDraftMinutes),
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

/** The format as it is played with `n` teams: groups, playoff size and lengths that fit. */
export interface LeaguePlan {
  teams: number;
  /** Group sizes (empty when there is no group stage: two teams play the final only). */
  groups: number[];
  groupBestOf: number;
  /** Teams in the playoffs: 0 (the table decides), 2, 4 or 8. */
  playoffTeams: number;
  playoffBestOf: number;
  finalBestOf: number;
}

const powerOfTwoAtMost = (n: number): number => (n >= 8 ? 8 : n >= 4 ? 4 : n >= 2 ? 2 : 0);

export function planLeague(format: LeagueFormat, n: number): LeaguePlan {
  const teams = Math.max(0, Math.floor(n));
  if (teams <= 2) {
    return { teams, groups: [], groupBestOf: format.groupBestOf, playoffTeams: teams === 2 ? 2 : 0, playoffBestOf: format.playoffBestOf, finalBestOf: format.finalBestOf };
  }
  const two = format.groups === 2 && teams >= LEAGUE.twoGroupsFrom;
  const groups = two ? [Math.ceil(teams / 2), Math.floor(teams / 2)] : [teams];
  let playoffTeams = format.playoffTeams;
  if (two) {
    // Two groups always end in playoffs (at least the two winners meet), never wider than both groups give.
    playoffTeams = Math.max(2, playoffTeams);
    while (playoffTeams / 2 > Math.min(...groups)) playoffTeams /= 2;
  } else if (playoffTeams > 0) {
    playoffTeams = Math.min(playoffTeams, powerOfTwoAtMost(teams));
  }
  return { teams, groups, groupBestOf: format.groupBestOf, playoffTeams, playoffBestOf: format.playoffBestOf, finalBestOf: format.finalBestOf };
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
