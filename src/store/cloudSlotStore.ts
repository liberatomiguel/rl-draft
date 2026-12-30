"use client";

/**
 * Career cloud save (v2.0.26; both careers, by career and not by slot, since
 * v2.4.12) — the copy of each career in the player's account. localStorage stays the copy the game
 * plays from; this store only mirrors it to `career_saves` and brings the
 * account copy to a device that is behind. The rule is in `lib/careerCloud.ts`
 * (pure); this file carries it out. It knows nothing about either career: a
 * `CloudKind` says how to read, write and describe one (`careerCloudStore.ts`
 * for the manager's, `playerCloudStore.ts` for the player's).
 *
 * Save safety (same bar as the profile sync, DESIGN-DECISIONS #55.7):
 *  - a local save is replaced or removed only when the plan says so, and a
 *    download re-checks the slot right before it writes, so progress made while
 *    the payload was in flight, or another career, is never overwritten;
 *  - a local copy with play the account never saw is set aside first
 *    (`CLOUD_BACKUP_KEY`, the last one only);
 *  - the account copy is written through `push_career_save`, which refuses the
 *    write when the row moved on since this device last saw it. A refused write
 *    changes nothing and the plan is made again with the fresh rows;
 *  - a failed read never counts as "no copy";
 *  - a downloaded payload goes through the same migrations and repairs as a
 *    save loaded from storage; one the game cannot load is refused and the slot
 *    is untouched;
 *  - one cloud operation at a time, both careers in one queue (they share the
 *    device's places), and every queued step checks that the signed-in user is
 *    still the one it was queued for.
 *
 * The persist keys do not change. What this browser and the account last agreed
 * on (`CareerCloudBook`) is bookkeeping and lives under its own key.
 */

import { create } from "zustand";
import { CLOUD_SYNC } from "@/config/balance";
import { SAVE_PLACES } from "@/config/saves";
import { SITE } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import {
  CAREER_CLOUD_ROWS,
  baseFor,
  parseBook,
  planSync,
  withBase,
  withLocalDelete,
  type CareerCloudBook,
  type CareerCloudSummary,
  type CloudSlotMeta,
  type LocalSlotInfo,
  type SlotBase,
  type SyncPlan,
  type SyncStep,
} from "@/lib/careerCloud";
import { careerCloudAllowed } from "@/lib/careerCloudGate";
import { localCareerSwitching } from "@/lib/localOwner";
import { retrying } from "@/lib/retry";
import { decodeSaveText, encodeSaveText } from "@/lib/saveCodec";
import {
  accountsEnabled,
  deleteCareerSave,
  fetchCareerMetas,
  fetchCareerSave,
  pushCareerSave,
} from "@/lib/supabase";
import { isRecoverableSyncFailure, isTransientSyncFailure, type SyncFailReason } from "@/lib/syncErrors";
import { useAccountStore } from "./accountStore";
import { useProfileStore } from "./profileStore";

/** The copy of a save that was about to be replaced or removed with play the
 *  account never saw: the last one only. Not read by the game. */
export const CLOUD_BACKUP_KEY = "rocket-draft:career-cloud-backup:v1";

export type SlotCloudStatus =
  /** Nothing to say: the cloud copy is off, or the slot is empty on both sides. */
  | "none"
  /** This device and the account hold the same copy. */
  | "synced"
  /** Played here; the copy goes up after the quiet period. */
  | "pending"
  | "syncing"
  /** The account has no row left for this career. */
  | "full"
  /** The account copy was written by a newer build of the game. */
  | "newer"
  /** The last step failed; it will be tried again. */
  | "error";

/** One of the device's slots. */
export interface SlotCloud {
  status: SlotCloudStatus;
  /** The account copy of its career. */
  cloud: CloudSlotMeta | null;
}

/** Something the career shell tells the player once. */
export interface CareerCloudNotice {
  slot: number;
  /** `updated`: the account copy was ahead and replaced this device's.
   *  `restored`: the slot was empty here and the account copy filled it.
   *  `removed`: deleted on another device, so it left this one. */
  kind: "updated" | "restored" | "removed";
  orgName: string;
}

export interface CareerCloudState {
  /** The cloud copy is on for the signed-in player. */
  active: boolean;
  syncing: boolean;
  slots: SlotCloud[];
  /** Careers in the account that are not here: every place is taken. */
  waiting: number;
  notice: CareerCloudNotice | null;
  /** The reason of the last failed step, cleared by the next good one. */
  lastFailure: SyncFailReason | null;

