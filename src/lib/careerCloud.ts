/**
 * Career cloud save — the reconcile rule (v2.0.26; by career, not by slot,
 * since v2.4.12, and shared with the Player Career). PURE: no network, no store,
 * no clock. `planSync` looks at one kind of career from three sides and says
 * what to do; the store (`store/cloudSlotStore.ts`) carries it out.
 *
 * The three sides:
 *  - LOCAL: the saves in this browser's localStorage. They stay the copies the
 *    game plays from (DESIGN-DECISIONS: player saves live on the device).
 *  - CLOUD: the rows in `career_saves` for this account (metadata only; a
 *    payload is downloaded when it is going to be used).
 *  - BASE: what this browser and the account last agreed on for each row (which
 *    career, which cloud revision, which local stamp). It is what tells "I
 *    played here" from "someone played elsewhere".
 *
 * A career is itself wherever it sits: a slot and a row are only places. Two
 * different careers therefore never compete, they take two places, and the
 * player is never asked. The same career played on both sides keeps the copy
 * further along (the clocks only break a tie); a career deleted on another
 * device leaves this one too, unless it was played here since.
 */

/** The local save, reduced to what the rule needs. */
export interface LocalSlotInfo {
  careerId: string;
  /** `CareerSave.lastPlayedAt`: stamped by the store on every write. */
  stamp: number;
  seq: number;
  saveVersion: number;
  /** How far the career is in its own game time (as the summary says it). */
  ended: boolean;
  seasonIndex: number;
  day: number;
}

/** What the saves screen and the conflict notice show without the payload. */
export interface CareerCloudSummary {
  orgName: string;
  abbrev: string;
  region: string;
  difficulty: string;
  seasonIndex: number;
  day: number;
  ended: boolean;
}

/** One `career_saves` row without its payload. */
export interface CloudSlotMeta {
  slot: number;
  careerId: string;
  saveVersion: number;
  seq: number;
  /** Server-owned counter, +1 per write: the optimistic-concurrency check. */
  revision: number;
  /** The writing device's clock at its last career action (ms). */
  savedAt: number;
  /** The server's clock at the last write (ms). */
  updatedAt: number;
  deviceId: string;
  summary: Partial<CareerCloudSummary>;
}

/** What this browser and the account last agreed on for one row. */
export interface SlotBase {
  careerId: string;
  revision: number;
  /** The local stamp of the copy that was uploaded / downloaded then. */
  stamp: number;
  /** The slot was emptied on this device afterwards: the account copy is to be
   *  deleted too, unless another device has played it since. */
  deleted?: boolean;
  /** Written before v2.4.12, when a row was a slot: the player could then put
   *  another career over this one in the account, which deleted nothing here. */
  bySlot?: boolean;
}

/** One thing to do. `slot` is a place on the device, `row` one in the account
 *  (both counted within the kind of career). */
export type SyncStep =
  /** Deleted on another device and not played here since: empty the slot. */
  | { type: "delete-local"; slot: number; row: number }
  /** The career was deleted here: delete the account copy. */
  | { type: "delete-cloud"; row: number; careerId: string; revision: number }
  /** Nothing to move, only to remember (null = forget). */
  | { type: "record"; row: number; base: SlotBase | null }
  /** This device is ahead. `expectedRevision` is what the write must find (null = no row). */
  | { type: "upload"; slot: number; row: number; expectedRevision: number | null }
  /** The account is ahead, or has a career this device lacks. */
  | { type: "download"; row: number; slot: number };

export interface SyncPlan {
  /** In the order to carry out: what frees a place comes first. */
  steps: SyncStep[];
  /** Account careers that are not here because there is no free place. */
  waiting: number;
  /** Local slots whose career has no row to go to. */
  unsaved: number[];
  /** Local slots whose account copy a newer build of the game wrote. */
  newer: number[];
  /** Account careers only a newer build of the game can bring here. */
  unreadable: number;
  /** The account row of each local slot (null: empty, or not in the account). */
  rowOf: (number | null)[];
}

export interface PlanInput {
  local: readonly (LocalSlotInfo | null)[];
  cloud: readonly (CloudSlotMeta | null)[];
  base: readonly (SlotBase | null)[];
  /** The newest `saveVersion` this build can load. */
  maxSaveVersion: number;
  /** How many more careers this device takes, both kinds counted. */
  room: number;
}

/** Whether this device's copy of a career is further along than the account's:
 *  a career over beats one going on, then season, then day. A tie goes to the
 *  copy played last. */
