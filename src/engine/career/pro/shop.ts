/**
 * Pro shop: where his money goes. Four kinds of purchase, all in
 * CAREER_PRO_SHOP: gear (three levels, kept for good), services (a season's
 * help, gone at the rollover), the bootcamp (once a split, with a team) and
 * the milestones of a career (no edge on the court: they are what he built).
 *
 * Every effect is small and capped, and read from the player alone, so the
 * week, ranked, the calls and the decline ask this module one question each.
 * Pure: no RNG, no clock.
 */

import { CAREER_CALENDAR, CAREER_PRO_SHOP as S } from "@/config/balance";
import type { CareerDifficulty } from "../types";
import type { ProPlayer } from "./types";

export type GearId = Extract<keyof typeof S.gear, string>;
export type ServiceId = Extract<keyof typeof S.services, string>;
export type MilestoneId = Extract<keyof typeof S.milestones, string>;
export type ShopItemId = GearId | ServiceId | MilestoneId | "bootcamp";

export const GEAR_IDS = Object.keys(S.gear) as GearId[];
export const SERVICE_IDS = Object.keys(S.services) as ServiceId[];
export const MILESTONE_IDS = Object.keys(S.milestones) as MilestoneId[];
export const SHOP_IDS: ShopItemId[] = [...GEAR_IDS, ...SERVICE_IDS, "bootcamp", ...MILESTONE_IDS];

type Effect = { training?: number; rest?: number; ranked?: number; call?: number; content?: number; decline?: number };
type Owner = Pick<ProPlayer, "gear" | "services">;

const isGear = (id: ShopItemId): id is GearId => id in S.gear;
const isService = (id: ShopItemId): id is ServiceId => id in S.services;
const isMilestone = (id: ShopItemId): id is MilestoneId => id in S.milestones;

export const gearLevelOf = (p: Owner, id: GearId): number => Math.min(S.gear[id].levels.length, Math.max(0, Math.floor(p.gear?.[id] ?? 0)));

function sumOf(p: Owner, key: keyof Effect): number {
  let total = 0;
  for (const id of GEAR_IDS) {
    const level = gearLevelOf(p, id);
    if (level > 0) total += (S.gear[id].levels[level - 1] as Effect)[key] ?? 0;
  }
  for (const id of SERVICE_IDS) if (p.services?.includes(id)) total += (S.services[id].effect as Effect)[key] ?? 0;
  return Math.min(total, S.caps[key]);
}

/** Training yield multiplier (1 = no help). */
export const trainingBoostOf = (p: Owner): number => 1 + sumOf(p, "training");
/** Extra energy a rest block gives back. */
export const restBonusOf = (p: Owner): number => sumOf(p, "rest");
/** Overall points of extra skill in ranked. */
export const rankedBonusOf = (p: Owner): number => sumOf(p, "ranked");
/** Added to the chance of every call. */
export const callBonusOf = (p: Owner): number => sumOf(p, "call");
/** Content take multiplier. */
export const contentBoostOf = (p: Owner): number => 1 + sumOf(p, "content");
/** Share of the yearly decline he is spared. */
export const declineReliefOf = (p: Owner): number => sumOf(p, "decline");

export interface ShopCtx {
  difficulty: CareerDifficulty;
  /** 1-32: a season service costs the share of the season it still covers. */
  week: number;
  hasTeam: boolean;
  /** The bootcamp's once-a-split key. */
  splitKey: string;
}

export type ShopRefusal = "owned" | "money" | "needsTeam" | "usedThisSplit";

const hundred = (n: number) => Math.max(100, Math.round(n / 100) * 100);

/** The price now, or null when there is nothing left to buy. */
export function shopPriceOf(p: ProPlayer, id: ShopItemId, ctx: ShopCtx): number | null {
  const mult = S.priceByDifficulty[ctx.difficulty] ?? 1;
  if (isGear(id)) {
    const next = S.gear[id].levels[gearLevelOf(p, id)];
    return next ? hundred(next.price * mult) : null;
  }
  if (isService(id)) {
    if (p.services?.includes(id)) return null;
    const left = (CAREER_CALENDAR.weeksPerSeason - ctx.week + 1) / CAREER_CALENDAR.weeksPerSeason;
    return hundred(S.services[id].price * mult * Math.max(S.minServiceShare, left));
  }
  if (isMilestone(id)) return p.milestones?.includes(id) ? null : hundred(S.milestones[id].price * mult);
  return hundred(S.bootcamp.price * mult);
}

/** Why he cannot buy it now (null = he can). */
export function shopRefusalOf(p: ProPlayer, id: ShopItemId, ctx: ShopCtx): ShopRefusal | null {
  const price = shopPriceOf(p, id, ctx);
  if (price === null) return "owned";
  if (id === "bootcamp") {
    if (!ctx.hasTeam) return "needsTeam";
    if (p.bootcampKey === ctx.splitKey) return "usedThisSplit";
  }
  return p.money < price ? "money" : null;
}

/** The player after the purchase: the money and what he owns (the bootcamp's work is applied by week.ts). Refused = the same object. */
export function buyShopItem(p: ProPlayer, id: ShopItemId, ctx: ShopCtx): ProPlayer {
  if (shopRefusalOf(p, id, ctx)) return p;
  const paid = { ...p, money: p.money - shopPriceOf(p, id, ctx)! };
  if (isGear(id)) return { ...paid, gear: { ...(p.gear ?? {}), [id]: gearLevelOf(p, id) + 1 } };
  if (isService(id)) return { ...paid, services: [...(p.services ?? []), id] };
  if (isMilestone(id)) return { ...paid, milestones: [...(p.milestones ?? []), id], fame: p.fame + S.milestones[id].fame };
  return { ...paid, bootcampKey: ctx.splitKey };
}
