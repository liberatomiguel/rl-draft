"use client";

/** Both careers' cloud saves at once, for a page that shows them without playing them (the home). Loaded on demand. */

import { useCareerCloudStore } from "./careerCloudStore";
import { usePlayerCloudStore } from "./playerCloudStore";

/** Lists the account again and reconciles both. Returns how many of its careers have no place here. */
export async function syncCareers(): Promise<number> {
  const stores = [useCareerCloudStore, usePlayerCloudStore];
  for (const store of stores) {
    store.getState().start();
    await store.getState().syncNow();
  }
  return stores.reduce((n, store) => n + store.getState().waiting, 0);
}
