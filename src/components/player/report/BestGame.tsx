"use client";

/** Player Career: his best game of the time away. The score and everybody's numbers, and the game itself on the stage when he asks for it. */

import { useRef, useState } from "react";
import { FEATURES } from "@/config/balance";
import type { PlayerCopy } from "@/content/playerCopy";
import type { IdleReport, PlayerSave } from "@/engine/player/types";
import type { MatchStageApi } from "@/components/match/viewer/MatchStage";
import { viewerSupported } from "@/components/match/viewer/viewerApi";
import { Button } from "@/components/ui/Button";
import { RankBadge } from "@/components/ui/RankBadge";
import { cx } from "@/lib/util";
import { useMatchSkin } from "../garage/useMatchSkin";
import { BoxTable } from "../match/Numbers";
import { Theatre } from "../match/Theatre";
import { MY_CAR, fieldOf, hash, scriptOf, themeOf } from "../match/script";
import { num, rankOf, rankText } from "../shared";

function Watch({ C, s, best, onEnd, onFail }: { C: PlayerCopy; s: PlayerSave; best: NonNullable<IdleReport["best"]>; onEnd: () => void; onFail: () => void }) {
  const api = useRef<MatchStageApi | null>(null);
  const skins = useMatchSkin(s, MY_CAR);
  const { sides, line, mmr } = best.game;
  // One script for as long as it is open: a new object would load the game again.
  const [script] = useState(() => scriptOf(s, { sides, line, mmr }, best.key, best.no, s.garage.config.car));
  const theme = themeOf(s.clock.s, null, 0);
  const badge = rankOf(s.me.q[best.q].mmr).badge;
  return (
    <Theatre
      C={C}
      script={script}
      skins={skins}
      live
      mode={s.view.ranked === "full" ? "full" : "highlights"}
      speed={s.view.speed}
      replays={s.view.replays}
      paused={false}
      arena={hash(best.key) % 3}
      theme={theme}
      field={fieldOf(theme, false)}
      series={null}
      names={[sides[1].players[0].n, s.me.name]}
      crest={() => <RankBadge rank={badge} variant="menu" size="sm" className="!size-full" />}
      loading={<span className="display text-3xl font-bold text-ink">{C.AWAY.bestNo(best.no)}</span>}
      overlay={null}
      apiRef={api}
      onEnd={onEnd}
      onFail={onFail}
    />
  );
}

export function BestGame({ C, s, best, className }: { C: PlayerCopy; s: PlayerSave; best: NonNullable<IdleReport["best"]>; className?: string }) {
  const I = C.AWAY;
  const [open, setOpen] = useState(false);
  const [can, setCan] = useState(() => FEATURES.matchViewer && viewerSupported());
  const { line, sides } = best.game;
  const rank = rankOf(s.me.q[best.q].mmr);
  return (
    <section className={cx("panel p-4 sm:p-5", className)}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="card-title">{I.best}</h2>
          <p className="mt-1 text-[15px] text-sub">{C.DEBRIEF.bestAt(C.QUEUE[best.q], I.bestNo(best.no))}</p>
        </div>
        <span className="display flex shrink-0 items-center gap-2.5 text-[2.75rem] font-bold tabular-nums leading-[0.85] text-ink" title={rankText(C, rank.index)}>
          {line.score[0]}
          <span aria-hidden className="h-1 w-3 rounded-full bg-white/20" />
          <span className="text-faint">{line.score[1]}</span>
        </span>
      </div>
      {open ? (
        <div className="mt-4">
          <Watch
            C={C}
            s={s}
            best={best}
            onEnd={() => setOpen(false)}
            onFail={() => {
              setOpen(false);
              setCan(false);
            }}
          />
        </div>
      ) : (
        <div className="mt-4">
          <BoxTable C={C} w={{ sides, line }} dense />
        </div>
      )}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-[15px] text-sub">
          {C.DEBRIEF.yourRating} <span className="font-bold tabular-nums text-ink">{num(C, line.rating, 1)}</span>
        </span>
        {can ? (
          <Button className="max-sm:w-full" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? C.DEBRIEF.stop : I.watch}
          </Button>
        ) : null}
      </div>
    </section>
  );
}
