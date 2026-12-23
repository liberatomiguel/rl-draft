/** Player Career: a player for the simulations (tests and balance only). Pure. */

import { GEAR_IDS, PC_TIME, STAFF_IDS, type ActivityId, type StanceId, type PriorityId } from "@/config/playerCareer";
import type { PlayerSave } from "./types";
import { ageAt } from "./calendar";
import { cupLevel, weekendOf, isCup } from "./events";
import { answerPress, duelOpen, endDuel, endTryout, radar, tryoutLock, tryoutNeed } from "./people";
import { settledActivity } from "./week";
import { advance, playBlock, commitGame, dismissReport, endSeries, finishAuto } from "./flow";
import { buyGear, hireStaff } from "./life";
import { playGameAuto, seriesOver } from "./match";
import { acceptOffer, declineOffers } from "./offers";
import { myTeamStrength } from "./team";
import { answerStory, storyOf } from "./story";
import { startSeason } from "./season";
import { rngOf } from "./rand";

export type BotStyle = "good" | "coach" | "careless" | "hands";

function plan(s: PlayerSave, style: BotStyle): void {
  if (style === "careless") {
    const rng = rngOf(s.seed, `bot:${s.clock.s}:${s.clock.w}`);
    const any = (): ActivityId => rng.pick(["ranked", "ranked", "stream", "train", "scrim", "rest", "vod"] as const);
    s.plan.blocks = [any(), any(), any()];
    s.plan.autoRest = false;
    return;
  }
  const e = s.me.energy;
  const odd = s.clock.w % 2 === 0;
  const chem = s.team && s.team.chem < 75;
  const second: ActivityId = chem ? "scrim" : odd ? "ranked" : s.clock.w % 3 === 0 ? "lab" : "train";
  s.plan.blocks = e > 72 ? ["train", second, odd ? "vod" : "train"] : ["train", second, "rest"];
  s.plan.autoRest = true;
}

function pickOffer(s: PlayerSave): void {
  if (!s.offers.length) return;
  const now = s.team ? myTeamStrength(s) : 0;
  const best = [...s.offers].sort((a, b) => score(s, b) - score(s, a))[0];
  if (!s.team || score(s, best) > now + (s.team.kind === "org" ? 1 : 0.3) || best.why === "renewal") acceptOffer(s, best.id);
  else declineOffers(s);
}
const score = (s: PlayerSave, o: PlayerSave["offers"][number]) =>
  o.strength + (o.role === "sub" ? -4 : 0) + (o.kind === "org" ? 3 : o.kind === "academy" ? (ageAt(s.clock.s) >= PC_TIME.rlcsAge ? -4 : 1.5) : 0);

/** Play one season (or what is left of it), through its review. */
export function botSeason(s: PlayerSave, style: BotStyle, watch?: (s: PlayerSave) => void): void {
  const season = s.clock.s;
  let guard = 0;
  while (s.clock.s === season && s.phase !== "retired" && guard++ < 4000) {
    if (s.phase === "review") {
      watch?.(s);
      startSeason(s, s.review!.traits[0] ?? null);
      return;
    }
    if (s.phase === "event") {
      if (style === "good" || style === "hands") {
        const x = s.series!;
        while (!seriesOver(x)) {
          // A player who reads the board: the coach's call once the style is known.
          const call: { stance: StanceId; prio: PriorityId } = x.tip;
          commitGame(s, playGameAuto(s, call), call);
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
    if (s.clock.step === 0) {
      plan(s, style);
      if (style !== "careless") {
        for (const g of GEAR_IDS) if (s.me.money > 200) buyGear(s, g);
        if (s.team?.kind === "org") for (const x of STAFF_IDS) if (s.team.wage > 900) hireStaff(s, x);
      }
      s.plan.weekend = s.me.energy < 25 && !weekendOf(s).official ? "rest" : "auto";
    }
    if (s.press) answerPress(s, s.clock.w % 3);
    if (style === "hands") {
      // Somebody who plays everything well: high grades, three plays in four, every challenge.
      if (duelOpen(s)) endDuel(s, 3);
      const x = s.team?.kind === "org" ? undefined : radar(s).find((y) => tryoutLock(s, y) === null);
      if (x) endTryout(s, x.org.ref, tryoutNeed(x.interest));
      if (s.clock.step < PC_TIME.steps - 1) {
        const a = settledActivity(s, s.plan.blocks[s.clock.step]).a;
        playBlock(s, a, a === "ranked" || a === "scrim" ? { perf: 0.72 } : a === "rest" ? { how: "sleep" } : a === "stream" ? { how: "grind" } : { perf: 0.95 });
        continue;
      }
    }
    advance(s);
  }
  if (guard >= 4000) throw new Error(`stuck at ${s.clock.s}:${s.clock.w}:${s.clock.step} ${s.phase}`);
}

export const cupGap = (s: PlayerSave): number | null => {
  const k = weekendOf(s).kind;
  return k && isCup(k) ? myTeamStrength(s) - cupLevel(s, k) : null;
};
