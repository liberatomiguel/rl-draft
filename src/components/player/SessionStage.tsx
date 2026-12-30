"use client";

/** Player Career: a game outside the events that deserves the 3D stage (PC84). The first one with his friend, a trial with a team, a club's tryout, and the ranked game that would give him a new rank. */

import { PC_SCOUT, PC_TRIAL } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { afterGame, lobbyOf, rankIndexOf } from "@/engine/player/ranked";
import type { MomentId } from "@/engine/player/moments";
import { nextSides, queueAt } from "@/engine/player/session";
import type { PlayerSave, SessionState } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { RankBadge } from "@/components/ui/RankBadge";
import { playerActions } from "@/store/playerStore";
import { FriendCar } from "./friend/FriendCar";
import { useHandsOn } from "./home/hands";
import { MatchRun } from "./MatchRun";
import { TeamMark, num, rankOf, rankText } from "./shared";
import { useState } from "react";

const MOMENT: Partial<Record<SessionState["kind"], MomentId>> = { friend: "first", trial: "trial", tryout: "trial", ranked: "promo" };

export function SessionStage({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const x = s.session!;
  const E = C.EARLY;
  useHandsOn();
  // What the game is for is settled when it opens: once played, his MMR has moved.
  const [q] = useState(() => queueAt(s, x, x.games.length + 1));
  const [mmr] = useState(() => s.me.q[q].mmr);
  const [rank] = useState(() => (x.kind === "ranked" ? rankIndexOf(q, afterGame(s, q, true, lobbyOf(s, x.key, x.games.length + 1))) : 0));
  const [first] = useState(() => nextSides(s, x));
  const teams = x.kind === "trial" || x.kind === "tryout";
  const sides = x.games.at(-1)?.sides ?? first;
  const org = x.org ? (s.scene.orgs[x.org]?.n ?? "") : "";
  const story = x.story ? C.STORY.s[x.story.id] : undefined;
  const title = story ? story.t : x.kind === "friend" ? E.friendGame(s.friend?.name ?? "") : x.kind === "trial" ? E.trialGame(s.invite?.team ?? "") : x.kind === "tryout" ? `${C.SESSION.title.tryout}: ${org}` : E.rankUp;
  const line = x.story ? C.STORY.game(x.story.g.bo, C.QUEUE[x.story.g.q]) : x.kind === "trial" ? E.trialNeed(num(C, PC_TRIAL.need, 1)) : x.kind === "tryout" ? C.SESSION.tryoutNeed(num(C, PC_SCOUT.need, 1)) : x.kind === "ranked" ? `${C.QUEUE[q]}, ${rankText(C, rank)}` : "";
  const over = x.games.length >= (x.stage ?? x.total);
  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
      <div className="mb-4 flex min-h-9 flex-wrap items-baseline justify-between gap-x-4 gap-y-1 max-sm:mb-2">
        <h1 className="page-title">
          <span className="title-slab">{title}</span>
        </h1>
        {line ? <span className="text-[15px] text-sub">{line}</span> : null}
      </div>
      <MatchRun
        C={C}
        s={s}
        runKey={x.key}
        games={x.games}
        sides={sides}
        over={over}
        view="cup"
        plan={x.plan}
        moment={MOMENT[x.kind]}
        bare={x.kind === "friend" || x.kind === "ranked"}
        whole={x.kind === "friend" || (x.kind === "story" && x.total === 1)}
        crest={(k, big) => (x.kind === "story" && x.story!.g.vs !== "club" ? <FriendCar name={sides[k].players[0].n} side={k ? "orange" : "blue"} className={big ? "w-24" : "w-10"} /> : teams || x.kind === "story" ? <TeamMark id={sides[k].id} name={sides[k].n} size={big ? "lg" : "sm"} /> : <RankBadge rank={rankOf(q, mmr).badge} variant="menu" size="sm" className={big ? "!size-20" : "!size-9"} />)}
        onPlay={playerActions.sessionGame}
        onOver={() => (x.kind === "ranked" ? playerActions.stage(false) : playerActions.endSession())}
        foot={
          teams || x.kind === "story" ? (
            <Button size="sm" variant="ghost" onClick={() => playerActions.simSession()}>
              {C.SESSION.finish}
            </Button>
          ) : null
        }
      />
    </div>
  );
}
