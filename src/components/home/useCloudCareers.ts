"use client";

import { useEffect, useState } from "react";
import { FEATURES } from "@/config/balance";
import { careerCloudAllowed } from "@/lib/careerCloudGate";
import { careersPending } from "@/lib/cloudPending";
import { useAccountStore } from "@/store/accountStore";
import { useProfileStore } from "@/store/profileStore";

/**
 * Signed in, the home shows the account's careers on any device. The career
 * stores load only when something differs. Returns a number that moves when the
 * careers on the device may have changed.
 */
export function useCloudCareers(): number {
  const userId = useAccountStore((s) => s.session?.user.id ?? null);
  const grants = useProfileStore((s) => s.grants);
  const [version, setVersion] = useState(0);
  const on = FEATURES.careerMode && userId !== null && careerCloudAllowed(grants);
  useEffect(() => {
    if (!on || userId === null) return;
    let live = true;
    void careersPending(userId)
      .then(async (pending) => {
        if (!pending || !live) return;
        const { syncCareers } = await import("@/store/cloudCareers");
        await syncCareers();
        if (live) setVersion((v) => v + 1);
      })
      .catch(() => {}); // offline: the career screens try again
    return () => {
      live = false;
    };
  }, [on, userId]);
  return version;
}
