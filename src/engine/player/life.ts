/** Player Career: money, gear, staff and the people who follow him. Pure (a draft save is changed). */

import { GEAR, ORIGINS, PC_DIFFICULTY, PC_LIFE as L, STAFF, TRAIT_FX, TRIPS, type GearId, type StaffId, type TripId } from "@/config/playerCareer";
import type { MoneyLine, PlayerSave } from "./types";
import { PC_PERSONA } from "@/config/playerPlays";
import { personaLevel } from "./persona";
import { clampN } from "./rand";

const LEDGER_KEEP = 40;

/** Every coin goes through here: the balance and the statement cannot disagree. */
export function pay(s: PlayerSave, k: MoneyLine["k"], v: number, ref?: string): number {
  const amount = Math.round(v);
  if (!amount) return 0;
  s.me.money += amount;
  if (amount > 0 && k !== "gear") {
    s.season.earned += amount;
    s.career.earned += amount;
  }
  s.ledger.unshift({ s: s.clock.s, w: s.clock.w, k, v: amount, ...(ref ? { ref } : {}) });
  if (s.ledger.length > LEDGER_KEEP) s.ledger.length = LEDGER_KEEP;
  return amount;
}

export function addFans(s: PlayerSave, n: number): number {
  const mult = 1 + (s.me.traits.includes("crowdFavourite") ? TRAIT_FX.crowdFavourite : 0) + (s.staff.includes("creator") ? 0.15 : 0) + personaLevel(s, "star") * PC_PERSONA.fans;
  const v = Math.round(n > 0 ? n * mult * clampN(1 - s.me.fans / L.fansTop, 0.03, 1) : n);
  s.me.fans = Math.max(0, s.me.fans + v);
  return v;
}

export const gearStep = (s: PlayerSave, id: GearId): number => GEAR[id].step[s.gear[id]] ?? 0;

export function gearPrice(s: PlayerSave, id: GearId): number | null {
  return GEAR[id].price[s.gear[id] + 1] ?? null;
}

export function buyGear(s: PlayerSave, id: GearId): boolean {
  const price = gearPrice(s, id);
  if (price === null || s.me.money < price) return false;
  s.gear[id] += 1;
  pay(s, "gear", -price, id);
  return true;
}

export function staffOpen(s: PlayerSave, id: StaffId): boolean {
  return s.me.fans >= STAFF[id].fansNeed;
}

export function hireStaff(s: PlayerSave, id: StaffId): boolean {
  if (s.staff.includes(id) || !staffOpen(s, id) || s.me.money < staffWage(s, id) * 2) return false;
  s.staff.push(id);
  return true;
}

export function fireStaff(s: PlayerSave, id: StaffId): void {
  s.staff = s.staff.filter((x) => x !== id);
}

/** Staff ask for more as the player earns more. */
export function staffWage(s: PlayerSave, id: StaffId): number {
  return Math.round((STAFF[id].wage + (s.team?.wage ?? 0) * 0.07) / 10) * 10;
}

export function tripPrice(s: PlayerSave, id: TripId): number {
  return Math.round((TRIPS[id].price + (s.team?.wage ?? 0) * TRIPS[id].wages) / 10) * 10;
}

export function tripUsed(s: PlayerSave): boolean {
  return s.ledger.some((l) => l.k === "trip" && l.s === s.clock.s && s.clock.w - l.w < 4);
}

export function takeTrip(s: PlayerSave, id: TripId): boolean {
  const price = tripPrice(s, id);
  if (s.me.money < price || tripUsed(s)) return false;
  pay(s, "trip", -price, id);
  s.me.energy = clampN(s.me.energy + TRIPS[id].energy, 0, 100);
  s.me.form = clampN(s.me.form + TRIPS[id].form, -10, 10);
  if (id === "camp" && s.team) s.team.chem = clampN(s.team.chem + 12, 0, 100);
  return true;
}

/** A stream block. */
export function stream(s: PlayerSave, way: { money: number; fans: number } = { money: 1, fans: 1 }): { money: number; fans: number } {
  const o = 1 + (ORIGINS[s.me.origin].stream ?? 0);
  const show = s.me.traits.includes("showman") ? 1 + TRAIT_FX.showman : 1;
  const money = pay(s, "stream", (L.streamBase + Math.pow(s.me.fans, L.streamPower) * L.streamRate) * o * show * PC_DIFFICULTY[s.diff].money * 0.5 * way.money);
  const fans = addFans(s, (L.streamFansFlat + s.me.fans * L.streamFans * clampN(1 - s.me.fans / 2_500_000, 0.1, 1)) * o * way.fans);
  return { money, fans };
}

/** The week's fixed money: pocket money or the wage, the sponsor, the staff. */
export function payWeek(s: PlayerSave): void {
  if (s.team && s.team.wage > 0) pay(s, "wage", s.team.wage, s.team.name);
  else if (s.clock.s < 5) pay(s, "allowance", L.allowance + (s.clock.s + 1) * 2);
  if (s.me.fans >= L.sponsorFrom) pay(s, "sponsor", Math.pow(s.me.fans, 0.62) * L.sponsorRate * PC_DIFFICULTY[s.diff].money);
  for (const id of [...s.staff]) {
    const wage = staffWage(s, id);
    // Nobody works for free, and the balance never goes under zero.
    if (s.me.money < wage) fireStaff(s, id);
    else pay(s, "staff", -wage, id);
  }
}

export function weekMoney(s: PlayerSave): { in: number; out: number } {
  const wage = s.team && s.team.wage > 0 ? s.team.wage : s.clock.s < 5 ? L.allowance + (s.clock.s + 1) * 2 : 0;
  const sponsor = s.me.fans >= L.sponsorFrom ? Math.round(Math.pow(s.me.fans, 0.62) * L.sponsorRate * PC_DIFFICULTY[s.diff].money) : 0;
  return { in: wage + sponsor, out: s.staff.reduce((a, id) => a + staffWage(s, id), 0) };
}
