"use client";

/** Player Career: a ranked night, the team's scrims or a day with a club, one game after the other (PC29). */

import { PC_SCOUT } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import type { PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { RankBadge } from "@/components/ui/RankBadge";
import { playerActions } from "@/store/playerStore";
import { Ladder } from "./match/Ladder";
import { MatchRun } from "./MatchRun";
import { TeamMark, go, num, rankOf } from "./shared";

export function SessionScreen({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const x = s.session!;
  const S = C.SESSION;
  const leave = (fn: () => void) => () => {
    fn();
    go("home");
  };
  const org = x.org ? s.scene.orgs[x.org] : null;
  const start = s.sessionFrom?.mmr ?? s.me.q[x.q].mmr;
  const badge = rankOf(start).badge;
  // A ranked lobby has no team: both sides wear the rank it is played at.
  const crest = (k: 0 | 1, big?: boolean) => {
    const side = x.games[x.games.length - 1]?.sides[k];
    if (x.kind === "ranked") return <RankBadge rank={badge} variant="menu" size="sm" className={big ? "!size-14 sm:!size-20" : "!size-full"} />;
    return <TeamMark id={side?.id ?? null} name={side?.n || s.me.name} size={big ? "lg" : "sm"} />;
  };
  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
      <div className="mb-4 flex min-h-12 flex-wrap items-center justify-between gap-3">
        <h1 className="page-title">
          <span className="title-slab">{S.title[x.kind]}</span>
        </h1>
        {x.kind === "ranked" ? (
          <span className="display text-2xl font-bold text-ink">{C.QUEUE[x.q]}</span>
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
        total={x.total}
        over={x.games.length >= x.total}
        view={x.kind === "ranked" ? "ranked" : "scrim"}
        plan={x.plan}
        crest={crest}
        // The games already shown only: the next one is settled, and its result stays a secret.
        side={(seen) => (x.kind === "ranked" ? <Ladder C={C} q={x.q} from={start} mmr={start + x.games.slice(0, seen).reduce((a, g) => a + (g.mmr ?? 0), 0)} /> : null)}
        onPlay={playerActions.sessionGame}
        onOver={leave(playerActions.endSession)}
        foot={
          <>
            <Button size="sm" variant="ghost" onClick={leave(playerActions.simSession)}>
              {S.finish}
            </Button>
            {x.kind === "tryout" ? null : (
              <Button size="sm" variant="ghost" onClick={leave(playerActions.endSession)}>
                {S.leave}
              </Button>
            )}
          </>
        }
      />
    </div>
  );
}
