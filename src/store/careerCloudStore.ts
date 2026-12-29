"use client";

/**
 * Road to Worlds cloud save (v2.0.26): the manager career's side of
 * `cloudSlotStore.ts`, rows 0 to 3 of `career_saves`.
 *
 * Imported only where it starts (the career screens, the home's sync): it pulls
 * in the career store.
 */

import type { CareerSave } from "@/engine/career/types";
import type { CareerCloudSummary } from "@/lib/careerCloud";
import { looksLikeCareerSave } from "@/lib/careerSaveFile";
import { storedCareerCount } from "@/lib/cloudPending";
import { PLAYER_KEY } from "@/lib/homeCareerKeys";
import { careerIdOf } from "./careerAnalytics";
import { CURRENT_SAVE_VERSION } from "./careerFlow";
import { followCareerStorage, useCareerStore } from "./careerStore";
import { createCloudSlotStore } from "./cloudSlotStore";
import { saveFailing } from "./saveHealth";

export { CLOUD_BACKUP_KEY } from "./cloudSlotStore";
export type { CareerCloudNotice, SlotCloud, SlotCloudStatus } from "./cloudSlotStore";

/** The bookkeeping key. Not a save and not a zustand persist key. */
export const CAREER_CLOUD_BOOK_KEY = "rocket-draft:career-cloud:v1";

const count = (v: unknown): number => (typeof v === "number" && Number.isFinite(v) && v > 0 ? Math.floor(v) : 0);

/** The first `max` characters, never half of a surrogate pair. */
const clip = (v: unknown, max: number): string => Array.from(String(v ?? "")).slice(0, max).join("");

function summaryOf(save: CareerSave): CareerCloudSummary {
  return {
    orgName: clip(save.identity?.orgName, 60),
    abbrev: clip(save.identity?.abbrev, 8),
    region: clip(save.identity?.region, 16),
    difficulty: clip(save.difficulty, 16),
    seasonIndex: save.clock?.seasonIndex ?? 0,
    day: save.clock?.day ?? 0,
    ended: save.phase === "ended",
  };
}

/** A step worth sending at once instead of waiting out the quiet period: the
 *  season turned, an event ended, the career ended, or the slot changed hands. */
function isMilestone(prev: CareerSave | null, next: CareerSave | null): boolean {
  if (!prev || !next) return true;
  if (careerIdOf(prev) !== careerIdOf(next)) return true;
  return (
    prev.clock?.seasonIndex !== next.clock?.seasonIndex ||
    prev.phase !== next.phase ||
    (Boolean(prev.activeEvent) && !next.activeEvent)
  );
}

const cloud = createCloudSlotStore<CareerSave>({
  bookKey: CAREER_CLOUD_BOOK_KEY,
  firstRow: 0,
  maxSaveVersion: CURRENT_SAVE_VERSION,
  slots: () => useCareerStore.getState().slots,
  subscribe: (onChange) =>
    useCareerStore.subscribe((state, prev) => {
      if (state.slots !== prev.slots) onChange(state.slots, prev.slots);
    }),
  info: (save) => ({
    careerId: careerIdOf(save),
    stamp: count(save.lastPlayedAt),
    seq: count(save.seq),
    saveVersion: count(save.saveVersion) || 1,
    ended: save.phase === "ended",
    seasonIndex: count(save.clock?.seasonIndex),
    day: count(save.clock?.day),
  }),
  summary: summaryOf,
  others: () => storedCareerCount(PLAYER_KEY),
  parse: (raw) => (looksLikeCareerSave(raw) && raw.saveVersion <= CURRENT_SAVE_VERSION ? raw : null),
  adopt: (slot, save) => useCareerStore.getState().adoptSave(slot, save),
  remove: (slot) => useCareerStore.getState().deleteSlot(slot),
  follow: followCareerStorage,
  saveFailing: () => saveFailing("career"),
  milestone: isMilestone,
});

export const useCareerCloudStore = cloud.store;
export const resetCareerCloudForTests = cloud.reset;
