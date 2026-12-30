/**
 * Player Career: who coaches a club (PC144). The coach the dataset has beside that club in that season. A club with none
 * on record takes the one it had in the nearest season, and one that never had any, a real coach of its region who is at
 * no club at the time. After the last season of the dataset, the last one stays. Pure.
 */

import { PC_SEASONS } from "@/config/playerCareer";
import { careerLineups, coachById, lineups } from "@/data";
import { deriveSeed } from "@/engine/career/seeds";
import type { PlayerSave, Region, SceneOrg } from "./types";

export interface ClubCoach {
  /** The person, the same in every season. */
  id: string;
  n: string;
  /** Country, ISO. */
  c?: string;
}
interface Post extends ClubCoach {
  org: string;
  r: Region;
  s: number;
}

const LAST = PC_SEASONS.length - 1;
/** Every post on record in the seasons of this career. The rosters the career plays with come first: a club with two in one season has the coach of that one. */
let memo: Post[] | null = null;
function posts(): Post[] {
  if (memo) return memo;
  const at = new Map<string, number>(PC_SEASONS.map((x, i) => [x.id, i]));
  return (memo = [...new Set([...careerLineups, ...lineups])].flatMap((l): Post[] => {
    const s = at.get(l.seasonId);
    const c = l.coachId ? coachById.get(l.coachId) : undefined;
    return s === undefined || !c || l.national ? [] : [{ id: c.personId, n: c.name, c: c.country, org: l.orgId, r: l.region as Region, s }];
  }));
}
/** Coaches in one season or near it, by person. */
const NEAR = 2;

const key = (n: string) => n.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
const only = ({ id, n, c }: Post): ClubCoach => ({ id, n, c });

export function clubCoach(s: Pick<PlayerSave, "seed" | "clock" | "scene" | "me">, org: SceneOrg): ClubCoach | null {
  const now = Math.min(LAST, s.clock.s);
  const all = posts();
  const today = all.filter((x) => x.s === now);
  const own = today.filter((x) => x.org === org.ref);
  const his = own[0];
  // Somebody who plays in this world does not coach in it.
  const plays = new Set([...Object.values(s.scene.players).map((p) => key(p.n)), key(s.me.name)]);
  if (his && !plays.has(key(his.n))) return only(his);
  const busy = new Set(today.map((x) => x.id));
  const free = all.filter((x) => !busy.has(x.id) && !plays.has(key(x.n)));
  const before = free.filter((x) => x.org === org.ref).sort((a, b) => Math.abs(a.s - now) - Math.abs(b.s - now) || a.s - b.s)[0];
  if (before) return only(before);
  const near = free.filter((x) => Math.abs(x.s - now) <= NEAR);
  const local = near.filter((x) => x.r === org.r);
  const of = local.length ? local : near;
  const rank = (x: Post) => deriveSeed(s.seed, `coach:${org.ref}:${x.id}`);
  return of.length ? only([...of].sort((a, b) => rank(a) - rank(b) || a.id.localeCompare(b.id))[0]) : null;
}
