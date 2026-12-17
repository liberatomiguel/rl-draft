"use client";

/**
 * v2.3 friends league: a seat's draft, played inside the room's page (Miguel,
 * 15/12: you see who is ready, and the league starts by itself). The game's
 * own draft and review screens under a strip of the room's seats (who is
 * drafting, who is ready, the start's countdown). The page never leaves the
 * room, so the organizer's room stays open while they draft, and the friends'
 * teams reach it as they lock them. Each pick goes to the room too, so the
 * strip shows how far everyone is (17/12: the wait is shorter when you see it).
 */

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { useCopy } from "@/content/copy";
import { readiness } from "@/engine/league/leagueRoom";
import type { LeagueSetup } from "@/engine/league/leagueRules";
import type { RunState } from "@/engine/types";
import { cx, initials } from "@/lib/util";
import { CheckIcon } from "@/components/ui/icons";
import { RunBackContext } from "@/components/screens/runBack";
import { useCountdown } from "./LeagueLobby";
import type { RoomHandle } from "./useLeagueRoom";

function Loading() {
  return <div className="h-72 animate-pulse rounded-xl bg-white/5" aria-busy />;
}
const DraftScreen = dynamic(() => import("@/components/screens/DraftScreen").then((m) => m.DraftScreen), { ssr: false, loading: Loading });
const ReviewScreen = dynamic(() => import("@/components/screens/ReviewScreen").then((m) => m.ReviewScreen), { ssr: false, loading: Loading });

export function LeagueDraft({ setup, run, handle, onBack }: { setup: LeagueSetup; run: RunState; handle: RoomHandle; onBack: () => void }) {
  // /play's habits: each pick starts at the top, and the phone's bottom bar is off while drafting.
  const phase = run.phase;
  const round = run.draft.round;
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [phase, round]);
  // How far this draft is, for everyone's strip (the roster's filled slots).
  const picks = Object.values(run.draft.roster).filter(Boolean).length;
  const progress = handle.progress;
  useEffect(() => {
    progress(picks);
  }, [picks, progress]);
  useEffect(() => {
    document.documentElement.dataset.immersive = "run";
    return () => {
      delete document.documentElement.dataset.immersive;
    };
  }, []);

  return (
    <RunBackContext.Provider value={onBack}>
      <RoomStrip setup={setup} handle={handle} />
      {phase === "review" ? <ReviewScreen run={run} /> : <DraftScreen run={run} />}
    </RunBackContext.Provider>
  );
}

/** The room while you draft: each seat's initials, its picks (a check once its team is in), the start's countdown. */
function RoomStrip({ setup, handle }: { setup: LeagueSetup; handle: RoomHandle }) {
  const total = setup.rules.mode === "quick" ? 3 : 6;
  const { LEAGUE_UI: L } = useCopy();
  const room = handle.room;
  const left = useCountdown(room?.startsAt ?? null);
  if (!room) return null;
  const { ready } = readiness(room);
  return (
    <div className="phone-tabs mb-3 flex items-center gap-3 overflow-x-auto rounded-xl border border-line bg-surface px-3 py-2 sm:mb-4" aria-live="polite">
      <p className="kicker shrink-0 whitespace-nowrap">
        <span className="text-ink">{setup.name || L.namePlaceholder}</span>
        <span className="text-faint"> · </span>
        {left !== null ? L.startsInShort(left) : L.readyCount(ready, room.seats.length)}
      </p>
      <ul className="flex shrink-0 items-center gap-1.5">
        {room.seats.map((s) => {
          const ok = Boolean(s.team || s.ready);
          return (
            <li
              key={s.id}
              title={`${s.name} · ${ok ? L.ready : L.drafting}`}
              className={cx(
                "inline-flex h-8 items-center gap-1.5 rounded-[7px] border px-2 text-xs",
                s.id === handle.me ? "border-orange" : "border-line",
                ok ? "text-ink" : "text-faint",
              )}
            >
              <span className="display font-bold uppercase">{initials(s.name) || "?"}</span>
              {ok ? (
                <CheckIcon className="h-3.5 w-3.5 text-good" />
              ) : (
                <span className="tabular-nums text-faint">
                  {s.bot ? "" : `${s.picks ?? 0}/${total}`}
                  <span className="sr-only"> {L.drafting}</span>
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
