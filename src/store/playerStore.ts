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
import type { AmbitionId, BizId, DrillId, Gameplan, GearId, LuxId, MechId, QueueId, StaffId, TraitId, TripId } from "@/config/playerCareer";
import { SAVE_PLACES } from "@/config/saves";
import { createSave, type CreateInput } from "@/engine/player/create";
import {
  advance,
  canRetire,
  dismissReport,
  endSeries,
  endSession,
  finishAuto,
  openChapter,
  openSession,
  playBlock,
  playStory,
  quitTeam,
  retireNow,
  runRoutine,
  seriesGame,
  sessionGame,
  setPlan,
  simSeries,
  simSession,
  skipAhead,
  takeStage,
} from "@/engine/player/flow";
import { endLesson, endTalk, passTrial } from "@/engine/player/early";
import { accountMarks, clubGift, fitCar, paintSide, seeGarage } from "@/engine/player/garage";
import { catchUp, liveOpen, liveStep, restRun, setIdlePlan, startRun, type IdlePlan } from "@/engine/player/idle";
import { heal } from "@/engine/player/heal";
import { buyBiz, buyGear, buyLux, fireStaff, hireStaff, passDeals, signDeal, takeTrip } from "@/engine/player/life";
import { acceptOffer, counter, declineOffers, dressTeam, formTrio, passMeet } from "@/engine/player/offers";
import { planWeek } from "@/engine/player/week";
import { answerChat, endGuide, readChat, rollGuide, seePage, writeTo, type Write } from "@/engine/player/chat";
import { openSide, passSide } from "@/engine/player/events";
import { post, seeSocial } from "@/engine/player/social";
import { seeReels } from "@/engine/player/studio";
import type { PostId } from "@/config/playerCareer";
import { endWatch } from "@/engine/player/show";
import { setSignature } from "@/engine/player/programs";
import { rankSeen } from "@/engine/player/ranked";
import { setDream } from "@/engine/player/scouts";
import { startSeason } from "@/engine/player/season";
import { answerStory } from "@/engine/player/story";
import type { Block, Chair, LiveRun, SkipStop, PlayerSave, SessionKind, TeamCrest, WeekPlan } from "@/engine/player/types";
import { analyticsAllowed, flushPlayerVisit, notePlayer, trackEvent, trackEvents, trackOnboardingStep, trackPlayerPlayed } from "@/lib/analytics";
import type { CarConfig } from "@/lib/garage/config";
import { gameNow } from "@/lib/gameClock";
import { asCareerSwitch, onLocalCareerReplaced } from "@/lib/localOwner";
import { randomSeed } from "@/lib/rng";
import { aloneCounts, createdEvent, drillCounts, endedEvent, playedEvent, playerEventsFor, playerStepsFor, spendOn, visitCounts, visitEvent, type PlayerAct } from "./playerAnalytics";
import { skipUnchangedWrites } from "./careerPersist";
import { quietWrites, reportingMigrate } from "./persistStorage";
import { saveFailing } from "./saveHealth";
import { useProfileStore } from "./profileStore";
import { followOtherTabs, slotStorage } from "./slotStorage";
import type { EraGoalId } from "@/config/sagas";
import { pickEraGoal, playerBookEntry } from "@/engine/player/saga";

/** Any of the shared places may be his (`config/saves.ts`). */
export const PLAYER_SLOTS = SAVE_PLACES;
export const PLAYER_PERSIST_VERSION = 1;
const KEY = "rocket-draft:player:v1";

export interface PlayerStoreState {
  slots: (PlayerSave | null)[];
  activeSlot: number | null;
  /** Why the last "on to the next event" stopped. Not persisted. */
  lastSkip: { weeks: number; stop: SkipStop } | null;
  /** He is at it by himself: left there by hand, or by a page nobody touches (PC69). Not persisted: a page that opens never starts it. */
  alone: "hand" | "quiet" | null;
  /** What he did by himself until he was told to stop, waiting to be read. Not persisted. */
  aloneTold: LiveRun | null;
}

