"use client";

/** Player Career: a new rank, on the whole screen, like the draft's (PC119). The old one goes, the new one lands. One queue at a time. */

import { useEffect } from "react";
import { PC_RANKS } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { rankNews } from "@/engine/player/ranked";
import type { PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { CeremonyPortal } from "@/components/ui/CeremonyPortal";
import { RankBadge } from "@/components/ui/RankBadge";
import { sfx } from "@/lib/sfx";
import { playerActions } from "@/store/playerStore";
import { num, rankBadge, rankText } from "../shared";

/** By himself nobody is there to close it. */
const ALONE_MS = 5000;

type News = ReturnType<typeof rankNews>[number];

function Moment({ C, s, x, alone }: { C: PlayerCopy; s: PlayerSave; x: News; alone: boolean }) {
  const done = () => playerActions.seeRank(x.q);
  useEffect(() => {
    sfx.rankUp();
  }, []);
  useEffect(() => {
    if (!alone) return;
    const t = setTimeout(() => playerActions.seeRank(x.q), ALONE_MS);
    return () => clearTimeout(t);
  }, [alone, x.q]);
  return (
    <CeremonyPortal ariaLabel={C.DAY.rankUp} className="bg-black/90" onClick={done}>
      <div className="flex w-full max-w-lg flex-col items-center text-center">
        <h2 className="display text-3xl font-bold uppercase leading-none text-ink sm:text-4xl">{C.DAY.rankUp}</h2>
        <p className="mt-2 text-lg font-semibold text-sub">{C.DESK.ranked(C.QUEUE[x.q])}</p>
        <div className={`rank-up rank-up-${PC_RANKS[x.to].art} relative my-10 grid size-52 place-items-center sm:my-12 sm:size-64`}>
          <span aria-hidden className="rank-up-ring" />
          <span aria-hidden className="rank-up-ring rank-up-ring-late" />
          <span aria-hidden className="rank-up-old absolute">
            <RankBadge rank={rankBadge(x.from)} variant="menu" size="lg" className="!size-36 sm:!size-44" />
          </span>
          <span className="rank-up-new relative">
            <RankBadge rank={rankBadge(x.to)} variant="menu" size="lg" className="!size-48 sm:!size-60" />
          </span>
        </div>
        <div className="rank-up-text">
          <p className="text-[15px] text-sub line-through decoration-1">{rankText(C, x.from)}</p>
          <p className="display mt-1 text-balance text-[2.75rem] font-bold uppercase leading-[0.95] text-ink sm:text-[4rem]">{rankText(C, x.to)}</p>
          <p className="mt-3 text-lg font-semibold tabular-nums text-sub">{num(C, s.me.q[x.q].mmr)} MMR</p>
        </div>
        <Button
          variant="primary"
          size="lg"
          className="mt-8 min-w-56"
          onClick={(e) => {
            e.stopPropagation();
            done();
          }}
        >
          {C.AWAY.go}
        </Button>
      </div>
    </CeremonyPortal>
  );
}

export function RankUp({ C, s, busy, alone }: { C: PlayerCopy; s: PlayerSave; /** Something else is being read. */ busy: boolean; alone: boolean }) {
  // A night still on tells its own ranks as they come; this waits for its end.
  const x = busy || s.session || s.phase !== "week" ? undefined : rankNews(s)[0];
  return x ? <Moment key={`${x.q}:${x.to}`} C={C} s={s} x={x} alone={alone} /> : null;
}
