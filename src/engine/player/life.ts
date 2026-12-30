/** Player Career: money, the setup, home, staff, sponsors, businesses and the people who follow him. Pure (a draft save is changed). */

import {
  BIZ,
  BIZ_IDS,
  BRANDS,
  GEAR,
  HOME_COMFORT,
  LUX,
  ORIGINS,
  PC_DEALS,
  PC_DIFFICULTY,
  PC_GROWTH,
  PC_LIFE as L,
  PC_MOOD,
  PC_ORG,
  SETUP_TIERS,
  STAFF,
  STAFF_FX,
  TRAIT_FX,
  TRIPS,
  YACHT_TRIP,
  type BizId,
  type BrandId,
  type DealGoal,
  type GearId,
  type LuxId,
  type StaffId,
  type TripId, PC_CONTENT, type ContentKind } from "@/config/playerCareer";
import type { Deal, MoneyLine, PlayerSave, TallyId } from "./types";
import { ageAt, weekInfo } from "./calendar";
import { news } from "./news";
import { clampN, rngOf, round2 } from "./rand";
import { clubTier, teamFacility } from "./team";

const LEDGER_KEEP = 60;

/** Every coin goes through here: the balance and the statement cannot disagree. */
export function pay(s: PlayerSave, k: MoneyLine["k"], v: number, ref?: string): number {
  const amount = Math.round(v);
  if (!amount) return 0;
  s.me.money += amount;
  if (amount > 0) {
    s.season.earned += amount;
    s.career.earned += amount;
  }
  s.ledger.unshift({ s: s.clock.s, w: s.clock.w, k, v: amount, ...(ref ? { ref } : {}) });
  if (s.ledger.length > LEDGER_KEEP) s.ledger.length = LEDGER_KEEP;
  return amount;
}

export function addFans(s: PlayerSave, n: number): number {
  const mult = 1 + (s.me.traits.includes("crowdFavourite") ? TRAIT_FX.crowdFavourite : 0) + (s.staff.includes("creator") ? STAFF_FX.creator : 0);
  const v = Math.round(n > 0 ? n * mult * clampN(1 - s.me.fans / L.fansTop, 0.03, 1) : n);
  s.me.fans = Math.max(0, s.me.fans + v);
  return v;
}

/** Reputation gets harder to add the more of it he has. */
export function addRep(s: PlayerSave, n: number): number {
  const before = s.me.rep;
  s.me.rep = round2(clampN(before + (n > 0 ? n * Math.pow(1 - before / 100, 0.9) : n), 0, 100));
  return round2(s.me.rep - before);
}

export function addMood(s: PlayerSave, n: number): number {
  const before = s.me.mood;
  s.me.mood = round2(clampN(before + n, 0, 100));
  return round2(s.me.mood - before);
}

export const count = (s: PlayerSave, k: TallyId, n = 1): void => {
  s.tally[k] = round2((s.tally[k] ?? 0) + n);
};

// ---- the setup --------------------------------------------------------------

/** What the club lends while he is there. */
export function lentLevel(s: PlayerSave, id: GearId): number {
  const tier = clubTier(s);
  return GEAR[id].club && tier ? Math.min(PC_ORG.gear[tier - 1], GEAR[id].price.length - 1) : 0;
}

/** The level in use: his own or the club's, whichever is better. */
export const gearLevel = (s: PlayerSave, id: GearId): number => Math.max(s.gear[id], lentLevel(s, id));
export const gearStep = (s: PlayerSave, id: GearId): number => round2((GEAR[id].step[gearLevel(s, id)] ?? 0) + s.lux.reduce((a, x) => a + (LUX[x]?.adds?.[id] ?? 0), 0));
export const gearPrice = (s: PlayerSave, id: GearId): number | null => GEAR[id].price[s.gear[id] + 1] ?? null;
/** The chapter that puts his next level on sale. */
export const gearChapter = (s: PlayerSave, id: GearId): number | null => GEAR[id].chapter[s.gear[id] + 1] ?? null;
export const gearOpen = (s: PlayerSave, id: GearId): boolean => (gearChapter(s, id) ?? 99) <= s.path.ch;