const empty = (): (PlayerSave | null)[] => Array.from({ length: PLAYER_SLOTS }, () => null);
const isSave = (x: unknown): x is PlayerSave => Boolean(x) && typeof x === "object" && (x as { v?: unknown }).v === 1 && typeof (x as { me?: unknown }).me === "object";

/** A save in today's shape. One from before v2.4.12 takes the last time he was seen as its stamp. */
function healed(raw: PlayerSave): PlayerSave {
  const s = heal(raw);
  s.savedAt ??= s.idle?.anchor ?? s.createdAt ?? 0;
  return s;
}

/** Mark a write of the career: the account copy tells "played here" by it. */
function stamp(s: PlayerSave): void {
  s.savedAt = Math.max(Date.now(), (s.savedAt ?? 0) + 1);
  s.seq = (s.seq ?? 0) + 1;
}

/** ADDITIVE, forever: keep each slot that is a player save, null the rest, pad or trim. */
export function migratePlayerState(persisted: unknown): Pick<PlayerStoreState, "slots" | "activeSlot"> {
  const state = (persisted ?? {}) as { slots?: unknown; activeSlot?: unknown };
  const raw = Array.isArray(state.slots) ? state.slots : [];
  const slots = empty().map((_, i) => (isSave(raw[i]) ? healed(raw[i]) : null));
  return { slots, activeSlot: typeof state.activeSlot === "number" && slots[state.activeSlot] ? state.activeSlot : null };
}

const disk = slotStorage<Pick<PlayerStoreState, "slots" | "activeSlot">>("player", () => readSlots());
/** Set while this tab reads again what another one wrote: the career open here stays open. */
let openHere: { slot: number; seed: number | undefined } | null = null;

