/**
 * Player Career: what to do next (PC29). One recommended move from where he is. Pure.
 */

import { PC_ENERGY, PC_TIME } from "@/config/playerCareer";
import type { Block, PlayerSave } from "./types";
import { weekendOf } from "./events";
import { coachProgram, programKnown } from "./programs";
import { nightQueue } from "./ranked";
import { actKnown, activityOpen, settledBlock } from "./week";

export type MoveWhy = "firstTrain" | "firstRanked" | "climb" | "tired" | "teamFirst" | "scrimFirst" | "report" | "plan" | "newProgram" | "out";
export type Move =
  | { k: "chapter" }
  | { k: "story" }
  | { k: "invite" }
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
  if (s.invite) return { k: "invite" };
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
