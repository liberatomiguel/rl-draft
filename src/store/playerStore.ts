"use client";

/**
 * Player Career: the store (docs/PLAYER-CAREER.md). A thin shell over
 * `engine/player`: every action clones the open save, lets the engine change
 * the copy and puts it back. Its own key, `rocket-draft:player:v1`, three slots
 * beside the manager's (persist contract, DESIGN-DECISIONS #409).
 *
 * The migrate is additive from day one: it keeps every slot it can read and
 * pads the list, never a reset.
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ActivityId, CupId, GearId, MechId, PriorityId, StaffId, StanceId, TraitId, TripId } from "@/config/playerCareer";
import { createSave, type CreateInput } from "@/engine/player/create";
import {
  advance,
  canRetire,
  commitGame,
  dismissReport,
  endSeries,
  finishAuto,
  playBlock,
  playWeek,
  quitTeam,
  retireNow,
  setLoadout,
  simGame,
  simSeries,
  skipAhead,
} from "@/engine/player/flow";
import { catchUp, takeFind } from "@/engine/player/idle";
import { heal } from "@/engine/player/heal";
import { answerPress, endDuel, endTryout, passDuel, setDream } from "@/engine/player/people";
import type { Played } from "@/engine/player/week";
import { buyGear, fireStaff, hireStaff, takeTrip } from "@/engine/player/life";
import { acceptOffer, counter, declineOffers } from "@/engine/player/offers";
import { startSeason } from "@/engine/player/season";
import { answerStory } from "@/engine/player/story";
import type { FindId, IdleStop, LiveGame, PlayerSave, StatKey, WeekPlan } from "@/engine/player/types";
import { anonymousId, trackEvent } from "@/lib/analytics";
import { gameDay, gameNow } from "@/lib/gameClock";
import { randomSeed } from "@/lib/rng";
import { skipUnchangedWrites } from "./careerPersist";
import { quietWrites, reportingMigrate } from "./persistStorage";
import { saveFailing } from "./saveHealth";
import { followOtherTabs, slotStorage } from "./slotStorage";

export const PLAYER_SLOTS = 3;
export const PLAYER_PERSIST_VERSION = 1;
const KEY = "rocket-draft:player:v1";

export interface PlayerStoreState {
  slots: (PlayerSave | null)[];
  activeSlot: number | null;
  /** Why the last "on to the next event" stopped. Not persisted. */
  lastSkip: { weeks: number; stop: IdleStop } | null;
}

const empty = (): (PlayerSave | null)[] => Array.from({ length: PLAYER_SLOTS }, () => null);
const isSave = (x: unknown): x is PlayerSave => Boolean(x) && typeof x === "object" && (x as { v?: unknown }).v === 1 && typeof (x as { me?: unknown }).me === "object";

/** ADDITIVE, forever: keep each slot that is a player save, null the rest, pad or trim. */
export function migratePlayerState(persisted: unknown): Pick<PlayerStoreState, "slots" | "activeSlot"> {
  const state = (persisted ?? {}) as { slots?: unknown; activeSlot?: unknown };
  const raw = Array.isArray(state.slots) ? state.slots : [];
  const slots = empty().map((_, i) => (isSave(raw[i]) ? heal(raw[i]) : null));
  return { slots, activeSlot: typeof state.activeSlot === "number" && slots[state.activeSlot] ? state.activeSlot : null };
}

const disk = slotStorage<Pick<PlayerStoreState, "slots" | "activeSlot">>("player", () => readSlots());
/** Set while this tab reads again what another one wrote: the career open here stays open. */
let openHere: { slot: number; seed: number | undefined } | null = null;

export const usePlayerStore = create<PlayerStoreState>()(
  persist((): PlayerStoreState => ({ slots: empty(), activeSlot: null, lastSkip: null }), {
    name: "rocket-draft:player:v1",
    version: PLAYER_PERSIST_VERSION,
    storage: quietWrites("player", skipUnchangedWrites(disk, ["slots", "activeSlot"])),
    migrate: reportingMigrate("player", PLAYER_PERSIST_VERSION, (persisted) => migratePlayerState(persisted)),
    partialize: (state) => ({ slots: state.slots, activeSlot: state.activeSlot }),
    merge: (persisted, current) => {
      const read = migratePlayerState(persisted);
      if (openHere) read.activeSlot = read.slots[openHere.slot]?.seed === openHere.seed ? openHere.slot : null;
      return { ...current, ...read };
    },
  }),
);

function readSlots(): void {
  const { slots, activeSlot } = usePlayerStore.getState();
  openHere = { slot: activeSlot ?? -1, seed: activeSlot === null ? undefined : slots[activeSlot]?.seed };
  try {
    void usePlayerStore.persist.rehydrate();
  } finally {
    openHere = null;
  }
}

followOtherTabs(KEY, () => {
  if (!saveFailing("player") && disk?.changedElsewhere(KEY) === "written") readSlots();
});

export const activePlayer = (state: Pick<PlayerStoreState, "slots" | "activeSlot">): PlayerSave | null =>
  state.activeSlot === null ? null : (state.slots[state.activeSlot] ?? null);

/** Run an engine step on a copy of the open save. The clock of the time away starts again from now. */
function act<T>(fn: (s: PlayerSave) => T, extra?: (r: T) => Partial<PlayerStoreState>): T | undefined {
  const { slots, activeSlot } = usePlayerStore.getState();
  const save = activePlayer({ slots, activeSlot });
  if (activeSlot === null || !save) return undefined;
  const draft = structuredClone(save);
  const out = fn(draft);
  draft.idle.anchor = Math.max(draft.idle.anchor, gameNow().getTime());
  const next = [...slots];
  next[activeSlot] = draft;
  usePlayerStore.setState({ slots: next, ...(extra ? extra(out) : {}) });
  return out;
}

