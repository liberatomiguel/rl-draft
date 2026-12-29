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
import type { AmbitionId, BizId, Gameplan, GearId, LuxId, MechId, QueueId, StaffId, TraitId, TripId } from "@/config/playerCareer";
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
import { catchUp, liveOpen, liveStep, restRun, startRun, switchRun, type IdleWhat } from "@/engine/player/idle";
import { overallOf } from "@/engine/player/growth";
import { heal } from "@/engine/player/heal";
import { buyBiz, buyGear, buyLux, fireStaff, hireStaff, passDeals, signDeal, takeTrip } from "@/engine/player/life";
import { acceptOffer, counter, declineOffers, dressTeam, formTrio, passMeet } from "@/engine/player/offers";
import { setSignature } from "@/engine/player/programs";
import { setDream } from "@/engine/player/scouts";
import { startSeason } from "@/engine/player/season";
import { answerStory } from "@/engine/player/story";
import type { Block, Chair, LiveRun, SkipStop, PlayerSave, SessionKind, TeamCrest, WeekPlan } from "@/engine/player/types";
import { anonymousId, trackEvent } from "@/lib/analytics";
import type { CarConfig } from "@/lib/garage/config";
import { gameNow } from "@/lib/gameClock";
import { randomSeed } from "@/lib/rng";
import { skipUnchangedWrites } from "./careerPersist";
import { quietWrites, reportingMigrate } from "./persistStorage";
import { saveFailing } from "./saveHealth";
import { useProfileStore } from "./profileStore";
import { followOtherTabs, slotStorage } from "./slotStorage";

export const PLAYER_SLOTS = 3;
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
  report(save, draft);
  const next = [...slots];
  next[activeSlot] = draft;
  usePlayerStore.setState({ slots: next, ...(extra ? extra(out) : {}) });
  tellAccount(draft);
  return out;
}

/** What the numbers of the mode count of a step: a chapter reached, a season closed, the first club. Never his name. */
function report(was: PlayerSave, s: PlayerSave): void {
  const chapter = s.path.ch > was.path.ch;
  const closed = s.review !== null && was.review === null;
  const clubsOf = (x: PlayerSave) => x.tally.clubs ?? 0;
  const club = clubsOf(was) === 0 && clubsOf(s) > 0;
  if (!chapter && !closed && !club) return;
  const careerId = (s.aid ??= anonymousId("pl"));
  const at = { careerId, difficulty: s.diff, region: s.me.region, seasonIndex: s.clock.s, week: s.clock.w, overall: Math.round(overallOf(s.me.attrs)) };
  const send = (kind: string, more: { chapter?: number; titles?: number; money?: number; ambition?: string; ambitionMet?: boolean; place?: number } = {}) =>
    trackEvent("career_player_progress", { ...at, actionId: `${careerId}:${s.clock.s}:${s.clock.w}:${kind}`, kind, ...more });
  if (chapter) send("chapter", { chapter: s.path.ch });
  if (club) send("first_club", { chapter: s.path.ch });
  if (closed) {
    const { ambition } = s.review!;
    send("season", { chapter: s.path.ch, titles: s.titles.filter((t) => t.s === s.clock.s).length, money: Math.round(s.me.money), ...(ambition ? { ambition: ambition.id, ambitionMet: ambition.done } : {}), ...(s.golden?.[0]?.at ? { place: s.golden[0].at } : {}) });
  }
}

/** The same for a thing he does himself: the autopilot stops there, and its count stays on the home. */
const byHand: typeof act = (fn, extra) => {
  playerActions.stopAlone(true);
  return act(fn, extra);
};

