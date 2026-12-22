/**
 * v2.3.11 (#400): which saves the browser is refusing to write right now (the
 * storage is full, or blocked). Not persisted. Until this existed a refused
 * write threw into the action that caused it, or was only reported to analytics:
 * the player kept playing a game that was no longer being saved and found out on
 * the next load. `SaveFailedNotice` shows while any of them fails.
 */
import { create } from "zustand";
import type { PersistedStoreId } from "@/lib/analytics";

interface SaveHealthState {
  failing: Partial<Record<PersistedStoreId, true>>;
}

export const useSaveHealth = create<SaveHealthState>(() => ({ failing: {} }));

export const saveFailing = (store: PersistedStoreId): boolean => useSaveHealth.getState().failing[store] === true;

/** Record how the last write of `store` went. A repeat of the same answer changes nothing. */
export function markSave(store: PersistedStoreId, ok: boolean): void {
  if (saveFailing(store) === !ok) return;
  useSaveHealth.setState(({ failing }) => {
    const next = { ...failing };
    if (ok) delete next[store];
    else next[store] = true;
    return { failing: next };
  });
}
