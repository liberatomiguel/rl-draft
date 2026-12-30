/**
 * Player Career: what other people post (PC142). Invented fans on what happened in the last weeks, read from the newsroom,
 * and a few on nothing at all. Nothing is saved: the same week always has the same posts. Pure.
 */

import { PC_FEED as K } from "@/config/playerCareer";
import type { PlayerSave, WireKind } from "./types";
import { weekNo } from "./calendar";
import { rngOf } from "./rand";
import { wireOf } from "./wire";

export type FeedKind = "fun" | "result" | "upset" | "move" | "lineup" | "eve" | "worldsOff" | "meWon" | "meOut" | "meSigned" | "meUpset" | "meLadder" | "pal";
export interface FeedPost {
  id: string;
  /** The week of the career. */
  w: number;
  k: FeedKind;
  p: Record<string, string | number>;
  /** Which of its ways to be said, and who says it. */
  v: number;
  who: number;
  /** The team it is about, for its picture. */
  ref?: { id: string | null; n: string };
  likes: number;
}

const OF: Partial<Record<WireKind, FeedKind>> = { result: "result", upset: "upset", move: "move", lineup: "lineup", eve: "eve", cupEve: "eve", worldsOff: "worldsOff", meSigned: "meSigned", meUpset: "meUpset", meLadder: "meLadder" };

/** The last weeks, newest first. */
export function feedOf(s: PlayerSave): FeedPost[] {
  const now = weekNo(s.clock.s, s.clock.w);
  const news = wireOf(s);
  const out: FeedPost[] = [];
  const start = rngOf(s.seed, "feed").int(0, 999);
  for (let w = now; w > Math.max(-1, now - K.weeks); w--) {
    const rng = rngOf(s.seed, `feed:${w}`);
    let no = 0;
    const add = (k: FeedKind, p: FeedPost["p"], v: number, likes: readonly [number, number], ref?: FeedPost["ref"], id?: string) => out.push({ ...(ref ? { ref } : {}), id: id ?? `${w}:${k}:${v}`, w, k, p, v, who: start + w * 7 + no++ * 5, likes: Math.round(likes[0] * Math.pow(likes[1] / likes[0], rng.next())) });
    const about = news
      .filter((x) => weekNo(x.s, x.w) === w)
      .flatMap((x) => {
        const k = x.k === "meResult" ? (Number(x.p.place) === 1 ? "meWon" : "meOut") : OF[x.k];
        return k ? [{ k, x }] : [];
      })
      .sort((a, b) => b.x.weight - a.x.weight)
      .slice(0, K.news);
    for (const { k, x } of about) add(k, { ...x.p, me: s.me.name }, rng.int(0, 9), x.me ? [20 + s.me.fans * 0.01, 80 + s.me.fans * 0.08] : K.likes.news, x.refs[0], x.id);
    // Two weeks in a row never have the same ones.
    for (let i = 0; i < K.fun; i++) add("fun", {}, start + w * K.fun + i, K.likes.fun);
    // His friend is on it too, now and then.
    if (s.friend && w > 1 && rngOf(s.seed, `feed:pal:${w}`).chance(K.pal)) add("pal", { me: s.me.name }, start + w, K.likes.fun);
  }
  return out;
}

/** Not every post waits for an answer: the ones about him do, his friend's, and some of the rest. */
export const canReply = (x: Pick<FeedPost, "k" | "who">): boolean => x.k === "pal" || x.k.startsWith("me") || x.who % 2 === 0;

/** What people talk about: the tournaments and the teams of the last weeks, with how many posts. */
export function trendsOf(s: PlayerSave): { kind?: string; split?: number; n: string; posts: number }[] {
  const now = weekNo(s.clock.s, s.clock.w);
  const out: ReturnType<typeof trendsOf> = [];
  for (const x of [...wireOf(s)].filter((y) => now - weekNo(y.s, y.w) < K.weeks).sort((a, b) => b.weight - a.weight)) {
    const posts = Math.round(rngOf(s.seed, `trend:${x.id}`).range(0.6, 1.4) * x.weight * 900) + 120;
    const kind = typeof x.p.kind === "string" ? x.p.kind : undefined;
    if (kind && !out.some((y) => y.kind === kind)) out.push({ kind, split: Number(x.p.split ?? 0), n: "", posts });
    const team = x.refs[0]?.n;
    if (team && !out.some((y) => y.n === team)) out.push({ n: team, posts: Math.round(posts * 0.6) });
    if (out.length >= K.trends) break;
  }
  return out.slice(0, K.trends).sort((a, b) => b.posts - a.posts);
}