/** Where he lives goes up with the chapter, by itself (PC135); never down. */
export function moveHome(s: PlayerSave): void {
  s.gear.home = Math.max(s.gear.home, GEAR.home.chapter.filter((c) => c <= s.path.ch).length - 1);
}

export function buyGear(s: PlayerSave, id: GearId): boolean {
  if (id === "home") return false;
  const price = gearPrice(s, id);
  if (price === null || !gearOpen(s, id) || s.me.money < price) return false;
  s.gear[id] += 1;
  pay(s, "gear", -price, id);
  return true;
}

/** Levels bought of everything on the desk. */
export const setupSum = (s: PlayerSave): number => (["controller", "monitor", "pc", "net", "screen2", "chair"] as const).reduce((a, id) => a + s.gear[id], 0);
/** 0 Basic, 1 Competitive, 2 Professional, 3 Performance: from everything on the desk. */
export const setupTier = (s: PlayerSave): number => SETUP_TIERS.filter((x) => setupSum(s) >= x).length - 1;

/** Everything that makes a block worth more, with diminishing returns: his PC, his centre, the club, and what the caller adds. */
export function structure(s: PlayerSave, extra = 0): number {
  const cap = PC_GROWTH.structureCap;
  const x = gearStep(s, "pc") + gearStep(s, "center") + teamFacility(s) + extra;
  return 1 + cap * (1 - Math.exp(-x / cap));
}

// ---- home and comfort -------------------------------------------------------

export const comfortOf = (s: PlayerSave): number => round2(Math.min(PC_MOOD.comfortMax, HOME_COMFORT[s.gear.home] + s.lux.reduce((a, id) => a + LUX[id].comfort, 0)));

export const luxOpen = (s: PlayerSave, id: LuxId): boolean => LUX[id].chapter <= s.path.ch && ageAt(s.clock.s) >= (LUX[id].age ?? 0) && s.gear.home >= (LUX[id].home ?? 0);

export function buyLux(s: PlayerSave, id: LuxId): boolean {
  if (s.lux.includes(id) || !luxOpen(s, id) || s.me.money < LUX[id].price) return false;
  s.lux.push(id);
  pay(s, "home", -LUX[id].price, id);
  addMood(s, LUX[id].comfort * 2);
  return true;
}

// ---- staff ------------------------------------------------------------------

export const staffOpen = (s: PlayerSave, id: StaffId): boolean => STAFF[id].chapter <= s.path.ch;

export function hireStaff(s: PlayerSave, id: StaffId): boolean {
  if (s.staff.includes(id) || !staffOpen(s, id) || s.me.money < staffWage(s, id) * 2) return false;
  s.staff.push(id);
  return true;
}

export function fireStaff(s: PlayerSave, id: StaffId): void {
  s.staff = s.staff.filter((x) => x !== id);
}

/** Staff ask for more as the player earns more. */
export const staffWage = (s: PlayerSave, id: StaffId): number => Math.round((STAFF[id].wage + (s.team?.wage ?? 0) * 0.06) / 10) * 10;

// ---- a few days off ---------------------------------------------------------

const onBoard = (s: PlayerSave, id: TripId): boolean => id === "beach" && s.lux.includes("yacht");
export const tripPrice = (s: PlayerSave, id: TripId): number => Math.round(((TRIPS[id].price + (s.team?.wage ?? 0) * TRIPS[id].wages) * (onBoard(s, id) ? YACHT_TRIP.price : 1)) / 10) * 10;
export const tripMood = (s: PlayerSave, id: TripId): number => TRIPS[id].mood + (onBoard(s, id) ? YACHT_TRIP.mood : 0);
export const tripUsed = (s: PlayerSave): boolean => s.ledger.some((l) => l.k === "trip" && l.ref !== "camp" && l.s === s.clock.s && s.clock.w - l.w < 4);

