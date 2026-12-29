"use client";

/**
 * Player Career cloud save (v2.4.12): the player career's side of
 * `cloudSlotStore.ts`, rows 4 to 7 of `career_saves`
 * (docs/sql/v2412-player-career-saves.sql).
 */

import type { PlayerSave } from "@/engine/player/types";
import { storedCareerCount } from "@/lib/cloudPending";
import { CAREER_KEY } from "@/lib/homeCareerKeys";
import { createCloudSlotStore } from "./cloudSlotStore";
import { followPlayerStorage, playerActions, usePlayerStore } from "./playerStore";
import { saveFailing } from "./saveHealth";

export const PLAYER_CLOUD_BOOK_KEY = "rocket-draft:player-cloud:v1";
/** The player's four rows come after the manager's four. */
export const PLAYER_CLOUD_FIRST_ROW = 4;

const count = (v: unknown): number => (typeof v === "number" && Number.isFinite(v) && v > 0 ? Math.floor(v) : 0);
const clip = (v: unknown, max: number): string => Array.from(String(v ?? "")).slice(0, max).join("");

const careerIdOf = (s: PlayerSave): string => `p-${s.seed}-${s.createdAt}`;
/** The week and the step inside it, as one number the summary can carry. */
const dayOf = (s: PlayerSave): number => count(s.clock?.w) * 10 + count(s.clock?.step);

const isPlayerSave = (x: unknown): x is PlayerSave => {
  const s = x as Partial<PlayerSave> | null;
  return Boolean(s) && s!.v === 1 && typeof s!.me === "object" && typeof s!.clock === "object" && typeof s!.seed === "number";
};

const cloud = createCloudSlotStore<PlayerSave>({
  bookKey: PLAYER_CLOUD_BOOK_KEY,
  firstRow: PLAYER_CLOUD_FIRST_ROW,
  maxSaveVersion: 1,
  slots: () => usePlayerStore.getState().slots,
  subscribe: (onChange) =>
    usePlayerStore.subscribe((state, prev) => {
      if (state.slots !== prev.slots) onChange(state.slots, prev.slots);
    }),
  info: (s) => ({
    careerId: careerIdOf(s),
    stamp: count(s.savedAt),
    seq: count(s.seq),
    saveVersion: 1,
    ended: s.phase === "retired",
    seasonIndex: count(s.clock?.s),
    day: dayOf(s),
  }),
  summary: (s) => ({
    orgName: clip(s.me?.name, 60),
    abbrev: "",
    region: clip(s.me?.region, 16),
    difficulty: clip(s.diff, 16),
    seasonIndex: count(s.clock?.s),
    day: dayOf(s),
    ended: s.phase === "retired",
  }),
  others: () => storedCareerCount(CAREER_KEY),
  parse: (raw) => (isPlayerSave(raw) ? raw : null),
  adopt: (slot, save) => playerActions.adoptSave(slot, save),
  remove: (slot) => playerActions.dropSlot(slot),
  follow: followPlayerStorage,
  saveFailing: () => saveFailing("player"),
  milestone: (prev, next) =>
    !prev || !next || careerIdOf(prev) !== careerIdOf(next) || prev.clock?.s !== next.clock?.s || prev.phase !== next.phase || (Boolean(prev.event) && !next.event),
});

export const usePlayerCloudStore = cloud.store;
export const resetPlayerCloudForTests = cloud.reset;
