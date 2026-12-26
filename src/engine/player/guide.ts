/**
 * Player Career: what to do next (PC29). One recommended move from where he is,
 * and three goals: one for today, one for these weeks, one for the career. Pure.
 */

import { GEAR_IDS, PC_ENERGY, PC_TIME } from "@/config/playerCareer";
import type { Block, PlayerSave } from "./types";
import { askAt } from "./asks";
import { CHAPTERS, chapterGoals, chapterOf, goalDone, type GoalId } from "./chapters";
import { weekendOf } from "./events";
import { gearOpen, gearPrice } from "./life";
import { coachProgram, programKnown } from "./programs";
import { nightQueue, peakPos } from "./ranked";
import { actKnown, activityOpen, settledBlock } from "./week";

export type MoveWhy = "firstTrain" | "firstRanked" | "climb" | "tired" | "teamFirst" | "scrimFirst" | "report" | "plan" | "newProgram" | "out";
export type Move =
  | { k: "chapter" }
  | { k: "story" }
  | { k: "meet" }
  | { k: "offers" }
  | { k: "deals" }
  | { k: "weekend" }
  | { k: "block"; b: Block; why: MoveWhy };

/** The one thing the home screen puts forward. */
export function nextMove(s: PlayerSave): Move {
  if (s.path.fresh) return { k: "chapter" };
  if (s.story.pending) return { k: "story" };
  if (s.meet) return { k: "meet" };
  if (s.offers.length) return { k: "offers" };
  if (s.deals.offers.length) return { k: "deals" };
  if (s.clock.step >= PC_TIME.steps - 1 && weekendOf(s).kind) return { k: "weekend" };
  const b = (block: Block, why: MoveWhy): Move => ({ k: "block", b: block, why });
  if (s.me.out > 0) return b({ a: "rest" }, "out");
  if (!actKnown(s, "train")) return b({ a: "train", p: "freeplay" }, "firstTrain");
  if (!actKnown(s, "ranked")) return b({ a: "ranked", q: "3v3" }, "firstRanked");
  if (s.me.energy < PC_ENERGY.autoRest) return b({ a: "rest" }, "tired");
  if (s.team && !actKnown(s, "team")) return b({ a: "team" }, "teamFirst");
  if (s.team && !actKnown(s, "scrim")) return b({ a: "scrim" }, "scrimFirst");
  // A programme just opened is worth trying once: from then on the routine has it.
  const fresh = coachProgram(s, false);
  const last = s.log[s.log.length - 1] ?? s.lastLog[s.lastLog.length - 1];
  if (s.path.ch === 1) return last?.a === "train" ? b({ a: "ranked", q: "3v3" }, "climb") : b({ a: "train", p: fresh }, programKnown(s, fresh) ? "climb" : "newProgram");
  const plan = s.plan.blocks[Math.min(s.clock.step, 2)];
  if (plan.a === "train" && !plan.p && !programKnown(s, fresh)) return b({ a: "train", p: fresh }, "newProgram");
  if (plan.a === "ranked") return b({ ...plan, q: plan.q ?? nightQueue(s) }, "plan");
  // By hand he may do what the routine cannot yet.
  if (activityOpen(s, plan.a) && plan.a !== "camp") return b(plan.a === "train" && !plan.p ? { a: "train", p: fresh } : plan, plan.a === "team" && s.team?.report && !s.team.report.used ? "report" : "plan");
  return b(settledBlock(s, plan).b, "plan");
}

export type Aim = { k: "goal"; id: GoalId; v: number; of: number } | { k: "ask"; i: number; v: number; of: number } | { k: "gear"; id: (typeof GEAR_IDS)[number]; v: number; of: number } | { k: "rank"; v: number };

/** Today, these weeks, the career. Never the same thing twice. */
export function aims(s: PlayerSave): Aim[] {
  const out: Aim[] = [];
  const goals = chapterGoals(s).filter((g) => !g.done);
  const near = goals.filter((g) => !g.exit).sort((a, b) => b.v / b.of - a.v / a.of)[0];
  const ask = s.asks?.list.findIndex((a) => !a.done) ?? -1;
  const price = GEAR_IDS.filter((id) => gearOpen(s, id) && gearPrice(s, id) !== null && id !== "home").map((id) => ({ id, price: gearPrice(s, id)! })).sort((a, b) => a.price - b.price)[0];
  if (ask >= 0) out.push({ k: "ask", i: ask, v: askAt(s, s.asks!.list[ask]), of: s.asks!.list[ask].to });
  else if (near) out.push({ k: "goal", id: near.id, v: near.v, of: near.of });
  else if (price) out.push({ k: "gear", id: price.id, v: Math.min(price.price, Math.max(0, s.me.money)), of: price.price });
  else out.push({ k: "rank", v: peakPos(s) });
  const exit = goals.find((g) => g.exit);
  const mid = exit ?? goals.find((g) => g.id !== near?.id);
  if (mid && !out.some((o) => o.k === "goal" && o.id === mid.id)) out.push({ k: "goal", id: mid.id, v: mid.v, of: mid.of });
  // The far one: the closing event two chapters on, up to Worlds and then the legend.
  const far = [s.path.ch + 2, s.path.ch + 1, 6, 7].map((n) => chapterOf(Math.min(7, n))).map((c) => c.exit ?? "legend").find((id) => !goalDone(s, id) && !out.some((o) => o.k === "goal" && o.id === id));
  if (far) {
    const g = CHAPTERS.flatMap((c) => c.goals).find((x) => x.id === far)!.at(s);
    out.push({ k: "goal", id: far, v: g.v, of: g.of });
  }
  return out;
}
