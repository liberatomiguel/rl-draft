/** Player Career: the Road. Eight chapters of goals, from nobody to legend. Pure. */

import { PC_LAB, PC_RANKS } from "@/config/playerCareer";
import type { EventKind, PlayerSave } from "./types";
import { prospectPlace } from "./events";
import { addFans, pay } from "./life";
import { news } from "./news";
import { mechLevel } from "./week";

export type GoalId =
  | "rankDiamond" | "trio" | "firstCup" | "firstMech"
  | "rankChamp" | "winLocal" | "winCommunity" | "ovr58"
  | "rankGc" | "openSemi" | "winContender" | "ovr68" | "prospect20"
  | "sign" | "qualify" | "rankSsl" | "ovr76"
  | "regional8" | "regional4" | "winRegional" | "ovr83"
  | "major" | "major8" | "major4" | "fans50k" | "ovr88"
  | "worlds" | "worlds4" | "winMajor" | "winWorlds"
  | "worlds2" | "regionals5" | "mvpBig" | "ovr94" | "mastery";

export interface Goal {
  id: GoalId;
  /** Where he is and where it closes; a place counts down, so it is shown as reached or not. */
  now: (s: PlayerSave) => number;
  to: number;
  /** Shown as a yes or no instead of a bar. */
  flag?: true;
}
export interface Chapter {
  id: string;
  goals: readonly Goal[];
  /** How many of them close the chapter. */
  need: number;
  reward: { money: number; fans: number; energy: number };
}

const rank = (id: string) => PC_RANKS.find((r) => r.id === id)!.min;
const place = (kind: EventKind, p: number) => (s: PlayerSave) => ((s.bests[kind] ?? 99) <= p ? 1 : 0);
const wins = (...kinds: EventKind[]) => (s: PlayerSave) => s.titles.filter((t) => kinds.includes(t.kind)).length;
const ovr = (to: number, id: GoalId): Goal => ({ id, now: (s) => Math.floor(s.me.peakOvr), to });
const mmr = (id: GoalId, r: string): Goal => ({ id, now: (s) => s.me.peakMmr, to: rank(r) });

export const ROAD: readonly Chapter[] = [
  {
    id: "unknown",
    need: 4,
    reward: { money: 60, fans: 15, energy: 20 },
    goals: [
      mmr("rankDiamond", "diamond-1"),
      { id: "trio", now: (s) => (s.team || s.career.series > 0 ? 1 : 0), to: 1, flag: true },
      { id: "firstCup", now: (s) => Math.min(1, s.career.series), to: 1, flag: true },
      { id: "firstMech", now: (s) => (Object.keys(s.me.mechs).some((id) => mechLevel(s, id as never) >= 1) ? 1 : 0), to: 1, flag: true },
    ],
  },
  {
    id: "prospect",
    need: 4,
    reward: { money: 180, fans: 60, energy: 20 },
    goals: [mmr("rankChamp", "champion-1"), { id: "winLocal", now: wins("local", "community", "open", "contender", "finals"), to: 1, flag: true }, { id: "winCommunity", now: wins("community", "open", "contender", "finals"), to: 1, flag: true }, ovr(58, "ovr58")],
  },
  {
    id: "contender",
    need: 4,
    reward: { money: 500, fans: 250, energy: 25 },
    goals: [
      mmr("rankGc", "grand-champion-1"),
      { id: "openSemi", now: place("open", 4), to: 1, flag: true },
      { id: "winContender", now: wins("contender", "finals", "open"), to: 1, flag: true },
      { id: "prospect20", now: (s) => (prospectPlace(s.prospect) <= 20 ? 1 : 0), to: 1, flag: true },
      ovr(68, "ovr68"),
    ],
  },
  {
    id: "rookie",
    // Three of four: a pro who lives in scrims never has to grind the ladder to SSL.
    need: 3,
    reward: { money: 1500, fans: 900, energy: 25 },
    goals: [
      { id: "sign", now: (s) => (s.cards.some((c) => c.k === "debut") ? 1 : 0), to: 1, flag: true },
      { id: "qualify", now: (s) => (s.bests.regional ? 1 : 0), to: 1, flag: true },
      mmr("rankSsl", "ssl"),
      ovr(76, "ovr76"),
    ],
  },
  {
    id: "star",
    need: 4,
    reward: { money: 6000, fans: 4000, energy: 30 },
    goals: [
      { id: "regional8", now: place("regional", 8), to: 1, flag: true },
      { id: "regional4", now: place("regional", 4), to: 1, flag: true },
      { id: "winRegional", now: wins("regional"), to: 1, flag: true },
      ovr(83, "ovr83"),
    ],
  },
  {
    id: "international",
    need: 4,
    reward: { money: 20000, fans: 15000, energy: 30 },
    goals: [
      { id: "major", now: place("major", 16), to: 1, flag: true },
      { id: "major8", now: place("major", 8), to: 1, flag: true },
      { id: "major4", now: place("major", 4), to: 1, flag: true },
      { id: "fans50k", now: (s) => s.me.fans, to: 50000 },
      ovr(88, "ovr88"),
    ],
  },
  {
    id: "champion",
    need: 4,
    reward: { money: 80000, fans: 60000, energy: 40 },
    goals: [
      { id: "worlds", now: place("worlds", 16), to: 1, flag: true },
      { id: "worlds4", now: place("worlds", 4), to: 1, flag: true },
      { id: "winMajor", now: wins("major"), to: 1, flag: true },
      { id: "winWorlds", now: wins("worlds"), to: 1, flag: true },
    ],
  },
  {
    id: "legend",
    need: 5,
    reward: { money: 250000, fans: 200000, energy: 40 },
    goals: [
      { id: "worlds2", now: wins("worlds"), to: 2 },
      { id: "regionals5", now: wins("regional"), to: 5 },
      { id: "mvpBig", now: (s) => (s.titles.some((t) => t.mvp && (t.kind === "major" || t.kind === "worlds")) ? 1 : 0), to: 1, flag: true },
      { id: "mastery", now: (s) => Object.keys(s.me.mechs).filter((id) => mechLevel(s, id as never) >= PC_LAB.levels).length, to: 3 },
      ovr(94, "ovr94"),
    ],
  },
];

export const goalDone = (s: PlayerSave, id: GoalId): boolean => s.road.done.includes(id);

/** The chapter he is living (the last one stays open at the end). */
export const chapterNow = (s: PlayerSave): Chapter => ROAD[Math.min(s.road.chapters, ROAD.length - 1)];

/** Tick what has been reached, close chapters, pay them. */
export function checkRoad(s: PlayerSave): void {
  for (const c of ROAD)
    for (const g of c.goals)
      if (!s.road.done.includes(g.id) && g.now(s) >= g.to) {
        s.road.done.push(g.id);
        if (ROAD.indexOf(c) <= s.road.chapters) {
          s.road.fresh.push(g.id);
          news(s, "goal", { goal: g.id });
        }
      }
  while (s.road.chapters < ROAD.length) {
    const c = ROAD[s.road.chapters];
    if (c.goals.filter((g) => s.road.done.includes(g.id)).length < c.need) break;
    s.road.chapters += 1;
    s.road.fresh.push(`chapter:${c.id}`);
    pay(s, "goal", c.reward.money, c.id);
    addFans(s, c.reward.fans);
    s.me.energy = Math.min(100, s.me.energy + c.reward.energy);
  }
}

