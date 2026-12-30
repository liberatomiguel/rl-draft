/**
 * Player Career: the chats (PC126). His friend shows him the game a piece at a time and opens its pages as he goes;
 * later his mates and his rival write too, and he writes to his mates. A chat never stops the week: it waits.
 * A real player speaks here only while he is on his team, about the two of them (PC141); a real rival never does.
 * The words are in the copy files under the same ids. Pure (a draft save is changed).
 */

import { PC_CHAT as K, PC_RANKED } from "@/config/playerCareer";
import type { ChatLine, ChatThread, ChatWho, GuidePage, PlayerSave, ScenePlayer, StoryFx } from "./types";
import { weekInfo, weekNo } from "./calendar";
import { isCup, isSmall, weekendOf } from "./events";
import { applyFx, callStory } from "./story";
import { friendOf, talkOf } from "./early";
import { addPrep } from "./session";
import { isReal } from "./offers";
import { peakRank } from "./ranked";
import { matesOf } from "./team";
import { rngOf, round2 } from "./rand";
import { TEAM_FOCUS } from "@/config/playerCareer";
import type { TeamFocus } from "@/config/playerCareer";

/** What an answer does: a scene's effects, the work of the team, and the one who asked getting better. */
export interface ChatFx extends StoryFx {
  prep?: Partial<Record<TeamFocus, number>>;
  /** Overall of that mate. */
  mate?: number;
  /** It brings an event of the week: a game with him. */
  calls?: string;
}
type Params = ChatLine["p"];
interface Topic {
  id: string;
  /** What it is about, from the save; null when it is not the moment. */
  when: (s: PlayerSave, t: { id: string; p?: ScenePlayer }) => Params | null;
  picks?: readonly ChatFx[];
  once?: true;
  weight?: number;
  /** About his own life: never put in the mouth of somebody real. */
  own?: true;
}
interface Lesson extends Topic {
  opens?: readonly GuidePage[];
}

const now = (s: PlayerSave) => weekNo(s.clock.s, s.clock.w);
const yes = (b: boolean, p: Params = {}): Params | null => (b ? p : null);

// ---- the guide --------------------------------------------------------------

/** The pages of the later chapters, which he brings as news; those of the first are open from the start (PC151). */
const GUIDED: readonly GuidePage[] = ["rlcs", "career", "house", "clubs", "money", "people", "content"];
/** The part of a page's opening that its chapter decides is `pages.ts`; here only whether he has been shown it. */
export const pageShown = (s: PlayerSave, page: string): boolean => !s.guide || !(GUIDED as readonly string[]).includes(page) || s.guide.open.includes(page as GuidePage) || (page === "content" && s.gear.studio > 0);

/** Every one of them is a talk: he answers, and the rest comes with the reply (PC141). */
const TALKS: readonly ChatFx[] = [{ mood: 2 }, { mood: 2 }];
/** Told once and no more (PC151): a save may still have it in a chat, waiting for his answer. */
const never = () => null;
/** In the order he tells them: the first one whose moment has come. */
export const LESSONS: readonly Lesson[] = (
  [
    // The first thing he says: go and search for a ranked. Who has already played one needs no telling.
    { id: "gRanked", when: (s) => yes(!s.known.act.includes("ranked") && now(s) < K.late) },
    { id: "gTrain", when: (s) => yes(s.known.act.includes("train") || now(s) >= K.late) },
    { id: "gMail", when: never },
    { id: "gCup", when: never, picks: [{ form: 0.5 }, { mood: 3 }] },
    { id: "gEnergy", when: never },
    { id: "gDuo", when: never, picks: [{ form: 0.5 }, { mood: 3 }] },
    { id: "gGarage", when: (s) => yes(now(s) >= 3) },
    { id: "gTrial", when: never },
    { id: "gNews", when: never },
    { id: "gSocial", when: never },
    { id: "gFormUp", when: never },
    { id: "gFormDown", when: never },
    { id: "gTeam", when: (s) => yes(s.team !== null, { team: s.team?.name ?? "" }), picks: [{ chem: 2 }, { mood: 3 }] },
    { id: "gHouse", opens: ["house"], when: (s) => yes(s.path.ch >= 2) },
    { id: "gScrim", when: never },
    { id: "gSide", when: never },
    { id: "gRlcs", opens: ["rlcs", "career"], when: (s) => yes(s.path.ch >= 2 && s.team !== null) },
    { id: "gClubs", opens: ["clubs"], when: (s) => yes(s.path.ch >= 3) },
    { id: "gMoney", opens: ["money"], when: (s) => yes(s.path.ch >= 3) },
    { id: "gStudio", opens: ["content"], when: (s) => yes(s.gear.studio > 0) },
    { id: "gPeople", opens: ["people"], when: (s) => yes(s.path.ch >= 4) },
  ] as Lesson[]
).map((l) => ({ picks: TALKS, ...l }));

