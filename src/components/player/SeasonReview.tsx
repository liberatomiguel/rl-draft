"use client";

/** Player Career: the end of a season, in three moments. The year, the awards night, and what he takes into the next one. */

import { useState } from "react";
import type { AmbitionId, TraitId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { ageAt, seasonLabel } from "@/engine/player/calendar";
import { canRetire } from "@/engine/player/flow";
import type { PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Gala } from "./season/Gala";
import { NextYear } from "./season/NextYear";
import { Year } from "./season/Year";
import { go } from "./shared";

export function SeasonReviewPage({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const R = C.REVIEW;
  const r = s.review!;
  const steps = (["season", "gala", "next"] as const).filter((x) => x !== "gala" || r.gala.length > 0);
  const [at, setAt] = useState(0);
  const [trait, setTrait] = useState<TraitId | null>(null);
  const [ambition, setAmbition] = useState<AmbitionId | null>(null);
  const [asking, setAsking] = useState(false);
  const step = steps[at];
  const last = at === steps.length - 1;
  const next = s.clock.s + 1;
  const owes = !last ? null : r.ambitions?.length && !ambition ? C.GOLDEN.pick : r.traits.length > 0 && !trait ? C.SELF.review.traitFirst : null;
  const onward = () => {
    sfx.click();
    setAt(at + 1);
    window.scrollTo(0, 0);
  };
  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <h1 className="page-title">
          <span className="title-slab">{step === "gala" ? R.gala : step === "next" ? R.steps.next : R.title(seasonLabel(s.clock.s))}</span>
        </h1>
        <div className="flex items-center gap-5 max-sm:w-full">
        <ol className="flex gap-1.5 max-sm:w-full">
          {steps.map((x, i) => (
            <li key={x} aria-current={i === at ? "step" : undefined} className={cx("border-t-4 pt-1.5 text-[13px] max-sm:flex-1 sm:min-w-28 sm:whitespace-nowrap sm:pr-3 sm:text-[15px]", i === at ? "border-orange font-semibold text-ink" : i < at ? "border-line-strong text-sub" : "border-line text-faint")}>
              {R.steps[x]}
            </li>
          ))}
        </ol>
          {last ? null : (
            <Button variant="primary" className="max-sm:hidden" onClick={onward}>
              {R.onward}
            </Button>
          )}
        </div>
      </div>
      {step === "season" ? <Year C={C} s={s} /> : step === "gala" ? <Gala C={C} s={s} /> : <NextYear C={C} s={s} trait={trait} onTrait={setTrait} ambition={ambition} onAmbition={setAmbition} />}
      <div className={cx("action-dock mt-5 flex flex-wrap items-center gap-2", !last && "sm:hidden")}>
        <Button
          variant="primary"
          size="lg"
          className="max-sm:flex-1 max-sm:!px-3 max-sm:!text-[15px]"
          disabled={owes !== null}
          onClick={() => {
            if (!last) return onward();
            sfx.start();
            playerActions.startSeason(trait, ambition);
            go("home");
          }}
        >
          {last ? R.next(seasonLabel(next), ageAt(next)) : R.onward}
        </Button>
        {last && canRetire(s) ? (
          <Button size="lg" variant="ghost" onClick={() => setAsking(true)}>
            {R.retire}
          </Button>
        ) : null}
        {owes ? <p className="text-[15px] text-sub max-sm:sr-only">{owes}</p> : null}
      </div>
      <Modal
        open={asking}
        title={R.retire}
        onClose={() => setAsking(false)}
        actions={
          <>
            <Button variant="ghost" onClick={() => setAsking(false)}>
              {C.UI.cancel}
            </Button>
            <Button variant="danger" onClick={playerActions.retire}>
              {R.retire}
            </Button>
          </>
        }
      >
        <p className="text-[15px] text-sub">{R.retireAsk}</p>
      </Modal>
    </div>
  );
}
