import { describe, expect, it } from "vitest";
import { PC_CLIP, PC_SOCIAL } from "@/config/playerCareer";
import { PLAYER_EN } from "@/content/copy.player.en";
import { PLAYER_PT } from "@/content/copy.player.pt";
import { clipsOf, noteClip } from "./clip";
import { createSave } from "./create";
import { canReply, feedOf, trendsOf } from "./feed";
import { playBlock, openSession, simSession, endSession, playStory } from "./flow";
import { draftOf, likePost, photosOf, post, postFx, postsNow, replyTo } from "./social";
import { STORIES } from "./story";
import type { GameLine, PlayerSave } from "./types";

const make = (seed = 3): PlayerSave => createSave({ seed, now: 0, name: "Kaique", country: "br", region: "SAM", archetype: "mechanical", origin: "grinder", color: "#f97316", diff: "normal", mentor: null });
const goal = (t: number): GameLine => ({ score: [1, 0], ot: false, rating: 1, box: [[], []], prio: "natural", stance: "balanced", ev: [{ t, k: "goal", s: 0, p: 0 }] });

describe("the network (PC154)", () => {
  it("keeps his latest goals to pick from, and an old save has the one it kept", () => {
    const s = make();
    for (let i = 1; i <= PC_CLIP.keep + 2; i++) noteClip(s, [{ line: goal(i * 10), at: { q: "3v3" } }]);
    expect(clipsOf(s).map((x) => x.t)).toEqual([60, 50, 40, 30]);
    const old = make();
    old.clip = { t: 9, score: [1, 0] };
    expect(clipsOf(old)).toEqual([old.clip]);
  });

  it("goes out with the words and the picture he chose, and a clip goes further than words", () => {
    const s = make();
    s.me.fans = 5000;
    noteClip(s, [{ line: goal(40), at: { q: "3v3" } }]);
    const k = postsNow(s)[0];
    const clip = clipsOf(s)[0];
    expect(draftOf(s, k, { v: 2, clip })).toMatchObject({ p: { v: 2 }, clip });
    expect(draftOf(s, k, { art: "none" })).toMatchObject({ art: "none" });
    expect(draftOf(s, k, { art: "car" }).clip).toBeUndefined();
    expect(postFx(s, k, { clip }).fans[1]).toBeGreaterThan(postFx(s, k, { art: "none" }).fans[1]);
    expect(photosOf(s)).toEqual(expect.arrayContaining(["car", "train"]));
    post(s, k, { v: 2, clip });
    expect(s.social!.posts[0]).toMatchObject({ clip, p: { v: 2 } });
    expect(postsNow(s)).toEqual([]);
  });

  it("likes and takes it back, and answers once: one answer a week counts", () => {
    const s = make();
    s.me.fans = 1000;
    const [a, b] = feedOf(s).filter(canReply);
    likePost(s, a.id);
    expect(s.social!.liked).toEqual([a.id]);
    likePost(s, a.id);
    expect(s.social!.liked).toEqual([]);
    const fans = s.me.fans;
    expect(replyTo(s, a.id, 0)!.fans).toBeGreaterThan(0);
    expect(s.me.fans).toBeGreaterThan(fans);
    expect(replyTo(s, a.id, 1)).toBeNull();
    const after = s.me.fans;
    if (b) expect(replyTo(s, b.id, 1)!.fans).toBeUndefined();
    expect(s.me.fans).toBe(after);
    expect(s.social!.replies!.length).toBeLessThanOrEqual(PC_SOCIAL.reply.keep);
  });

  it("has every post under its own id, two answers for each kind, and trends", () => {
    const s = make();
    s.clock.w = 20;
    const feed = feedOf(s);
    expect(new Set(feed.map((x) => x.id)).size).toBe(feed.length);
    for (const C of [PLAYER_EN, PLAYER_PT]) for (const k of Object.keys(C.SOCIAL.feed)) expect(C.SOCIAL.replies[k], k).toHaveLength(2);
    const trends = trendsOf(s);
    expect(new Set(trends.map((x) => x.kind ?? x.n)).size).toBe(trends.length);
  });
});

describe("fewer presses (PC153)", () => {
  it("what he simulates waits for nothing; what he plays has its page", () => {
    const s = make();
    playBlock(s, { a: "train", p: "freeplay" }, null);
    expect(s.done?.sim).toBe(true);
    openSession(s, "ranked", { q: "3v3" });
    simSession(s);
    expect(s.done).toMatchObject({ kind: "ranked", sim: true });
    const t = make();
    playBlock(t, { a: "train", p: "freeplay" }, 0.7);
    expect(t.done?.sim).toBeUndefined();
  });

  it("every event that is a game can be played", () => {
    for (const d of STORIES)
      d.choices.forEach((c, i) => {
        if (!c.game) return;
        const s = make(9);
        s.me.fans = 9000;
        s.story.pending = { id: d.id, p: { mate: "", team: "", rival: s.rival.name, friend: s.friend?.name ?? "", crew: "", club: "", pro: "" } };
        expect(playStory(s, i), d.id).toBe(true);
        endSession(s);
        s.session = null;
      });
  });
});