export const usePlayerStore = create<PlayerStoreState>()(
  persist((): PlayerStoreState => ({ slots: empty(), activeSlot: null, lastSkip: null, alone: null, aloneTold: null }), {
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

const forget = (): void => {
  usePlayerStore.setState({ slots: empty(), activeSlot: null, lastSkip: null, alone: null, aloneTold: null });
};

/** Take over what another tab wrote (and, signed out there, what it moved aside). */
export function followPlayerStorage(): void {
  if (saveFailing("player")) return;
  const change = disk?.changedElsewhere(KEY);
  if (change === "written") asCareerSwitch(readSlots);
  else if (change === "removed") asCareerSwitch(forget);
}
followOtherTabs(KEY, followPlayerStorage);

// The slots belong to the account that owns the device (#170): when it changes,
// `lib/localOwner` moves the stored careers and this tab's copy follows.
onLocalCareerReplaced(() => {
  asCareerSwitch(() => {
    if (disk?.getItem(KEY)) return usePlayerStore.persist.rehydrate();
    forget();
    return undefined;
  });
});

export const activePlayer = (state: Pick<PlayerStoreState, "slots" | "activeSlot">): PlayerSave | null =>
  state.activeSlot === null ? null : (state.slots[state.activeSlot] ?? null);

// ---- analytics (`playerAnalytics.ts`): read off the write, never in the way of it ----

/** What a write says: the events, the first times, and what it adds to the visit. */
function report(before: PlayerSave, after: PlayerSave, what?: PlayerAct): void {
  if (!analyticsAllowed()) return;
  try {
    trackEvents(playerEventsFor(before, after, what, Date.now()));
    for (const step of playerStepsFor(before, after)) trackOnboardingStep(step);
    notePlayer(visitCounts(before, after, what), what?.k !== "quiet");
  } catch {
    // analytics must never break a save
  }
}

/** The visit so far, in one event: when the tab is hidden, or (`leaving`) when he leaves this career. */
function sendVisit(leaving = false): void {
  const s = activePlayer(usePlayerStore.getState());
  if (!s || !analyticsAllowed()) return;
  flushPlayerVisit((n) => visitEvent(s, n, window.location.hash?.slice(1).split("/")[0] ?? "", Date.now()), leaving);
}
if (typeof document !== "undefined")
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") sendVisit();
  });

/** Run an engine step on a copy of the open save. The clock of the time away starts again from now. */
function act<T>(fn: (s: PlayerSave) => T, extra?: (r: T) => Partial<PlayerStoreState>, what?: PlayerAct): T | undefined {
  const { slots, activeSlot } = usePlayerStore.getState();
  const save = activePlayer({ slots, activeSlot });
  if (activeSlot === null || !save) return undefined;
  const draft = structuredClone(save);
  const out = fn(draft);
  draft.idle.anchor = Math.max(draft.idle.anchor, gameNow().getTime());
  stamp(draft);
  const next = [...slots];
  next[activeSlot] = draft;
  usePlayerStore.setState({ slots: next, ...(extra ? extra(out) : {}) });
  tellAccount(draft);
  report(save, draft, what);
  return out;
}

/** The same for a thing he does himself: the autopilot stops there, and its count stays on the home. */
const byHand: typeof act = (fn, extra, what) => {
  playerActions.stopAlone(true);
  return act(fn, extra, what);
};
const quiet = { k: "quiet" } as const;

/** What the career has reached opens things in the account's garage. */
function tellAccount(s: PlayerSave): void {
  const { careerMarks, addCareerMarks } = useProfileStore.getState();
  const fresh = accountMarks(s).filter((m) => !careerMarks?.includes(m));
  if (fresh.length) addCareerMarks(fresh);
  useProfileStore.getState().keepCareers([playerBookEntry(s)]);
}

/** Playing on closes the answer he gave last. */
const moveOn = (s: PlayerSave) => void (s.story.last = null);
const clearSkip = (): Partial<PlayerStoreState> => ({ lastSkip: null });

export const playerActions = {
  create(slot: number, input: Omit<CreateInput, "seed" | "now">, seed = randomSeed()): void {
    const { slots } = usePlayerStore.getState();
    if (slot < 0 || slot >= PLAYER_SLOTS || slots[slot]) return;
    const next = [...slots];
    const save = createSave({ ...input, seed: seed >>> 0, now: gameNow().getTime() });
    stamp(save);
    next[slot] = save;
    usePlayerStore.setState({ slots: next, activeSlot: slot, lastSkip: null });
    trackEvent("career_created", createdEvent(save, slot));
    trackOnboardingStep("player_created");
  },
  /** Every career here in the book: a new one looks at it to be different. */
  file(): void {
    useProfileStore.getState().keepCareers(usePlayerStore.getState().slots.flatMap((s) => (s ? [playerBookEntry(s)] : [])));
  },
  select(slot: number | null): void {
    if (slot !== usePlayerStore.getState().activeSlot) sendVisit(true);
    if (slot === null || usePlayerStore.getState().slots[slot]) usePlayerStore.setState({ activeSlot: slot, lastSkip: null, alone: null, aloneTold: null });
  },
  remove(slot: number): void {
    const { slots, activeSlot } = usePlayerStore.getState();
    const gone = slots[slot];
    if (activeSlot === slot) sendVisit(true);
    if (gone && gone.phase !== "retired") trackEvent("player_ended", endedEvent(gone, "deleted", Date.now()));
    const next = [...slots];
    next[slot] = null;
    usePlayerStore.setState({ slots: next, activeSlot: activeSlot === slot ? null : activeSlot });
  },

  /** A career from the account, into its slot. False: not one this build can load, or no room for it. */
  adoptSave(slot: number, raw: PlayerSave): boolean {
    const { slots, activeSlot } = usePlayerStore.getState();
    if (slot < 0 || slot >= PLAYER_SLOTS || !isSave(raw)) return false;
    let save: PlayerSave;
    try {
      save = healed(structuredClone(raw));
    } catch {
      return false;
    }
    const next = [...slots];
    next[slot] = save;
    // Another career than the one open here: the screen goes back to the slots.
    const same = slots[slot]?.seed === save.seed;
    const open = activeSlot === slot ? { activeSlot: same ? slot : null, alone: null, aloneTold: null, lastSkip: null } : {};
    usePlayerStore.setState({ slots: next, ...open });
    if (!saveFailing("player")) return true;
    usePlayerStore.setState({ slots, activeSlot });
    return false;
  },
  /** Gone because it was deleted on another device: no ending to report. */
  dropSlot(slot: number): void {
    const { slots, activeSlot } = usePlayerStore.getState();
    const next = [...slots];
    next[slot] = null;
    usePlayerStore.setState({ slots: next, activeSlot: activeSlot === slot ? null : activeSlot });
  },

  /** Live the time since the last visit, and count the day. */
  wake(): void {
    playerActions.liveAway();
    const save = activePlayer(usePlayerStore.getState());
    if (save) trackPlayerPlayed(() => playedEvent(save, Date.now()));
  },
  liveAway(): void {
    const { slots, activeSlot } = usePlayerStore.getState();
    const save = activePlayer({ slots, activeSlot });
    if (activeSlot === null || !save) return;
    tellAccount(save);
    // A report still on screen is read before another is written.
    if (save.idle.report) return;
    const draft = structuredClone(save);
    const now = gameNow().getTime();
    // Only the clock of the time away moving is not play: the save keeps its stamp.
    if (catchUp(draft, now)) stamp(draft);
    else if (draft.idle.anchor === save.idle.anchor) return;
    const next = [...slots];
    next[activeSlot] = draft;
    usePlayerStore.setState({ slots: next, lastSkip: null });
  },
  /** What he does by himself with the page open: booked when its time is up, then the next. `on`: false while he plays himself. */
  live(on: boolean): void {
    const { slots, activeSlot, alone } = usePlayerStore.getState();
    const save = activePlayer({ slots, activeSlot });
    if (activeSlot === null || !save || save.idle.report || (on && !alone)) return;
    const now = gameNow().getTime();
    const run = save.idle.live?.now;
    if (on ? run && now >= run.at && now < run.at + run.ms : !run) return;
    const draft = structuredClone(save);
    if (!on) restRun(draft);
    // A tab in the background wakes once in a while: what ended meanwhile is booked one by one.
    else if (!liveStep(draft, now)) return;
    else for (let i = 0; i < 200 && liveStep(draft, now); i++);
    stamp(draft);
    const next = [...slots];
    next[activeSlot] = draft;
    usePlayerStore.setState({ slots: next });
    if (on) notePlayer(aloneCounts(save, draft));
  },
  /** Leave him at something by himself with the page open. */
  leaveAlone(why: "hand" | "quiet", plan?: IdlePlan): void {
    const save = activePlayer(usePlayerStore.getState());
    if (!save || !liveOpen(save)) return;
    act((s) => {
      if (plan) setIdlePlan(s, plan);
      startRun(s, why === "quiet");
    });
    usePlayerStore.setState({ alone: why });
    this.live(true);
  },
  /** He is done by himself, and the page tells what it gave. `quietly`: he sat down to play, and that comes first. */
  stopAlone(quietly = false): void {
    const { alone } = usePlayerStore.getState();
    if (!alone) return;
    act(restRun, undefined, quiet);
    const run = activePlayer(usePlayerStore.getState())?.idle.live;
    usePlayerStore.setState({ alone: null, aloneTold: !quietly && run && run.games + run.trains > 0 ? structuredClone(run) : null });
  },
  closeAlone: () => usePlayerStore.setState({ aloneTold: null }),
  closeIdle: () => act((s) => void (s.idle.report = null)),
  setIdle: (x: Partial<Pick<PlayerSave["idle"], "on">>) => act((s) => void Object.assign(s.idle, x)),
  /** The new rank was shown. */
  seeRank: (q: QueueId) => act((s) => rankSeen(s, q)),

  // ---- the week. Whatever he does himself ends what he was left at (PC76).
  seeChapter: () => act(openChapter),
  play: (b: Block, perf: number | null) => byHand((s) => (moveOn(s), playBlock(s, b, perf)), clearSkip, b.a === "train" ? { k: "train", hand: perf !== null } : undefined),
  routine: () => byHand((s) => (moveOn(s), runRoutine(s)), clearSkip, { k: "routine" }),
  /** Into the weekend's event, or past it. */
  weekend: () => byHand((s) => (moveOn(s), (s.done = null), advance(s)), clearSkip),
  skip: (weeks: number) => byHand((s) => (moveOn(s), skipAhead(s, weeks)), (r) => ({ lastSkip: r }), { k: "skip" }),
  closeDone: () => act((s) => void (s.done = null)),
  setBlock: (i: number, b: Block) => act((s) => {
      s.plan.blocks[i as 0 | 1 | 2] = b;
      s.plan.own = true;
    }),
  setBlocks: (b: readonly [Block, Block, Block]) => act((s) => {
      s.plan.blocks = [{ ...b[0] }, { ...b[1] }, { ...b[2] }];
      s.plan.own = true;
    }),
  /** The weeks plan themselves again. */
  letPlan: () =>
    act((s) => {
      s.plan.own = false;
      planWeek(s);
    }),
  set: (p: Partial<Omit<WeekPlan, "blocks">>) => act((s) => void Object.assign(s.plan, p)),
  setView: (v: Partial<PlayerSave["view"]>) => act((s) => void Object.assign(s.view, v)),

  // ---- games in a row, and the events
  sit: (kind: SessionKind, opts: { q?: QueueId; also?: readonly QueueId[]; up?: boolean; org?: string }) => byHand((s) => (moveOn(s), openSession(s, kind, opts)), clearSkip),
  /** How he plays from the next game on, and in the ones after. */
  plan: (p: Gameplan) =>
    act((s) => {
      setPlan(s, p);
      s.plan.call = { ...p };
    }),
  sessionGame: () => act(sessionGame, undefined, { k: "game" }),
  /** The game that decides a rank: on the 3D stage, or by like the others. Then back to the night. */
  stage: (on: boolean) => act((s) => takeStage(s, on)),
  endSession: () => act(endSession),
  simSession: () => act(simSession, undefined, { k: "sim" }),
  seriesGame: () => act(seriesGame, undefined, { k: "game" }),
  simSeries: () => act(simSeries, undefined, { k: "sim" }),
  endSeries: () => act(endSeries),
  finishEvent: () => act(finishAuto, undefined, { k: "finish" }),
  closeReport: () => act(dismissReport),
  endWatch: () => act(endWatch),

  // ---- teams
  formTrio: (call: number, name: string, crest?: TeamCrest) => act((s) => formTrio(s, call, name, crest)),
  passMeet: () => act(passMeet),
  passTrial: () => act(passTrial),
  /** The call is over, with what he said he wants. */
  endTalk: (aim: number) => act((s) => (endTalk(s, aim), rollGuide(s))),
  endLesson: (watch: "quick" | "full", knows: boolean) => act((s) => (endLesson(s, watch, knows), rollGuide(s))),
  // ---- the chats
  answerChat: (id: string, pick: number) => act((s) => answerChat(s, id, pick)),
  readChat: (id: string) => act((s) => readChat(s, id)),
  writeTo: (mate: string, what: Write) => act((s) => writeTo(s, mate, what)),
  post: (k: PostId) => act((s) => post(s, k)),
  seeSocial: () => act(seeSocial),
  seeReels: () => act(seeReels),
  seePage: (page: string) => act((s) => seePage(s, page)),
  /** He knows his way around: the rest of the pages at once. */
  endGuide: (id: string) =>
    act((s) => {
      readChat(s, id);
      endGuide(s);
    }),
  // ---- the cup on a weeknight, and the lineup
  side: () => byHand((s) => (moveOn(s), openSide(s)), clearSkip),
  passSide: () => act(passSide),
  dressTeam: (name: string, crest?: TeamCrest) => act((s) => dressTeam(s, name, crest)),
  accept: (id: string) => act((s) => (acceptOffer(s, id), clubGift(s)), undefined, { k: "accept", id }),
  counter: (id: string) => act((s) => counter(s, id), undefined, { k: "counter", id }),
  decline: (id?: string) => act((s) => declineOffers(s, id), undefined, { k: "decline" }),
  quitTeam: () => act(quitTeam),
  pickEraGoal: (id: EraGoalId) => act((s) => pickEraGoal(s, id)),
  askOut: (on: boolean) => act((s) => void (s.wantsOut = on)),
  dream: (org: string | null) => act((s) => setDream(s, org)),

  // ---- his own things
  learn: (id: MechId | null) => act((s) => void (s.plan.mech = id)),
  sign: (id: MechId | null) => act((s) => setSignature(s, id)),
  setMentor: (id: string | null) => act((s) => void (s.mentor = id)),
  buy: (id: GearId) => act((s) => buyGear(s, id), undefined, { k: "spend", on: spendOn(id) }),
  buyLux: (id: LuxId) => act((s) => buyLux(s, id), undefined, { k: "spend", on: "Home" }),
  /** On the car, bought first when it is not his. */
  fitCar: (patch: Partial<CarConfig>) => act((s) => fitCar(s, patch), undefined, { k: "spend", on: "Car" }),
  paintSide: (side: "blue" | "orange", part: "primary" | "secondary", paint: string) => act((s) => paintSide(s, side, part, paint), undefined, { k: "spend", on: "Car" }),
  seeGarage: () => act(seeGarage),
  hire: (id: StaffId) => act((s) => hireStaff(s, id), undefined, { k: "hire" }),
  fire: (id: StaffId) => act((s) => fireStaff(s, id)),
  trip: (id: TripId) => byHand((s) => takeTrip(s, id), undefined, { k: "spend", on: "Travel" }),
  signDeal: (id: string) => act((s) => signDeal(s, id), undefined, { k: "deal" }),
  passDeals: (id?: string) => act((s) => passDeals(s, id)),
  invest: (id: BizId) => act((s) => buyBiz(s, id), undefined, { k: "spend", on: "Business" }),

  /** An answer that is a game opens on the stage; with an arm in plaster nobody plays, and it is settled. */
  answer: (choice: number) =>
    act((s) => {
      if (!playStory(s, choice)) answerStory(s, choice);
    }),
  closeStory: () => act((s) => void (s.story.last = null)),
  readMail: (id: number) =>
    act((s) => {
      const m = s.mail?.find((x) => x.id === id);
      if (m) m.read = true;
    }),
  readAllMail: () => act((s) => s.mail?.forEach((m) => void (m.read = true))),

  readNews: () => act((s) => void (s.readNews = s.nextNews - 1)),

  /** The breaking story on screen was read, and with it whatever else happened by then. */
  readBreaking: () => act((s) => void (s.view.told = s.nextNews - 1)),

  // ---- counted, not saved
  /** How a training game went: ended with a score, left before the end, or broke. */
  drilled: (id: DrillId, how: "ended" | "left" | "broke", perf = 0) => notePlayer(drillCounts(id, how, perf)),
  /** A game on the match stage: seen to the end, or cut. */
  sawGame: (whole: boolean) => notePlayer(whole ? { gamesWatched: 1 } : { gamesSkipped: 1 }),

  startSeason: (trait: TraitId | null, ambition: AmbitionId | null = null) => act((s) => startSeason(s, trait, ambition)),
  retire: () => act((s) => (canRetire(s) ? retireNow(s) : undefined)),
  /** The job of manager: taken (the career it opened), passed on, or open again. */
  setChair: (chair: Chair | null) => act((s) => void (chair ? (s.chair = chair) : delete s.chair)),
};
