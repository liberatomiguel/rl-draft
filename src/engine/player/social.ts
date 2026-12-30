/**
 * Player Career: his profile (PC137): the people who follow him, his name in the scene, and what he posts. One post a week
 * at most, of the three that fit it. How far it goes depends on the week; the bold ones are settled later, on the pitch. Pure.
 */

import { PC_SOCIAL as K } from "@/config/playerCareer";
import type { Clip, PhotoId, Post, PostId, PlayerSave, Reply } from "./types";
import { clipsOf } from "./clip";
import { weekNo } from "./calendar";
import { isSmall, weekendOf } from "./events";
import { setupTier } from "./life";
import { addFans, addMood, addRep } from "./life";
import { clampN, rngOf, round2 } from "./rand";
import { hasCoach, rivalOn } from "./team";
import { nudgeRival } from "./chat";

const now = (s: PlayerSave) => weekNo(s.clock.s, s.clock.w);
const lastRun = (s: PlayerSave) => s.runs?.filter((r) => r.w === s.clock.w - 1).at(-1) ?? null;
const met = (s: PlayerSave) => rivalOn(s) && s.rival.w + s.rival.l > 0;

/** When each one makes sense, and how much sooner it is offered than the rest. */
const WHEN: Record<PostId, (s: PlayerSave) => number> = {
  win: (s) => (lastRun(s) && lastRun(s)!.place <= 2 && lastRun(s)!.rating > 0 ? 9 : 0),
  learn: (s) => (lastRun(s) && lastRun(s)!.place >= 4 ? 5 : s.me.form <= -2 ? 4 : 0),
  call: (s) => (weekendOf(s).kind && s.clock.step < 3 ? 4 : 0),
  rival: (s) => (met(s) ? 3 : 0),
  clip: (s) => (s.known.act.includes("ranked") ? 3 : 0),
  team: (s) => (s.team ? 2.5 : 0),
  thanks: (s) => (s.me.fans >= K.thanks ? 1.6 : 0),
  setup: (s) => (setupTier(s) >= 1 ? 1.4 : 0),
  rant: (s) => (s.known.act.includes("ranked") && now(s) > 6 ? 1.4 : 0),
  day: () => 1,
};
export const POST_IDS = Object.keys(WHEN) as PostId[];

/** The three of this week, or none once he has posted. */
export function postsNow(s: PlayerSave): PostId[] {
  if (s.phase !== "week" || (s.social && s.social.at === now(s))) return [];
  const rng = rngOf(s.seed, `posts:${now(s)}`);
  const left = POST_IDS.map((id) => ({ id, w: WHEN[id](s) })).filter((x) => x.w > 0);
  // Not the same one two posts in a row, while there are others.
  const last = s.social?.posts[0]?.k;
  const pool = left.length > K.shown ? left.filter((x) => x.id !== last) : left;
  const out: PostId[] = [];
  while (out.length < K.shown && pool.length) {
    const x = rng.weightedPick(pool, (y) => y.w);
    pool.splice(pool.indexOf(x), 1);
    out.push(x.id);
  }
  return out;
}

/** What goes with the words (PC154). `v`: which of the three ways to say it. */
export interface PostExtra {
  v?: number;
  clip?: Clip;
  art?: PhotoId | "none";
}
const OWN: Partial<Record<PostId, PhotoId>> = { win: "cup", call: "cup", rival: "rival", team: "team", setup: "setup", day: "train" };

/** The photos he can post now. */
export function photosOf(s: PlayerSave): PhotoId[] {
  const run = lastRun(s);
  return [...(run && run.place <= 4 ? ["cup" as const] : []), ...(s.team ? ["team" as const] : []), "car", "train", ...(setupTier(s) >= 1 ? ["setup" as const] : []), ...(met(s) ? ["rival" as const] : [])];
}

/** How much further it goes with a clip or a picture. */
const reach = (x: Pick<Post, "clip" | "art">): number => K.with[x.clip ? "clip" : x.art && x.art !== "none" ? "photo" : "none"];

/** What it brings when it goes as posts usually go, for the button: the range of new followers and the rest. */
export function postFx(s: PlayerSave, k: PostId, extra?: PostExtra) {
  const d = K.posts[k];
  const base = (d.fans + d.pct * s.me.fans) * reach(draftOf(s, k, extra));
  return { fans: [Math.round(base * K.tier[0]), Math.round(base * K.tier[2])] as const, rep: d.rep, mood: d.mood, chem: s.team ? d.chem : 0, trust: hasCoach(s) ? d.trust : 0, later: d.later };
}

