"use client";

/** Both careers' cloud saves at once, for a page that shows them without playing them (the home). Loaded on demand. */

import { useCareerCloudStore } from "./careerCloudStore";
import { usePlayerCloudStore } from "./playerCloudStore";

export async function syncCareers(): Promise<void> {
  for (const store of [useCareerCloudStore, usePlayerCloudStore]) {
    store.getState().start();
    await store.getState().ready();
  }
}
