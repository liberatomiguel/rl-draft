/**
 * Worlds, stories and eras: the part both careers share. Pure and seeded: a
 * draw depends on the career's seed and a key, so it never moves another one.
 */

import { ERA_GOALS, ERA_GOAL_IDS, RULES, RULE_CLASH, RULE_IDS, SAGA, STORY_RULE, type EraGoalId, type RuleId, type SagaMode, type StoryId } from "@/config/sagas";
import { deriveSeed } from "@/engine/career/seeds";
import type { Region, StatKey } from "@/engine/types";
import { createRng, type Rng } from "@/lib/rng";
import type { SagaDraft, SagaEra, SagaRule, SagaState, TitleFacts } from "./types";

export type * from "./types";
export * from "./book";

const STATS: readonly StatKey[] = ["offense", "defense", "mechanics", "consistency", "experience", "clutch"];
/** A region that can rise: not one of the two everybody already fears. */
const RISERS: readonly Region[] = ["SAM", "MENA", "OCE", "APAC", "SSA"];

const rngOf = (seed: number, key: string): Rng => createRng(deriveSeed(seed, `saga:${key}`));

const clash = (a: RuleId, b: RuleId): boolean => a === b || RULE_CLASH.some(([x, y]) => (a === x && b === y) || (a === y && b === x));

function dress(id: RuleId, rng: Rng, avoid: readonly SagaRule[], home?: Region): SagaRule {
  if (id === "rising") return { id, region: rng.pick(RISERS.filter((r) => r !== home && !avoid.some((a) => a.region === r))) };
  if (id === "meta") return { id, stat: rng.pick(STATS.filter((k) => !avoid.some((a) => a.stat === k))) };
  return { id };
}

/** The rules of a new world: never the ones of the career before it, nor the one its story brings. `turn` counts the redraws. */
export function drawWorld(seed: number, mode: SagaMode, last: readonly RuleId[] = [], turn = 0, story: StoryId | null = null): SagaRule[] {
  const rng = rngOf(seed, `world:${mode}:${turn}`);
  const deck = rng.shuffle(RULE_IDS.filter((id) => RULES[id].world && RULES[id].modes.includes(mode)));
  const out: SagaRule[] = [];
  for (const id of [...deck.filter((x) => !last.includes(x)), ...deck.filter((x) => last.includes(x))]) {
    if (out.length >= SAGA.rules) break;
    // Its region or its attribute is its own draw: a story that takes one rule away leaves the other as it was.
    if (!out.some((r) => clash(r.id, id)) && !(story && STORY_RULE[story] === id)) out.push(dress(id, rngOf(seed, `world:${mode}:${turn}:${id}`), out));
  }
  return out;
}

/** The money a club starts with, as its story leaves it. */
export const foundingMoney = (story: StoryId | null | undefined, money: number): number => (story === "tightBelt" ? Math.round((money * SAGA.story.beltMoney) / 1000) * 1000 : money);

export const newSaga = (draft: SagaDraft, from: number): SagaState => ({
  v: 1,
  from,
  rules: draft.rules,
  ...(draft.ghost ? { ghost: draft.ghost } : {}),
  ...(draft.story ? { story: { id: draft.story, state: "open" as const } } : {}),
  met: [],
  eras: 0,
});

/** A career from before all this, or one that started in an ordinary world. */
export const plainSaga = (from: number): SagaState => newSaga({ rules: [] }, from);

/** Every rule in force in season `s`: the world's, the era's and the season's own. */
export function rulesOn(saga: SagaState | undefined, s: number): SagaRule[] {
  if (!saga) return [];
  const era = saga.era && s >= saga.era.from && s <= saga.era.to ? saga.era.rule : null;
  const one = saga.season?.s === s ? saga.season.rule : null;
  return [...saga.rules, ...(era ? [era] : []), ...(one ? [one] : [])];
}

export const hasRule = (saga: SagaState | undefined, s: number, id: RuleId): boolean => rulesOn(saga, s).some((r) => r.id === id);

