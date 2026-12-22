/**
 * v2.3.11 (#400): the storage of the two slot saves (Road to Worlds and Pro).
 * The key, the version and the bytes written are the ones
 * `reportingJSONStorage` wrote. What it adds:
 *
 * 1. TWO TABS. The careers are one key, and every tab holds all of it in memory.
 *    A tab left open on an old copy used to write that copy over whatever another
 *    tab had played since, and could then send it to the account. A write now
 *    compares the key with what this tab last read or wrote. When another tab
 *    wrote in between, each slot is settled on its own: a slot the other tab
 *    changed keeps the other tab's career, and only a slot it left alone takes
 *    this tab's. `onOverruled` then has the store read the result. The careers
 *    also follow the other tab as it plays (`changedElsewhere`), so this is the
 *    last line, not the usual path.
 *
 * 2. ONE SLOT PER WRITE. A write turned all three careers into text (over 1 MB)
 *    to change one. The text of a slot is kept while the slot is the same object
 *    (the store replaces a save, it never edits one in place).
 */

import type { PersistStorage, StorageValue } from "zustand/middleware";
import type { PersistedStoreId } from "@/lib/analytics";
import { isQuotaError, reportSaveError } from "./persistStorage";

interface Stored {
  state: Record<string, unknown> & { slots?: unknown };
  version?: number;
}

export interface SlotStorage<S> extends PersistStorage<S> {
  /** What another tab did to the slots since this tab last read or wrote the key. */
  changedElsewhere: (name: string) => "written" | "removed" | null;
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

function parse(raw: string | null | undefined): Stored | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as Stored;
    return isRecord(v) && isRecord(v.state) ? v : null;
  } catch {
    return null;
  }
}

const slotTexts = (v: Stored | null): string[] =>
  Array.isArray(v?.state.slots) ? v.state.slots.map((s) => JSON.stringify(s ?? null)) : [];

/** Everything but the slots: this tab's value, with the other tab's entries kept
 *  where both hold a record (the achievement memory only ever grows). */
function keepBoth(mine: unknown, theirs: unknown): unknown {
  if (!isRecord(mine) || !isRecord(theirs)) return mine;
  const out: Record<string, unknown> = { ...theirs, ...mine };
  for (const k of Object.keys(out)) {
    if (isRecord(mine[k]) && isRecord(theirs[k])) out[k] = { ...theirs[k], ...mine[k] };
  }
  return out;
}

export function slotStorage<S>(store: PersistedStoreId, onOverruled: () => void): SlotStorage<S> | undefined {
  let storage: Storage;
  try {
    storage = window.localStorage;
  } catch {
    return undefined; // no storage → the store runs unpersisted
  }
  /** The key as this tab last read or wrote it (undefined: not read yet). */
  let seen: string | null | undefined;
  let texts: { save: unknown; text: string }[] = [];
  /** Slots where the key holds another tab's career and this tab still has the old
   *  one in memory: theirs stays until this tab has read it. */
  const theirsAhead = new Map<number, string>();

  const textsOf = (slots: readonly unknown[]): string[] => {
    texts = slots.map((save) => texts.find((t) => t.save === save) ?? { save, text: JSON.stringify(save ?? null) });
    return texts.map((t) => t.text);
  };

  return {
    getItem: (name) => {
      const raw = storage.getItem(name) ?? null;
      seen = raw;
      theirsAhead.clear();
      if (raw === null) return null;
      try {
        return JSON.parse(raw) as StorageValue<S>;
      } catch (error) {
        reportSaveError(store, "parse");
        throw error;
      }
    },
    setItem: (name, value) => {
      const state = { ...(value.state as Record<string, unknown>) };
      const mine = textsOf(Array.isArray(state.slots) ? state.slots : []);
      try {
        const disk = storage.getItem(name) ?? null;
        const theirs = seen !== undefined && disk !== seen ? parse(disk) : null;
        if (theirs) {
          if ((theirs.version ?? 0) > (value.version ?? 0)) throw new Error("the save on disk is from a newer version of the game");
          const before = slotTexts(parse(seen));
          const now = slotTexts(theirs);
          mine.forEach((_, i) => {
            const text = now[i] ?? "null";
            if (text !== (before[i] ?? "null")) theirsAhead.set(i, text);
          });
          for (const k of Object.keys(state)) if (k !== "slots") state[k] = keepBoth(state[k], theirs.state[k]);
        }
        const slots = mine.map((text, i) => theirsAhead.get(i) ?? text);
        if (typeof state.activeSlot === "number" && slots[state.activeSlot] === "null") state.activeSlot = null;
        const fields = Object.keys(state)
          .map((k) => [k, k === "slots" ? `[${slots.join(",")}]` : JSON.stringify(state[k])] as const)
          .filter(([, text]) => text !== undefined)
          .map(([k, text]) => `${JSON.stringify(k)}:${text}`);
        const raw = `{"state":{${fields.join(",")}}${value.version === undefined ? "" : `,"version":${JSON.stringify(value.version)}`}}`;
        storage.setItem(name, raw);
        seen = raw;
      } catch (error) {
        reportSaveError(store, isQuotaError(error) ? "quota" : "write");
        throw error;
      }
      if (theirsAhead.size > 0) queueMicrotask(onOverruled);
    },
    removeItem: (name) => {
      storage.removeItem(name);
      seen = null;
      theirsAhead.clear();
    },
    changedElsewhere: (name) => {
      if (seen === undefined) return null;
      const disk = storage.getItem(name) ?? null;
      if (disk === seen) return null;
      if (disk === null) return "removed";
      const before = slotTexts(parse(seen));
      const now = slotTexts(parse(disk));
      if (now.length !== before.length || now.some((text, i) => text !== before[i])) return "written";
      seen = disk; // only the open slot or the achievement memory: nothing to follow
      return null;
    },
  };
}

/**
 * Run `follow` whenever another tab may have written `key`: as it writes, and
 * when this tab comes back (a frozen or cached page misses the `storage` event).
 */
export function followOtherTabs(key: string, follow: () => void): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  // A `storage` event with no key is a cleared storage, not another tab playing.
  window.addEventListener("storage", (e) => {
    if (e.key === key) follow();
  });
  onTabReturn(follow);
}

export function onTabReturn(run: () => void): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") run();
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) run();
  });
}
