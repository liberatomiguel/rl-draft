/** Player Career: day one. Pure. */

import { ORIGINS, PC_CREATE as P, type OriginId } from "@/config/playerCareer";
import type { ArchetypeId, PcDifficulty, PlayerSave, Region, StatKey } from "./types";
import { overallOf, peakAgeOf, startAttrs } from "./growth";
import { news } from "./news";
import { checkAsks } from "./asks";
import { freshParts } from "./heal";
import { rngOf } from "./rand";
import { buildScene, makePlayer, rivalOverall } from "./scene";
import { emptyStats } from "./season";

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
}

export const cleanName = (n: string): string => n.replace(/\s+/g, " ").trim().slice(0, P.nameMax);
export const nameOk = (n: string): boolean => cleanName(n).length >= P.nameMin;

export function createSave(i: CreateInput): PlayerSave {
  const o = ORIGINS[i.origin];
  const attrs = startAttrs(i.archetype);
  for (const [k, v] of Object.entries(o.stat ?? {})) attrs[k as StatKey] += v ?? 0;
  const mmr = P.mmr + (o.mmr ?? 0);
  const scene = buildScene(i.seed);
  const name = cleanName(i.name);
  const rival = makePlayer(scene, i.seed, i.region, rivalOverall(i.seed, 0), 13, 0, rngOf(i.seed, "rival"), [name]);
  scene.players[rival.id] = rival;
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
      fans: P.fans + (o.fans ?? 0),
      money: P.money,
      mmr,
      peakMmr: mmr,
      peakOvr: overallOf(attrs),
      traits: [],
      mechs: {},
      loadout: [],
      out: 0,
      peakAge: peakAgeOf(i.seed),
    },
    clock: { s: 0, w: 1, step: 0 },
    plan: { blocks: ["train", "ranked", "rest"], focus: "auto", lab: null, weekend: "auto", autoRest: true },
    team: null,
    offers: [],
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
    log: [],
    lastLog: [],
    news: [],
    nextNews: 1,
    readNews: 0,
    ledger: [],
    story: { pending: null, seen: {}, cd: 1, last: null },
    rival: { id: rival.id, name: rival.n, w: 0, l: 0 },
    gear: { pc: 0, monitor: 0, controller: 0, chair: 0, home: 0 },
    staff: [],
    mentor: i.mentor,
    road: { done: [], chapters: 0, fresh: [] },
    season: emptyStats(),
    career: emptyStats(),
    titles: [],
    best: null,
    seasonBest: null,
    bests: {},
    history: [],
    cards: [],
    review: null,
    champions: [],
    worldsWinners: [],
    idle: { on: true, anchor: i.now, findDay: null, report: null, boost: { train: 0, lab: 0 } },
    retired: null,
    ...freshParts(),
  };
  news(s, "start", { rival: rival.n });
  checkAsks(s);
  return s;
}
