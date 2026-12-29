import type { RlLine } from "@/components/match/viewer/viewerApi";
import type { HudActionKind } from "./BroadcastHud";

/** What a player did since the last look at the box (v2.2.4): the counts that went up, in order of weight. */
export function actionsBetween(prev: RlLine, next: RlLine): HudActionKind[] {
  const out: HudActionKind[] = [];
  if (next.goals > prev.goals) out.push("goal");
  if (next.assists > prev.assists) out.push("assist");
  if (next.epicSaves > prev.epicSaves) out.push("epicSave");
  else if (next.saves > prev.saves) out.push("save");
  if (next.shots - prev.shots > next.goals - prev.goals) out.push("shot");
  if (next.demos > prev.demos) out.push("demo");
  return out;
}
