/** Chats, the guide, story games, brackets, the house and his posts (PC126 to PC137). */
import { describe, expect, it } from "vitest";
import { PC_CONTENT, PC_SOCIAL, PC_TIME, PC_TRAIN } from "@/config/playerCareer";
import { DRILLS, VARIANTS, varied } from "@/config/playerDrills";
import { PLAYER_EN } from "@/content/copy.player.en";
import { PLAYER_PT } from "@/content/copy.player.pt";
import { answerChat, canWrite, chatsNow, endGuide, LESSONS, newGuide, pageShown, picksOf, rollGuide, TOPIC_IDS, unreadChats, waiting, writeTo } from "./chat";
import { createSave, type CreateInput } from "./create";
import { advance, closeWeek, dismissReport, endSession, finishAuto, playBlock, playStory, sessionGame, skipAhead } from "./flow";
import { nextMove } from "./guide";
import { heal } from "./heal";
import { buyGear, contentYield, dealSlots, moveHome } from "./life";
import { isClubName, looseNames } from "./names";
import { acceptOffer, trioOffers } from "./offers";
import { programLevel, variantNow, variantsOf } from "./programs";
import { startSeason } from "./season";
import { forecastOf, freshReels, reelWaits, reelYield, seeReels, settleReels, topicsNow } from "./studio";
import { feedOf } from "./feed";
import { post, POST_IDS, postsNow, repLevel, settlePosts } from "./social";
import { answerStory, callStory, STORIES } from "./story";
import type { Block, PlayerSave } from "./types";
import { CONTENT_KINDS, planWeek } from "./week";
import { madeCrest } from "@/components/player/crest";
import { readyCrest } from "@/components/player/team/TeamBadge";

const make = (over: Partial<CreateInput> = {}): PlayerSave =>
  createSave({ seed: 42, now: 0, name: "Kaique", country: "br", region: "SAM", archetype: "mechanical", origin: "grinder", color: "#f97316", diff: "normal", mentor: null, ...over });
const withTrio = (seed = 42): PlayerSave => {
  const s = make({ seed });
  s.path.fresh = null;
  s.offers = trioOffers(s);
  acceptOffer(s, s.offers[1].id);
  s.path.ch = 2;
  moveHome(s);
  s.path.fresh = null;
  s.meet = null;
  return s;
};
/** Lives on by itself, answering whatever asks first. */
const live = (s: PlayerSave, presses: number, each: () => void = () => {}) => {
  for (let i = 0; i < presses; i++) {
    s.path.fresh = null;
    if (s.story.pending) answerStory(s, 0);
    const { stop } = skipAhead(s, 1);
    if (stop === "cup" || stop === "official") {
      advance(s);
      finishAuto(s);
      dismissReport(s);
    }
    if (stop === "season") startSeason(s, null);
    each();
  }
};

describe("the words", () => {
  const COPY = [["en", PLAYER_EN], ["pt", PLAYER_PT]] as const;
  it.each(COPY)("%s: everything his friend, his mates and his rival say is written, with an answer for each answer", (_, C) => {
    for (const id of [...LESSONS.map((l) => l.id), ...TOPIC_IDS]) {
      const w = C.CHAT.k[id as keyof typeof C.CHAT.k];
      expect(w, id).toBeDefined();
      expect(w.m({ me: "a", event: "duel", eventName: "x", rankName: "y", team: "t", crew: "k", w: 2, l: 1, v: 1, won: 1, rank: 5, n: 3, mate: "m", up: 1 } as never).join(" "), id).not.toMatch(/undefined|NaN/);
      expect(w.c?.length ?? 0, id).toBe(picksOf(id));
      expect(w.r?.length ?? 0, id).toBe(picksOf(id));
    }
  });
  it.each(COPY)("%s: every event of the week has its question and a line for each choice", (_, C) => {
    for (const d of STORIES) {
      const w = C.STORY.s[d.id as keyof typeof C.STORY.s] as unknown as { c: readonly unknown[] };
      expect(w, d.id).toBeDefined();
      expect(w.c.length, d.id).toBe(d.choices.length);
    }
  });
  it.each(COPY)("%s: every post and every variation has its words", (_, C) => {
    for (const id of POST_IDS) {
      expect(C.SOCIAL.kind[id as keyof typeof C.SOCIAL.kind], id).toBeTruthy();
      expect(C.SOCIAL.text[id]({ eventName: "Cup", rival: "R", team: "T" }).join(" "), id).not.toMatch(/undefined/);
    }
    for (const id of Object.keys(DRILLS) as (keyof typeof DRILLS)[]) expect(C.LAB.variant[id].length).toBe(VARIANTS[id].length);
  });
});

