/** The mandate's money and squad goals as the screens read them: the goal, today's figure and where it stands. */

import type { CareerCopy } from "@/content/careerCopy";
import type { BoardMandate, MandateTerms, MoneyGoal, SquadGoal } from "@/engine/career/boardTypes";
import { moneyProgressOf, squadProgressOf } from "@/engine/career/mandate";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";

export type GoalStatus = "met" | "missed" | "done" | "out" | "open" | "onTrack" | "behind";

export function moneyGoalText(C: CareerCopy, g: MoneyGoal): string {
  return C.board.mandate.money(g.kind, formatMoney(g.amount), g.week ?? 0);
}

export function squadGoalText(C: CareerCopy, g: SquadGoal): string {
  return C.board.mandate.squad(g.kind, g.value, g.playerNames ?? []);
}

export interface ProgressView {
  key: "money" | "squad";
  /** "over": a figure to reach (open until it is); "under": a line to stay under (behind while over it). */
  sense: "under" | "over";
  /** Reached for good once on track (a renewal signed, the events played, the sales made); the others can still slip. */
  final: boolean;
  text: string;
  now: string;
  met: boolean | null;
  onTrack: boolean;
  lost: boolean;
  gain: MandateTerms;
  loss: MandateTerms;
}

export function progressViewsOf(save: CareerSave, m: BoardMandate, C: CareerCopy): ProgressView[] {
  const K = C.board.mandate;
  const mp = moneyProgressOf(save, m.money);
  const sp = squadProgressOf(save, m.squad);
  return [
    {
      key: "money",
      sense: mp.sense,
      final: m.money.kind === "sales",
      text: moneyGoalText(C, m.money),
      now: K.moneyNow(m.money.kind, formatMoney(mp.now, { compact: true })),
      met: m.money.met,
      onTrack: mp.onTrack,
      lost: Boolean(mp.settled && !mp.onTrack),
      gain: m.money.gain,
      loss: m.money.loss,
    },
    {
      key: "squad",
      sense: sp.sense,
      final: m.squad.kind === "renew" || m.squad.kind === "youthEvents",
      text: squadGoalText(C, m.squad),
      now: K.squadNow(m.squad.kind, sp.now, sp.target),
      met: m.squad.met,
      onTrack: sp.onTrack,
      lost: Boolean(sp.settled && !sp.onTrack),
      gain: m.squad.gain,
      loss: m.squad.loss,
    },
  ];
}

export function statusOf(v: ProgressView): GoalStatus {
  if (v.met !== null) return v.met ? "met" : "missed";
  if (v.lost) return "out";
  if (v.onTrack) return v.final ? "done" : "onTrack";
  // A figure still to reach is open; a line the books are over is behind.
  return v.sense === "over" ? "open" : "behind";
}