export function takeTrip(s: PlayerSave, id: TripId): boolean {
  const price = tripPrice(s, id);
  if (s.me.money < price || tripUsed(s)) return false;
  pay(s, "trip", -price, id);
  s.me.energy = clampN(s.me.energy + TRIPS[id].energy, 0, 100);
  addMood(s, tripMood(s, id));
  return true;
}

// ---- content ----------------------------------------------------------------

/** What a session of that kind brings him today, for its button and for the session itself. */
export function contentYield(s: PlayerSave, kind?: ContentKind): { money: number; fans: number; rep: number } {
  const k = kind ? PC_CONTENT.kinds[kind] : { money: 1, fans: 1, rep: 0 };
  const o = 1 + (ORIGINS[s.me.origin].content ?? 0) + gearStep(s, "studio") + (s.me.traits.includes("showman") ? TRAIT_FX.showman : 0);
  return {
    money: (L.contentBase + Math.pow(s.me.fans, L.contentPower) * L.contentRate) * o * PC_DIFFICULTY[s.diff].money * 0.5 * k.money,
    fans: (L.contentFansFlat + s.me.fans * L.contentFans * clampN(1 - s.me.fans / 2_500_000, 0.1, 1)) * o * k.fans,
    rep: k.rep,
  };
}
export function makeContent(s: PlayerSave, kind?: ContentKind): { money: number; fans: number } {
  const x = contentYield(s, kind);
  if (x.rep) addRep(s, x.rep);
  return { money: pay(s, "content", x.money), fans: addFans(s, x.fans) };
}

// ---- sponsors ---------------------------------------------------------------

export const dealSlots = (s: PlayerSave): number => PC_DEALS.slots[Math.min(7, s.path.ch)] ?? 0;
const TALLY_OF: Record<DealGoal, TallyId> = { series: "seriesWon", content: "content", top8: "top8", goals: "goals" };
export const dealCount = (s: PlayerSave, d: Deal): number => Math.min(d.to, Math.max(0, (s.tally[TALLY_OF[d.goal]] ?? 0) - d.from));

/** Now and then two brands put a deal on the table. They wait a while. */
export function rollDeals(s: PlayerSave): void {
  if (s.deals.offers.length || s.deals.live.length >= dealSlots(s)) return;
  const rng = rngOf(s.seed, `deals:${s.clock.s}:${s.clock.w}`);
  if (!rng.chance(PC_DEALS.chance + (s.staff.includes("agent") ? STAFF_FX.agent : 0))) return;
  const used = s.deals.live.map((d) => d.brand);
  const brands = rng.shuffle((Object.keys(BRANDS) as BrandId[]).filter((b) => BRANDS[b].from <= s.me.rep && !used.includes(b)));
  const goals = rng.shuffle<DealGoal>(s.gear.studio > 0 ? ["series", "content", "top8", "goals"] : ["series", "top8", "goals"]);
  s.deals.offers = brands.slice(0, PC_DEALS.offers).map((brand, i) => {
    const goal = goals[i];
    const weeks = rng.int(PC_DEALS.weeks[0], PC_DEALS.weeks[1]);
    const pay = round10((PC_DEALS.base + Math.pow(s.me.fans, PC_DEALS.power) * PC_DEALS.rate) * (1 + s.me.rep * PC_DEALS.rep) * rng.range(0.85, 1.15) * PC_DIFFICULTY[s.diff].money);
    const to = goal === "series" ? Math.round(weeks * 0.55) : goal === "content" ? Math.max(3, Math.round(weeks / 3)) : goal === "top8" ? 3 : Math.round(weeks * 2.2);
    return { id: `d${s.clock.s}-${s.clock.w}-${i}`, brand, pay, weeks, left: weeks, goal, to, bonus: round10(pay * PC_DEALS.bonus[goal]), from: 0 };
  });
  if (s.deals.offers.length) news(s, "deal", { brand: s.deals.offers[0].brand, n: s.deals.offers.length });
}
const round10 = (n: number) => Math.max(10, Math.round(n / 10) * 10);