describe("the guide", () => {
  it("shows the pages one at a time, and no page stays closed for good", () => {
    const s = withTrio();
    s.guide = newGuide();
    let most = 0;
    let last = 0;
    live(s, 120, () => {
      const open = s.guide?.open.length ?? last;
      most = Math.max(most, open - last);
      last = open;
    });
    expect(last).toBeGreaterThanOrEqual(3);
    for (const p of ["training", "ranked", "calendar", "garage", "news", "social", "rlcs", "house"]) expect(pageShown(s, p), p).toBe(true);
    expect(most).toBeLessThanOrEqual(8);
  });
  it("speaks once at a time with room between, and a save without one has every page", () => {
    const s = make();
    s.guide = newGuide();
    s.path.fresh = null;
    playBlock(s, { a: "train", p: "freeplay" }, 0.8);
    const n = s.guide.done.length;
    rollGuide(s);
    expect(s.guide.done.length).toBe(n);
    endGuide(s);
    expect(pageShown(s, "garage")).toBe(true);
  });
});

describe("how often he is interrupted (PC151)", () => {
  it("starts with training, ranked, the calendar and the garage open, and the friend sends him to ranked first", () => {
    const s = make();
    s.guide = newGuide();
    s.path.fresh = null;
    for (const p of ["training", "ranked", "calendar", "garage", "news", "social"]) expect(pageShown(s, p), p).toBe(true);
    if (s.friend) delete s.friend.talk;
    rollGuide(s);
    expect(chatsNow(s)[0]?.lines.at(-1)?.k).toBe("gRanked");
  });
  it("somebody writes now and then: weeks of silence between two, and never the same thing twice in a season", () => {
    for (const seed of [11, 12, 13]) {
      const s = withTrio(seed);
      endGuide(s);
      const start = s.clock.s * PC_TIME.weeks + s.clock.w;
      const heard = new Map<number, { k: string; w: number }>();
      live(s, 200, () => {
        for (const t of s.chats ?? []) for (const l of t.lines) if (!l.mine && !l.k.startsWith("rPost")) heard.set(l.no, { k: `${t.id}:${l.k}`, w: l.w });
      });
      const weeks = s.clock.s * PC_TIME.weeks + s.clock.w - start;
      const at = [...heard.values()].sort((a, b) => a.w - b.w);
      expect(at.length, `seed ${seed}`).toBeGreaterThan(2);
      expect(weeks / at.length, `seed ${seed}`).toBeGreaterThanOrEqual(6);
      for (let i = 1; i < at.length; i++) expect(at[i].w - at[i - 1].w).toBeGreaterThanOrEqual(4);
    }
  });
  it("in the first chapter his friend speaks of three things", () => {
    // In the first chapter he talks about three things.
    const first = make();
    first.guide = newGuide();
    live(first, 30, () => {
      if (first.path.ch === 1) expect(first.guide?.done.every((k) => /^g(Ranked|Train|Garage|Team)$/.test(k))).toBe(true);
    });
  });
});

