/** Player Career: the season's vote. Everybody in the RLCS on one scale, the awards and the world's list read from it. Pure. */

import { PC_GOLDEN, PC_SEASON as P, PC_SIDES } from "@/config/playerCareer";
import type { ArchetypeId, EventKind, Nominee, PlayerSave } from "./types";
import { ME } from "./types";
import { ageAt, seasonYearOf } from "./calendar";
import { rlcsReady } from "./events";
import { overallOf } from "./growth";
import { clampN, rngOf, round2 } from "./rand";
import { meanRating } from "./stats";
import { teamId } from "./team";

/** What the vote looks at, and what the list shows: the season's points, the ratings and the titles, each by the size of its event. */
const votes = (pts: number, rating: number, won: readonly TitleKind[]): number => pts * P.awardPoint + rating * P.awardRating + won.reduce((v, k) => v + P.awardTitle[k], 0);
type TitleKind = keyof typeof P.awardTitle;
const counts = (k: EventKind): k is TitleKind => k in P.awardTitle;

export type VoteRow = Nominee & { v: number; r: string; age: number; new: boolean; k: ArchetypeId; o: number };

/** Everybody the vote looks at: level, the points of his team and his rating on one card. */
export function voteRows(s: PlayerSave): VoteRow[] {
  const rng = rngOf(s.seed, `votes:${s.clock.s}`);
  const year = seasonYearOf(s.clock.s);
  const region = s.team?.region ?? s.me.region;
  const wonBy = (ref: string) => s.champions.filter((c) => c.ref === ref).map((c) => c.k).filter(counts);
  const mine = rlcsReady(s) && s.team!.role === "starter" && s.season.games >= PC_GOLDEN.games;
  const own = meanRating(s.season);
  const level = overallOf(s.me.attrs);
  const rows: VoteRow[] = Object.values(s.scene.orgs)
    .sort((a, b) => a.ref.localeCompare(b.ref))
    .flatMap((o) => {
      const won = wonBy(o.ref);
      return o.ids
        .filter((id) => id !== ME && s.scene.players[id])
        .map((id) => {
          const p = s.scene.players[id];
          const pts = s.table.season[o.ref] ?? 0;
          const R = P.rating;
          const swing = rng.range(-1, 1);
          const rating = round2(clampN(mine && o.ids.includes(ME) ? own + (p.o - level) * R.byOvr + swing * R.mates : R.at + (p.o - R.ovr) * R.byOvr + (pts - R.points) * R.byPoint + swing * R.swing, 4.5, 8.9));
          return { n: p.n, team: o.n, org: o.real ? o.ref : null, pts, rating, titles: won.length, r: o.r, age: year - p.b, new: false, k: p.k, o: p.o, v: votes(pts, rating, won) };
        });
    });
  if (mine) {
    const pts = s.table.season[teamId(s)] ?? 0;
    const rating = own;
    const won = s.titles.filter((t) => t.s === s.clock.s).map((t) => t.kind).filter(counts);
    rows.push({ n: s.me.name, team: s.team!.name, org: s.team!.org, me: true, pts, rating, titles: won.length, r: region, age: ageAt(s.clock.s), new: s.team!.kind === "org" && !s.history.some((h) => h.org !== null), k: s.me.archetype, o: level, v: votes(pts, rating, won) });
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

/** The nominees for the Golden Boost of this season, once they are out. */
export const shortlistOf = (s: PlayerSave): readonly string[] | null => (s.shortlist?.s === s.clock.s ? s.shortlist.names : null);
/** The world champions' name in the vote that the ten left out: him when he won it, or their best when none of them is up (PC160). */
export function lateNominee(s: PlayerSave, champion: string): string | null {
  const names = shortlistOf(s);
  if (!names) return null;
  const side = voteRows(s).filter((r) => (r.me ? teamId(s) === champion : s.scene.orgs[champion]?.ids.some((id) => s.scene.players[id]?.n === r.n)));
  if (side.some((r) => r.me)) return names.includes(ME) ? null : ME;
  if (side.some((r) => names.includes(r.n))) return null;
  return bestOf(s, side, 1, true)[0]?.n ?? null;
}
export const isNominee = (s: PlayerSave): boolean => shortlistOf(s)?.includes(ME) === true;

/** The season's best attacker or defender: what he did a game with the ball or in his own goal, and the season he had. */
export function bestSide(s: PlayerSave, rows: readonly VoteRow[], side: "attacker" | "defender", n: number): Nominee[] {
  const D = PC_SIDES[side];
  const rng = rngOf(s.seed, `${side}:${s.clock.s}`);
  const mine = (side === "attacker" ? s.season.goals : s.season.saves) / Math.max(1, s.season.games);
  return rows
    .map((r) => {
      const swing = rng.range(-1, 1);
      const per = round2(r.me ? mine : Math.max(0.2, D.at + (r.o - 90) * D.byOvr + D.lean[r.k] + swing * D.swing));
      return { r, per, v: per * PC_SIDES.worth + r.v * PC_SIDES.season };
    })
    .sort((a, b) => b.v - a.v || a.r.n.localeCompare(b.r.n))
    .slice(0, n)
    .map(({ r: { n: name, team, org, me, pts, rating, titles }, per }) => ({ n: name, team, org, ...(me ? { me } : {}), pts, rating, titles, per }));
}

/** The world's best of the season so far, and where he stands (null: not in the vote yet). */
export function worldBest(s: PlayerSave, n: number = PC_GOLDEN.places): { list: Nominee[]; place: number | null; me: Nominee | null } {
  const votes = bestOf(s, voteRows(s), Infinity, true);
  // Once the nominees are out, the award is between them: Worlds decides which, and nobody else can pass them.
  const names = shortlistOf(s);
  const up = (x: Nominee) => names !== null && names.includes(x.me ? ME : x.n);
  const all = names ? [...votes.filter(up), ...votes.filter((x) => !up(x))] : votes;
  const at = all.findIndex((x) => x.me);
  return { list: all.slice(0, n), place: at < 0 ? null : at + 1, me: at < 0 ? null : all[at] };
}
