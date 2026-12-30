/**
 * Worlds, stories and eras in the manager's career (docs/SAGAS.md): the rules
 * in force become `world.fx`, which every side is built with, and the champion
 * of an earlier career takes a seat of this world. Pure.
 */

import { SAGA } from "@/config/sagas";
import { rulesOn, type SagaGhost, type SagaState } from "@/engine/sagas";
import type { Region } from "@/engine/types";
import { computeSalaryAsk, weeklyWage } from "./economy";
import type { CareerDifficulty, WorldFx, WorldOrgState, WorldState } from "./types";
import { playerViewById } from "./development";
import { nextFillerId, orgTeamFor } from "./worldSim";

/** Its number where no invented club had a seat: past the ones a world is built with, under the ones that enter later. */
const EXTRA_SEAT = 90;

interface Ctx {
  seasonIndex: number;
  careerSeed: number;
  difficulty: CareerDifficulty;
}

const strongest = (orgs: readonly WorldOrgState[]): WorldOrgState | null => [...orgs].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0) || a.ref.localeCompare(b.ref))[0] ?? null;

/** The effects of the rules of season `ctx.seasonIndex`. `champion`: the user holds the world title. */
export function worldFxOf(world: WorldState, saga: SagaState, ctx: Ctx, champion: boolean): WorldFx | undefined {
  const fx: WorldFx = {};
  const rules = rulesOn(saga, ctx.seasonIndex);
  for (const r of rules) {
    if (r.id === "youth") fx.youth = true;
    else if (r.id === "wild") fx.wild = true;
    else if (r.id === "hunted" && champion) fx.hunted = true;
    else if (r.id === "meta" && r.stat) fx.meta = [...(fx.meta ?? []), r.stat];
  }
  const ref = saga.ghost?.ref;
  if (ref && world.orgs[ref]) fx.ghost = { ref, margin: saga.story?.id === "shadow" ? SAGA.ghost.shadow : SAGA.ghost.margin };
  const risers = rules.flatMap((r) => (r.id === "rising" && r.region ? [r.region] : []));
  if (risers.length) {
    // How far its best side is from the world's, as they stand before the lift.
    const plain = { ...world, fx: Object.keys(fx).length ? fx : undefined };
    const best = (region?: Region) =>
      Math.max(0, ...Object.values(plain.orgs).filter((o) => !region || o.region === region).map((o) => {
        const t = orgTeamFor(o.ref, { world: plain, ...ctx });
        return t.rating.total - t.rating.difficultyShift;
      }));
    const top = best();
    fx.rise = {};
    for (const r of risers) fx.rise[r] = Math.round(Math.min(SAGA.rise.max, Math.max(SAGA.rise.min, top - best(r))) * 10) / 10;
  }
  return Object.keys(fx).length ? fx : undefined;
}

/**
 * Weekly wages the league allows: a share of what a top lineup would ask today,
 * halfway between the region's best and the world's. On the region's alone, a
 * club of a small region could never pay a side that wins Worlds.
 */
export function wageCapOf(world: WorldState, region: Region, ctx: Ctx & { rep: number }, share: number): number {
  const asksOf = (best: WorldOrgState | null) => (best?.playerIds ?? []).map((id) => {
    const v = playerViewById(id, { careerSeed: ctx.careerSeed, seasonIndex: ctx.seasonIndex, world });
    if (!v) return 0;
    return weeklyWage(computeSalaryAsk({ overall: v.overall, age: v.age, potential: v.potential, rep: ctx.rep, seasonIndex: ctx.seasonIndex, lengthSeasons: 1, difficulty: ctx.difficulty, careerSeed: ctx.careerSeed, playerId: id }));
  }).reduce((a, b) => a + b, 0);
  const all = Object.values(world.orgs);
  const top = (asksOf(strongest(all.filter((o) => o.region === region))) + asksOf(strongest(all))) / 2;
  return Math.round((top * share) / 100) * 100;
}

/**
 * The old club in this world: a real org it had taken over is itself, a club
 * he founded takes the seat of its region's strongest invented one, under its
 * own name and with players of its size; a region with none makes room for it.
 */
export function seatGhost(from: WorldState, ghost: SagaGhost, ctx: Ctx, userOrgRef?: string): { world: WorldState; ghost: SagaGhost } | null {
  let world = from;
  if (ghost.realOrgRef) {
    const org = world.orgs[ghost.realOrgRef];
    return org && org.ref !== userOrgRef ? { world, ghost: { ...ghost, ref: org.ref, region: org.region } } : null;
  }
  const home = Object.values(world.orgs).filter((o) => o.region === ghost.region);
  if (!home.length) return null;
  let seat = strongest(home.filter((o) => o.ref.startsWith("fill:")));
  if (!seat) {
    // Every seat is a real org's: the region has one more, with three players of its own.
    const freeAgentIds = [...world.freeAgentIds];
    const ids = [0, 1, 2].map(() => {
      const id = nextFillerId(ghost.region, { ...world, freeAgentIds });
      freeAgentIds.push(id);
      return id;
    }) as [string, string, string];
    seat = { ref: `fill:${ghost.region}:${EXTRA_SEAT}`, name: ghost.name, region: ghost.region, prestige: 3, playerIds: ids, stars: 3 };
    world = { ...world, orgs: { ...world.orgs, [seat.ref]: seat } };
  }
  const real = strongest(home.filter((o) => !o.ref.startsWith("fill:"))) ?? strongest(home);
  const viewCtx = { careerSeed: ctx.careerSeed, seasonIndex: ctx.seasonIndex, world };
  const level = (id: string) => playerViewById(id, viewCtx)?.overall ?? 0;
  const goal = [...real!.playerIds].map(level).sort((a, b) => b - a);
  const mine = [...seat.playerIds].sort((a, b) => level(b) - level(a));
  const overallDelta = { ...world.overallDelta };
  mine.forEach((id, i) => {
    const up = (goal[i] ?? 0) - level(id);
    if (up > 0) overallDelta[id] = Math.round(((overallDelta[id] ?? 0) + up) * 10) / 10;
  });
  return {
    world: { ...world, overallDelta, orgs: { ...world.orgs, [seat.ref]: { ...seat, name: ghost.name, prestige: 3 } }, version: world.version + 1 },
    ghost: { ...ghost, ref: seat.ref },
  };
}
