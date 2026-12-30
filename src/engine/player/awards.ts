/**
 * Player Career: the best player of an event. His team's ratings are the ones they
 * played; everybody else's come from their results, on the scale of the match engine. Pure.
 */

import { PC_MVP as P } from "@/config/playerCareer";
import type { EventState, MvpRow, PlayerSave, SeriesLine } from "./types";
import { sidePlayers } from "./match";
import { clampN, rngOf, round2 } from "./rand";
import { matesOf } from "./team";

/** Games a team won and lost in an event, and how strong its opponents were, game by game. */
function resultsOf(ev: EventState, i: number): { won: number; lost: number; opp: number } {
  const x = { won: 0, lost: 0, opp: 0 };
  for (const r of ev.rounds)
    for (const p of r.pairs) {
      if (!p.w || (p.a !== i && p.b !== i)) continue;
      const [us, them] = p.a === i ? p.w : [p.w[1], p.w[0]];
      x.won += us;
      x.lost += them;
      x.opp += (us + them) * ev.teams[p.a === i ? p.b : p.a].s;
    }
  const n = x.won + x.lost;
  return { ...x, opp: n ? x.opp / n : 0 };
}

const mean = (l: readonly number[]) => (l.length ? l.reduce((a, b) => a + b, 0) / l.length : 0);

/** The race for the MVP, best first; nobody wins an Open Qualifier, so it has none. `log`: his series in it. */
export function mvpRace(s: PlayerSave, ev: EventState, log: readonly SeriesLine[] = []): MvpRow[] {
  if (ev.format === "swissOnly" || ev.kind === "duel" || ev.kind === "duo") return [];
  const rng = rngOf(s.seed, `mvp:${ev.key}`);
  const rows: (MvpRow & { v: number })[] = [];
  ev.teams.forEach((t, i) => {
    const place = ev.place[i];
    if (!place || place > P.from) return;
    const add = (n: string, rating: number, me?: true) => rows.push({ n, team: t.n, id: t.real ? t.id : null, rating: round2(rating), place, ...(me ? { me } : {}), v: rating + (P.place[place] ?? 0) });
    if (i === ev.mine) {
      add(s.me.name, mean(log.map((l) => l.rating)), true);
      matesOf(s)
        .slice(0, 2)
        .forEach((p, k) => add(p.n, mean(log.map((l) => l.mr[k]))));
      return;
    }
    const { won, lost, opp } = resultsOf(ev, i);
    const n = won + lost;
    for (const p of sidePlayers(s, t)) add(p.n, clampN((won * P.won + lost * P.lost) / n + (p.o - opp) * P.gap + ((rng.next() + rng.next() + rng.next() - 1.5) / 0.5) * (P.spread / Math.sqrt(n)), 3, 9.6));
  });
  return rows
    .sort((a, b) => b.v - a.v || a.n.localeCompare(b.n))
    .slice(0, P.rows)
    .map(({ n, team, id, rating, place, me }) => ({ n, team, id, rating, place, ...(me ? { me } : {}) }));
}
