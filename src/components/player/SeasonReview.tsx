"use client";

/** Player Career: the year in one screen, and the trait that comes with it. */

import { useState } from "react";
import type { TraitId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { ageAt, seasonLabel } from "@/engine/player/calendar";
import { canRetire } from "@/engine/player/flow";
import type { PlayerSave } from "@/engine/player/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { AttrBars, Delta, Fig, PlayerCard, eventName, goTab, num, placeText, rankOf, rankText } from "./shared";

export function SeasonReviewScreen({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const r = s.review!;
  const [trait, setTrait] = useState<TraitId | null>(null);
  const [asking, setAsking] = useState(false);
  const { line } = r;
  const label = seasonLabel(s.clock.s);
  const next = s.clock.s + 1;
  const prev = s.history[1]?.attrs;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
      <div className="hidden lg:block">
        <PlayerCard C={C} me={s.me} team={s.team?.name} org={s.team?.org} foot={`${label}, ${C.UI.age(ageAt(s.clock.s))}`} />
      </div>
      <div className="min-w-0">
        <h1 className="title-slab text-xl md:text-2xl">{C.REVIEW.title(label)}</h1>
        <div className="mt-5 flex flex-wrap items-end gap-x-8 gap-y-4">
          <div>
            <div className="flex items-baseline gap-3">
              <span className="display text-5xl font-bold tabular-nums leading-none text-ink">{Math.floor(line.ovr)}</span>
              <span className="display text-xl font-semibold">
                <Delta v={r.delta} />
              </span>
            </div>
            <div className="mt-1 text-xs text-faint">{C.UI.overall}</div>
          </div>
          <Fig label={C.REVIEW.best} value={line.best ? placeText(C, line.best.kind, line.best.place) : C.UI.none} />
          <Fig label={C.UI.rating} value={line.rating ? num(C, line.rating, 1) : "0"} />
          <Fig label={C.UI.rank} value={rankText(C, rankOf(line.mmr).index)} />
        </div>
        <p className="mt-3 text-sm text-sub">
          {line.best ? `${eventName(C, line.best.kind)}. ` : ""}
          {line.titles ? C.REVIEW.titles(line.titles) : C.REVIEW.noTitles}. {C.REVIEW.seriesLine(line.stats.seriesWon, line.stats.series - line.stats.seriesWon)}.
        </p>
        {line.awards.length ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {line.awards.map((a) => (
              <Badge key={a} tone="gold">
                {C.AWARD[a]}
              </Badge>
            ))}
          </div>
        ) : null}
        <div className="panel mt-5 p-4">
          <AttrBars C={C} attrs={line.attrs} from={prev} />
        </div>
        {r.worlds ? <p className="mt-3 text-sm text-sub">{C.REVIEW.worlds(r.worlds)}</p> : null}

        {r.traits.length ? (
          <>
            <h2 className="card-title mt-7">{C.REVIEW.pick}</h2>
            <p className="mt-1 text-xs text-sub">{C.REVIEW.pickNote}</p>
            <div role="radiogroup" aria-label={C.REVIEW.pick} className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {r.traits.map((t) => (
                <button
                  key={t}
                  type="button"
                  role="radio"
                  aria-checked={trait === t}
                  onClick={() => {
                    sfx.pick();
                    setTrait(t);
                  }}
                  className={cx("panel flex min-h-20 flex-col items-start p-4 text-left transition-colors", trait === t ? "!border-orange" : "hover:border-line-strong")}
                >
                  <span className="display block text-lg font-semibold leading-tight text-ink">{C.TRAIT[t].n}</span>
                  <span className="mt-1 block text-sm text-sub">{C.TRAIT[t].d}</span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <p className="mt-5 text-sm text-sub">{C.REVIEW.noPick}</p>
        )}
        <div className="action-dock mt-6 flex flex-wrap items-center gap-3">
          <Button
            variant="primary"
            size="lg"
            disabled={r.traits.length > 0 && !trait}
            onClick={() => {
              sfx.start();
              playerActions.startSeason(trait);
              goTab("home");
            }}
            className="max-sm:flex-1"
          >
            {C.REVIEW.next(seasonLabel(next), ageAt(next))}
          </Button>
          {canRetire(s) ? (
            <Button variant="ghost" onClick={() => setAsking(true)}>
              {C.REVIEW.retire}
            </Button>
          ) : null}
        </div>
      </div>
      <Modal
        open={asking}
        title={C.REVIEW.retire}
        onClose={() => setAsking(false)}
        actions={
          <>
            <Button variant="ghost" onClick={() => setAsking(false)}>
              {C.UI.cancel}
            </Button>
            <Button variant="danger" onClick={playerActions.retire}>
              {C.REVIEW.retire}
            </Button>
          </>
        }
      >
        <p className="text-sm text-sub">{C.REVIEW.retireAsk}</p>
      </Modal>
    </div>
  );
}
