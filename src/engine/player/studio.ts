/**
 * Player Career: what he records with his studio (PC139, PC145). A format and a topic: a topic people are talking about
 * goes further, the same one twice in a row goes less, and now and then one blows up. It is out some days after he records
 * it, and pays then. Pure (a draft save is changed).
 */

import { PC_CONTENT as K, PC_TIME, type ContentKind, type ContentTopic } from "@/config/playerCareer";
import { addFans, addRep, contentYield, fansGain, pay, setupTier } from "./life";
import { clampN, rngOf } from "./rand";
import { dateOfWeek, nextWeek, weekNo } from "./calendar";
import { rivalOn } from "./team";
import type { PlayerSave, Reel } from "./types";

const now = (s: PlayerSave) => weekNo(s.clock.s, s.clock.w);
const lastRun = (s: PlayerSave) => s.runs?.filter((r) => r.w >= s.clock.w - 1).at(-1) ?? null;

/** When a topic makes sense: 1 any day, 2 the one people are talking about. */
const WHEN: Record<ContentTopic, (s: PlayerSave) => 0 | 1 | 2> = {
  cup: (s) => (lastRun(s) ? (lastRun(s)!.place <= 2 ? 2 : 1) : 0),
  stage: (s) => {
    const next = nextWeek(s.clock.w, s.clock.s, (i) => i.official === "major" || i.official === "worlds");
    return next && next.w - s.clock.w <= 1 ? 2 : 0;
  },
  move: (s) => (Object.keys(s.me.mechs).length ? 1 : 0),
  friend: (s) => (s.friend ? 1 : 0),
  team: (s) => (s.team ? 1 : 0),
  rival: (s) => (rivalOn(s) && s.rival.w + s.rival.l > 0 ? 1 : 0),
  fans: () => 1,
  car: () => 1,
  setup: (s) => (setupTier(s) >= 1 ? 1 : 0),
};
export interface TopicNow {
  id: ContentTopic;
  hot: boolean;
  /** The last one he recorded was about it. */
  again: boolean;
}

/** The three of the week, the one people are talking about first. */
export function topicsNow(s: PlayerSave): TopicNow[] {
  const rng = rngOf(s.seed, `topics:${now(s)}`);
  const last = s.reels?.[0]?.t;
  return (Object.keys(WHEN) as ContentTopic[])
    .map((id) => ({ id, v: WHEN[id](s), x: rng.next() }))
    .filter((t) => t.v > 0)
    .sort((a, b) => b.v - a.v || Number(a.id === last) - Number(b.id === last) || a.x - b.x)
    .slice(0, K.shown)
    .map((t) => ({ id: t.id, hot: t.v === 2, again: t.id === last }));
}

const worth = (t: TopicNow | undefined): number => (!t ? 1 : t.again ? K.again : t.hot ? K.hot : 1);
const swingOf = (t: ContentTopic): readonly number[] => K.swing[K.topics[t].swing];
const pick = (s: PlayerSave, t?: ContentTopic): TopicNow => {
  const list = topicsNow(s);
  return list.find((y) => y.id === t) ?? list.find((y) => !y.again) ?? list[0];
};

/** What a day of it usually brings, for the buttons and the forecast. */
export function reelYield(s: PlayerSave, c?: ContentKind, t?: ContentTopic): { money: number; fans: number; rep: number; views: number } {
  const x = contentYield(s, c);
  const topic = pick(s, t);
  const m = worth(topic);
  const k = K.topics[topic.id];
  return { money: x.money * m * k.money, fans: x.fans * m * k.fans, rep: x.rep, views: (K.views.base + s.me.fans * K.views.fans) * m * k.fans };
}

export interface Forecast {
  /** From a quiet one to one that blows up. */
  money: readonly [number, number];
  fans: readonly [number, number];
  views: readonly [number, number];
  rep: number;
  /** The chance that it blows up, 0 to 1. */
  hit: number;
}
/** What it can bring, before he records it. The roll is made with these same numbers. */
export function forecastOf(s: PlayerSave, c: ContentKind, t: ContentTopic): Forecast {
  const topic = pick(s, t);
  const x = reelYield(s, c, topic.id);
  const [low, , top] = swingOf(topic.id);
  return {
    money: [Math.round(x.money * low), Math.round(x.money * top)],
    fans: [fansGain(s, x.fans * low), fansGain(s, x.fans * top)],
    views: [Math.round(x.views * low), Math.round(x.views * top)],
    rep: x.rep,
    hit: 1 - K.odds[1] + (topic.hot ? K.luck : 0),
  };
}

/** The blocks of his life so far: what is recorded comes out some of them later. */
export const blockNo = (s: PlayerSave): number => now(s) * PC_TIME.steps + s.clock.step;
/** The date a block falls on, for the page. */
export const reelDate = (due: number): Date => {
  const w = Math.floor(due / PC_TIME.steps) - 1;
  return dateOfWeek(Math.floor(w / PC_TIME.weeks), (w % PC_TIME.weeks) + 1, Math.min(5, (due % PC_TIME.steps) * 2));
};
export const reelWaits = (x: Reel): boolean => x.due !== undefined;

export function record(s: PlayerSave, c: ContentKind = "video", t?: ContentTopic): Reel {
  const topic = pick(s, t);
  const roll = rngOf(s.seed, `reel:${now(s)}:${s.clock.step}`).next() + (topic.hot ? K.luck : 0);
  const tier = roll < K.odds[0] ? 0 : roll < K.odds[1] ? 1 : 2;
  const reel: Reel = { w: now(s), c, t: topic.id, tier, money: 0, fans: 0, views: 0, due: blockNo(s) + K.wait, usual: reelYield(s, c, topic.id) };
  const run = s.runs?.at(-1);
  if (topic.id === "cup" && run) reel.run = { k: run.k, place: run.place };
  s.reels = [reel, ...(s.reels ?? [])].slice(0, K.keep);
  return reel;
}

/** After each block: what is out by now pays. */
export function settleReels(s: PlayerSave): void {
  for (const x of [...(s.reels ?? [])].reverse()) {
    if (x.due === undefined || x.due > blockNo(s)) continue;
    const u = x.usual ?? { ...reelYield(s, x.c, x.t) };
    const m = swingOf(x.t)[x.tier];
    x.money = pay(s, "content", u.money * m);
    x.fans = addFans(s, u.fans * m);
    x.views = Math.round(clampN(u.views * m, 12, 9e6));
    if (u.rep) addRep(s, u.rep);
    delete x.due;
    delete x.usual;
    x.fresh = true;
  }
}

export const freshReels = (s: PlayerSave): Reel[] => (s.reels ?? []).filter((x) => x.fresh);
export function seeReels(s: PlayerSave): void {
  for (const x of s.reels ?? []) delete x.fresh;
}
