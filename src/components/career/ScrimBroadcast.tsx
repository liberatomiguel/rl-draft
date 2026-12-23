"use client";

import { useEffect } from "react";
import { CAREER_PLAYBACK } from "@/config/balance";
import { useOsReducedMotion } from "@/lib/useOsReducedMotion";
import { useCareerStore } from "@/store/careerStore";

/** Session controller only. Presentation belongs inside the week's practice list. */
export function ScrimBroadcast() {
  const entry = useCareerStore(s => s.scrimPlayback);
  const finish = useCareerStore(s => s.finishScrimPlayback);
  const reduced = useOsReducedMotion();
  useEffect(() => {
    if (!entry) return;
    const duration = reduced ? CAREER_PLAYBACK.scrimReducedMotionMs : Math.max(1, entry.games.length) * CAREER_PLAYBACK.scrimGameMs;
    const timer = setTimeout(() => finish(entry.id), duration);
    return () => clearTimeout(timer);
  }, [entry, finish, reduced]);
  return null;
}