export function localIsAhead(local: LocalSlotInfo, cloud: CloudSlotMeta): boolean {
  const s = cloud.summary;
  const pairs: [number, number][] = [
    [Number(local.ended), Number(Boolean(s.ended))],
    [local.seasonIndex, s.seasonIndex ?? 0],
    [local.day, s.day ?? 0],
    [local.stamp, cloud.savedAt],
  ];
  const first = pairs.find(([a, b]) => a !== b);
  return first ? first[0] > first[1] : false;
}

/** What to do with one kind of career. Total: every combination returns a plan. */
export function planSync({ local, cloud, base, maxSaveVersion, room }: PlanInput): SyncPlan {
  const rowOf: (number | null)[] = local.map(() => null);
  const taken = new Set<number>();
  const free: { deletes: SyncStep[]; records: SyncStep[]; uploads: SyncStep[]; downloads: SyncStep[] } = { deletes: [], records: [], uploads: [], downloads: [] };
  const unsaved: number[] = [];
  const newer: number[] = [];

  // Each career here finds the row that holds it, wherever it sits.
  local.forEach((l, slot) => {
    if (!l) return;
    const holds = cloud.map((_, row) => row).filter((row) => cloud[row]?.careerId === l.careerId && !taken.has(row));
    const row = holds.find((r) => base[r]?.careerId === l.careerId) ?? (holds.includes(slot) ? slot : holds[0]);
    if (row === undefined) return;
    rowOf[slot] = row;
    taken.add(row);
  });

  // In both places: the same career.
  rowOf.forEach((row, slot) => {
    if (row === null) return;
    const l = local[slot]!;
    const c = cloud[row]!;
    if (c.saveVersion > maxSaveVersion) {
      newer.push(slot);
      return;
    }
    const b = base[row]?.careerId === l.careerId ? base[row] : null;
    const localUnchanged = Boolean(b && !b.deleted && b.stamp === l.stamp);
    const cloudUnchanged = Boolean(b && b.revision === c.revision);
    const up: SyncStep = { type: "upload", slot, row, expectedRevision: c.revision };
    const down: SyncStep = { type: "download", slot, row };
    if (localUnchanged && cloudUnchanged) return;
    if (cloudUnchanged) free.uploads.push(up);
    else if (localUnchanged) free.downloads.push(down);
    // The very same copy on both sides (a cleared record, an imported file of it).
    else if (l.stamp === c.savedAt && l.seq === c.seq) free.records.push({ type: "record", row, base: { careerId: l.careerId, revision: c.revision, stamp: l.stamp } });
    else if (localIsAhead(l, c)) free.uploads.push(up);
    else free.downloads.push(down);
  });

  // Only here.
  const rowFree = (row: number): boolean => !cloud[row] && !taken.has(row);
  local.forEach((l, slot) => {
    if (!l || rowOf[slot] !== null) return;
    // A second copy of a career another slot already holds in the account (the same file imported twice):
    // it stays here, and is neither copied again nor taken for a deletion.
    if (local.some((other, i) => rowOf[i] !== null && other?.careerId === l.careerId)) return;
    const was = base.findIndex((b) => b && !b.deleted && b.careerId === l.careerId);
    // It was in the account and is gone: another device deleted it. Played here since, it goes back up.
    // A record from before v2.4.12 whose row holds another career says neither: this one is kept, in a row of its own.
    const replaced = was >= 0 && base[was]!.bySlot && cloud[was];
    if (was >= 0 && base[was]!.stamp === l.stamp && !replaced) {
      free.deletes.push({ type: "delete-local", slot, row: was });
      return;
    }
    const row = [was, slot, ...cloud.map((_, i) => i)].find((r) => r >= 0 && r < cloud.length && rowFree(r));
    if (row === undefined) {
      unsaved.push(slot);
      return;
    }
    taken.add(row);
    free.uploads.push({ type: "upload", slot, row, expectedRevision: null });
  });

  // Only in the account, the last played first.
  const paired = new Set(rowOf);
  const empty = local.map((l, slot) => (l ? -1 : slot)).filter((slot) => slot >= 0);
  let places = Math.max(0, room);
  let waiting = 0;
  /** Careers already here or on their way: a second row of one is never brought down. */
  const held = new Set(local.flatMap((l) => (l ? [l.careerId] : [])));
  cloud
    .map((c, row) => ({ c, row }))
    .filter(({ c, row }) => c && !paired.has(row) && c.saveVersion <= maxSaveVersion)
    .sort((a, b) => b.c!.savedAt - a.c!.savedAt)
    .forEach(({ c, row }) => {
      const b = base[row];
      // Deleted on this device, and nobody has played the account copy since.
      if (b?.deleted && b.careerId === c!.careerId && b.revision === c!.revision) {
        free.deletes.push({ type: "delete-cloud", row, careerId: c!.careerId, revision: c!.revision });
        return;
      }
      if (held.has(c!.careerId)) return;
      held.add(c!.careerId);
      if (places <= 0 || empty.length === 0) {
        waiting++;
        return;
      }
      places--;
      const at = empty.indexOf(row);
      free.downloads.push({ type: "download", row, slot: empty.splice(at >= 0 ? at : 0, 1)[0]! });
    });

  // A record about a career that is no longer in that row, nor missing from it here, is forgotten.
  base.forEach((b, row) => {
    if (!b || cloud[row]?.careerId === b.careerId) return;
    const slot = local.findIndex((l) => l?.careerId === b.careerId);
    if (slot < 0 || rowOf[slot] !== null) free.records.push({ type: "record", row, base: null });
  });

  const unreadable = cloud.filter((c, row) => c && !paired.has(row) && c.saveVersion > maxSaveVersion).length;
  return { steps: [...free.deletes, ...free.records, ...free.uploads, ...free.downloads], waiting, unsaved, newer, unreadable, rowOf };
}

