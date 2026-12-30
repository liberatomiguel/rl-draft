/** Player Career: day one. Pure. */

import { GEAR_IDS, NATURAL, ORIGINS, PC_CREATE as P, PC_RANKED, QUEUES, type GearId, type OriginId, type QueueId } from "@/config/playerCareer";
import type { ArchetypeId, PcDifficulty, PlayerSave, QueueLine, Region, StatKey } from "./types";
import { newGarage } from "./garage";
import { overallOf, peakAgeOf, startAttrs } from "./growth";
import { makeFriend } from "./early";
import { bestPlay } from "./match";
import { news } from "./news";
import { rngOf } from "./rand";
import { newQueue, rankIndexOf } from "./ranked";
import { buildScene, makePlayer, rivalOverall } from "./scene";
import { emptyStats } from "./stats";
import { SAGA } from "@/config/sagas";
import type { SagaDraft } from "@/engine/sagas/types";
import { ageAt } from "./calendar";
import { sagaBegins } from "./saga";

export interface CreateInput {
  seed: number;
  now: number;
  name: string;
  country: string;
  region: Region;
  archetype: ArchetypeId;
  origin: OriginId;
  color: string;
  diff: PcDifficulty;
  mentor: string | null;
  dream?: string | null;
  /** The world, the story and the champion this career starts with. */
  saga?: SagaDraft;
}

export const cleanName = (n: string): string => n.replace(/\s+/g, " ").trim().slice(0, P.nameMax);
export const nameOk = (n: string): boolean => cleanName(n).length >= P.nameMin;

/** The big games of a night on the stage, every game of an event. */
export const newView = (): PlayerSave["view"] => ({ ranked: "quick", scrim: "quick", cup: "quick", official: "quick", pace: { ranked: "key", scrim: "key", cup: "all", official: "all" }, speed: 1.5, replays: true });

export function createSave(i: CreateInput): PlayerSave {
  const o = ORIGINS[i.origin];
  const attrs = startAttrs(i.archetype);
  for (const [k, v] of Object.entries(o.stat ?? {})) attrs[k as StatKey] += v ?? 0;
  const scene = buildScene(i.seed);
  const name = cleanName(i.name);
  const rival = makePlayer(scene, i.seed, i.region, rivalOverall(i.seed, 0), 13, 0, rngOf(i.seed, "rival"), [name]);
  scene.players[rival.id] = rival;
  const friend = makeFriend(scene, i.seed, i.region, [name, rival.n]);
  const s: PlayerSave = {
    v: 1,
    seed: i.seed,
    createdAt: i.now,
    startOvr: overallOf(attrs),
    diff: i.diff,
    phase: "week",
    me: {
      name,
      country: i.country,
      region: i.region,
      archetype: i.archetype,
      origin: i.origin,
      color: i.color,
      attrs,
      energy: P.energy,
      form: 0,
      mood: P.mood,
      rep: 0,
      fans: P.fans + (o.fans ?? 0),
      money: P.money,
      q: Object.fromEntries(QUEUES.map((q) => [q, newQueue(PC_RANKED.start[q] + (o.mmr ?? 0))])) as Record<QueueId, QueueLine>,
      peakOvr: overallOf(attrs),
      traits: [],
      mechs: {},
      sign: null,
      out: 0,
      peakAge: peakAgeOf(i.seed),
    },
    clock: { s: 0, w: 1, step: 0 },
    path: { ch: 1, done: [], fresh: 1, at: [{ n: 1, s: 0, w: 1 }] },
    plan: { blocks: [{ a: "train" }, { a: "ranked", q: "3v3" }, { a: "train" }], own: false, mech: null, focus: "auto", weekend: "auto", autoRest: true, call: { stance: NATURAL.stance, prio: bestPlay({ attrs, ovr: overallOf(attrs), mechs: [], sign: null, arch: i.archetype }) } },
    known: { act: [], prog: {} },
    view: { ...newView(), ranks: Object.fromEntries(QUEUES.map((q) => [q, rankIndexOf(q, PC_RANKED.start[q] + (o.mmr ?? 0))])) as Record<QueueId, number> },
    team: null,
    offers: [],
    contacts: [],
    meet: null,
    wantsOut: false,
    scene,
    table: { split: {}, season: {} },
    quali: {},
    prospect: 0,
    event: null,
    series: null,
    seriesLog: [],
    report: null,
    eventGrowth: {},
    eventConceded: 0,
    session: null,
    sessionFrom: null,
    done: null,
    log: [],
    lastLog: [],
    news: [],
    nextNews: 1,
    readNews: 0,
    ledger: [],
    story: { pending: null, seen: {}, cd: 1, last: null },
    rival: { id: rival.id, name: rival.n, w: 0, l: 0 },
    friend,
    guide: { open: [], fresh: [], done: [], at: -99 },
    gear: noGear(),
    garage: newGarage(i.color),
    lux: [],
    staff: [],
    deals: { offers: [], live: [] },
    biz: {},
    mentor: i.mentor,
    scouts: { dream: i.dream ?? null, tryAt: 0 },
    campAt: -99,
    proRegional: false,
    nominated: false,
    season: emptyStats(),
    career: emptyStats(),
    titles: [],
    best: null,
    seasonBest: null,
    bests: {},
    records: {},
    curve: [[1, Math.round(overallOf(attrs) * 10) / 10]],
    history: [],
    cards: [],
    review: null,
    champions: [],
    worldsWinners: [],
    tally: {},
    asks: null,
    mail: [],
    idle: { on: true, anchor: i.now, report: null, boost: 0, mix: "both", p: null, qs: [...QUEUES], q: "3v3", all: true },
    ladder: 3,
    retired: null,
  };
  news(s, "start", { age: i.saga?.story === "lateStart" ? SAGA.story.lateAge : ageAt(0) });
  if (i.saga) sagaBegins(s, i.saga);
  return s;
}

export const noGear = (): Record<GearId, number> => Object.fromEntries(GEAR_IDS.map((id) => [id, 0])) as Record<GearId, number>;
