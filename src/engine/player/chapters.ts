/**
 * Player Career: the eight chapters (PC28). A chapter closes with an event of the
 * career, never with a number; the highest one reached stays reached. The goals
 * of every chapter count from day one, so nothing done early is lost. Pure.
 */

import { PC_ORG, PC_PATH, type CupId } from "@/config/playerCareer";
import type { EventKind, PlayerSave } from "./types";
import { addMood, moveHome } from "./life";
import { news } from "./news";
import { legacyOf, legacyTier } from "./legacy";
import { clampN } from "./rand";
import { topPlace } from "./board";
import { peakRank } from "./ranked";
import { myTeamStrength } from "./team";

export type GoalId =
  | "firstTrain" | "firstRanked" | "firstDuel" | "champion" | "firstTrio"
  | "teamWork" | "firstSetup" | "cupRun" | "stepUp"
  | "openRun" | "grandChampion" | "noticed" | "firstClub"
  | "sponsor" | "coachAsks" | "clubGoal" | "regionalTop8"
  | "regionalTop4" | "regionalWin" | "nominee" | "firstMajor"
  | "majorTop8" | "majorWin" | "playWorlds" | "winWorlds"
  | "worldsTwice" | "seasonMvp" | "attribute99" | "numberOne" | "legend";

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
const CUPS_UP: readonly CupId[] = ["community", "open", "contender", "rising", "finals", "invite"];
const pro = (s: PlayerSave) => s.team?.kind === "org" || s.history.some((h) => h.org !== null);

/** The strength at which friends who grew together are as good as an established lineup. */
export const TRIO_LEVEL = 66;
export const GC = 10;
const CHAMPION = 7;

export interface ChapterDef {
  n: number;
  goals: readonly GoalDef[];
  /** The goal that closes it. */
  exit: GoalId | null;
}

export const CHAPTERS: readonly ChapterDef[] = [
  {
    n: 1,
    exit: "firstTrio",
    goals: [
      { id: "firstTrain", at: (s) => yes(s.known.act.includes("train")) },
      { id: "firstRanked", at: (s) => yes(s.known.act.includes("ranked")) },
      { id: "firstDuel", at: (s) => yes(s.bests.duel !== undefined || s.path.ch > 1) },
      { id: "champion", at: (s) => ({ ...upTo(peakRank(s), CHAMPION) }) },
      { id: "firstTrio", at: (s) => yes(s.team !== null || s.path.ch > 1) },
    ],
  },
  {
    n: 2,
    exit: "stepUp",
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
    ],
  },
  {
    n: 3,
    exit: "firstClub",
    goals: [
      { id: "openRun", at: (s) => yes(reached(s, "open", 4) || reached(s, "contender", 2) || reached(s, "rising", 4) || reached(s, "finals", 4) || reached(s, "qualifier", 8)) },
      { id: "grandChampion", at: (s) => upTo(peakRank(s), GC) },
      { id: "noticed", at: (s) => upTo(Math.floor(s.me.rep), PC_ORG.rep[0]) },
      { id: "firstClub", at: (s) => yes(pro(s)) },
    ],
  },
  {
    n: 4,
    exit: "regionalTop8",
    goals: [
      { id: "sponsor", at: (s) => yes(s.deals.live.length > 0 || s.path.done.includes("sponsor")) },
      { id: "coachAsks", at: (s) => yes(s.asks?.all === true) },
      { id: "clubGoal", at: (s) => yes(s.team?.goal?.done === true) },
      { id: "regionalTop8", at: (s) => yes(s.proRegional && reached(s, "regional", 8)) },
    ],
  },
  {
    n: 5,
    exit: "firstMajor",
    goals: [
      { id: "regionalTop4", at: (s) => yes(reached(s, "regional", 4)) },
      { id: "nominee", at: (s) => yes(s.nominated) },
      { id: "regionalWin", at: (s) => upTo(titles(s, "regional"), 1) },
      { id: "firstMajor", at: (s) => yes(reached(s, "major", 16)) },
    ],
  },
  {
    n: 6,
    exit: "winWorlds",
    goals: [
      { id: "majorTop8", at: (s) => yes(reached(s, "major", 8)) },
      { id: "majorWin", at: (s) => upTo(titles(s, "major"), 1) },
      { id: "playWorlds", at: (s) => yes(reached(s, "worlds", 16)) },
      { id: "winWorlds", at: (s) => upTo(titles(s, "worlds"), 1) },
    ],
  },
  {
    n: 7,
    exit: null,
    goals: [
      { id: "worldsTwice", at: (s) => upTo(titles(s, "worlds"), 2) },
      { id: "seasonMvp", at: (s) => yes(s.history.some((h) => h.awards.includes("mvp"))) },
      { id: "attribute99", at: (s) => upTo(Math.floor(Math.max(...Object.values(s.me.attrs))), 99) },
      { id: "numberOne", at: (s) => yes(topPlace(s)?.place === 1) },
      { id: "legend", at: (s) => upTo(legacyTier(legacyOf(s)).tier, 5) },
    ],
  },
];

export const goalDone = (s: PlayerSave, id: GoalId): boolean => s.path.done.includes(id);
export const chapterOf = (n: number): ChapterDef => CHAPTERS[Math.min(CHAPTERS.length, Math.max(1, n)) - 1];

/** The chapter's goals with where he stands in each. */
export const chapterGoals = (s: PlayerSave, n = s.path.ch): (Progress & { id: GoalId; exit: boolean })[] => {
  const c = chapterOf(n);
  return c.goals.map((g) => {
    const p = g.at(s);
    return { id: g.id, exit: g.id === c.exit, ...p, done: p.done || goalDone(s, g.id) };
  });
};

/** After anything that moves the career: goals reached, and the chapter they lead to. */
export function checkPath(s: PlayerSave): void {
  if (s.phase === "retired") return;
  for (const c of CHAPTERS)
    for (const g of c.goals) {
      if (goalDone(s, g.id) || !g.at(s).done) continue;
      s.path.done.push(g.id);
      s.me.energy = clampN(s.me.energy + PC_PATH.energy, 0, 100);
      addMood(s, PC_PATH.mood);
      news(s, "goal", { goal: g.id });
    }
  // The furthest closing event he has lived decides the chapter; a jump over one is a jump, not a gap.
  let to = s.path.ch;
  for (const c of CHAPTERS) if (c.exit && goalDone(s, c.exit)) to = Math.max(to, c.n + 1);
  if (to > s.path.ch) {
    s.path.ch = to;
    s.path.fresh = to;
    moveHome(s);
    s.path.at.push({ n: to, s: s.clock.s, w: s.clock.w });
    news(s, "chapter", { n: to });
  }
}