/** What prize money is worth this season. */
export function moneyMult(saga: SagaState | undefined, s: number): number {
  return rulesOn(saga, s).reduce((m, r) => m * (r.id === "drought" ? SAGA.drought : r.id === "boom" ? SAGA.boom : 1), 1);
}

/** What an attribute over (or under) the overall is worth to a side while the game asks for it. */
export function metaEdge(value: number, overall: number): number {
  return Math.max(-SAGA.meta.max, Math.min(SAGA.meta.max, (value - overall) * SAGA.meta.weight));
}

/**
 * The event of season `s`, when it has one: its rule must be new to the season.
 * Not in the first season, which already introduces the world.
 */
export function rollSeason(saga: SagaState, seed: number, mode: SagaMode, s: number): SagaRule | null {
  delete saga.season;
  if (s <= saga.from) return null;
  const rng = rngOf(seed, `season:${s}`);
  if (!rng.chance(SAGA.seasonEvent)) return null;
  const on = rulesOn(saga, s);
  const deck = RULE_IDS.filter((id) => RULES[id].season && RULES[id].modes.includes(mode) && !on.some((r) => clash(r.id, id)));
  if (!deck.length) return null;
  const rule = dress(rng.pick(deck), rng, on);
  saga.season = { s, rule };
  return rule;
}

/** Is the career past its last era (or yet to have one)? */
export const eraDue = (saga: SagaState | undefined, s: number): boolean => !saga?.era || s > saga.era.to;

/** A new era from season `s`: one more rule and three goals to choose from, one of each size when there is one. */
export function openEra(saga: SagaState, seed: number, mode: SagaMode, s: number, base: SagaEra["base"], home: Region, skip: readonly EraGoalId[] = []): SagaEra {
  const n = saga.eras + 1;
  const rng = rngOf(seed, `era:${n}`);
  const last = saga.era?.rule?.id;
  const deck = rng.shuffle(RULE_IDS.filter((id) => RULES[id].era && RULES[id].modes.includes(mode) && id !== last && !saga.rules.some((r) => clash(r.id, id))));
  const id = deck[0];
  const goals = rng.shuffle(ERA_GOAL_IDS.filter((g) => ERA_GOALS[g].modes.includes(mode) && !skip.includes(g)));
  // The ones he has not met come first.
  goals.sort((a, b) => Number(saga.met.some((m) => m.id === a)) - Number(saga.met.some((m) => m.id === b)));
  const offer: EraGoalId[] = [];
  for (const tier of [1, 2, 3] as const) {
    const g = goals.find((x) => ERA_GOALS[x].stars === tier && !offer.includes(x));
    if (g) offer.push(g);
  }
  for (const g of goals) if (offer.length < SAGA.era.offers && !offer.includes(g)) offer.push(g);
  saga.eras = n;
  saga.era = { n, from: s, to: s + SAGA.era.seasons - 1, rule: id ? dress(id, rng, saga.rules, home) : null, offer, goal: null, base, won: [] };
  return saga.era;
}

export const goalTarget = (id: EraGoalId, mode: SagaMode): number => ERA_GOALS[id].of[mode] ?? 1;

/** The most Worlds in a row among the era's seasons. */
function longestRun(seasons: readonly number[]): number {
  const set = new Set(seasons);
  let best = 0;
  for (const s of set) {
    if (set.has(s - 1)) continue;
    let n = 1;
    while (set.has(s + n)) n++;
    best = Math.max(best, n);
  }
  return best;
}

/** How far a goal of this era has come from its titles; null for a goal no title moves. */
function fromTitles(era: SagaEra, id: EraGoalId): number | null {
  const of = (k: string) => era.won.filter((w) => w.k === k).map((w) => w.s);
  if (id === "regionals") return of("regional").length;
  if (id === "defend2") return longestRun(of("worlds"));
  if (id === "slam") return of("worlds").some((s) => of("major").includes(s)) ? 1 : 0;
  return null;
}