// ---------------------------------------------------------------------------
// The browser's record (`rocket-draft:career-cloud:v1`): bookkeeping, not a save
// ---------------------------------------------------------------------------

/** Per account: the base of each of the three slots. */
export interface CareerCloudBook {
  /** A random id for this browser, so a row can say which device wrote it. */
  deviceId: string;
  /** The records follow careers, not slots (v2.4.12). A book without it marks what it holds `bySlot`. */
  byCareer: true;
  users: Record<string, { slots: (SlotBase | null)[] }>;
}

/** Rows per kind of career, and so records per account. */
export const CAREER_CLOUD_ROWS = 4;

export function emptyBook(deviceId: string): CareerCloudBook {
  return { deviceId, byCareer: true, users: {} };
}

/** Read a stored record defensively: anything malformed is dropped, so a bad
 *  record can only cost a question to the player, never a save. */
export function parseBook(raw: string | null, newDeviceId: () => string): CareerCloudBook {
  let parsed: unknown = null;
  try {
    parsed = raw ? JSON.parse(raw) : null;
  } catch {
    parsed = null;
  }
  const src = parsed && typeof parsed === "object" ? (parsed as Partial<CareerCloudBook>) : {};
  const deviceId = typeof src.deviceId === "string" && src.deviceId.length > 0 && src.deviceId.length <= 64 ? src.deviceId : newDeviceId();
  const book = emptyBook(deviceId);
  const users = src.users && typeof src.users === "object" ? src.users : {};
  for (const [userId, entry] of Object.entries(users)) {
    const slots = Array.isArray(entry?.slots) ? entry.slots : [];
    book.users[userId] = {
      slots: Array.from({ length: CAREER_CLOUD_ROWS }, (_, i) => {
        const b = slots[i] as Partial<SlotBase> | null | undefined;
        if (!b || typeof b.careerId !== "string" || typeof b.revision !== "number" || typeof b.stamp !== "number") return null;
        return { careerId: b.careerId, revision: b.revision, stamp: b.stamp, ...(b.deleted ? { deleted: true } : {}), ...(b.bySlot || !src.byCareer ? { bySlot: true } : {}) };
      }),
    };
  }
  return book;
}

export function baseFor(book: CareerCloudBook, userId: string, slot: number): SlotBase | null {
  return book.users[userId]?.slots[slot] ?? null;
}

/** A new record with one slot's base replaced (the input is not mutated). */
export function withBase(book: CareerCloudBook, userId: string, slot: number, base: SlotBase | null): CareerCloudBook {
  const current = book.users[userId]?.slots ?? Array.from({ length: CAREER_CLOUD_ROWS }, () => null);
  const slots = current.map((b, i) => (i === slot ? base : b));
  return { ...book, users: { ...book.users, [userId]: { slots } } };
}

/**
 * The player removed `careerId` from this device. The account whose copy is to
 * go too is marked:
 *  - `signedIn` given: that account only. Someone else's backup on a shared
 *    browser is never deleted by the person who happens to be signed in;
 *  - nobody signed in: the account of this browser when it has known exactly
 *    one (the usual case: the player signed out, or the session expired). With
 *    two or more accounts on record nothing is marked: the career comes back at
 *    the next sign-in, which is the safe mistake.
 * The input is not mutated.
 */
export function withLocalDelete(book: CareerCloudBook, careerId: string, signedIn: string | null): CareerCloudBook {
  const known = Object.keys(book.users);
  const target = signedIn ?? (known.length === 1 ? known[0] : null);
  if (!target) return book;
  return (book.users[target]?.slots ?? []).reduce(
    (next, base, row) => (base && base.careerId === careerId && !base.deleted ? withBase(next, target, row, { ...base, deleted: true }) : next),
    book,
  );
}