/** What it says and shows, as he sees it before it goes out. */
export function draftOf(s: PlayerSave, k: PostId, extra: PostExtra = {}): Pick<Post, "w" | "k" | "p" | "clip" | "art"> {
  const run = lastRun(s);
  const art = extra.art ?? OWN[k] ?? "none";
  const clip = extra.clip ?? (k === "clip" && !extra.art ? clipsOf(s)[0] : undefined);
  const about = k === "call" ? weekendOf(s).kind : k === "win" || k === "learn" || (!clip && art === "cup") ? (run?.k ?? null) : null;
  return {
    w: now(s),
    k,
    p: { ...(about ? { event: about } : {}), ...(run && about === run.k && k !== "call" ? { place: run.place } : {}), ...(k === "rival" ? { rival: s.rival.name } : {}), ...(k === "team" && s.team ? { team: s.team.name } : {}), v: extra.v ?? rngOf(s.seed, `words:${now(s)}:${k}`).int(0, 2) },
    ...(clip ? { clip: { ...clip } } : { art: k === "clip" && !extra.art ? "train" : art }),
  };
}

export function post(s: PlayerSave, k: PostId, extra?: PostExtra): Post | null {
  if (!postsNow(s).includes(k)) return null;
  const d = K.posts[k];
  const draft = draftOf(s, k, extra);
  const rng = rngOf(s.seed, `post:${now(s)}:${k}`);
  // In good form more people are looking.
  const viral = clampN(K.viral + s.me.form * K.perForm, 0.04, 0.35);
  const roll = rng.next();
  const tier = roll < viral ? 2 : roll > 1 - K.quiet ? 0 : 1;
  const fans = addFans(s, (d.fans + d.pct * s.me.fans) * reach(draft) * K.tier[tier] * rng.range(0.85, 1.15));
  const rep = addRep(s, d.rep);
  addMood(s, d.mood);
  if (s.team) s.team.chem = clampN(s.team.chem + d.chem, 0, 100);
  if (s.team && hasCoach(s)) s.team.trust = clampN(s.team.trust + d.trust, 0, 100);
  const social = (s.social ??= { at: -1, posts: [] });
  const x: Post = {
    ...draft,
    tier,
    fans,
    rep: round2(rep),
    likes: Math.max(3, Math.round((s.me.fans * K.likes + 4) * [0.5, 1, 4][tier] * rng.range(0.8, 1.2))),
    ...(d.later ? { open: k === "rival" ? `${s.rival.w}-${s.rival.l}` : "week" } : {}),
  };
  social.at = now(s);
  social.posts = [x, ...social.posts].slice(0, K.keep);
  if (k === "rival") nudgeRival(s);
  return x;
}

/** Sunday night: what he said out loud comes back to him. A post about the weekend is settled by it, one about his rival when they meet. */
export function settlePosts(s: PlayerSave): void {
  for (const x of s.social?.posts ?? []) {
    if (!x.open) continue;
    let won: boolean | null = null;
    if (x.open === "week") {
      const run = s.runs?.filter((r) => r.w === s.clock.w && !r.side && r.rating > 0).at(-1);
      won = run ? run.through === true || (run.k !== "qualifier" && (run.place === 1 || (!isSmall(run.k) && run.place === 2))) : false;
    } else {
      const [w, l] = x.open.split("-").map(Number);
      if (s.rival.w > w || s.rival.l > l) won = s.rival.w - w > s.rival.l - l;
      else if (now(s) - x.w >= K.patience) {
        delete x.open;
        continue;
      }
    }
    if (won === null) continue;
    delete x.open;
    const f = K.end[won ? "won" : "lost"];
    const fans = addFans(s, f.fans + f.pct * s.me.fans);
    const rep = round2(addRep(s, f.rep));
    addMood(s, f.mood);
    if (s.team && hasCoach(s)) s.team.trust = clampN(s.team.trust + f.trust, 0, 100);
    x.end = { won, fans, rep };
    s.social!.fresh = true;
  }
}
export function seeSocial(s: PlayerSave): void {
  if (s.social) delete s.social.fresh;
}

/** His name in the scene: 0 to 6. */
export const repLevel = (rep: number): number => K.rep.filter((n) => rep >= n).length - 1;
export const repNext = (rep: number): number | null => K.rep[repLevel(rep) + 1] ?? null;

/** A like under somebody else's post, or taken back. */
export function likePost(s: PlayerSave, id: string): void {
  const x = (s.social ??= { at: -1, posts: [] });
  const had = x.liked ?? [];
  x.liked = had.includes(id) ? had.filter((y) => y !== id) : [id, ...had].slice(0, K.reply.liked);
}

/** One of the two answers to somebody else's post: once each, and one a week does something for his name. */
export function replyTo(s: PlayerSave, id: string, r: 0 | 1): Reply | null {
  const x = (s.social ??= { at: -1, posts: [] });
  if (x.replies?.some((y) => y.id === id)) return null;
  const out: Reply = { id, r };
  if (x.said !== now(s)) {
    x.said = now(s);
    if (r === 0) addRep(s, K.reply.rep);
    addMood(s, K.reply.mood);
    out.fans = addFans(s, (K.reply.fans + K.reply.pct * s.me.fans) * (r === 1 ? 1.5 : 1));
  }
  x.replies = [out, ...(x.replies ?? [])].slice(0, K.reply.keep);
  return out;
}
