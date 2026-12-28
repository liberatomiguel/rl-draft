/** The account's car (DESIGN-DECISIONS #437): what it has unlocked, read from what the profile already keeps. Nothing about ownership is saved. Pure. */

import { GARAGE_MODES, modesOf, ONLINE_FEATS, TEAM_DRAFT_DIFFICULTIES, type EitherCareer, type Feat, type FeatCount, type GarageMode } from "@/config/onlineGarage";
import { FIRST_CAR } from "@/config/playerGarage";
import { ALL_DECAL_IDS, BOOST_IDS, CAR_IDS, FINISH_IDS, GOAL_IDS, PAINTS, SIDE_PAINTS, WHEEL_IDS, type CarConfig } from "@/lib/garage/config";
import { rarityRank } from "@/lib/garage/rarity";
import type { RunState, TournamentState } from "./types";

/** The part of the profile it reads. */
export interface GarageFacts {
  wins: Record<string, number>;
  runsCompleted: number;
  goalsScored: number;
  legacyStreak?: { best: number };
  challengesCompleted: Record<string, string>;
  /** Challenge id → its stars as bits. */
  challengeStars: Record<string, number>;
  quiz?: { solved: number };
  login?: { best: number };
  missions?: { completedTotal: number };
  careerMarks?: readonly string[];
  previewUnlockAll?: boolean;
}
/** What the account keeps of its garage: the car, and the unlocked items already seen there. */
export interface OnlineGarage {
  car: CarConfig;
  seen: string[];
}

// ---- marks (kept with the career marks of the profile) --------------------------

/** A team's decal earned: Worlds with the team in either career, or a hard title with it in the draft. */
export const teamMark = (org: string): string => `org-${org}`;
export const playerMark = (what: string): string => `pc-${what}`;

/** The draft's team marks: a title on a hard difficulty with a team as the org. */
export function draftTeamMarks(run: Pick<RunState, "mode" | "difficulty" | "draft">, t: Pick<TournamentState, "playoffs">): string[] {
  const org = run.draft.roster.org?.refId;
  if (!org || run.mode !== "classic" || !TEAM_DRAFT_DIFFICULTIES.includes(run.difficulty) || t.playoffs?.championTeamId !== "user") return [];
  return ONLINE_FEATS.has(`decal:org:${org}`) ? [teamMark(org)] : [];
}

// ---- what is unlocked -------------------------------------------------------------

const bits = (mask: number) => (mask & 1) + ((mask >> 1) & 1) + ((mask >> 2) & 1);
const COUNT: Record<FeatCount, (p: GarageFacts) => number> = {
  titles: (p) => Object.values(p.wins).reduce((a, b) => a + (b || 0), 0),
  hard: (p) => (p.wins.hard ?? 0) + (p.wins.legacy ?? 0),
  legacy: (p) => p.wins.legacy ?? 0,
  runs: (p) => p.runsCompleted,
  goals: (p) => p.goalsScored,
  streak: (p) => p.legacyStreak?.best ?? 0,
  cleared: (p) => Object.keys(p.challengesCompleted).length,
  stars: (p) => Object.values(p.challengeStars).reduce((a, m) => a + bits(m), 0),
  perfect: (p) => Object.values(p.challengeStars).filter((m) => (m & 7) === 7).length,
  quiz: (p) => p.quiz?.solved ?? 0,
  login: (p) => p.login?.best ?? 0,
  missions: (p) => p.missions?.completedTotal ?? 0,
};
const MANAGER_TROPHY: Record<EitherCareer, string> = { regional: "car-first-regional", lan: "car-major-qualified", major: "car-first-major", worlds: "car-first-worlds" };

