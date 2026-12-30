/**
 * Worlds, stories and eras in the manager's career (docs/SAGAS.md), one hook
 * per flow it touches:
 *   - createCareerSave      → sagaWorldAt (the world), sagaOnCreate (the money)
 *   - processDayArrival     → sagaDay (a promise that cannot be kept any more)
 *   - noteUserTitle         → sagaOnTitle
 *   - rolloverToNextSeason  → sagaRollover (the era, the season's event, the rules)
 *   - signings and offers   → sagaSigningBlock
 *   - prize money           → prizeOf
 * Flag off, or a career without a saga: every hook returns at once.
 */

import { FEATURES } from "@/config/balance";
import { SAGA, type EraGoalId } from "@/config/sagas";
import { seasonModelOf, weekOfDay, windowIndexOf } from "@/engine/career/calendar";
import { deliverMail, deliverNews } from "@/engine/career/communications";
import { ageOf } from "@/engine/career/development";
import { worldsStreakOf } from "@/engine/career/endless";
import { payrollProjection } from "@/engine/career/economy";
import { seatGhost, wageCapOf, worldFxOf } from "@/engine/career/sagaWorld";
import type { CareerDifficulty, CareerPlayerView, CareerSave, WorldState } from "@/engine/career/types";
import { computeStars } from "@/engine/career/worldSim";
import { breakStory, eraDue, foundingMoney, hasRule, moneyMult, newSaga, noteTitle, openEra, pickGoal, plainSaga, rollSeason, starsOf, type BookEntry, type SagaDraft, type SagaRule, type SagaState, type TitleKind } from "@/engine/sagas";

type News = Record<string, string | number>;
const ruleParams = (r: SagaRule): News => ({ rule: r.id, region: r.region ?? "", stat: r.stat ?? "" });

/** The world of a new career by its rules, with the champion of the last one in it. */
export function sagaWorldAt(
  world: WorldState,
  draft: SagaDraft | undefined,
  ctx: { seasonIndex: number; careerSeed: number; difficulty: CareerDifficulty },
  own: { orgName: string; realOrgRef?: string },
): { world: WorldState; saga: SagaState } | null {
  if (!FEATURES.careerSagas || !draft) return null;
  const saga = newSaga(draft, ctx.seasonIndex);
  let next = world;
  if (draft.ghost) {
    // Two clubs of one name would read as one.
    const same = draft.ghost.name.toLowerCase() === own.orgName.toLowerCase();
    const seated = seatGhost(next, same ? { ...draft.ghost, name: `${draft.ghost.name} Legacy` } : draft.ghost, ctx, own.realOrgRef);
    if (seated) {
      next = seated.world;
      saga.ghost = seated.ghost;
    } else delete saga.ghost;
  }
  const fx = worldFxOf(next, saga, ctx, false);
  if (fx) next = { ...next, fx, version: next.version + 1 };
  return { world: next === world ? world : computeStars(next, ctx), saga };
}

/** The club of day one: the money its story leaves it, the wages allowed, and who it is about. */
export function sagaOnCreate(save: CareerSave, saga: SagaState | null): void {
  if (!saga) return;
  save.saga = saga;
  if (saga.story?.id === "sameThree") saga.story.base = [...save.starterIds];
  save.finances.balance = foundingMoney(saga.story?.id, save.finances.balance);
  setWageCap(save);
  for (const r of saga.rules) deliverNews(save, { type: "milestone", priority: 2, titleKey: "sagaRule", params: ruleParams(r) });
  if (saga.ghost) deliverNews(save, { type: "milestone", priority: 3, titleKey: "sagaGhost", params: { org: saga.ghost.name, region: saga.ghost.region, n: saga.ghost.worlds } });
}

