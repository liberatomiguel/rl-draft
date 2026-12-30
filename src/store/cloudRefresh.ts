"use client";

/**
 * Is the account ahead of this device? If so, bring it over. For the places that
 * show or open "the career played last" without playing one: the home and the
 * nav. Light until there is something to do (`cloudPending`).
 */

import { FEATURES } from "@/config/balance";
import { careerCloudAllowed } from "@/lib/careerCloudGate";
import { careersPending } from "@/lib/cloudPending";
import { useAccountStore } from "./accountStore";
import { useProfileStore } from "./profileStore";

export interface CareerRefresh {
  /** The careers on the device may have changed. */
  synced: boolean;
  /** Careers of the account with no free place here. */
  waiting: number;
}

const NOTHING: CareerRefresh = { synced: false, waiting: 0 };
/** How long a click waits for the account before opening what is here. */
const CLICK_WAIT_MS = 6000;

let running: { userId: string; done: Promise<CareerRefresh> } | null = null;

export function refreshCareers(): Promise<CareerRefresh> {
  const userId = useAccountStore.getState().session?.user.id;
  if (!FEATURES.careerMode || !userId || !careerCloudAllowed(useProfileStore.getState().grants)) return Promise.resolve(NOTHING);
  if (running?.userId === userId) return running.done;
  const done = careersPending(userId)
    .then(async (pending) => (pending ? { synced: true, waiting: await (await import("./cloudCareers")).syncCareers() } : NOTHING))
    .catch(() => NOTHING) // offline: the career screens try again
    .finally(() => {
      running = null;
    });
  running = { userId, done };
  return done;
}

/** Resolves once the account had its say, or after a while: what "Continue" waits for. */
export const careersSettled = (): Promise<unknown> =>
  Promise.race([refreshCareers(), new Promise((resolve) => setTimeout(resolve, CLICK_WAIT_MS))]);