/** Does this one title meet the goal by itself? */
function meetsAlone(era: SagaEra, id: EraGoalId, f: TitleFacts): boolean {
  const big = f.k !== "regional";
  const mates = f.lineup.filter((p) => !p.me);
  switch (id) {
    case "kids":
      return big && f.lineup.length === 3 && f.lineup.every((p) => p.age <= SAGA.kidAge);
    case "sameFlag":
      return big && f.lineup.length === 3 && Boolean(f.lineup[0].country) && f.lineup.every((p) => p.country === f.lineup[0].country);
    case "newblood":
      return f.k === "worlds" && f.lineup.length === 3 && f.lineup.every((p) => !era.base.ids.includes(p.id));
    case "halfpay":
      return big && f.wages !== undefined && era.base.wages !== undefined && f.wages <= era.base.wages * SAGA.halfpay;
    case "newshirt":
      return f.k === "worlds" && Boolean(f.club) && f.club !== era.base.club;
    case "mentor":
      return big && mates.some((p) => p.age <= SAGA.mentorAge);
    default:
      return false;
  }
}

/** Moves the era's goal; true the moment it is met. */
function moveGoal(saga: SagaState, mode: SagaMode, s: number, n: number): boolean {
  const goal = saga.era?.goal;
  if (!goal || goal.done !== undefined) return false;
  goal.n = Math.min(goalTarget(goal.id, mode), Math.max(goal.n, n));
  if (goal.n < goalTarget(goal.id, mode)) return false;
  goal.done = s;
  saga.met.push({ id: goal.id, s });
  return true;
}

/** He picks one of the three. Titles won in the era before he picked count; how they were won does not. */
export function pickGoal(saga: SagaState, mode: SagaMode, id: EraGoalId, s: number): boolean {
  const era = saga.era;
  if (!era || era.goal || !era.offer.includes(id)) return false;
  era.goal = { id, n: 0 };
  era.seen = true;
  moveGoal(saga, mode, s, fromTitles(era, id) ?? 0);
  return true;
}

/** A goal no title moves (a vote, a ladder): one more, or done. */
export function tickGoal(saga: SagaState | undefined, mode: SagaMode, id: EraGoalId, s: number): boolean {
  const goal = saga?.era?.goal;
  if (!saga || goal?.id !== id || s > saga.era!.to) return false;
  return moveGoal(saga, mode, s, goal.n + 1);
}

function keepsStory(saga: SagaState, f: TitleFacts, worlds: number): boolean {
  const st = saga.story!;
  const big = f.k !== "regional";
  switch (st.id) {
    case "sameThree":
      return big && f.lineup.length === 3 && f.lineup.every((p) => st.base?.includes(p.id));
    case "clock":
      return f.k === "worlds" && f.s < saga.from + SAGA.story.clockSeasons;
    case "academy":
    case "farAway":
    case "flash":
      return f.k === "worlds";
    case "tightBelt":
      return big;
    case "shadow":
      return f.k === "worlds" && worlds >= SAGA.story.shadowWorlds;
    case "lateStart":
      return f.k === "worlds" && (f.lineup.find((p) => p.me)?.age ?? 99) < SAGA.story.lateBefore;
    case "oneShirt":
      return f.k === "worlds" && Boolean(f.club) && (st.base?.[0] ?? f.club) === f.club;
    case "trio":
      return big && f.club === null;
  }
}

/** A title won. `worlds`: how many the career has, this one included. */
export function noteTitle(saga: SagaState, mode: SagaMode, f: TitleFacts, worlds: number): { story: boolean; goal: boolean } {
  let story = false;
  if (saga.story?.state === "open" && keepsStory(saga, f, worlds)) {
    saga.story.state = "done";
    saga.story.at = f.s;
    story = true;
  }
  const era = saga.era;
  if (!era || f.s < era.from || f.s > era.to) return { story, goal: false };
  era.won.push({ s: f.s, k: f.k });
  if (!era.goal) return { story, goal: false };
  const n = fromTitles(era, era.goal.id) ?? (meetsAlone(era, era.goal.id, f) ? era.goal.n + 1 : era.goal.n);
  return { story, goal: moveGoal(saga, mode, f.s, n) };
}

/** The promise cannot be kept any more. The career goes on. */
export function breakStory(saga: SagaState | undefined, s: number): boolean {
  if (saga?.story?.state !== "open") return false;
  saga.story.state = "broken";
  saga.story.at = s;
  return true;
}