function setWageCap(save: CareerSave): void {
  const { saga, clock } = save;
  const share = saga?.story?.id === "tightBelt" && saga.story.state === "open" ? SAGA.story.beltCap : hasRule(saga, clock.seasonIndex, "cap") ? SAGA.cap : null;
  if (share === null) {
    delete save.wageCap;
    return;
  }
  save.wageCap = wageCapOf(save.world, save.identity.region, { seasonIndex: clock.seasonIndex, careerSeed: save.careerSeed, difficulty: save.difficulty, rep: save.reputation }, share);
}

/** Every day: the three who started it have to be there. */
export function sagaDay(save: CareerSave): void {
  const story = save.saga?.story;
  if (story?.id !== "sameThree" || story.state !== "open" || !story.base) return;
  if (story.base.every((id) => save.squad.some((p) => p.id === id))) return;
  lose(save);
}

function lose(save: CareerSave): void {
  if (!breakStory(save.saga, save.clock.seasonIndex)) return;
  deliverNews(save, { type: "milestone", priority: 2, titleKey: "sagaStoryLost", params: { story: save.saga!.story!.id } });
  setWageCap(save);
}

const billOf = (save: CareerSave): number => payrollProjection({ squadSalaries: save.squad.map((p) => ({ id: p.id, amount: p.salaryPerSplit })), coachSalary: save.coach?.salaryPerSplit ?? null }).now;

/** A title of the user's (its count already in `save.stats`). */
export function sagaOnTitle(save: CareerSave, k: TitleKind): void {
  const { saga } = save;
  if (!FEATURES.careerSagas || !saga) return;
  const s = save.clock.seasonIndex;
  const lineup = save.squad.filter((p) => save.starterIds.includes(p.id)).map((p) => ({ id: p.id, age: ageOf(p.birthYear, s), ...(p.country ? { country: p.country } : {}) }));
  const story = saga.story?.id;
  const goal = saga.era?.goal?.id;
  const got = noteTitle(saga, "manager", { k, s, lineup, wages: billOf(save) }, save.stats.titlesWorlds);
  const stars = starsOf(saga, save.stats.titlesWorlds);
  if (got.story) {
    deliverNews(save, { type: "milestone", priority: 3, titleKey: "sagaStoryKept", params: { story: story!, org: save.identity.orgName, stars } });
    setWageCap(save);
  }
  if (got.goal) deliverNews(save, { type: "milestone", priority: 3, titleKey: "sagaGoalMet", params: { goal: goal!, org: save.identity.orgName, stars } });
}

/** Into season `next` (the clock has moved): a promise out of time, an era's turn, the season's own event, then the rules. */
export function sagaRollover(save: CareerSave, next: number): void {
  if (!FEATURES.careerSagas) return;
  // A career from before all this enters it as a world champion.
  if (!save.saga) {
    if (save.stats.titlesWorlds < 1) return;
    save.saga = plainSaga(save.startSeasonIndex ?? 0);
  }
  const { saga } = save;
  if (saga.story?.id === "clock" && next >= saga.from + SAGA.story.clockSeasons) lose(save);
  if (save.stats.titlesWorlds > 0 && eraDue(saga, next)) {
    const era = openEra(saga, save.careerSeed, "manager", next, { ids: save.squad.map((p) => p.id), wages: billOf(save) }, save.identity.region);
    const params = { n: era.n, ...(era.rule ? ruleParams(era.rule) : { rule: "", region: "", stat: "" }) };
    deliverNews(save, { type: "milestone", priority: 3, titleKey: "sagaEra", params });
    deliverMail(save, { kind: "club", titleKey: "sagaEra", bodyKey: "sagaEra", params, fromKey: "staff", linkTo: "/career" });
  }
  const one = rollSeason(saga, save.careerSeed, "manager", next);
  if (one) deliverNews(save, { type: "milestone", priority: 2, titleKey: "sagaSeason", params: ruleParams(one) });
  const streak = worldsStreakOf(save.honors, next - 1);
  const fx = worldFxOf(save.world, saga, { seasonIndex: next, careerSeed: save.careerSeed, difficulty: save.difficulty }, streak.ref === "user" && streak.titles > 0);
  save.world = { ...save.world, version: save.world.version + 1 };
  if (fx) save.world.fx = fx;
  else delete save.world.fx;
}

