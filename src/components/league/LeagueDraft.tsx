"use client";

/**
 * v2.3 friends league: a seat's draft, played inside the room's page (Miguel,
 * 15/12: you see who is ready, and the league starts by itself). The game's
 * own draft and review screens under a strip of the room's seats (who is
 * drafting, who is ready, the start's countdown). The page never leaves the
 * room, so the organizer's room stays open while they draft, and the friends'
 * teams reach it as they lock them. Each pick goes to the room too, so the
 * strip shows how far everyone is (17/12: the wait is shorter when you see it).
 * Everyone drafts at once against one clock (18/12); at zero the screen
 * finishes the draft itself (the best card left on each board) and locks it.
 */

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { useCopy } from "@/content/copy";
import { bestPick } from "@/engine/league/leagueBot";
import type { LeagueSetup } from "@/engine/league/leagueRules";
import type { RunState } from "@/engine/types";
import { cx, initials } from "@/lib/util";
import { CheckIcon } from "@/components/ui/icons";
import { RunBackContext } from "@/components/screens/runBack";
import { useRunStore } from "@/store/runStore";
import { clockText, useCountdown } from "./LeagueLobby";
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
  // The clock ran out: the best card left on each board, then the team goes in.
  const left = useCountdown(handle.room?.phase === "draft" ? handle.room.draftEndsAt : null);
  const timeUp = left === 0;
  useEffect(() => {
    if (!timeUp) return;
    const store = useRunStore.getState();
    for (let guard = 0; guard < 12; guard++) {
      const r = useRunStore.getState().run;
      if (!r || r.phase !== "draft") break;
      const p = bestPick(r.draft);
      if (!p) break;
      store.pickCard(p.card, p.slot);
    }
    if (useRunStore.getState().run?.phase === "review") store.finishDuelDraft();
  }, [timeUp]);
  useEffect(() => {
    document.documentElement.dataset.immersive = "run";
    return () => {
      delete document.documentElement.dataset.immersive;
    };
  }, []);

  return (
    <RunBackContext.Provider value={onBack}>
      <RoomStrip setup={setup} handle={handle} left={left} />
      {phase === "review" ? <ReviewScreen run={run} /> : <DraftScreen run={run} />}
    </RunBackContext.Provider>
  );
}

/** The room while you draft: the draft's clock, then each seat's initials and its picks (a check once its team is in). */
function RoomStrip({ setup, handle, left }: { setup: LeagueSetup; handle: RoomHandle; left: number | null }) {
  const total = setup.rules.mode === "quick" ? 3 : 6;
  const { LEAGUE_UI: L } = useCopy();
  const room = handle.room;
  if (!room) return null;
  const late = left !== null && left <= 30;
  return (
    <div className="phone-tabs mb-3 flex items-center gap-3 overflow-x-auto rounded-xl border border-line bg-surface px-3 py-2 sm:mb-4">
      {left !== null ? (
        <p className={cx("display shrink-0 text-2xl font-bold leading-none tabular-nums", late ? "text-orange-bright" : "text-ink")} role="timer" aria-label={L.draftClock}>
          {clockText(left)}
        </p>
      ) : null}
      <p className="kicker shrink-0 whitespace-nowrap">
        <span className="text-ink">{setup.name || L.namePlaceholder}</span>
      </p>
      <ul className="flex shrink-0 items-center gap-1.5">
        {room.seats.map((s, i) => {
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
              <span className="display font-bold uppercase">{initials(s.name) || `#${i + 1}`}</span>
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