  /** Wire the listeners (once). */
  start: () => void;
  /** Resolves once the account had its say (or after `CLOUD_READY_MS`): a page
   *  that plays a career on by itself waits for this first. */
  ready: () => Promise<void>;
  /** Ask the account again and reconcile every career. */
  syncNow: () => Promise<void>;
  dismissNotice: () => void;
}

/** What the store needs to know about one kind of career. Slots are places on
 *  the device and rows are places in the account, both counted from 0 within the
 *  kind: row `r` is `firstRow + r` in the table. A career may sit in any of them. */
export interface CloudKind<S> {
  /** The bookkeeping key. Not a save and not a zustand persist key. */
  bookKey: string;
  /** The first of this kind's rows in `career_saves`. */
  firstRow: number;
  /** The newest `saveVersion` this build can load. */
  maxSaveVersion: number;
  slots: () => readonly (S | null)[];
  /** Careers of the other kind on this device: they take places too. */
  others: () => number;
  subscribe: (onChange: (next: readonly (S | null)[], prev: readonly (S | null)[]) => void) => () => void;
  info: (save: S) => LocalSlotInfo;
  summary: (save: S) => CareerCloudSummary;
  /** A downloaded payload as a save, or null when it is not one this build can load. */
  parse: (raw: unknown) => S | null;
  /** Put it in the slot through the store's own migrations. False: nothing changed. */
  adopt: (slot: number, save: S) => boolean;
  remove: (slot: number) => void;
  /** Take over what another tab wrote. */
  follow: () => void;
  /** The browser is refusing this career's writes. */
  saveFailing: () => boolean;
  /** A step worth sending at once instead of waiting out the quiet period. */
  milestone: (prev: S | null, next: S | null) => boolean;
}

/** How long a page waits for the account before playing on without it. */
const CLOUD_READY_MS = 4000;
/** Play that never pauses goes up this often: the quiet period alone would hold it until it stopped. */
export const CLOUD_MAX_WAIT_MS = 90_000;

const EMPTY_SLOT: SlotCloud = { status: "none", cloud: null };
const emptySlots = (): SlotCloud[] => Array.from({ length: CAREER_CLOUD_ROWS }, () => EMPTY_SLOT);
const noRows = (): (CloudSlotMeta | null)[] => Array.from({ length: CAREER_CLOUD_ROWS }, () => null);

/** One cloud operation at a time, both careers together: they share the places. */
let chain: Promise<void> = Promise.resolve();
/** Every started store: a career removed in one makes room for the other's. */
const replans = new Set<() => void>();