/** All he says in the first chapter (PC151). */
const FIRST: readonly string[] = ["gRanked", "gTrain", "gGarage"];

export const newGuide = (): NonNullable<PlayerSave["guide"]> => ({ open: [], done: [], fresh: [], at: -99 });
/** Blocks lived: what the space between two of his lessons is counted in. */
const beat = (s: PlayerSave) => now(s) * 4 + s.clock.step;

/** He knows his way around: every page is his from here on. */
export function endGuide(s: PlayerSave): void {
  delete s.guide;
}

/** After a block and on a Monday: the pages whose moment has come, and now and then something he has to say. */
export function rollGuide(s: PlayerSave): void {
  const g = s.guide;
  const p = friendOf(s);
  if (!g || !p || talkOf(s)) return;
  // The chapters after his last one need no guide.
  if (s.path.ch > K.guideTill) return endGuide(s);
  // A page never waits for him to talk about it.
  for (const l of LESSONS) {
    const opened = (l.opens ?? []).filter((k) => !g.open.includes(k));
    if (!opened.length || !l.when(s, { id: "friend", p })) continue;
    g.open.push(...opened);
    g.fresh.push(...opened);
  }
  const since = beat(s) - g.at;
  for (const l of LESSONS) {
    if (g.done.includes(l.id) || since < (FIRST.includes(l.id) ? K.soon : K.space)) continue;
    const about = l.when(s, { id: "friend", p });
    if (!about) continue;
    // A team before the first cup: what it was about is behind him.
    g.done.push(l.id);
    g.at = beat(s);
    say(s, threadOf(s, "friend", p), l.id, about);
    return;
  }
}
/** He has been to a page that had just opened. */
export function seePage(s: PlayerSave, page: string): void {
  if (s.guide) s.guide.fresh = s.guide.fresh.filter((k) => k !== page);
}

// ---- the chats --------------------------------------------------------------

const TOPIC_OF: Record<Exclude<ChatWho, "friend">, readonly Topic[]> & { friend: readonly Topic[] } = { friend: [], mate: [], rival: [] };

/** The last event of the season, when it was last weekend. */
const lately = (s: PlayerSave) => s.runs?.filter((r) => r.w === s.clock.w - 1).at(-1) ?? null;
const lastTeamRun = (s: PlayerSave) => {
  const r = lately(s);
  return r && !isSmall(r.k) && r.rating > 0 ? r : null;
};
const together = (s: PlayerSave) => (s.team ? now(s) - weekNo(s.team.since.s, s.team.since.w) : 0);
const bigSoon = (s: PlayerSave): Params | null => {
  const k = weekendOf(s).kind;
  return k && (!isCup(k) || k === "open" || k === "rising" || k === "finals") ? { event: k } : null;
};
const titled = (s: PlayerSave) => {
  const r = lastTeamRun(s);
  return r && r.place === 1 && r.k !== "qualifier" ? { event: r.k } : null;
};

/** They met last weekend: 1 he won, 0 his friend did. */
const metFriend = (s: PlayerSave): number | null => {
  const x = s.news.find((n) => n.k === "friend");
  return x && x.s === s.clock.s && s.clock.w - x.w <= 1 ? Number(x.p.won ? 1 : 0) : null;
};