/** After the season's ratings are fresh: the wages the league allows. */
export const sagaSeasonSet = (save: CareerSave): void => {
  if (FEATURES.careerSagas && save.saga) setWageCap(save);
};

/** He picks the goal of the era. */
export function pickEraGoalFlow(input: CareerSave, id: EraGoalId): CareerSave {
  if (!input.saga?.era || input.phase === "ended") return input;
  const save = structuredClone(input);
  if (!pickGoal(save.saga!, "manager", id, save.clock.seasonIndex)) return input;
  if (save.saga!.era!.goal!.done !== undefined) {
    deliverNews(save, { type: "milestone", priority: 3, titleKey: "sagaGoalMet", params: { goal: id, org: save.identity.orgName, stars: starsOf(save.saga, save.stats.titlesWorlds) } });
  }
  return save;
}

/**
 * Why this world does not let him sign a player; null when it does. A squad
 * under three is never held back. `wages`: the weekly bill before and after.
 */
export function sagaSigningBlock(save: CareerSave, view: Pick<CareerPlayerView, "age">, wages?: { now: number; after: number }): "sagaAge" | "sagaClosed" | "sagaCap" | null {
  const { saga, clock } = save;
  if (!FEATURES.careerSagas || !saga || save.squad.length < 3) return null;
  if (saga.story?.id === "academy" && saga.story.state === "open" && view.age > SAGA.story.academyAge) return "sagaAge";
  if (hasRule(saga, clock.seasonIndex, "closed") && signingsLeftOf(save) === 0) return "sagaClosed";
  if (wages && save.wageCap !== undefined && wages.after > save.wageCap && wages.after > wages.now) return "sagaCap";
  return null;
}

/** Signings the closed market still allows in this window; null when the market is open to all. */
export function signingsLeftOf(save: CareerSave): number | null {
  if (!FEATURES.careerSagas || !hasRule(save.saga, save.clock.seasonIndex, "closed")) return null;
  const model = seasonModelOf(save);
  const now = windowIndexOf(weekOfDay(save.clock.day), model);
  const done = save.transferLog.filter((t) => t.kind === "userIn" && t.seasonIndex === save.clock.seasonIndex && windowIndexOf(weekOfDay(t.day), model) === now).length;
  return Math.max(0, SAGA.closedSignings - done);
}

/** Prize money as this season pays it. */
export function prizeOf(save: Pick<CareerSave, "saga" | "clock">, amount: number, s = save.clock.seasonIndex): number {
  if (!FEATURES.careerSagas || !save.saga) return amount;
  const m = moneyMult(save.saga, s);
  return m === 1 ? amount : Math.round((amount * m) / 100) * 100;
}

/** The career's page of the book. */
export function managerBookEntry(save: CareerSave): BookEntry {
  const { identity: me, stats, saga } = save;
  return {
    id: save.careerId ?? `m${save.careerSeed}`,
    mode: "manager",
    name: me.orgName,
    region: me.region,
    ...(me.country ? { country: me.country } : {}),
    seasons: save.history.length,
    regionals: stats.titlesRegional,
    majors: stats.titlesMajor,
    worlds: stats.titlesWorlds,
    stars: starsOf(saga, stats.titlesWorlds),
    rules: (saga?.rules ?? []).map((r) => r.id),
    ...(saga?.story ? { story: { id: saga.story.id, done: saga.story.state === "done" } } : {}),
    goals: saga?.met.length ?? 0,
    over: save.phase === "ended" || Boolean(save.end?.ended && !save.end.infinite),
    at: save.lastPlayedAt || 0,
    crestId: me.crestId,
    colors: me.colors,
    abbrev: me.abbrev,
    ...(me.realOrgRef ? { realOrgRef: me.realOrgRef } : {}),
  };
}
