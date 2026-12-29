/**
 * Player Career: the first weeks (PC84). A friend who is better than him brings him into the game and later plays
 * against him; teams without a club try him out before anybody calls. Pure (a draft save is changed).
 */

import { PC_FRIEND as F, PC_RANKED, PC_TIME, PC_TRIAL as T } from "@/config/playerCareer";
import { orgNamePoolFor } from "@/engine/career/names";
import type { PlayerSave, Region, ScenePlayer, Side } from "./types";
import { ageAt, weekNo } from "./calendar";
import { overallOf } from "./growth";
import { post, postOpen } from "./mail";
import { news } from "./news";
import { clampN, rngOf, round2 } from "./rand";
import { peakPos } from "./ranked";
import { makePlayer, seatRival, styleOf } from "./scene";
import { knownNames } from "./team";

export const FRIEND_TEAM = "friend";

// ---- the friend -------------------------------------------------------------

/** His level by season: ahead at first, and caught by whoever works more than he does. */
export function friendOverall(seed: number, s: number): number {
  const t = F.overall;
  const lean = rngOf(seed, "friendLean").range(-F.spread, F.spread);
  return round2((t[Math.min(s, t.length - 1)] ?? 84) - Math.max(0, s - t.length + 1) * 1.6 + lean);
}

/** Somebody from school, a year older, on his ladder for longer. */
export function makeFriend(scene: PlayerSave["scene"], seed: number, region: Region, taken: readonly string[]): NonNullable<PlayerSave["friend"]> {
  const p = makePlayer(scene, seed, region, friendOverall(seed, 0), PC_TIME.startAge + 1, 0, rngOf(seed, "friend"), taken);
  p.k = "playmaker";
  scene.players[p.id] = p;
  return { id: p.id, name: p.n, w: 0, l: 0, talk: "hello" };
}

export const friendOf = (s: PlayerSave): ScenePlayer | null => (s.friend ? (s.scene.players[s.friend.id] ?? null) : null);

/** He grows by his own curve, and an RLCS team signs him when he is old enough. */
export function ageFriend(s: PlayerSave, p: ScenePlayer | null, season: number): void {
  if (!p) return;
  s.scene.players[p.id] = p;
  p.o = friendOverall(s.seed, season);
  seatRival(s.scene, s.seed, p.id, season);
}

/** The first weeks went by: he has a team of his own from here on. */
export function friendJoins(s: PlayerSave): string {
  const names = orgNamePoolFor(s.me.region, s.seed, "local", 4).filter((n) => n !== s.team?.name && !s.trials?.some((t) => t.team === n));
  s.friend!.team ??= rngOf(s.seed, "friendTeam").pick(names);
  return s.friend!.team;
}

const orgOfFriend = (s: PlayerSave) => Object.values(s.scene.orgs).find((o) => s.friend && o.ids.includes(s.friend.id)) ?? null;
/** The side of a field he plays for. */
export const isFriendSide = (s: PlayerSave, id: string): boolean => id === FRIEND_TEAM || (orgOfFriend(s)?.ref === id && s.team?.org !== id);

/** His team, for an amateur cup of this level; null when he is not at it. */
export function friendSide(s: PlayerSave, level: number): Side | null {
  const p = friendOf(s);
  if (!p || !s.friend?.team || s.friend.team === s.team?.name || orgOfFriend(s) || p.o < level - F.reach) return null;
  return { id: FRIEND_TEAM, n: s.friend.team, r: s.me.region, s: round2(p.o - 0.8), st: "passing" };
}

/** He is in a call with him before anything else: the first day, until the game is played or left (PC91). */
export const talkOf = (s: PlayerSave) => (s.friend?.talk && s.phase === "week" && !s.session && !s.path.fresh && s.clock.s === 0 && s.clock.w === 1 && s.clock.step === 0 && s.log.length === 0 ? s.friend.talk : null);
export function endTalk(s: PlayerSave, aim: number): void {
  if (!s.friend?.talk) return;
  delete s.friend.talk;
  s.friend.aim = aim;
  post(s, "hello", { friend: s.friend.name, aim }, "hello");
}

// ---- the trials -------------------------------------------------------------

const wants = (s: PlayerSave) => [...(s.trials ?? [])].filter((t) => t.liked).sort((a, b) => b.rating - a.rating)[0] ?? null;
/** The team that keeps a seat for him until he is Champion. */
export const waitingTeam = (s: PlayerSave) => (s.path.ch === 1 && !s.team && !s.meet ? wants(s) : null);

/** Monday of the first chapter: a team one player short asks for a couple of games. */
export function callTrial(s: PlayerSave): void {
  if (s.team || s.meet || s.invite || s.path.ch > 1 || peakPos(s) >= PC_RANKED.partner.rank) return;
  const done = s.trials ?? [];
  const now = weekNo(s.clock.s, s.clock.w);
  if (done.length >= T.weeks.length || now < T.weeks[done.length] || now - (done.at(-1)?.w ?? -99) < T.gap) return;
  // Two that want him are enough.
  if (done.filter((t) => t.liked).length >= T.enough) return;
  const rng = rngOf(s.seed, `trial:${done.length}`);
  const o = overallOf(s.me.attrs);
  const also = [...knownNames(s)];
  const mates = T.mates.map((d) => {
    const p = makePlayer(s.scene, s.seed, s.me.region, clampN(o + d + rng.range(-0.5, 0.5), 42, 90), clampN(ageAt(s.clock.s) + rng.int(0, 3), 13, 24), s.clock.s, rng, also);
    also.push(p.n);
    return p;
  });
  const names = orgNamePoolFor(s.me.region, s.seed, "local", 4).filter((n) => n !== s.friend?.team && !done.some((t) => t.team === n));
  s.invite = { team: rng.pick(names), mates };
  postOpen(s);
}

export function passTrial(s: PlayerSave): void {
  if (s.invite) closeTrial(s, 0);
}

/** They have seen him, or he said no. A good rating keeps the seat for when he is Champion. */
export function closeTrial(s: PlayerSave, rating: number): boolean {
  const x = s.invite;
  if (!x) return false;
  const liked = rating >= T.need;
  (s.trials ??= []).push({ ...x, rating, liked, w: weekNo(s.clock.s, s.clock.w) });
  s.invite = null;
  if (rating > 0) news(s, "trial", { team: x.team, won: liked ? 1 : 0 });
  return liked;
}

/** The style a team he tried out for plays. */
export const trialStyle = (s: PlayerSave, team: string) => styleOf(s.seed, `trio:${team}`);