/** How far a feat is: [so far, needed]. */
export function featProgress(p: GarageFacts, feat: Feat): [number, number] {
  if (!feat) return [1, 1];
  const has = (...marks: string[]): [number, number] => [marks.some((m) => p.careerMarks?.includes(m)) ? 1 : 0, 1];
  switch (feat.k) {
    case "either":
      return has(MANAGER_TROPHY[feat.what], playerMark(feat.what));
    case "manager":
      return has(feat.mark);
    case "player":
      return has(playerMark(feat.what));
    case "team":
      return has(teamMark(feat.org));
    default:
      return [Math.min(feat.n, COUNT[feat.k](p)), feat.n];
  }
}

/** Ids are a kind, ":" and the item, as in the player career. An item with no feat is not of this garage. */
export function unlocked(p: GarageFacts, id: string): boolean {
  const feat = ONLINE_FEATS.get(id);
  if (feat === undefined) return false;
  if (p.previewUnlockAll) return true;
  const [now, need] = featProgress(p, feat);
  return now >= need;
}
/** Everything the account has beyond what everybody starts with. */
export const unlockedItems = (p: GarageFacts): string[] => [...ONLINE_FEATS].filter(([id, feat]) => feat && unlocked(p, id)).map(([id]) => id);
export const newItems = (p: GarageFacts, garage: OnlineGarage | undefined): string[] => unlockedItems(p).filter((id) => !garage?.seen.includes(id));

export interface ModeShare {
  mode: GarageMode;
  has: number;
  of: number;
  /** What is closest to being his, the nearest first. */
  next: { id: string; feat: Feat; now: number; need: number }[];
}
/** What each mode gives, how much of it is his, and what comes next. The teams' decals are not counted: they are one feat a team. */
export function modeShares(p: GarageFacts, next: number): ModeShare[] {
  const items = [...ONLINE_FEATS].filter(([, f]) => f && f.k !== "team");
  return GARAGE_MODES.map((mode) => {
    const all = items.filter(([, f]) => modesOf(f).includes(mode));
    const left = all.filter(([id]) => !unlocked(p, id)).map(([id, feat]) => {
      const [now, need] = featProgress(p, feat);
      return { id, feat, now, need };
    });
    left.sort((a, b) => b.now / b.need - a.now / a.need || rarityRank(a.id) - rarityRank(b.id) || a.need - b.need);
    return { mode, has: all.length - left.length, of: all.length, next: left.slice(0, next) };
  });
}

/** The car as it can be shown: what is not his any more, or what no build knows, falls back to the first car's. */
export function onlineCar(p: GarageFacts, garage: OnlineGarage | undefined): CarConfig {
  const c = garage?.car;
  if (!c) return FIRST_CAR;
  const pick = <T extends string>(kind: string, ids: readonly T[], v: T, d: T): T => (ids.includes(v) && unlocked(p, `${kind}:${v}`) ? v : d);
  const paint = <T extends string | null>(v: T, d: T): T => (v === null || (PAINTS as readonly string[]).includes(v) ? v : d);
  return {
    car: pick("car", CAR_IDS, c.car, FIRST_CAR.car),
    primary: (SIDE_PAINTS.blue as readonly string[]).includes(c.primary) ? c.primary : FIRST_CAR.primary,
    secondary: paint(c.secondary, FIRST_CAR.secondary),
    finish: pick("finish", FINISH_IDS, c.finish, FIRST_CAR.finish),
    decal: pick("decal", ALL_DECAL_IDS, c.decal, FIRST_CAR.decal),
    wheels: pick("wheels", WHEEL_IDS, c.wheels, FIRST_CAR.wheels),
    wheelColor: paint(c.wheelColor, null),
    boost: pick("boost", BOOST_IDS, c.boost, FIRST_CAR.boost),
    boostColor: paint(c.boostColor, null),
    goal: pick("goal", GOAL_IDS, c.goal, FIRST_CAR.goal),
    goalColor: paint(c.goalColor, null),
  };
}

/** Two copies of an account: this device's car, and everything either has seen. */
export function mergeGarage(local: OnlineGarage | undefined, cloud: OnlineGarage | undefined): OnlineGarage | undefined {
  if (!local || !cloud) return local ?? cloud;
  return { car: local.car, seen: [...new Set([...local.seen, ...cloud.seen])] };
}

