/**
 * Player Career: the tournaments kept with their bracket (PC132): every Major and Worlds, the regionals of his region
 * and the last cups he played. A Major or a Worlds he is not in is shown when the week closes: who won it, and how. Pure.
 */

import { PC_SHOW as K } from "@/config/playerCareer";
import type { EventState, MvpRow, PlayerSave, Region, Show } from "./types";
import { standing } from "./bracket";

const isBig = (k: string) => k === "major" || k === "worlds";

/** Keep an event that is over. `row`: its best player. */
export function keepShow(s: PlayerSave, ev: EventState, region: Region | null, row?: MvpRow): void {
  const won = standing(ev)[0];
  const org = s.scene.orgs[won.id];
  const mine = ev.mine >= 0 && ev.teams[ev.mine].id === won.id;
  const names = !mine && org ? org.ids.flatMap((id) => s.scene.players[id]?.n ?? []) : [];
  const show: Show = {
    key: ev.key,
    kind: ev.kind,
    split: ev.split,
    s: s.clock.s,
    w: s.clock.w,
    ...(region ? { region } : {}),
    teams: ev.teams.map((t) => ({ id: t.id, n: t.n, r: t.r })),
    mine: ev.mine,
    rec: ev.rec.map((r) => [...r]),
    rounds: ev.rounds.map((r) => ({ k: r.k, n: r.n, pairs: r.pairs.map((p) => ({ ...p })) })),
    won: ev.teams.findIndex((t) => t.id === won.id),
    ...(names.length ? { names: names.slice(0, 3) } : {}),
    ...(row ? { mvp: { n: row.n, team: row.team, rating: row.rating } } : {}),
  };
  const list = [show, ...(s.shows ?? []).filter((x) => x.key !== show.key)];
  // The big ones stay longest; of the rest only the latest.
  const big = list.filter((x) => isBig(x.kind)).slice(0, K.big);
  const rest = list.filter((x) => !isBig(x.kind)).slice(0, K.rest);
  s.shows = list.filter((x) => big.includes(x) || rest.includes(x));
  // One he watched from home: it is told when the week closes.
  if (isBig(ev.kind) && ev.mine < 0) s.watch = show.key;
}

export const showOf = (s: PlayerSave, key: string | undefined): Show | null => s.shows?.find((x) => x.key === key) ?? null;
/** The one of that week: his region's, or the world's. */
export const showAt = (s: PlayerSave, w: number, kind: string | null): Show | null => s.shows?.find((x) => x.s === s.clock.s && x.w === w && x.kind === kind) ?? null;
/** The Major or the Worlds that has just been played without him. */
export const watchOf = (s: PlayerSave): Show | null => (s.watch ? showOf(s, s.watch) : null);
export function endWatch(s: PlayerSave): void {
  delete s.watch;
}
/** The final as winner, loser and score. */
export function finalOf(x: Show): { up: number; down: number; w: [number, number] } | null {
  const p = x.rounds.at(-1)?.pairs[0];
  if (!p?.w || x.rounds.at(-1)!.k !== "final") return null;
  return p.w[0] > p.w[1] ? { up: p.a, down: p.b, w: p.w } : { up: p.b, down: p.a, w: [p.w[1], p.w[0]] };
}