describe("the chats", () => {
  it("come over a season, wait without stopping time, and take one answer", () => {
    const s = withTrio(7);
    endGuide(s);
    live(s, 80);
    expect(s.chats!.length).toBeGreaterThan(1);
    const t = s.chats!.find((x) => waiting(x));
    if (t) {
      expect(answerChat(s, t.id, 0)).toBe(true);
      expect(answerChat(s, t.id, 0)).toBe(false);
    }
    // A real rival never speaks, nor is a real mate given a life of his own (PC141).
    for (const x of s.chats!) if (x.id.startsWith("r:")) expect(x.lines.every((l) => l.mine || (x.who === "mate" && l.k !== "mSchool"))).toBe(true);
  });
  it("a mate who left takes his chat with him (PC149)", () => {
    const s = withTrio(3);
    s.chats = [{ id: "gone", who: "mate", n: "Old", lines: [{ no: 1, k: "mHello", w: 1 }], read: 0 }];
    expect(chatsNow(s)).toEqual([]);
    expect(unreadChats(s)).toBe(0);
  });
  it("one message to each mate a week", () => {
    const s = withTrio();
    const id = s.team!.mates[0].id;
    const chem = s.team!.chem;
    expect(writeTo(s, id, "praise")).toBe(true);
    expect(s.team!.chem).toBeGreaterThan(chem);
    expect(canWrite(s, id)).toBe(false);
  });
});

describe("the games inside an event", () => {
  const games = STORIES.flatMap((d) => d.choices.flatMap((c, i) => (c.game ? [{ id: d.id, i, bo: c.game.bo, q: c.game.q }] : [])));
  it("there are plenty", () => expect(new Set(games.map((g) => g.id)).size).toBeGreaterThanOrEqual(15));
  it.each(games)("$id is played on the stage, and then the event is settled", ({ id, i, bo, q }) => {
    const s = withTrio();
    s.story.pending = null;
    s.invite = null;
    expect(callStory(s, id)).toBe(true);
    expect(playStory(s, i)).toBe(true);
    expect(s.phase).toBe("session");
    expect(s.session!.q).toBe(q);
    for (let g = 0; g < bo && s.session!.games.length < s.session!.total; g++) sessionGame(s);
    const won = s.session!.games.filter((g) => g.line.score[0] > g.line.score[1]).length;
    expect(Math.max(won, s.session!.games.length - won)).toBe((bo + 1) / 2);
    endSession(s);
    expect(s.phase).toBe("week");
    expect(s.story.pending).toBeNull();
    expect(s.story.last).toMatchObject({ id, choice: i, won: won * 2 > bo });
  });
});

describe("the brackets", () => {
  it("every tournament he plays is kept with its rounds and its champion", () => {
    const s = withTrio(5);
    live(s, 40);
    expect(s.shows!.length).toBeGreaterThan(2);
    for (const x of s.shows!) {
      expect(x.teams[x.won]).toBeDefined();
      expect(x.rounds.length).toBeGreaterThan(0);
      for (const r of x.rounds) for (const p of r.pairs) for (const i of [p.a, p.b]) if (i >= 0) expect(x.teams[i]).toBeDefined();
    }
  });
});

describe("the house", () => {
  it("goes up with the chapter, for nothing, never down, and is not for sale", () => {
    const s = make();
    expect(s.gear.home).toBe(0);
    s.me.money = 1e6;
    expect(buyGear(s, "home")).toBe(false);
    for (const [ch, home] of [[2, 1], [3, 2], [4, 3], [5, 4], [6, 5], [8, 5]]) {
      s.path.ch = ch;
      moveHome(s);
      expect(s.gear.home).toBe(home);
    }
    s.path.ch = 2;
    moveHome(s);
    expect(s.gear.home).toBe(5);
    expect(s.me.money).toBe(1e6);
  });
  it("an old save moves on loading", () => {
    const s = withTrio();
    s.gear.home = 0;
    delete s.guide;
    delete s.chats;
    delete s.social;
    const x = heal(structuredClone(s));
    expect(x.gear.home).toBe(1);
    expect(postsNow(x).length).toBe(PC_SOCIAL.shown);
  });
});

