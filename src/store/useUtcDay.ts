"use client";
import { useEffect, useState } from "react";
import { todayKey } from "@/lib/dailyPlan";
import { gameNow, subscribeGameClock } from "@/lib/gameClock";

/**
 * The game's UTC day for an open daily surface. Refreshes at the game clock's
 * midnight, after a suspended tab wakes, and when a clock check answers (#374:
 * the day comes from our host, so it may change once the first check is back).
 */
export function useUtcDay(): string {
  const [day, setDay] = useState(() => todayKey());
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const untilMidnight = (): number => {
      const now = gameNow();
      return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1) - now.getTime();
    };
    const refresh = () => {
      setDay(todayKey());
      clearTimeout(timer);
      timer = setTimeout(refresh, untilMidnight());
    };
    // The first refresh happens in the timer/event callback, outside the effect.
    timer = setTimeout(refresh, untilMidnight());
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    const stopClock = subscribeGameClock(refresh);
    return () => {
      clearTimeout(timer);
      stopClock();
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return day;
}