TOPIC_OF.friend = [
  { id: "fChamp", once: true, weight: 30, when: (s) => yes(s.path.ch === 1 && peakRank(s) >= PC_RANKED.partner.rank), picks: [{ mood: 4 }, { form: 0.6 }] },
  { id: "fSigned", once: true, weight: 30, when: (s) => yes(s.team?.kind === "org" && together(s) <= 4, { team: s.team?.name ?? "" }), picks: [{ mood: 6 }, { mood: 4, form: 0.5 }] },
  { id: "fBeaten", weight: 12, when: (s) => yes(metFriend(s) === 1), picks: [{ mood: 4 }, { form: 0.5 }] },
  { id: "fBeat", weight: 12, when: (s) => yes(metFriend(s) === 0), picks: [{ mood: 4 }, { form: 0.6 }] },
  { id: "fDuoWon", weight: 6, when: (s) => yes(lately(s)?.k === "duo" && lately(s)!.place === 1), picks: [{ mood: 5 }, { form: 0.8 }] },
  { id: "fDuoOut", weight: 3, when: (s) => yes(lately(s)?.k === "duo" && lately(s)!.place > 2), picks: [{ mood: 4 }, { energy: -4, attr: { offense: 0.15, defense: 0.15 } }] },
  { id: "fTitle", weight: 6, when: titled, picks: [{ mood: 5 }, { mood: 3, form: 0.5 }] },
  { id: "fRank", weight: 4, when: (s) => { const x = s.news.find((n) => n.k === "rank"); return x && x.s === s.clock.s && s.clock.w - x.w <= 1 ? { rank: Number(x.p.rank) } : null; }, picks: [{ mood: 4 }, { form: 0.6 }] },
  { id: "fDown", weight: 5, when: (s) => yes(s.me.form <= -3), picks: [{ mood: 2, calls: "friendDuel" }, { mood: 5, form: 0.8 }] },
  { id: "fRest", weight: 3, when: (s) => yes(s.me.energy < 32), picks: [{ energy: 10, mood: 3 }, { form: 0.6 }] },
  { id: "fSchool", once: true, when: (s) => yes(s.path.ch <= 2 && now(s) > 6), picks: [{ mood: 4 }, { attr: { experience: 0.25 } }] },
  { id: "fCar", once: true, when: (s) => yes(now(s) > 8), picks: [{ mood: 3 }, { mood: 3 }] },
  { id: "fCrew", once: true, weight: 2, when: (s) => yes(Boolean(s.friend?.team) && s.team !== null, { crew: s.friend?.team ?? "", team: s.team?.name ?? "" }), picks: [{ mood: 4 }, { form: 0.6 }] },
  { id: "fMajor", weight: 4, when: (s) => { const o = weekInfo(s.clock.w, s.clock.s).official; return (o === "major" || o === "worlds") && weekendOf(s).kind !== o ? { event: o } : null; }, picks: [{ mood: 4 }, { attr: { experience: 0.3 } }] },
  { id: "fDream", once: true, when: (s) => yes(now(s) > 14), picks: [{ mood: 4 }, { mood: 4 }] },
  { id: "fBet", once: true, when: (s) => yes(s.path.ch >= 2 && now(s) > 22), picks: [{ mood: 4 }, { form: 0.6 }] },
  { id: "fFar", once: true, weight: 2, when: (s) => yes(s.path.ch >= 4), picks: [{ mood: 6 }, { mood: 4, form: 0.5 }] },
  { id: "fDog", once: true, weight: 1.5, when: (s) => yes(now(s) > 30), picks: [{ mood: 4 }, { mood: 4 }] },
  { id: "fJob", once: true, weight: 1.5, when: (s) => yes(s.path.ch >= 3), picks: [{ mood: 4 }, { mood: 4 }] },
  { id: "fMove", once: true, weight: 1.5, when: (s) => yes(s.path.ch >= 4), picks: [{ mood: 4 }, { mood: 5 }] },
  { id: "fKid", once: true, weight: 2, when: (s) => yes(s.path.ch >= 5), picks: [{ mood: 6 }, { mood: 4 }] },
  { id: "fOld", once: true, weight: 2, when: (s) => yes(s.path.ch >= 6), picks: [{ mood: 5 }, { mood: 6 }] },
  { id: "fWorlds", once: true, weight: 6, when: (s) => yes(weekInfo(s.clock.w, s.clock.s).official === "worlds" && weekendOf(s).kind === "worlds"), picks: [{ mood: 6 }, { form: 1 }] },
];