describe("the variations", () => {
  it("open with the levels and come in turn", () => {
    const s = make();
    expect(variantsOf(s, "freeplay")).toBe(1);
    s.known.prog.freeplay = { n: PC_TRAIN.levels[2], best: 0 };
    expect(programLevel(s, "freeplay")).toBe(3);
    const seen = [0, 1, 2].map((k) => ((s.known.prog.freeplay!.n = PC_TRAIN.levels[2] + k), variantNow(s, "freeplay")));
    expect([...seen].sort()).toEqual([0, 1, 2]);
  });
  it("the base one is the game as it was", () => {
    for (const id of Object.keys(DRILLS) as (keyof typeof DRILLS)[]) {
      expect(varied(id)).toEqual(DRILLS[id]);
      expect(varied(id, 1)).not.toEqual(DRILLS[id]);
      expect(varied(id, 2)).not.toEqual(DRILLS[id]);
    }
  });
});

describe("orgs and teams without one (PC138)", () => {
  it("an org is called like one, and a team without an org never is", () => {
    const s = make();
    for (const o of Object.values(s.scene.orgs)) if (!o.real) expect(isClubName(o.n), o.n).toBe(true);
    for (const r of ["SAM", "EU", "NA", "MENA", "OCE", "APAC", "SSA"] as const) {
      const loose = looseNames(r, 42);
      expect(loose.length).toBeGreaterThan(14);
      for (const n of loose) expect(isClubName(n), n).toBe(false);
    }
    for (const o of trioOffers(s)) expect(o).toMatchObject({ org: null, wage: 0 });
  });
  it("one sponsor at a time until chapter 6", () => {
    const s = make();
    const slots = [1, 2, 3, 4, 5, 6, 7].map((ch) => ((s.path.ch = ch), dealSlots(s)));
    expect(slots).toEqual([0, 0, 0, 1, 1, 2, 3]);
  });
});

describe("the posts", () => {
  it("one a week, out of three", () => {
    const s = withTrio();
    const list = postsNow(s);
    expect(list).toHaveLength(PC_SOCIAL.shown);
    const fans = s.me.fans;
    const x = post(s, list[0])!;
    expect(s.me.fans).toBe(fans + x.fans);
    expect(postsNow(s)).toEqual([]);
    expect(post(s, list[1])).toBeNull();
    closeWeek(s);
    expect(postsNow(s)).toHaveLength(PC_SOCIAL.shown);
  });
  it.each([true, false])("what he promised is settled by the weekend: %s", (won) => {
    const s = withTrio();
    s.me.fans = 1000;
    s.me.rep = 20;
    s.social = { at: 1, posts: [{ w: 1, k: "call", tier: 1, fans: 0, rep: 0, likes: 3, p: { event: "local" }, open: "week" }] };
    s.runs = [{ k: "local", split: 0, w: s.clock.w, team: "", place: won ? 1 : 8, rating: 6.5 }];
    settlePosts(s);
    expect(s.social.posts[0].end!.won).toBe(won);
    expect(s.social.posts[0].open).toBeUndefined();
    expect(s.me.fans > 1000).toBe(won);
    expect(s.me.rep > 20).toBe(won);
    expect(s.social.fresh).toBe(true);
  });
  it("names go up with the reputation", () => {
    expect(repLevel(0)).toBe(0);
    expect(repLevel(100)).toBe(PLAYER_EN.SOCIAL.repName.length - 1);
  });
});

