/** Player Career: a player for the simulations (tests and balance only). Pure. */

import { BIZ_IDS, GEAR_IDS, LUX_IDS, PC_TIME, PROGRAM_IDS, QUEUES, STAFF_IDS, type ActivityId } from "@/config/playerCareer";
import type { Block, IdleReport, PlayerSave } from "./types";
import { weekNo } from "./calendar";
import { cupLevel, isCup, weekendOf } from "./events";
import { chapterGoals, moveCost } from "./chapters";
import { advance, dismissReport, endSeries, endSession, finishAuto, openSession, playBlock, seriesGame, sessionGame, setPlan, simSession } from "./flow";
import { nextMove } from "./guide";
import { catchUp } from "./idle";
import { buyBiz, buyGear, buyLux, gearPrice, hireStaff, signDeal } from "./life";
import { seriesOver } from "./match";
import { passTrial } from "./early";
import { acceptOffer, declineOffers, formTrio } from "./offers";
import { rngOf } from "./rand";
import { startSeason } from "./season";
import { answerStory, storyOf } from "./story";
import { myTeamStrength } from "./team";
import { activityOpen } from "./week";

/** "good": follows the guide and plays his drills well. "coach": the routine. "careless": anything goes. */
export type BotStyle = "good" | "coach" | "careless";

function plan(s: PlayerSave, style: BotStyle): void {
  if (style === "careless") {
    const rng = rngOf(s.seed, `bot:${s.clock.s}:${s.clock.w}`);
    const any = (): Block => ({ a: rng.pick(["ranked", "ranked", "content", "train", "scrim", "rest", "team"] as const), q: rng.pick(QUEUES) });
    s.plan.blocks = [any(), any(), any()];
    s.plan.autoRest = false;
    return;
  }
  const odd = s.clock.w % 2 === 0;
  const team: Block = { a: odd ? "scrim" : "team" };
  s.plan.blocks = [{ a: "train" }, s.team ? team : { a: "ranked", q: "3v3" }, s.me.energy > 70 ? (odd ? { a: "ranked", ...(s.team ? {} : { q: "2v2" as const }) } : { a: "train" }) : { a: "rest" }];
  s.plan.autoRest = true;
}

function pickOffer(s: PlayerSave): void {
  if (s.meet) formTrio(s, 0, s.meet.names[0]);
  if (!s.offers.length) return;
  const now = s.team ? myTeamStrength(s) : 0;
  const score = (o: PlayerSave["offers"][number]) => o.strength + (o.role === "sub" ? -4 : 0) + (o.kind === "org" ? 3 : 0);
  const best = [...s.offers].sort((a, b) => score(b) - score(a))[0];
  if (!s.team || score(best) > now + (s.team.kind === "org" ? 1 : 0.3) || best.why === "renewal") acceptOffer(s, best.id);
  else declineOffers(s);
}

function shop(s: PlayerSave): void {
  // The rent of the next place comes first once the rest of the chapter is nearly done.
  const spare = 60 + (s.team?.wage ?? 0) * 2 + (chapterGoals(s).filter((g) => !g.done && g.id !== "move").length <= 1 ? (moveCost(s.path.ch) ?? 0) : 0);
  for (const id of GEAR_IDS) while ((gearPrice(s, id) ?? Infinity) + spare < s.me.money && buyGear(s, id));
  for (const id of LUX_IDS) if (s.me.money > spare * 4) buyLux(s, id);
  for (const id of STAFF_IDS) if ((s.team?.wage ?? 0) > 700) hireStaff(s, id);
  for (const id of BIZ_IDS) if (s.me.money > 200000) buyBiz(s, id);
  if (s.deals.offers.length) signDeal(s, s.deals.offers[0].id);
}

/** What he does by hand with a block, as somebody who follows the home screen. */
function live(s: PlayerSave): boolean {
  const m = nextMove(s);
  if (m.k !== "block") return false;
  const { b } = m;
  if (b.a === "ranked" || b.a === "scrim") {
    if (!openSession(s, b.a, { q: b.q })) return false;
    while (s.session && s.session.games.length < s.session.total) sessionGame(s);
    endSession(s);
    return true;
  }
  return playBlock(s, b, 0.85);
}

/** Play one season (or what is left of it), through its review. */
export function botSeason(s: PlayerSave, style: BotStyle, watch?: (s: PlayerSave) => void, each?: (s: PlayerSave) => void): void {
  const season = s.clock.s;
  let guard = 0;
  while (s.clock.s === season && s.phase !== "retired" && guard++ < 4000) {
    each?.(s);
    s.path.fresh = null;
    if (s.phase === "review") {
      watch?.(s);
      startSeason(s, s.review!.traits[0] ?? null, s.review!.ambitions?.[style === "good" ? 1 : 0] ?? null);
      return;
    }
    if (s.phase === "event") {
      if (style === "good") {
        while (!seriesOver(s.series!)) {
          // A player who reads the board: the coach's call once the style is known.
          setPlan(s, s.series!.tip);
          seriesGame(s);
        }
        endSeries(s);
      } else finishAuto(s);
      continue;
    }
    if (s.report) dismissReport(s);
    if (s.story.pending) {
      const n = storyOf(s.story.pending.id)!.choices.length;
      answerStory(s, style === "careless" ? s.clock.w % n : 0);
    }
    pickOffer(s);
    if (s.invite) {
      if (openSession(s, "trial")) simSession(s);
      else passTrial(s);
    }
    if (s.clock.step === 0) {
      plan(s, style);
      if (style !== "careless") shop(s);
      s.plan.weekend = s.me.energy < 25 && !weekendOf(s).official ? "rest" : "auto";
    }
    // The routine only does what he has tried: everybody lives each thing once.
    const tries: ActivityId[] = ["train", "ranked", "team", "scrim", "content"];
    const first = tries.find((a) => !s.known.act.includes(a) && activityOpen(s, a));
    if (s.clock.step < PC_TIME.steps - 1 && (style === "good" || first)) {
      if (style !== "good" && first) {
        if (first === "ranked" || first === "scrim") {
          openSession(s, first);
          while (s.session && s.session.games.length < s.session.total) sessionGame(s);
          endSession(s);
        } else playBlock(s, { a: first }, 0.6);
        continue;
      }
      if (live(s)) continue;
    }
    if (style === "coach" && s.clock.step < 3) for (const p of PROGRAM_IDS) if (!s.known.prog[p] && s.known.act.length && s.clock.w % 6 === 0 && playBlock(s, { a: "train", p }, 0.6)) break;
    advance(s);
  }
  if (guard >= 4000) throw new Error(`stuck at ${s.clock.s}:${s.clock.w}:${s.clock.step} ${s.phase}`);
}

export const cupGap = (s: PlayerSave): number | null => {
  const k = weekendOf(s).kind;
  return k && isCup(k) ? myTeamStrength(s) - cupLevel(s, k) : null;
};

/** Somebody who leaves for a night after every so many weeks of the career. Goes in as `each`. */
export function awayEvery(weeks: number, seen?: (r: IdleReport) => void, hours = 9): (s: PlayerSave) => void {
  let last = 0;
  let now = 0;
  return (s) => {
    const w = weekNo(s.clock.s, s.clock.w);
    if (!weeks || w - last < weeks) return;
    last = w;
    s.idle.anchor = now;
    now += hours * 3_600_000;
    if (!catchUp(s, now)) return;
    seen?.(s.idle.report!);
    s.idle.report = null;
  };
}