TOPIC_OF.mate = [
  { id: "mHello", once: true, weight: 50, when: (s) => yes(together(s) >= 1), picks: [{ chem: 2, prep: { attack: 3 } }, { chem: 2, prep: { defence: 3 } }] },
  { id: "mTitle", weight: 8, when: titled, picks: [{ mood: 4, chem: 3 }, { form: 0.8, chem: 1 }] },
  { id: "mOut", weight: 5, when: (s) => { const r = lastTeamRun(s); return r && r.place >= 4 ? { event: r.k } : null; }, picks: [{ chem: 4 }, { chem: -1, prep: { attack: 2, defence: 2, rotation: 2 } }] },
  { id: "mBig", weight: 7, when: bigSoon, picks: [{ form: 0.8, chem: 1 }, { prep: { attack: 2, defence: 2, rotation: 2 } }] },
  { id: "mIdea", weight: 2, when: (s) => yes(s.team!.prep.rotation < 75), picks: [{ energy: -4, prep: { rotation: 6 } }, { chem: 2 }] },
  { id: "mSlump", weight: 1.5, when: (s) => yes(together(s) >= 4), picks: [{ energy: -5, chem: 3, mate: 0.25 }, { mood: 2, chem: 2 }] },
  { id: "mLate", weight: 1, when: (s) => yes(together(s) >= 3), picks: [{ chem: 2 }, { chem: -1, prep: { rotation: 3, defence: 2 } }] },
  { id: "mSchool", once: true, own: true, weight: 1, when: (s, t) => yes(together(s) >= 5 && (t.p?.b ?? 0) > 0), picks: [{ chem: 3 }, { chem: 1, form: 0.4 }] },
  { id: "mRanked", weight: 1.5, when: () => ({}), picks: [{ energy: -5, chem: 4 }, { energy: 3, chem: 1 }] },
  { id: "mName", once: true, weight: 1.5, when: (s) => yes(together(s) >= 6, { team: s.team!.name }), picks: [{ mood: 3, chem: 1 }, { chem: 2 }] },
  { id: "mQuiet", once: true, weight: 1.5, when: (s) => yes(together(s) >= 3), picks: [{ chem: 3 }, { form: 0.5 }] },
  { id: "mFood", once: true, own: true, weight: 1.5, when: (s) => yes(together(s) >= 4), picks: [{ chem: 2 }, { mood: 4, chem: 3 }] },
  { id: "mMusic", once: true, own: true, weight: 1.5, when: (s) => yes(together(s) >= 8), picks: [{ mood: 3 }, { chem: 2 }] },
  { id: "mBoost", once: true, weight: 1.5, when: (s) => yes(together(s) >= 6), picks: [{ chem: 1, prep: { rotation: 3 } }, { mood: 3, chem: 1 }] },
  { id: "mKick", once: true, weight: 1.5, when: (s) => yes(together(s) >= 10), picks: [{ energy: -4, chem: 4 }, { prep: { attack: 2, defence: 2, rotation: 2 } }] },
  { id: "mHalf", once: true, weight: 3, when: (s) => yes(together(s) >= 16, { team: s.team!.name }), picks: [{ chem: 4 }, { chem: 2, form: 0.6 }] },
];

/** The rival writes about what there is between them, once each time the count moves. */
const score = (s: PlayerSave) => `${s.rival.w}-${s.rival.l}`;
const met = (s: PlayerSave) => s.rival.w + s.rival.l > 0;
TOPIC_OF.rival = [
  { id: "rHello", once: true, weight: 50, when: (s) => yes(met(s), { won: s.rival.w > 0 ? 1 : 0 }), picks: [{ form: 0.6 }, { mood: 3 }] },
  { id: "rWon", weight: 8, when: (s) => { const t = thread(s, "rival"); const [w] = (t?.mark ?? "0-0").split("-").map(Number); return s.rival.w > w ? { w: s.rival.w, l: s.rival.l } : null; }, picks: [{ mood: 4 }, { form: 0.6 }] },
  { id: "rLost", weight: 8, when: (s) => { const t = thread(s, "rival"); const [, l] = (t?.mark ?? "0-0").split("-").map(Number); return s.rival.l > l ? { w: s.rival.w, l: s.rival.l } : null; }, picks: [{ form: 1 }, { mood: 2, attr: { experience: 0.15 } }] },
  { id: "rTitle", weight: 5, when: (s) => (met(s) ? titled(s) : null), picks: [{ mood: 4 }, { form: 0.5 }] },
  { id: "rBig", weight: 4, when: (s) => { const x = bigSoon(s); return met(s) && x ? x : null; }, picks: [{ form: 0.8 }, { mood: 3 }] },
  // He was named in a post: it comes with it, not by chance.
  { id: "rPost", when: () => null, picks: [{ form: 0.6 }, { mood: 3 }] },
  { id: "rRank", weight: 1.5, when: (s) => yes(met(s) && peakRank(s) >= 10), picks: [{ form: 0.6 }, { mood: 3 }] },
  { id: "rTeam", once: true, weight: 3, when: (s) => yes(met(s) && s.team?.kind === "org", { team: s.team?.name ?? "" }), picks: [{ mood: 3 }, { form: 0.6 }] },
  { id: "rPress", once: true, weight: 2, when: (s) => yes(s.rival.w + s.rival.l >= 3 && s.path.ch >= 4), picks: [{ mood: 4 }, { mood: 3, form: 0.4 }] },
  { id: "rNight", once: true, weight: 1.5, when: (s) => yes(s.rival.w + s.rival.l >= 5), picks: [{ form: 0.6 }, { mood: 4 }] },
  { id: "rOld", once: true, weight: 3, when: (s) => yes(s.rival.w + s.rival.l >= 8, { w: s.rival.w, l: s.rival.l }), picks: [{ mood: 6 }, { form: 0.8 }] },
];

