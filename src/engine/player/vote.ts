/** Player Career: the season's vote. Everybody in the RLCS on one scale, the awards and the world's list read from it. Pure. */

import { PC_GOLDEN, PC_SEASON as P } from "@/config/playerCareer";
import type { Nominee, PlayerSave } from "./types";
import { ME } from "./types";
import { ageAt, seasonYearOf } from "./calendar";
import { rlcsReady } from "./events";
import { overallOf } from "./growth";
import { clampN, rngOf, round2 } from "./rand";
import { meanRating } from "./stats";
import { teamId } from "./team";

/** What the vote looks at, and what the list shows: the season's points, the ratings and the titles. */
const votes = (pts: number, rating: number, titles: number): number => pts * P.awardPoint + rating * P.awardRating + titles * P.awardTitle;

export type VoteRow = Nominee & { v: number; r: string; age: number; new: boolean };

/** Everybody the vote looks at: level, the points of his team and his rating on one card. */
export function voteRows(s: PlayerSave): VoteRow[] {
  const rng = rngOf(s.seed, `votes:${s.clock.s}`);
  const year = seasonYearOf(s.clock.s);
  const region = s.team?.region ?? s.me.region;
  const titlesOf = (ref: string) => s.champions.filter((c) => c.ref === ref).length;
  const mine = rlcsReady(s) && s.team!.role === "starter" && s.season.games >= PC_GOLDEN.games;
  const own = meanRating(s.season);
  const level = overallOf(s.me.attrs);
  const rows: VoteRow[] = Object.values(s.scene.orgs)
    .sort((a, b) => a.ref.localeCompare(b.ref))
    .flatMap((o) =>
      o.ids
        .filter((id) => id !== ME && s.scene.players[id])
        .map((id) => {
          const p = s.scene.players[id];
          const pts = s.table.season[o.ref] ?? 0;
          const R = P.rating;
          const swing = rng.range(-1, 1);
          const rating = round2(clampN(mine && o.ids.includes(ME) ? own + (p.o - level) * R.byOvr + swing * R.mates : R.at + (p.o - R.ovr) * R.byOvr + (pts - R.points) * R.byPoint + swing * R.swing, 4.5, 8.9));
          return { n: p.n, team: o.n, org: o.real ? o.ref : null, pts, rating, titles: titlesOf(o.ref), r: o.r, age: year - p.b, new: false, v: votes(pts, rating, titlesOf(o.ref)) };
        }),
    );
  if (mine) {
    const pts = s.table.season[teamId(s)] ?? 0;
    const rating = own;
    const titles = s.titles.filter((t) => t.s === s.clock.s && (t.kind === "regional" || t.kind === "major" || t.kind === "worlds")).length;
    rows.push({ n: s.me.name, team: s.team!.name, org: s.team!.org, me: true, pts, rating, titles, r: region, age: ageAt(s.clock.s), new: s.team!.kind === "org" && !s.history.some((h) => h.org !== null), v: votes(pts, rating, titles) });
  }
  return rows;
}

/** The first `n` of a list. `world`: only what was won on the world's stages counts, not his region's Regionals. */
export function bestOf(s: PlayerSave, rows: readonly VoteRow[], n: number, world = false): Nominee[] {
  return rows
    .map((r) => {
      // The MVPs of the events: Majors and Worlds for the world's award, his region's Regionals too for its own.
      const [regional, big] = s.table.mvps?.[r.n] ?? [0, 0];
      const mvps = (world ? 0 : regional) + big;
      return { r, mvps, v: r.v + (world ? 0 : regional) * P.awardMvp[0] + big * P.awardMvp[1] };
    })
    .sort((a, b) => b.v - a.v || a.r.n.localeCompare(b.r.n))
    .slice(0, n)
    .map(({ r: { n: name, team, org, me, pts, rating, titles }, mvps }) => ({ n: name, team, org, ...(me ? { me } : {}), pts, rating, titles, ...(mvps ? { mvps } : {}) }));
}

/** The world's best of the season so far, and where he stands (null: not in the vote yet). */
export function worldBest(s: PlayerSave, n: number = PC_GOLDEN.places): { list: Nominee[]; place: number | null; me: Nominee | null } {
  const all = bestOf(s, voteRows(s), Infinity, true);
  const at = all.findIndex((x) => x.me);
  return { list: all.slice(0, n), place: at < 0 ? null : at + 1, me: at < 0 ? null : all[at] };
}
