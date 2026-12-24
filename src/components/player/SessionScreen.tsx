"use client";

/** Player Career: a ranked night, the team's scrims or a day with a club, one game after the other (PC29). */

import { PC_SCOUT } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import type { PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { RankBadge } from "@/components/ui/RankBadge";
import { playerActions } from "@/store/playerStore";
import { MatchRun } from "./MatchRun";
import { TeamMark, go, num, rankOf, rankText } from "./shared";

export function SessionScreen({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const x = s.session!;
  const S = C.SESSION;
  const leave = (fn: () => void) => () => {
    fn();
    go("home");
  };
  const mmr = s.me.q[x.q].mmr;
  const r = rankOf(mmr);
  const org = x.org ? s.scene.orgs[x.org] : null;
  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
      <div className="mb-4 flex min-h-12 flex-wrap items-center justify-between gap-3">
        <h1 className="page-title">
          <span className="title-slab">{S.title[x.kind]}</span>
        </h1>
        {x.kind === "ranked" ? (
          <span className="flex items-center gap-2 text-[15px] text-sub">
            <span className="font-semibold text-ink">{C.QUEUE[x.q]}</span>
            <RankBadge rank={r.badge} variant="menu" size="sm" className="!size-9" />
            {rankText(C, r.index)}
            <span className="font-semibold tabular-nums text-ink">{num(C, mmr)}</span>
          </span>
        ) : org ? (
          <span className="flex items-center gap-2 text-[15px] text-sub">
            <TeamMark id={org.ref} name={org.n} size="sm" />
            {S.tryoutNeed(num(C, PC_SCOUT.need, 1))}
          </span>
        ) : (
          <span className="text-[15px] text-sub">{x.up ? S.up : S.even}</span>
        )}
      </div>
      <MatchRun
        key={x.key}
        C={C}
        s={s}
        runKey={x.key}
        games={x.games}
        over={x.games.length >= x.total}
        view={x.kind === "ranked" ? "ranked" : "scrim"}
        plan={x.plan}
        title={(i) => S.game(i, x.total)}
        onPlay={playerActions.sessionGame}
        onOver={leave(playerActions.endSession)}
        foot={
          <>
            <Button onClick={leave(playerActions.simSession)} className="flex-1">
              {S.finish}
            </Button>
            {x.kind === "tryout" ? null : (
              <Button variant="ghost" onClick={leave(playerActions.endSession)}>
                {S.leave}
              </Button>
            )}
          </>
        }
      />
    </div>
  );
}