const topicOf = (id: string): Topic | undefined => LESSONS.find((l) => l.id === id) ?? Object.values(TOPIC_OF).flatMap((l) => l).find((x) => x.id === id);
/** Every subject there are words for. */
export const TOPIC_IDS: readonly string[] = [...LESSONS, ...Object.values(TOPIC_OF).flat()].map((x) => x.id);
export const picksOf = (id: string): number => topicOf(id)?.picks?.length ?? 0;

const thread = (s: PlayerSave, id: string): ChatThread | undefined => s.chats?.find((t) => t.id === id);

function threadOf(s: PlayerSave, who: ChatWho, p: Pick<ScenePlayer, "id" | "n">): ChatThread {
  const id = who === "mate" ? p.id : who;
  const list = (s.chats ??= []);
  const had = thread(s, id);
  if (had) {
    had.n = p.n;
    return had;
  }
  const t: ChatThread = { id, who, n: p.n, lines: [], read: 0 };
  list.unshift(t);
  // The ones who left longest ago are forgotten.
  const here = new Set(matesOf(s).map((m) => m.id));
  while (list.length > K.threads) {
    const at = list.findLastIndex((x) => x.who === "mate" && !here.has(x.id) && x !== t);
    list.splice(at < 0 ? list.length - 1 : at, 1);
  }
  return t;
}

function say(s: PlayerSave, t: ChatThread, k: string, p: Params, mine?: true): void {
  s.chatNo = (s.chatNo ?? 0) + 1;
  t.lines.push({ no: s.chatNo, k, w: now(s), ...(p && Object.keys(p).length ? { p } : {}), ...(mine ? { mine } : {}) });
  if (t.lines.length > K.keep) {
    const cut = t.lines.length - K.keep;
    t.lines.splice(0, cut);
    t.read = Math.max(0, t.read - cut);
  }
  // The one who spoke last is on top.
  s.chats = [t, ...s.chats!.filter((x) => x !== t)];
}

/** What waits for an answer of his in a chat, or null. Only the last thing said can. */
export function waiting(t: ChatThread): ChatLine | null {
  const x = t.lines.at(-1);
  return x && !x.mine && x.pick === undefined && picksOf(x.k) > 0 ? x : null;
}
/** The chats of the people around him now: a mate who left takes his with him (PC149). */
export function chatsNow(s: PlayerSave): ChatThread[] {
  const here = new Set(matesOf(s).map((m) => m.id));
  return (s.chats ?? []).filter((t) => t.who !== "mate" || here.has(t.id));
}
export const unreadChats = (s: PlayerSave): number => chatsNow(s).filter((t) => t.read < t.lines.length).length;
/** Weeks since anybody said anything to him. */
const silence = (s: PlayerSave): number => now(s) - Math.max(-99, ...(s.chats ?? []).flatMap((t) => t.lines.filter((x) => !x.mine).map((x) => x.w)));