/** One cloud store for one kind of career. */
export function createCloudSlotStore<S>(KIND: CloudKind<S>) {

// --- the browser's record ---------------------------------------------------

function newDeviceId(): string {
  const bytes = new Uint8Array(8);
  try {
    globalThis.crypto.getRandomValues(bytes);
  } catch {
    for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  return `d-${Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("")}`;
}

/** The record as last read or written. Only a fallback: storage is read every
 *  time, because another tab of the game may have written it since. */
let book: CareerCloudBook | null = null;

function readBook(): CareerCloudBook {
  let raw: string | null = null;
  try {
    raw = globalThis.localStorage?.getItem(KIND.bookKey) ?? null;
  } catch {
    raw = null;
  }
  if (raw === null && book) return book; // no storage (or it was cleared under us): keep what we know
  const parsed = parseBook(raw, () => book?.deviceId ?? newDeviceId());
  // First use on this browser: keep the device id from now on.
  if (raw === null) writeBook(parsed);
  book = parsed;
  return parsed;
}

function writeBook(next: CareerCloudBook): void {
  book = next;
  try {
    globalThis.localStorage?.setItem(KIND.bookKey, JSON.stringify(next));
  } catch {
    /* A lost record only costs the player a question later, never a save. */
  }
}

// --- the local side ---------------------------------------------------------

const localSave = (slot: number): S | null => KIND.slots()[slot] ?? null;
const localInfo = (save: S | null): LocalSlotInfo | null => (save ? KIND.info(save) : null);
const careerIdOf = (save: S): string => KIND.info(save).careerId;

/** Keep the copy that is about to go, when it carries play the account never
 *  saw. No room for it is not a reason to stop the sync. */
function setAside(row: number | null, save: S): void {
  try {
    globalThis.localStorage?.setItem(CLOUD_BACKUP_KEY, JSON.stringify({ row: row === null ? null : KIND.firstRow + row, at: Date.now(), save }));
  } catch {
    /* no room: the backup is a courtesy */
  }
}

/** This account's rows of this kind, by the kind's own row numbers. */
const ownRows = (metas: readonly CloudSlotMeta[]): (CloudSlotMeta | null)[] =>
  noRows().map((_, row) => {
    const m = metas.find((x) => x.slot === KIND.firstRow + row);
    return m ? { ...m, slot: row } : null;
  });

// --- module state (per page load) -------------------------------------------

/** True while this store writes a downloaded save (or a resolved delete) into
 *  the career store: that write is the sync's own, not the player's. */
let applying = false;
let pushTimer: ReturnType<typeof setTimeout> | undefined;
/** When the oldest change still waiting to go up was made (0: none waiting). */
let waitingSince = 0;
/** The account's rows as last seen (listed, or written by this tab). */
let rows = noRows();
/** Slots whose last step failed: shown as such until one goes through. */
const broken = new Set<number>();
/** Writes of a slot refused in a row for a reason that will not pass on its own
 *  (not the network, not the server). After `HARD_FAIL_LIMIT` the slot stops
 *  sending its payload again for this page load. */
const hardFails = new Map<number, number>();
const HARD_FAIL_LIMIT = 3;
/** A reconcile is owed (a recoverable failure): retried after a pause, on
 *  `online`, or when the tab returns. */
let owedFor: string | null = null;
let resyncTimer: ReturnType<typeof setTimeout> | undefined;
let resyncAttempt = 0;
let hiddenAt = 0;
let started = false;
/** The user the cloud copy is currently on for (null = off). */
let activeUser: string | null = null;
/** The user whose account rows this tab has listed at least once this load.
 *  Until then the rows are unknown, not empty: no step may act on them. */
let listedFor: string | null = null;
/** Undo for the listeners `start()` registers (tests re-start the store). */
let stopListeners: (() => void) | undefined;

const store = create<CareerCloudState>((set, get) => {
  const userId = (): string | null => {
    if (!accountsEnabled) return null;
    const session = useAccountStore.getState().session;
    if (!session) return null;
    return careerCloudAllowed(useProfileStore.getState().grants) ? session.user.id : null;
  };

  const patchSlot = (slot: number, patch: Partial<SlotCloud>): void => {
    set((state) => ({ slots: state.slots.map((s, i) => (i === slot ? { ...s, ...patch } : s)) }));
  };

  /** #400: while the browser refuses the career's writes, what this tab agrees
   *  with the account is kept in memory only. The record in storage goes on
   *  describing the copy in storage, so the next load sees "unchanged here, moved
   *  on in the account" and brings the account copy back. Recorded as usual, the
   *  older local copy would look like new play and replace it. */
  const unsaved = new Map<string, SlotBase | null>();
  const setBase = (uid: string, row: number, base: SlotBase | null): void => {
    const key = `${uid}:${row}`;
    if (KIND.saveFailing()) {
      unsaved.set(key, base);
      return;
    }
    unsaved.delete(key);
    writeBook(withBase(readBook(), uid, row, base));
  };
  const baseOfRow = (uid: string, row: number): SlotBase | null => {
    const key = `${uid}:${row}`;
    return unsaved.has(key) ? unsaved.get(key)! : baseFor(readBook(), uid, row);
  };

  const clearResync = (): void => {
    if (resyncTimer !== undefined) clearTimeout(resyncTimer);
    resyncTimer = undefined;
  };

  /** A step failed: say so once per session, stage and reason; remember whether
   *  it is worth trying again. */
  /** v2.3.17: this page load's first failed upload, and whether its recovery was sent. */
  let firstPushFailure: { at: number; reason: string; uid: string } | null = null;
  let recoveryTracked = false;

  const failed = (
    uid: string,
    slot: number | null,
    stage: "list" | "read" | "push" | "delete" | "load",
    failure: { reason?: SyncFailReason; code?: string },
  ): void => {
    const reason = failure.reason ?? "other";
    // v2.3.17: only an upload that failed can "recover" (the next upload that lands).
    if (stage === "push") firstPushFailure ??= { at: Date.now(), reason, uid };
    trackEvent("career_cloud_failed", {
      actionId: `career_cloud_failed:${stage}:${reason}`,
      stage,
      reason,
      ...(failure.code ? { code: failure.code } : {}),
    });
    if (slot !== null) broken.add(slot);
    set((state) => ({
      lastFailure: reason,
      slots: state.slots.map((sl, i) => (i === slot || (slot === null && sl.status === "syncing") ? { ...sl, status: "error" as const } : sl)),
    }));
    if (isRecoverableSyncFailure(failure.reason) && userId() === uid) {
      owedFor = uid;
      scheduleResync();
    }
  };

  function scheduleResync(): void {
    clearResync();
    const delays = CLOUD_SYNC.resyncDelaysMs;
    const delay = delays[Math.min(resyncAttempt, delays.length - 1)];
    if (delay === undefined) return;
    resyncAttempt += 1;
    resyncTimer = setTimeout(() => {
      resyncTimer = undefined;
      retryOwed();
    }, delay);
  }

  const retryOwed = (): void => {
    const uid = userId();
    if (!uid || owedFor !== uid) return;
    clearResync();
    void enqueue(uid, () => reconcile(uid));
  };


  /** Queue a cloud step for `uid`. It runs only if that user is still the one
   *  the cloud copy is on for when its turn comes. */
  const enqueue = (uid: string, task: () => Promise<void>): Promise<void> => {
    chain = chain
      .then(async () => {
        if (userId() !== uid) return;
        set({ syncing: true });
        try {
          KIND.follow(); // #400: never a copy another tab has already played past
          await task();
        } finally {
          set({ syncing: false });
        }
      })
      .catch(() => {
        // An unexpected throw: nothing may stay "syncing" forever.
        set((state) => ({
          syncing: false,
          slots: state.slots.map((slot) => (slot.status === "syncing" ? { ...slot, status: "error" as const } : slot)),
        }));
      });
    return chain;
  };

  // --- the steps ------------------------------------------------------------
  // Each returns false when it did not go through and may be asked for again in
  // this same run (the account or the save moved under it).

  const relist = async (uid: string, slot: number): Promise<boolean> => {
    const metas = await fetchCareerMetas(uid);
    if (userId() !== uid) return false;
    if (metas.status === "error") {
      failed(uid, slot, "list", metas);
      return false;
    }
    rows = ownRows(metas.slots);
    return true;
  };

  /** Write this device's copy in `slot` to the account. */
  const upload = async (uid: string, slot: number, row: number, expectedRevision: number | null): Promise<boolean> => {
    const save = localSave(slot);
    if (!save) return true;
    const info = localInfo(save)!;
    if ((hardFails.get(slot) ?? 0) >= HARD_FAIL_LIMIT) {
      broken.add(slot);
      return true;
    }
    patchSlot(slot, { status: "syncing" });
    const payload = await encodeSaveText(JSON.stringify(save));
    const res = await pushCareerSave(uid, {
      slot: KIND.firstRow + row,
      careerId: info.careerId,
      saveVersion: info.saveVersion,
      seq: info.seq,
      summary: KIND.summary(save),
      payload,
      deviceId: readBook().deviceId,
      release: SITE.version,
      savedAt: info.stamp,
      expectedRevision,
    });
    if (userId() !== uid) return true;
    if (res.status === "ok") {
      setBase(uid, row, { careerId: info.careerId, revision: res.revision, stamp: info.stamp });
      rows[row] = {
        slot: row,
        careerId: info.careerId,
        saveVersion: info.saveVersion,
        seq: info.seq,
        revision: res.revision,
        savedAt: info.stamp,
        updatedAt: res.updatedAt,
        deviceId: readBook().deviceId,
        summary: KIND.summary(save),
      };
      broken.delete(slot);
      hardFails.delete(slot);
      set({ lastFailure: null });
      if (firstPushFailure?.uid === uid && !recoveryTracked) {
        recoveryTracked = true;
        trackEvent("career_cloud_recovered", {
          actionId: `career_cloud_recovered:${firstPushFailure.reason}`,
          reason: firstPushFailure.reason,
          afterSec: Math.round((Date.now() - firstPushFailure.at) / 1000),
        });
      }
      // Played again while the copy was going up: it goes again, after the pause.
      if (localInfo(localSave(slot))?.stamp !== info.stamp) schedulePush(false);
      return true;
    }
    if (res.status === "conflict" || res.status === "missing") {
      // Nothing was written. The account holds something else now.
      return !(await relist(uid, slot));
    }
    if (!isRecoverableSyncFailure(res.reason)) hardFails.set(slot, (hardFails.get(slot) ?? 0) + 1);
    failed(uid, slot, "push", res);
    return true;
  };

  /** Bring the career in `row` to `slot`. */
  const download = async (uid: string, row: number, slot: number): Promise<boolean> => {
    const expected = localInfo(localSave(slot));
    patchSlot(slot, { status: "syncing" });
    const res = await retrying(
      () => fetchCareerSave(uid, KIND.firstRow + row),
      (r) => r.status === "error" && isTransientSyncFailure(r.reason),
      CLOUD_SYNC.retryDelaysMs,
    );
    if (userId() !== uid) return true;
    if (res.status === "error") {
      failed(uid, slot, "read", res);
      return true;
    }
    if (res.status === "empty") {
      rows[row] = null;
      return false;
    }
    let raw: unknown = null;
    try {
      raw = JSON.parse(await decodeSaveText(res.payload));
    } catch {
      raw = null;
    }
    if (userId() !== uid) return true;
    const meta = { ...res.meta, slot: row };
    const known = rows[row]?.careerId;
    rows[row] = meta;
    // The row changed hands since the plan was made: plan again.
    if (meta.careerId !== known) return false;
    const parsed = KIND.parse(raw);
    if (!parsed) {
      failed(uid, slot, "load", { reason: "other" });
      return true;
    }
    // The save here moved while the payload was in flight: do not overwrite it.
    KIND.follow();
    const save = localSave(slot);
    const before = localInfo(save);
    if (before?.stamp !== expected?.stamp || before?.careerId !== expected?.careerId) return false;
    const base = baseOfRow(uid, row);
    if (save && before && !(base && base.careerId === before.careerId && base.stamp === before.stamp)) setAside(row, save);
    applying = true;
    let adopted = false;
    try {
      adopted = KIND.adopt(slot, parsed);
    } finally {
      applying = false;
    }
    if (!adopted) {
      failed(uid, slot, "load", { reason: "other" });
      return true;
    }
    const now = localInfo(localSave(slot))!;
    setBase(uid, row, { careerId: now.careerId, revision: meta.revision, stamp: now.stamp });
    broken.delete(slot);
    set({
      lastFailure: null,
      notice: { slot, kind: before ? "updated" : "restored", orgName: KIND.summary(localSave(slot)!).orgName },
    });
    return true;
  };

  const carry = async (uid: string, step: SyncStep): Promise<boolean> => {
    switch (step.type) {
      case "record":
        setBase(uid, step.row, step.base);
        return true;
      case "upload":
        return upload(uid, step.slot, step.row, step.expectedRevision);
      case "download":
        return download(uid, step.row, step.slot);
      case "delete-cloud": {
        const res = await deleteCareerSave(uid, KIND.firstRow + step.row, step.careerId, step.revision);
        if (userId() !== uid) return true;
        if (res.status === "error") {
          // The slot the career left says so, unless another one took it.
          failed(uid, localSave(step.row) ? null : step.row, "delete", res);
          return true;
        }
        // Not the row this device saw: another device wrote it, or it is already gone.
        if (!res.deleted) return !(await relist(uid, step.row));
        rows[step.row] = null;
        setBase(uid, step.row, null);
        return true;
      }
      case "delete-local": {
        const save = localSave(step.slot);
        if (!save) return true;
        const name = KIND.summary(save).orgName;
        // A courtesy copy: the delete was asked for on another device.
        setAside(step.row, save);
        applying = true;
        try {
          KIND.remove(step.slot);
        } finally {
          applying = false;
        }
        setBase(uid, step.row, null);
        set({ notice: { slot: step.slot, kind: "removed", orgName: name } });
        for (const replan of replans) if (replan !== kickNow) replan();
        return true;
      }
    }
  };

  const plan = (uid: string): SyncPlan => {
    const local = KIND.slots();
    const slots = Array.from({ length: CAREER_CLOUD_ROWS }, (_, i) => localInfo(local[i] ?? null));
    return planSync({
      local: slots,
      cloud: rows,
      base: noRows().map((_, row) => baseOfRow(uid, row)),
      maxSaveVersion: KIND.maxSaveVersion,
      room: SAVE_PLACES - KIND.others() - slots.filter(Boolean).length,
    });
  };

  /** What each slot shows once there is nothing left to do. */
  const paint = (p: SyncPlan): void => {
    let unreadable = p.unreadable;
    set({
      waiting: p.waiting,
      slots: emptySlots().map((_, slot) => {
        const row = p.rowOf[slot] ?? null;
        const cloud = row === null ? null : rows[row];
        const pending = p.steps.some((x) => (x.type === "upload" || x.type === "download") && x.slot === slot);
        const status: SlotCloudStatus = broken.has(slot)
          ? "error"
          : p.newer.includes(slot)
            ? "newer"
            : p.unsaved.includes(slot)
              ? "full"
              : pending
                ? "pending"
                : localSave(slot)
                  ? "synced"
                  : unreadable-- > 0
                    ? "newer"
                    : "none";
        return { status, cloud };
      }),
    });
  };

  /** Carry the plan out, one step at a time, planning again after each: every
   *  step changes what the next one finds. A step runs once per run, twice when
   *  the first try found the ground moved. */
  async function run(uid: string): Promise<void> {
    const done = new Set<string>();
    const moved = new Set<string>();
    const key = (x: SyncStep): string => `${x.type}:${"slot" in x ? x.slot : ""}:${x.row}`;
    for (;;) {
      if (userId() !== uid) return;
      KIND.follow();
      const p = plan(uid);
      const step = p.steps.find((x) => !done.has(key(x)));
      if (!step) {
        paint(p);
        return;
      }
      const through = await carry(uid, step);
      if (userId() !== uid) return;
      if (through) done.add(key(step));
      else if (!moved.has(key(step))) moved.add(key(step));
      else {
        done.add(key(step));
        // The account keeps moving under us: try again after a pause.
        failed(uid, "slot" in step ? step.slot : null, step.type === "download" ? "read" : "push", { reason: "network" });
      }
    }
  }

  /** Ask the account for every row and reconcile them with the slots. */
  async function reconcile(uid: string): Promise<void> {
    const metas = await retrying(
      () => fetchCareerMetas(uid),
      (r) => r.status === "error" && isTransientSyncFailure(r.reason),
      CLOUD_SYNC.retryDelaysMs,
    );
    if (userId() !== uid) return;
    if (metas.status === "error") {
      failed(uid, null, "list", metas);
      return;
    }
    owedFor = null;
    listedFor = uid;
    clearResync();
    resyncAttempt = 0;
    broken.clear();
    rows = ownRows(metas.slots);
    set({ lastFailure: null });
    await run(uid);
  }

  /** Reconcile against the rows this tab last saw (the write itself checks the
   *  revision, so a stale view is caught by the server). */
  const kickNow = (): void => {
    const uid = userId();
    if (!uid) return;
    void enqueue(uid, () => (listedFor === uid ? run(uid) : reconcile(uid)));
  };

  function schedulePush(now: boolean): void {
    if (pushTimer !== undefined) clearTimeout(pushTimer);
    pushTimer = undefined;
    if (!userId()) return;
    if (now) {
      waitingSince = 0;
      kickNow();
      return;
    }
    waitingSince ||= Date.now();
    pushTimer = setTimeout(() => {
      pushTimer = undefined;
      waitingSince = 0;
      kickNow();
    }, Math.max(0, Math.min(CLOUD_SYNC.careerPushDebounceMs, waitingSince + CLOUD_MAX_WAIT_MS - Date.now())));
  }

  const flushPending = (): void => {
    if (pushTimer !== undefined) schedulePush(true);
  };

  const clearTimers = (): void => {
    if (pushTimer !== undefined) clearTimeout(pushTimer);
    pushTimer = undefined;
    waitingSince = 0;
    hardFails.clear();
    broken.clear();
    rows = noRows();
    clearResync();
    resyncAttempt = 0;
    owedFor = null;
  };

  /** The signed-in user, or their access to the cloud copy, changed. */
  const refreshActive = (): void => {
    const uid = userId();
    if (uid === activeUser) return;
    activeUser = uid;
    listedFor = null;
    clearTimers();
    set({ active: uid !== null, slots: emptySlots(), waiting: 0, notice: null, lastFailure: null });
    if (uid) void enqueue(uid, () => reconcile(uid));
  };

  /** The career store changed: note what the player did to each slot. */
  const onCareerChange = (next: readonly (S | null)[], prev: readonly (S | null)[]): void => {
    // v2.0.29: slots swapped for another account's (sign-in / sign-out) are not
    // the player emptying them: no delete mark, no push.
    if (applying || localCareerSwitching() || next === prev) return;
    let urgent = false;
    let removed = false;
    let changed = false;
    for (let slot = 0; slot < CAREER_CLOUD_ROWS; slot++) {
      const before = prev[slot] ?? null;
      const after = next[slot] ?? null;
      if (before === after) continue;
      changed = true;
      // The career left this device: the account copy is to go too (see `withLocalDelete` for whose).
      if (before && (!after || careerIdOf(after) !== careerIdOf(before))) {
        const signedIn = useAccountStore.getState().session?.user.id ?? null;
        writeBook(withLocalDelete(readBook(), careerIdOf(before), signedIn));
        hardFails.delete(slot);
        broken.delete(slot);
        removed = true;
      }
      urgent ||= KIND.milestone(before, after);
      if (userId()) patchSlot(slot, { status: after ? "pending" : "syncing" });
    }
    if (!changed || !userId()) return;
    schedulePush(urgent);
    // A place came free: a career of the other kind may be waiting for it.
    if (removed) for (const replan of replans) if (replan !== kickNow) replan();
  };

  return {
    active: false,
    syncing: false,
    slots: emptySlots(),
    waiting: 0,
    notice: null,
    lastFailure: null,

    start: () => {
      if (started) return;
      started = true;
      readBook(); // creates the device id on first use
      replans.add(kickNow);
      const stopCareer = KIND.subscribe(onCareerChange);
      const stopAccount = useAccountStore.subscribe(refreshActive);
      const stopProfile = useProfileStore.subscribe((s, p) => {
        if (s.grants !== p.grants) refreshActive();
      });
      const doc = typeof document !== "undefined" ? document : null;
      const win = typeof window !== "undefined" ? window : null;
      const onVisibility = (): void => {
        if (doc?.visibilityState === "hidden") {
          hiddenAt = Date.now();
          flushPending(); // leaving the tab: send what is waiting
          return;
        }
        const uid = userId();
        if (!uid) return;
        const away = hiddenAt > 0 ? Date.now() - hiddenAt : 0;
        hiddenAt = 0;
        // Back after a while: another device may have played. Also retries an owed sync.
        if (owedFor === uid || away >= CLOUD_SYNC.careerRecheckAfterMs) {
          clearResync();
          void enqueue(uid, () => reconcile(uid));
        }
      };
      const onOnline = (): void => {
        if (resyncTimer === undefined) resyncAttempt = 0;
        retryOwed();
      };
      doc?.addEventListener("visibilitychange", onVisibility);
      win?.addEventListener("online", onOnline);
      stopListeners = () => {
        stopCareer();
        stopAccount();
        stopProfile();
        doc?.removeEventListener("visibilitychange", onVisibility);
        win?.removeEventListener("online", onOnline);
        clearTimers();
      };
      refreshActive();
    },

    ready: async () => {
      get().start();
      const pause = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
      const until = Date.now() + CLOUD_READY_MS;
      // The listeners of the same event (the tab coming back) queue their step first.
      await pause(0);
      while (accountsEnabled && useAccountStore.getState().status === "loading" && Date.now() < until) await pause(100);
      await Promise.race([chain, pause(Math.max(0, until - Date.now()))]);
    },

    syncNow: async () => {
      const uid = userId();
      if (!uid) return;
      await enqueue(uid, () => reconcile(uid));
    },

    dismissNotice: () => set({ notice: null }),
  };
});

/** Test support: drop the listeners and the per-load state so a test can start
 *  the store again from scratch. Never called by the app. */
function reset(): void {
  stopListeners?.();
  stopListeners = undefined;
  started = false;
  activeUser = null;
  listedFor = null;
  book = null;
  applying = false;
  hiddenAt = 0;
  chain = Promise.resolve();
  replans.clear();
  rows = noRows();
  broken.clear();
  store.setState({ active: false, syncing: false, slots: emptySlots(), waiting: 0, notice: null, lastFailure: null });
}

return { store, reset };
}
