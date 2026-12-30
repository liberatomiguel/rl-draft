/**
 * Player Career: the eight chapters (PC28, PC140, PC159). A chapter closes when all its goals are done, the last of them
 * the money to move to the next place; the highest one reached stays reached. The goals of every chapter count
 * from day one, so nothing done early is lost. The eighth stays open until he retires. Pure.
 */

import { LUX_IDS, PC_PATH, type CupId } from "@/config/playerCareer";
import type { EventKind, PlayerSave } from "./types";
import { overallOf } from "./growth";
import { addMood, moveHome, pay } from "./life";
import { news } from "./news";
import { legacyOf, legacyTier } from "./legacy";
import { clampN } from "./rand";
import { topPlace } from "./board";
import { peakRank } from "./ranked";
import { myTeamStrength } from "./team";

export type GoalId =
  | "firstTrain" | "firstRanked" | "firstDuel" | "champion" | "firstTrio"
  | "teamWork" | "firstSetup" | "cupRun" | "stepUp"
  | "openRun" | "reachGC" | "noticed" | "firstClub"
  | "sponsor" | "coachAsks" | "clubGoal" | "regionalTop8"
  | "reachGC2" | "regionalTop4" | "regionalFinal" | "firstMajor"
  | "regionalWin" | "nominee" | "majorTop8" | "playWorlds" | "winWorlds"
  | "majorWin" | "worldsTwice" | "seasonMvp" | "overall95" | "numberOne" | "legend"
  | "worldsFour" | "majorsEight" | "boostThree" | "regionals25" | "fullHouse" | "greatest"
  /** The money for the next place: it counts while he has it, never once and for all. */
  | "move";
/** Goals of before PC157, still in the saves that met them, and the ones that took their place. */
const WAS: Partial<Record<GoalId, string>> = { reachGC: "champion3", reachGC2: "grandChampion" };

export interface Progress {
  v: number;
  of: number;
  done: boolean;
}
export interface GoalDef {
  id: GoalId;
  at: (s: PlayerSave) => Progress;
}

const yes = (b: boolean): Progress => ({ v: b ? 1 : 0, of: 1, done: b });
const upTo = (v: number, of: number): Progress => ({ v: Math.min(v, of), of, done: v >= of });
const titles = (s: PlayerSave, k: EventKind) => s.titles.filter((t) => t.kind === k).length;
const reached = (s: PlayerSave, k: EventKind, place: number) => (s.bests[k] ?? 99) <= place;
const boosts = (s: PlayerSave) => s.history.filter((h) => h.awards.includes("mvp")).length;
const CUPS_UP: readonly CupId[] = ["community", "open", "contender", "rising", "finals", "invite"];
const pro = (s: PlayerSave) => s.team?.kind === "org" || s.history.some((h) => h.org !== null);

/** The strength at which friends who grew together are as good as an established lineup. */
const TRIO_LEVEL = 66;
export const GC = 10;
const CHAMPION = 7;
const GC2 = 11;
/** What the next chapter's place costs, or null when he stays where he is. */
export const moveCost = (n: number): number | null => PC_PATH.move[n] ?? null;
const move = (n: number): GoalDef => ({ id: "move", at: (s) => upTo(Math.max(0, s.me.money), moveCost(n)!) });

export interface ChapterDef {
  n: number;
  goals: readonly GoalDef[];
}