export function signDeal(s: PlayerSave, id: string): boolean {
  const d = s.deals.offers.find((x) => x.id === id);
  if (!d || s.deals.live.length >= dealSlots(s)) return false;
  s.deals.live.push({ ...d, from: s.tally[TALLY_OF[d.goal]] ?? 0 });
  s.deals.offers = [];
  return true;
}

export function passDeals(s: PlayerSave): void {
  s.deals.offers = [];
}

function runDeals(s: PlayerSave): void {
  for (const d of s.deals.live) {
    pay(s, "sponsor", d.pay, d.brand);
    d.left -= 1;
    if (!d.done && dealCount(s, d) >= d.to) {
      d.done = true;
      pay(s, "sponsor", d.bonus, d.brand);
      news(s, "dealDone", { brand: d.brand, v: d.bonus });
    }
  }
  s.deals.live = s.deals.live.filter((d) => d.left > 0);
  // An unanswered pair of offers goes away after a few weeks.
  const first = s.deals.offers[0];
  if (first) {
    const [, a, b] = /^d(\d+)-(\d+)-/.exec(first.id) ?? [];
    if (Number(a) !== s.clock.s || s.clock.w - Number(b) >= PC_DEALS.stand) s.deals.offers = [];
  }
}

// ---- businesses -------------------------------------------------------------

export const bizPrice = (s: PlayerSave, id: BizId): number | null => BIZ[id].price[s.biz[id] ?? 0] ?? null;
export const bizOpen = (s: PlayerSave, id: BizId): boolean => s.path.ch >= 6 && s.me.rep >= BIZ[id].rep;
/** What everything put into it adds up to. */
export const bizWorth = (s: PlayerSave, id: BizId): number => BIZ[id].price.slice(0, s.biz[id] ?? 0).reduce((a, b) => a + b, 0);
/** The least and the most a split may pay. */
export const bizRange = (worth: number, id: BizId): [number, number] => [round10(worth * BIZ[id].pays * (1 - BIZ[id].swing)), round10(worth * BIZ[id].pays * (1 + BIZ[id].swing))];

export function buyBiz(s: PlayerSave, id: BizId): boolean {
  const price = bizPrice(s, id);
  if (price === null || !bizOpen(s, id) || s.me.money < price) return false;
  s.biz[id] = (s.biz[id] ?? 0) + 1;
  pay(s, "biz", -price, id);
  return true;
}

function runBiz(s: PlayerSave): void {
  const { split, offset } = weekInfo(s.clock.w, s.clock.s);
  if (!split || offset !== 10) return;
  for (const id of BIZ_IDS) {
    if (!s.biz[id]) continue;
    const [lo, hi] = bizRange(bizWorth(s, id), id);
    pay(s, "biz", rngOf(s.seed, `biz:${id}:${s.clock.s}:${split}`).range(lo, hi), id);
  }
}

/** What he has: cash, and what the businesses cost. */
export const patrimony = (s: PlayerSave): number => s.me.money + BIZ_IDS.reduce((a, id) => a + bizWorth(s, id), 0);

// ---- the week's money -------------------------------------------------------

/** The week's fixed money: the wage, the sponsors, the staff, the businesses at a split's end. */
export function payWeek(s: PlayerSave): void {
  if (s.team && s.team.wage > 0) pay(s, "wage", s.team.wage, s.team.name);
  runDeals(s);
  runBiz(s);
  for (const id of [...s.staff]) {
    const wage = staffWage(s, id);
    // Nobody works for free, and the balance never goes under zero.
    if (s.me.money < wage) fireStaff(s, id);
    else pay(s, "staff", -wage, id);
  }
}

export function weekMoney(s: PlayerSave): { wage: number; sponsors: number; staff: number } {
  const wage = s.team?.wage ?? 0;
  return { wage, sponsors: s.deals.live.reduce((a, d) => a + d.pay, 0), staff: s.staff.reduce((a, id) => a + staffWage(s, id), 0) };
}