/** What the career has reached opens things in the account's garage. */
function tellAccount(s: PlayerSave): void {
  const { careerMarks, addCareerMarks } = useProfileStore.getState();
  const fresh = accountMarks(s).filter((m) => !careerMarks?.includes(m));
  if (fresh.length) addCareerMarks(fresh);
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
    const id = anonymousId("pl");
    save.aid = id;
    next[slot] = save;
    usePlayerStore.setState({ slots: next, activeSlot: slot, lastSkip: null });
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
    if (slot === null || usePlayerStore.getState().slots[slot]) usePlayerStore.setState({ activeSlot: slot, lastSkip: null, alone: null, aloneTold: null });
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
    tellAccount(save);
    // A report still on screen is read before another is written.
    if (save.idle.report) return;
    const draft = structuredClone(save);
    const now = gameNow().getTime();
    if (!catchUp(draft, now)) {
      if (draft.idle.anchor === save.idle.anchor) return;
    }
    report(save, draft);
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
    report(save, draft);
    const next = [...slots];
    next[activeSlot] = draft;
    usePlayerStore.setState({ slots: next });
  },
  /** Leave him at something by himself with the page open. */
  leaveAlone(why: "hand" | "quiet", what?: IdleWhat): void {
    const save = activePlayer(usePlayerStore.getState());
    if (!save || !liveOpen(save)) return;
    act((s) => {
      startRun(s);
      if (what) switchRun(s, what);
    });
    usePlayerStore.setState({ alone: why });
    this.live(true);
  },
  /** Something else, without stopping. */
  aloneAt: (what: IdleWhat) => act((s) => switchRun(s, what)),
  /** He is done by himself, and the page tells what it gave. `quietly`: he sat down to play, and that comes first. */
  stopAlone(quietly = false): void {
    const { alone } = usePlayerStore.getState();
    if (!alone) return;
    act(restRun);
    const run = activePlayer(usePlayerStore.getState())?.idle.live;
    usePlayerStore.setState({ alone: null, aloneTold: !quietly && run && run.games + run.trains > 0 ? structuredClone(run) : null });
  },
  closeAlone: () => usePlayerStore.setState({ aloneTold: null }),
  closeIdle: () => act((s) => void (s.idle.report = null)),
  setIdle: (x: Partial<Pick<PlayerSave["idle"], "on" | "mix" | "p" | "q" | "all">>) => act((s) => void Object.assign(s.idle, x)),

  // ---- the week. Whatever he does himself ends what he was left at (PC76).
  seeChapter: () => act(openChapter),
  play: (b: Block, perf: number | null) => byHand((s) => (moveOn(s), playBlock(s, b, perf)), clearSkip),
  routine: () => byHand((s) => (moveOn(s), runRoutine(s)), clearSkip),
  /** Into the weekend's event, or past it. */
  weekend: () => byHand((s) => (moveOn(s), (s.done = null), advance(s)), clearSkip),
  skip: (weeks: number) => byHand((s) => (moveOn(s), skipAhead(s, weeks)), (r) => ({ lastSkip: r })),
  closeDone: () => act((s) => void (s.done = null)),
  setBlock: (i: number, b: Block) => act((s) => void (s.plan.blocks[i as 0 | 1 | 2] = b)),
  setBlocks: (b: readonly [Block, Block, Block]) => act((s) => void (s.plan.blocks = [{ ...b[0] }, { ...b[1] }, { ...b[2] }])),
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
  sessionGame: () => act(sessionGame),
  /** The game that decides a rank: on the 3D stage, or by like the others. Then back to the night. */
  stage: (on: boolean) => act((s) => takeStage(s, on)),
  endSession: () => act(endSession),
  simSession: () => act(simSession),
  seriesGame: () => act(seriesGame),
  simSeries: () => act(simSeries),
  endSeries: () => act(endSeries),
  finishEvent: () => act(finishAuto),
  closeReport: () => act(dismissReport),

  // ---- teams
  formTrio: (third: number, name: string, crest?: TeamCrest) => act((s) => formTrio(s, third, name, crest)),
  passMeet: () => act(passMeet),
  passTrial: () => act(passTrial),
  /** The call is over, with what he said he wants. */
  endTalk: (aim: number) => act((s) => endTalk(s, aim)),
  endLesson: (watch: "quick" | "full") => act((s) => endLesson(s, watch)),
  dressTeam: (name: string, crest: TeamCrest) => act((s) => dressTeam(s, name, crest)),
  accept: (id: string) => act((s) => (acceptOffer(s, id), clubGift(s))),
  counter: (id: string) => act((s) => counter(s, id)),
  decline: () => act(declineOffers),
  quitTeam: () => act(quitTeam),
  askOut: (on: boolean) => act((s) => void (s.wantsOut = on)),
  dream: (org: string | null) => act((s) => setDream(s, org)),

  // ---- his own things
  learn: (id: MechId | null) => act((s) => void (s.plan.mech = id)),
  sign: (id: MechId | null) => act((s) => setSignature(s, id)),
  setMentor: (id: string | null) => act((s) => void (s.mentor = id)),
  buy: (id: GearId) => act((s) => buyGear(s, id)),
  buyLux: (id: LuxId) => act((s) => buyLux(s, id)),
  /** On the car, bought first when it is not his. */
  fitCar: (patch: Partial<CarConfig>) => act((s) => fitCar(s, patch)),
  paintSide: (side: "blue" | "orange", part: "primary" | "secondary", paint: string) => act((s) => paintSide(s, side, part, paint)),
  seeGarage: () => act(seeGarage),
  hire: (id: StaffId) => act((s) => hireStaff(s, id)),
  fire: (id: StaffId) => act((s) => fireStaff(s, id)),
  trip: (id: TripId) => byHand((s) => takeTrip(s, id)),
  signDeal: (id: string) => act((s) => signDeal(s, id)),
  passDeals: () => act(passDeals),
  invest: (id: BizId) => act((s) => buyBiz(s, id)),

  answer: (choice: number) => act((s) => answerStory(s, choice)),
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

  startSeason: (trait: TraitId | null, ambition: AmbitionId | null = null) => act((s) => startSeason(s, trait, ambition)),
  retire: () => act((s) => (canRetire(s) ? retireNow(s) : undefined)),
  /** The job of manager: taken (the career it opened), passed on, or open again. */
  setChair: (chair: Chair | null) => act((s) => void (chair ? (s.chair = chair) : delete s.chair)),
};
