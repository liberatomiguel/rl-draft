"use client";

import { useEffect, useState } from "react";
import { FEATURES } from "@/config/balance";
import { careerCloudAllowed } from "@/lib/careerCloudGate";
import { useAccountStore } from "@/store/accountStore";
import { refreshCareers } from "@/store/cloudRefresh";
import { useProfileStore } from "@/store/profileStore";

/** A tab that comes back asks again, no more often than this. */
const RECHECK_MS = 15_000;

/**
 * Signed in, the home shows the account's careers on any device, also in a tab
 * left open while another device played. `version` moves when the careers here
 * may have changed; `waiting` counts the account's careers with no free place.
 */
export function useCloudCareers(): { version: number; waiting: number } {
  const userId = useAccountStore((s) => s.session?.user.id ?? null);
  const grants = useProfileStore((s) => s.grants);
  const [state, setState] = useState({ version: 0, waiting: 0 });
  const on = FEATURES.careerMode && userId !== null && careerCloudAllowed(grants);
  useEffect(() => {
    if (!on) return;
    let live = true;
    let last = 0;
    const check = () => {
      last = Date.now();
      void refreshCareers().then(({ synced, waiting }) => {
        if (live) setState((s) => (synced || s.waiting !== waiting ? { version: s.version + Number(synced), waiting } : s));
      });
    };
    const back = () => {
      if (document.visibilityState === "visible" && Date.now() - last > RECHECK_MS) check();
    };
    check();
    document.addEventListener("visibilitychange", back);
    window.addEventListener("pageshow", back);
    return () => {
      live = false;
      document.removeEventListener("visibilitychange", back);
      window.removeEventListener("pageshow", back);
    };
  }, [on, userId]);
  return on ? state : { version: state.version, waiting: 0 };
}