describe("the week and the content (PC125, PC139)", () => {
  const weeks = (s: PlayerSave, n: number) => {
    const out: Block[][] = [];
    for (let i = 0; i < n; i++) {
      planWeek(s);
      out.push(s.plan.blocks.map((b) => ({ ...b })));
      s.clock.w++;
    }
    return out;
  };
  it("a team's weeks have scrims, and never two trainings one after the other", () => {
    const s = withTrio();
    s.clock.w = 1;
    const all = weeks(s, 12);
    for (const w of all) expect(w.some((b) => b.a === "scrim")).toBe(true);
    const row = all.flat().map((b) => b.a);
    row.forEach((a, i) => i && expect(a === "train" && row[i - 1] === "train").toBe(false));
  });
  it("without the studio nobody records; with it, some weeks have a day for it", () => {
    const s = withTrio();
    s.clock.w = 1;
    expect(weeks(s, 12).flat().some((b) => b.a === "content")).toBe(false);
    s.clock.w = 1;
    s.gear.studio = 1;
    const n = weeks(s, 12).filter((w) => w.filter((b) => b.a === "content").length === 1).length;
    expect(n).toBeGreaterThanOrEqual(2);
    expect(n).toBeLessThanOrEqual(6);
  });
  it("the first day with a studio puts it forward once, and it pays what it said", () => {
    const s = withTrio();
    playBlock(s, { a: "train", p: "freeplay" });
    playBlock(s, { a: "rest" });
    s.known.act = ["train", "ranked", "team", "scrim"];
    s.clock.step = 0;
    s.story.pending = null;
    s.done = null;
    s.gear.studio = 1;
    s.me.energy = 100;
    s.plan.blocks[0] = { a: "team" };
    const m = nextMove(s);
    expect(m.k === "block" ? m.why : m.k).toBe("firstContent");
    const { money } = reelYield(s, "video");
    const had = s.me.money;
    playBlock(s, { a: "content", c: "video" });
    // Some days later, and not before (PC145).
    expect(s.me.money).toBe(had);
    expect(reelWaits(s.reels![0])).toBe(true);
    const [low, high] = forecastOf(s, "video", s.reels![0].t).money;
    s.clock.step += PC_CONTENT.wait - 1;
    settleReels(s);
    const x = s.reels![0];
    expect(s.me.money - had).toBe(x.money);
    expect(x.money).toBeCloseTo(money * PC_CONTENT.swing[PC_CONTENT.topics[x.t].swing][x.tier], -1);
    expect(x.money).toBeGreaterThanOrEqual(low);
    expect(x.money).toBeLessThanOrEqual(high);
    expect(freshReels(s)).toHaveLength(1);
    settleReels(s);
    expect(s.me.money - had).toBe(x.money);
    seeReels(s);
    expect(freshReels(s)).toHaveLength(0);
    s.story.pending = null;
    const again = nextMove(s);
    expect(again.k === "block" && again.why === "firstContent").toBe(false);
  });
  it("a live pays more, a video brings more people, teaching gives reputation", () => {
    const s = withTrio();
    const [live_, video, guide] = CONTENT_KINDS.map((k) => contentYield(s, k));
    expect(live_.money).toBeGreaterThan(video.money);
    expect(video.fans).toBeGreaterThan(live_.fans);
    expect(guide.rep).toBeGreaterThan(0);
  });
  it("the crest a name comes with is not his; the one he draws is", () => {
    const s = withTrio();
    expect(madeCrest(s.team!.name, readyCrest(s.team!.name))).toBeUndefined();
    const own = readyCrest(s.team!.name, 3);
    expect(madeCrest(s.team!.name, own)).toEqual(own);
  });
});

describe("the feed and the studio (PC142, PC145)", () => {
  it("the same week has the same posts, and every one of them has its words", () => {
    const s = withTrio(3);
    live(s, 30);
    const list = feedOf(s);
    expect(list).toEqual(feedOf(s));
    expect(list.length).toBeGreaterThan(5);
    const fun = list.filter((x) => x.k === "fun").map((x) => x.v % PLAYER_EN.SOCIAL.feed.fun().length);
    expect(new Set(fun).size).toBe(fun.length);
    for (const C of [PLAYER_EN, PLAYER_PT]) for (const x of list) expect(C.SOCIAL.feed[x.k]({ ...x.p, eventName: "x" } as never).join(" "), x.k).not.toMatch(/undefined|NaN/);
  });
  it("offers three topics, and the same one twice is worth less", () => {
    const s = withTrio(3);
    s.gear.studio = 1;
    const [a] = topicsNow(s);
    expect(topicsNow(s)).toHaveLength(3);
    const before = reelYield(s, "video", a.id).fans;
    s.reels = [{ w: 1, c: "video", t: a.id, tier: 1, money: 0, fans: 0, views: 0 }];
    const again = topicsNow(s).find((x) => x.id === a.id);
    if (again) expect(reelYield(s, "video", a.id).fans).toBeLessThan(before);
    else expect(topicsNow(s).some((x) => x.again)).toBe(false);
  });
});