export const CHAPTERS: readonly ChapterDef[] = [
  {
    n: 1,
    goals: [
      { id: "firstTrain", at: (s) => yes(s.known.act.includes("train")) },
      { id: "firstRanked", at: (s) => yes(s.known.act.includes("ranked")) },
      { id: "firstDuel", at: (s) => yes(s.bests.duel !== undefined || s.path.ch > 1) },
      { id: "champion", at: (s) => ({ ...upTo(peakRank(s), CHAMPION) }) },
      { id: "firstTrio", at: (s) => yes(s.team !== null || s.path.ch > 1) },
      move(1),
    ],
  },
  {
    n: 2,
    goals: [
      { id: "teamWork", at: (s) => upTo((s.known.act.includes("team") ? 1 : 0) + (s.known.act.includes("scrim") ? 1 : 0), 2) },
      { id: "firstSetup", at: (s) => yes(Object.values(s.gear).some((v) => v > 0)) },
      { id: "cupRun", at: (s) => yes(reached(s, "local", 2) || CUPS_UP.some((k) => reached(s, k, 4))) },
      {
        id: "stepUp",
        at: (s) => {
          if (s.team && s.team.kind !== "trio") return { v: 1, of: 1, done: true };
          return upTo(Math.round(s.team ? Math.max(50, myTeamStrength(s)) : 50) - 50, TRIO_LEVEL - 50);
        },
      },
      move(2),
    ],
  },
  {
    n: 3,
    goals: [
      { id: "openRun", at: (s) => yes(reached(s, "open", 4) || reached(s, "contender", 2) || reached(s, "rising", 4) || reached(s, "finals", 4) || reached(s, "qualifier", 8)) },
      { id: "reachGC", at: (s) => upTo(peakRank(s), GC) },
      { id: "noticed", at: (s) => upTo(Math.floor(s.me.rep), PC_PATH.noticed) },
      { id: "firstClub", at: (s) => yes(pro(s)) },
      move(3),
    ],
  },
  {
    n: 4,
    goals: [
      { id: "sponsor", at: (s) => yes(s.deals.live.length > 0 || s.path.done.includes("sponsor")) },
      { id: "coachAsks", at: (s) => upTo(s.tally.asks ?? 0, PC_PATH.asks) },
      { id: "clubGoal", at: (s) => yes(s.team?.goal?.done === true) },
      { id: "regionalTop8", at: (s) => yes(s.proRegional && reached(s, "regional", 8)) },
      move(4),
    ],
  },
  {
    n: 5,
    goals: [
      { id: "reachGC2", at: (s) => upTo(peakRank(s), GC2) },
      { id: "regionalTop4", at: (s) => yes(reached(s, "regional", 4)) },
      { id: "regionalFinal", at: (s) => yes(reached(s, "regional", 2)) },
      { id: "firstMajor", at: (s) => yes(reached(s, "major", 16)) },
      move(5),
    ],
  },
  {
    n: 6,
    goals: [
      { id: "regionalWin", at: (s) => upTo(titles(s, "regional"), 1) },
      { id: "nominee", at: (s) => yes(s.nominated) },
      { id: "majorTop8", at: (s) => yes(reached(s, "major", 8)) },
      { id: "playWorlds", at: (s) => yes(reached(s, "worlds", 16)) },
      { id: "winWorlds", at: (s) => upTo(titles(s, "worlds"), 1) },
    ],
  },
  {
    n: 7,
    goals: [
      { id: "majorWin", at: (s) => upTo(titles(s, "major"), 1) },
      { id: "worldsTwice", at: (s) => upTo(titles(s, "worlds"), 2) },
      { id: "seasonMvp", at: (s) => yes(boosts(s) > 0) },
      { id: "overall95", at: (s) => upTo(Math.floor(Math.max(s.me.peakOvr, overallOf(s.me.attrs))), PC_PATH.overall) },
      { id: "numberOne", at: (s) => yes(topPlace(s)?.place === 1) },
      { id: "legend", at: (s) => upTo(legacyTier(legacyOf(s)).tier, 5) },
    ],
  },
  {
    n: 8,
    goals: [
      { id: "worldsFour", at: (s) => upTo(titles(s, "worlds"), PC_PATH.last.worlds) },
      { id: "majorsEight", at: (s) => upTo(titles(s, "major"), PC_PATH.last.majors) },
      { id: "regionals25", at: (s) => upTo(titles(s, "regional"), PC_PATH.last.regionals) },
      { id: "boostThree", at: (s) => upTo(boosts(s), PC_PATH.last.boosts) },
      { id: "fullHouse", at: (s) => upTo(s.lux.length, LUX_IDS.length) },
      { id: "greatest", at: (s) => yes(legacyTier(legacyOf(s)).next === null) },
    ],
  },
];

export const goalDone = (s: PlayerSave, id: GoalId): boolean => s.path.done.includes(id) || Boolean(WAS[id] && (s.path.done as string[]).includes(WAS[id]));
export const chapterOf = (n: number): ChapterDef => CHAPTERS[Math.min(CHAPTERS.length, Math.max(1, n)) - 1];

/** The chapter's goals with where he stands in each. */
export const chapterGoals = (s: PlayerSave, n = s.path.ch): (Progress & { id: GoalId })[] =>
  chapterOf(n).goals.map((g) => {
    const p = g.at(s);
    return { id: g.id, ...p, done: p.done || goalDone(s, g.id) };
  });

/** What puts a career from before the chapters in one of them: the furthest thing it has lived (PC140). */
const LIVED: readonly [GoalId, number][] = [["firstTrio", 2], ["stepUp", 3], ["firstClub", 4], ["regionalTop8", 5], ["firstMajor", 6], ["winWorlds", 7]];
export function placePath(s: PlayerSave): void {
  checkPath(s);
  const to = Math.max(s.path.ch, ...LIVED.filter(([id]) => goalDone(s, id)).map(([, n]) => n));
  if (to === s.path.ch) return;
  s.path.ch = to;
  s.path.fresh = to;
  moveHome(s);
  s.path.at.push({ n: to, s: s.clock.s, w: s.clock.w });
}

/** After anything that moves the career: goals reached, and the chapter they close. */
export function checkPath(s: PlayerSave): void {
  if (s.phase === "retired") return;
  for (const c of CHAPTERS)
    for (const g of c.goals) {
      if (g.id === "move" || goalDone(s, g.id) || !g.at(s).done) continue;
      s.path.done.push(g.id);
      s.me.energy = clampN(s.me.energy + PC_PATH.energy, 0, 100);
      addMood(s, PC_PATH.mood);
      news(s, "goal", { goal: g.id });
    }
  // One at a time: each has its own page, and its own rent.
  if (s.path.fresh || s.path.ch >= CHAPTERS.length || !chapterGoals(s).every((g) => g.done)) return;
  pay(s, "home", -(moveCost(s.path.ch) ?? 0), "move");
  s.path.ch += 1;
  s.path.fresh = s.path.ch;
  moveHome(s);
  s.path.at.push({ n: s.path.ch, s: s.clock.s, w: s.clock.w });
  news(s, "chapter", { n: s.path.ch });
}