/** Playing on closes the answer he gave last. */
const moveOn = (s: PlayerSave) => void (s.story.last = null);

export const playerActions = {
  create(slot: number, input: Omit<CreateInput, "seed" | "now">, seed = randomSeed()): void {
    const { slots } = usePlayerStore.getState();
    if (slot < 0 || slot >= PLAYER_SLOTS || slots[slot]) return;
    const next = [...slots];
    const save = createSave({ ...input, seed: seed >>> 0, now: gameNow().getTime() });
    next[slot] = save;
    usePlayerStore.setState({ slots: next, activeSlot: slot, lastSkip: null });
    const id = anonymousId("pl");
    trackEvent("career_created", {
      careerId: id,
      actionId: `${id}:0:0:create`,
      region: save.me.region,
      difficulty: save.diff,
      rosterKey: save.me.archetype,
      startOverall: Math.round(save.startOvr),
      startBalance: save.me.money,
      slot,
      start: "player",
    });
  },
  select(slot: number | null): void {
    if (slot === null || usePlayerStore.getState().slots[slot]) usePlayerStore.setState({ activeSlot: slot, lastSkip: null });
  },
  remove(slot: number): void {
    const { slots, activeSlot } = usePlayerStore.getState();
    const next = [...slots];
    next[slot] = null;
    usePlayerStore.setState({ slots: next, activeSlot: activeSlot === slot ? null : activeSlot });
  },

  /** Live the time since the last visit. */
  wake(): void {
    const { slots, activeSlot } = usePlayerStore.getState();
    const save = activePlayer({ slots, activeSlot });
    if (activeSlot === null || !save) return;
    // A report still on screen is read before another is written.
    if (save.idle.report) return;
    const draft = structuredClone(save);
    const now = gameNow().getTime();
    if (!catchUp(draft, now, gameDay())) {
      if (draft.idle.anchor === save.idle.anchor) return;
    }
    const next = [...slots];
    next[activeSlot] = draft;
    usePlayerStore.setState({ slots: next, lastSkip: null });
  },
  closeIdle: () => act((s) => void (s.idle.report = null)),
  takeFind: (id: FindId) => act((s) => takeFind(s, id)),
  setIdle: (on: boolean) => act((s) => void (s.idle.on = on)),

  advance: () => act((s) => (moveOn(s), advance(s)), () => ({ lastSkip: null })),
  playBlock: (a: ActivityId, played: Played) => act((s) => (moveOn(s), playBlock(s, a, played)), () => ({ lastSkip: null })),
  playWeek: () => act((s) => (moveOn(s), playWeek(s)), () => ({ lastSkip: null })),
  skip: (weeks: number) => act((s) => (moveOn(s), skipAhead(s, weeks)), (r) => ({ lastSkip: r })),

  setBlocks: (blocks: readonly [ActivityId, ActivityId, ActivityId]) => act((s) => void (s.plan.blocks = [...blocks])),
  setBlock: (i: number, a: ActivityId) => act((s) => void (s.plan.blocks[i as 0 | 1 | 2] = a)),
  setPlan: (p: Partial<Omit<WeekPlan, "blocks">>) => act((s) => void Object.assign(s.plan, p)),
  setFocus: (focus: StatKey | "auto") => act((s) => void (s.plan.focus = focus)),
  setLab: (lab: MechId | null) => act((s) => void (s.plan.lab = lab)),
  setWeekend: (weekend: "auto" | "rest" | CupId) => act((s) => void (s.plan.weekend = weekend)),
  setLoadout: (list: readonly MechId[]) => act((s) => setLoadout(s, list)),
  setMentor: (id: string | null) => act((s) => void (s.mentor = id)),

  commitGame: (g: LiveGame, plan: { stance: StanceId; prio: PriorityId }) => act((s) => commitGame(s, g, plan)),
  setCall: (plan: { stance: StanceId; prio: PriorityId }) => act((s) => void (s.series && (s.series.plan = { ...plan }))),
  simGame: () => act(simGame),
  simSeries: () => act(simSeries),
  endSeries: () => act(endSeries),
  finishEvent: () => act(finishAuto),
  closeReport: () => act(dismissReport),

  accept: (id: string) => act((s) => acceptOffer(s, id)),
  counter: (id: string) => act((s) => counter(s, id)),
  decline: () => act(declineOffers),
  quitTeam: () => act(quitTeam),
  askOut: (on: boolean) => act((s) => void (s.wantsOut = on)),

  tryout: (org: string, won: number) => act((s) => endTryout(s, org, won)),
  dream: (org: string | null) => act((s) => setDream(s, org)),
  press: (i: number) => act((s) => answerPress(s, i)),
  duel: (won: number) => act((s) => endDuel(s, won)),
  passDuel: () => act(passDuel),

  buy: (id: GearId) => act((s) => buyGear(s, id)),
  hire: (id: StaffId) => act((s) => hireStaff(s, id)),
  fire: (id: StaffId) => act((s) => fireStaff(s, id)),
  trip: (id: TripId) => act((s) => takeTrip(s, id)),

  answer: (choice: number) => act((s) => answerStory(s, choice)),
  closeStory: () => act((s) => void (s.story.last = null)),
  seeRoad: () => act((s) => void (s.road.fresh = [])),
  readNews: () => act((s) => void (s.readNews = s.nextNews - 1)),

  startSeason: (trait: TraitId | null) => act((s) => startSeason(s, trait)),
  retire: () => act((s) => (canRetire(s) ? retireNow(s) : undefined)),
};
