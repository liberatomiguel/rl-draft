/**
 * v2.3 friends league: the league's players, from the box scores of the series
 * shown so far (Miguel, 17/12: "usar as estatísticas da carreira"). Every
 * series carries the duel's box score, which is the career's own
 * (`buildSeriesBoxScore`): goals, assists, saves, shots, points and the 0-10
 * rating per player and game, and each game's best player.
 *
 * A player is a seat's starter (`seat:index`): two friends may draft the same
 * card, and each copy keeps its own line.
 */

import { LEAGUE } from "@/config/balance";
import type { LeagueResult, LeagueSeries } from "./leagueSim";

export interface LeaguePlayerLine {
  /** `seat:index`. */
  key: string;
  seat: number;
  name: string;
  games: number;
  goals: number;
  assists: number;
  saves: number;
  shots: number;
  score: number;
  /** Mean of the per-game ratings, one decimal. */
  rating: number;
  /** Games as the game's best player. */
  mvps: number;
}

export interface LeagueLeaders {
  goals: LeaguePlayerLine | null;
  assists: LeaguePlayerLine | null;
  saves: LeaguePlayerLine | null;
  /** The best average rating among the players with enough games. */
  mvp: LeaguePlayerLine | null;
}

/** Every starter's line over the given series, best rating first. */
export function leaguePlayerLines(series: readonly LeagueSeries[]): LeaguePlayerLine[] {
  const lines = new Map<string, LeaguePlayerLine & { ratingSum: number }>();
  for (const m of series) {
    for (const side of ["a", "b"] as const) {
      const seat = side === "a" ? m.a : m.b;
      const names = m.series.sides[side].playerNames;
      for (const game of m.series.box.games) {
        game.players[side].forEach((p, i) => {
          const key = `${seat}:${i}`;
          const line = lines.get(key) ?? {
            key,
            seat,
            name: names[i] ?? "",
            games: 0,
            goals: 0,
            assists: 0,
            saves: 0,
            shots: 0,
            score: 0,
            rating: 0,
            mvps: 0,
            ratingSum: 0,
          };
          line.games += 1;
          line.goals += p.goals;
          line.assists += p.assists;
          line.saves += p.saves;
          line.shots += p.shots;
          line.score += p.score;
          line.ratingSum += p.rating;
          if (game.mvp && game.mvp.side === side && game.mvp.playerIdx === i) line.mvps += 1;
          lines.set(key, line);
        });
      }
    }
  }
  return [...lines.values()]
    .map(({ ratingSum, ...l }) => ({ ...l, rating: l.games ? Math.round((ratingSum / l.games) * 10) / 10 : 0 }))
    .sort((x, y) => y.rating - x.rating || y.score - x.score || x.key.localeCompare(y.key));
}

/** The top player by a figure (ties: rating, then points, then seat order). */
function topBy(lines: readonly LeaguePlayerLine[], pick: (l: LeaguePlayerLine) => number): LeaguePlayerLine | null {
  let best: LeaguePlayerLine | null = null;
  for (const l of lines) {
    if (pick(l) <= 0) continue;
    if (!best || pick(l) > pick(best) || (pick(l) === pick(best) && (l.rating > best.rating || (l.rating === best.rating && l.score > best.score)))) best = l;
  }
  return best;
}

/** The league's leaders: goals, assists, saves, and the best rating over enough games (LEAGUE.stats). */
export function leagueLeaders(lines: readonly LeaguePlayerLine[]): LeagueLeaders {
  const most = lines.reduce((n, l) => Math.max(n, l.games), 0);
  const enough = Math.max(1, Math.ceil(most * LEAGUE.stats.mvpMinGamesShare));
  return {
    goals: topBy(lines, (l) => l.goals),
    assists: topBy(lines, (l) => l.assists),
    saves: topBy(lines, (l) => l.saves),
    mvp: lines.find((l) => l.games >= enough) ?? null,
  };
}

/**
 * Where every team finished: the champion, the runner-up, then each playoff round's losers sharing a place
 * (the semifinal losers both third), then the teams the groups left out, by their place in the group, wins,
 * game difference and goal difference.
 */
export function finalPlacings(r: LeagueResult): { seat: number; place: number }[] {
  const out: { seat: number; place: number }[] = [];
  const placed = new Set<number>();
  const put = (seat: number, place: number) => {
    if (placed.has(seat)) return;
    placed.add(seat);
    out.push({ seat, place });
  };
  if (r.champion !== null) put(r.champion, 1);
  for (let k = r.playoffs.length - 1; k >= 0; k--) {
    const round = r.playoffs[k];
    for (const m of round) put(m.winner === m.a ? m.b : m.a, round.length + 1);
  }
  const diff = (a: number, b: number) => a - b;
  const rest = r.tables
    .flatMap((rows) => rows.map((row, pos) => ({ row, pos })))
    .filter((x) => !placed.has(x.row.seat))
    .sort(
      (x, y) =>
        x.pos - y.pos ||
        y.row.wins - x.row.wins ||
        diff(y.row.gamesFor, y.row.gamesAgainst) - diff(x.row.gamesFor, x.row.gamesAgainst) ||
        diff(y.row.goalsFor, y.row.goalsAgainst) - diff(x.row.goalsFor, x.row.goalsAgainst) ||
        x.row.seat - y.row.seat,
    );
  for (const { row } of rest) put(row.seat, placed.size + 1);
  return out;
}

/** A team's series in the order played: its group matches by matchday, then its playoff rounds. */
export function seatRoad(r: LeagueResult, seat: number): LeagueSeries[] {
  const mine = (m: LeagueSeries) => m.a === seat || m.b === seat;
  const groups = r.groupMatches.filter(mine).sort((x, y) => (x.matchday ?? 0) - (y.matchday ?? 0));
  return [...groups, ...r.playoffs.flat().filter(mine)];
}

export interface SeatRecord {
  wins: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
}

/** A team's series won and lost and its goals, over every series it played. */
export function seatRecord(r: LeagueResult, seat: number): SeatRecord {
  const out: SeatRecord = { wins: 0, losses: 0, goalsFor: 0, goalsAgainst: 0 };
  for (const m of seatRoad(r, seat)) {
    if (m.winner === seat) out.wins += 1;
    else out.losses += 1;
    const asA = m.a === seat;
    for (const game of m.series.games) {
      out.goalsFor += asA ? game.final[0] : game.final[1];
      out.goalsAgainst += asA ? game.final[1] : game.final[0];
    }
  }
  return out;
}
