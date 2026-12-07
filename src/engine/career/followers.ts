/**
 * rc.4 F5 (R411–R414): the followers as a bounded number that seeks a target. Pure.
 *
 * rc.3 moved the followers by a percentage per series, title and post
 * (fanFeed.followersMove) with no reference and no ceiling: a dynasty
 * compounded them about x10 a season, into the trillions; and a takeover
 * started at the same few hundred as a garage club, because the feed began
 * at its first finished event (the view showed 0 until then).
 *
 * Now the org has a TARGET, read from what it is (CAREER_FEED.bounded):
 * its size (a real org's dataset identity level; a founded club grows one
 * from its titles, up to the biggest real org's), its squad's standing in
 * its region, its reputation, its recent titles and its region's market. The
 * followers relax toward the target week by week, and results and posts move
 * them around it, never out of the band, never past the ceiling.
 * store/fanFeedFlow.ts reads the save into a FollowersInput and stores the
 * number; nothing here reads a save.
 */
import { CAREER_FEED } from "@/config/balance";
import type { Region } from "../types";

const B = CAREER_FEED.bounded;

/** A real org's size: its dataset identity level (orgs.json `buffLevel`). */
export type OrgSize = keyof typeof B.size;

export interface FollowersInput {
  /** A real org's size; null for a founded club. */
  orgSize: OrgSize | null;
  region: Region;
  reputation: number;
  /** The squad's rating rank in its region: 0 the weakest, 1 the best. */
  standing: number;
  /** The career's titles (a founded club's legacy). */
  titles: { regional: number; major: number; worlds: number };
  /** Titles this season and last season ("big" = Major or Worlds). */
  recent: { now: { regional: number; big: number }; last: { regional: number; big: number } };
}

const clamp01 = (x: number) => Math.max(0, Math.min(1, Number.isFinite(x) ? x : 0));

/** The size a founded club has grown from its titles: 1 with none, toward `legacy.max`. */
export function legacySizeOf(titles: FollowersInput["titles"]): number {
  const L = B.legacy;
  const points = Math.max(0, titles.regional) * L.regional + Math.max(0, titles.major) * L.major + Math.max(0, titles.worlds) * L.worlds;
  return Math.pow(L.max, 1 - Math.exp(-points / L.scale));
}

/** The followers the org is worth today (an integer between `floor` and `ceiling`). */
export function followersTargetOf(input: FollowersInput): number {
  const size = Math.max(input.orgSize ? B.size[input.orgSize] : 1, legacySizeOf(input.titles));
  const standing = Math.pow(B.standing.top, clamp01(input.standing));
  const reputation = Math.pow(B.reputation.at100, clamp01(input.reputation / 100));
  const titlesOf = (t: { regional: number; big: number }) => Math.max(0, t.regional) * B.hype.regional + Math.max(0, t.big) * B.hype.big;
  const hype = Math.min(B.hype.max, 1 + titlesOf(input.recent.now) + B.hype.lastSeason * titlesOf(input.recent.last));
  const region = (B.region as Record<string, number>)[input.region] ?? 1;
  const raw = B.base * size * standing * reputation * hype * region;
  return Math.round(Math.max(B.floor, Math.min(B.ceiling, raw)));
}

/** The followers `weeks` later with no news: each week closes a share of the (log) gap to the target. */
export function followersRelaxed(current: number, target: number, weeks: number): number {
  if (!(weeks > 0) || current === target) return current;
  const x = Math.log(Math.max(1, current));
  const t = Math.log(Math.max(1, target));
  const rate = current < target ? B.relax.up : B.relax.down;
  return Math.round(Math.exp(t + (x - t) * Math.pow(1 - rate, weeks)));
}

/** The band a move cannot push the followers out of. */
export function followersBandOf(target: number): { lo: number; hi: number } {
  return { lo: Math.max(B.floor, Math.round(target / B.band.below)), hi: Math.min(B.ceiling, Math.round(target * B.band.above)) };
}

/**
 * A result or a post moves the followers by `pct` (relative) around the
 * target: in full toward it or at it, less the further past it they already
 * are in the move's direction, nothing at the band's edge. At least
 * `followers.minStep` when it moves at all. A move never pushes them out of
 * the band (a number already outside it is not snapped: time brings it in).
 */
export function followersBumped(current: number, target: number, pct: number): number {
  if (pct === 0) return current;
  const up = pct > 0;
  const x = Math.log(Math.max(1, current));
  const t = Math.log(Math.max(1, target));
  const room = Math.log(up ? B.band.above : B.band.below);
  const past = up ? x - t : t - x;
  const head = clamp01(1 - Math.max(0, past) / room);
  if (head === 0) return current;
  const min = CAREER_FEED.followers.minStep;
  const step = Math.round(Math.exp(x + Math.log(1 + pct) * head)) - current;
  const delta = up ? Math.max(min, step) : Math.min(-min, step);
  const band = followersBandOf(target);
  const hi = Math.min(B.ceiling, Math.max(band.hi, current));
  const lo = Math.min(band.lo, current, hi);
  return Math.max(lo, Math.min(hi, current + delta));
}

/** Likes scale with this reach: (followers / reachUnit) ^ reachExp, from 1 to reachMax. */
export function likesReachOf(followers: number): number {
  return Math.min(B.reachMax, Math.max(1, Math.pow(Math.max(0, followers) / CAREER_FEED.reachUnit, B.reachExp)));
}