/** Monday, now and then (PC152): somebody around him has something to say. Something that has just happened is likelier to be talked about. */
export function rollChat(s: PlayerSave): void {
  if (s.phase !== "week" || silence(s) < K.gap) return;
  const people: { who: ChatWho; id: string; p?: ScenePlayer; n: string }[] = [
    ...(friendOf(s) ? [{ who: "friend" as const, id: "friend", p: friendOf(s)!, n: s.friend!.name }] : []),
    ...matesOf(s).filter((p) => p.id !== s.rival.id).map((p) => ({ who: "mate" as const, id: p.id, p, n: p.n })),
    ...(isReal(s.rival.id) ? [] : [{ who: "rival" as const, id: "rival", p: s.scene.players[s.rival.id], n: s.rival.name }]),
  ];
  const rng = rngOf(s.seed, `chat:${s.clock.s}:${s.clock.w}`);
  const list = people.flatMap((x) => {
    const t = thread(s, x.id);
    // He does not talk over a question of his own.
    if (t && waiting(t)) return [];
    // While his friend shows him around, that is what he writes about.
    if (x.who === "friend" && s.guide && s.path.ch === 1 && s.guide.done.length < K.lead) return [];
    return TOPIC_OF[x.who].flatMap((d) => {
      if (d.own && isReal(x.id)) return [];
      const said = s.said?.[`${x.id}:${d.id}`];
      if (said !== undefined && (d.once || now(s) - said < K.again)) return [];
      const about = d.when(s, { id: x.id, p: x.p });
      return about ? [{ x, d, about, weight: d.weight ?? 1 }] : [];
    });
  });
  if (!list.length || !rng.chance(list.some((y) => y.weight >= K.big) ? K.moment : K.chance)) return;
  const { x, d, about } = rng.weightedPick(list, (y) => y.weight);
  const t = threadOf(s, x.who, { id: x.p?.id ?? x.id, n: x.n });
  (s.said ??= {})[`${x.id}:${d.id}`] = now(s);
  if (x.who === "rival") t.mark = score(s);
  say(s, t, d.id, { ...about, v: rng.int(0, 5) });
}

/** He was talked about in public. A real one says nothing. */
export function nudgeRival(s: PlayerSave): void {
  const p = s.scene.players[s.rival.id];
  const t = thread(s, "rival");
  if (!p || isReal(p.id) || (t && (waiting(t) || now(s) - (t.lines.at(-1)?.w ?? -99) < K.gap * 2))) return;
  say(s, threadOf(s, "rival", { id: p.id, n: s.rival.name }), "rPost", { v: now(s) % 6 });
}

function feel(s: PlayerSave, t: ChatThread, fx: ChatFx): void {
  const { prep, mate, calls, ...rest } = fx;
  if (calls) callStory(s, calls);
  applyFx(s, rest);
  if (s.team && prep) for (const k of TEAM_FOCUS) if (prep[k]) addPrep(s, k, prep[k]!);
  const p = mate && s.team?.kind !== "org" ? s.team?.mates.find((m) => m.id === t.id) : undefined;
  if (p) p.o = round2(Math.max(p.o, Math.min(p.p, p.o + mate!)));
}

export function answerChat(s: PlayerSave, id: string, pick: number): boolean {
  const t = thread(s, id);
  const x = t ? waiting(t) : null;
  const fx = x ? topicOf(x.k)?.picks?.[pick] : undefined;
  if (!t || !x || !fx) return false;
  x.pick = pick;
  t.read = t.lines.length;
  feel(s, t, fx);
  return true;
}
export function readChat(s: PlayerSave, id: string): void {
  const t = thread(s, id);
  if (!t) return;
  t.read = t.lines.length;
}

// ---- what he writes to a mate -----------------------------------------------

export const WRITES = ["praise", "push", "plan"] as const;
export type Write = (typeof WRITES)[number];
const WRITE_FX: Record<Write, ChatFx> = { praise: { chem: 3 }, push: { chem: -1, mate: 0.15, prep: { attack: 1.5, defence: 1.5, rotation: 1.5 } }, plan: { chem: 1, prep: { rotation: 3 } } };
/** One message to each mate a week. */
export const canWrite = (s: PlayerSave, mate: string): boolean => {
  const t = thread(s, mate);
  return s.phase === "week" && matesOf(s).some((p) => p.id === mate) && (!t || (!waiting(t) && t.wrote !== now(s)));
};
export function writeTo(s: PlayerSave, mate: string, what: Write): boolean {
  const p = matesOf(s).find((x) => x.id === mate);
  if (!p || !canWrite(s, mate)) return false;
  const t = threadOf(s, "mate", p);
  t.wrote = now(s);
  say(s, t, what, { v: rngOf(s.seed, `write:${mate}:${now(s)}`).int(0, 2) }, true);
  t.read = t.lines.length;
  feel(s, t, WRITE_FX[what]);
  return true;
}
