/** Player Career: the queues he searches at once, the same choice on the home and on the ranked page (PC68). */

import { QUEUES, type QueueId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { mainQueue } from "@/engine/player/competeView";
import type { PlayerSave } from "@/engine/player/types";
import { sfx } from "@/lib/sfx";
import { playerActions } from "@/store/playerStore";

export const queuesOf = (s: PlayerSave): QueueId[] => {
  const list = QUEUES.filter((q) => s.view.queues?.includes(q));
  return list.length ? list : [mainQueue(s)];
};

export function toggleQueue(s: PlayerSave, q: QueueId): void {
  const now = queuesOf(s);
  const next = now.includes(q) ? now.filter((x) => x !== q) : [...now, q];
  if (!next.length) return;
  sfx.click();
  playerActions.setView({ queues: next });
}

export function pickAllQueues(): void {
  sfx.click();
  playerActions.setView({ queues: [...QUEUES] });
}
/** One switch: all of them, or only the one on screen. */
export function switchAll(s: PlayerSave, q: QueueId): void {
  sfx.click();
  playerActions.setView({ queues: queuesOf(s).length === QUEUES.length ? [q] : [...QUEUES] });
}

/** Another ladder on screen: the search follows it, unless he searches all of them. */
export function lookAt(s: PlayerSave, q: QueueId): void {
  if (queuesOf(s).length < QUEUES.length) playerActions.setView({ queues: [q] });
}

export const queuesText = (C: PlayerCopy, list: readonly QueueId[]): string => (list.length === QUEUES.length ? C.DAY.allQueues : list.map((q) => C.QUEUE[q]).join(" + "));

/** Sit down for a night in those queues, or straight to how it went. */
export function searchRanked(s: PlayerSave, list: readonly QueueId[]): void {
  sfx.start();
  playerActions.sit("ranked", { q: list[0], also: list.slice(1) });
  if (s.view.auto) playerActions.simSession();
}
