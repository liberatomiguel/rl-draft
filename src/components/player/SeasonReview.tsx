"use client";

/** Player Career: the end of a season. The year, the awards night, and what he takes into the next one. */

import { useState } from "react";
import type { TraitId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { ageAt, seasonLabel } from "@/engine/player/calendar";
import { canRetire } from "@/engine/player/flow";
import type { GalaAward, PlayerSave } from "@/engine/player/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { Modal } from "@/components/ui/Modal";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { ChapterBoard } from "./Chapter";
import { Room } from "./Room";
import { AttrBars, Choice, Delta, Fig, TeamMark, eventName, go, num, placeText, rankOf, rankText } from "./shared";

function Season({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const { line, delta, worlds } = s.review!;
  const prev = s.history[1]?.attrs;
  return (
    <section className="panel overflow-hidden">
      <Room C={C} s={s} />
      <div className="border-t border-line p-4 sm:p-6">
        <div className="flex flex-wrap items-end gap-x-10 gap-y-5">
          <div>
            <div className="text-[13px] text-sub">{C.UI.overall}</div>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="display text-5xl font-bold tabular-nums leading-none text-ink">{Math.floor(line.ovr)}</span>
              <span className="display text-xl font-bold">
                <Delta v={delta} />
              </span>
            </div>
          </div>
          <Fig label={C.REVIEW.best} value={line.best ? `${placeText(C, line.best.kind, line.best.place)}, ${eventName(C, line.best.kind)}` : C.UI.none} />
          <Fig label={C.UI.rating} value={line.rating ? num(C, line.rating, 1) : C.UI.none} />
          <Fig label={C.UI.rank} value={rankText(C, rankOf(line.mmr).index)} />
          <Fig label={C.REVIEW.series} value={C.REVIEW.seriesLine(line.stats.seriesWon, line.stats.series - line.stats.seriesWon)} />
        </div>
        <p className="mt-4 text-[15px] text-ink">
          {line.titles ? C.REVIEW.titles(line.titles) : C.REVIEW.noTitles}.{worlds ? ` ${C.REVIEW.worlds(worlds)}.` : ""}
        </p>
        <AttrBars C={C} attrs={line.attrs} from={prev} className="mt-5 border-t border-line pt-5" />
      </div>
    </section>
  );
}

function Award({ C, a }: { C: PlayerCopy; a: GalaAward }) {
  const mine = a.list[0]?.me;
  // The dream team is three winners; the others have one.
  const winners = a.id === "dream" ? 3 : 1;
  return (
    <section className="panel p-4 sm:p-5">
      <div className="card-head">
        <h2 className="card-title">{C.AWARD[a.id]}</h2>
        {mine ? <Badge tone="gold">{C.UI.you}</Badge> : null}
      </div>
      <ol className="space-y-1.5">
        {a.list.map((n, i) => (
          <li key={`${n.n}-${i}`} className={cx("flex items-center gap-3 rounded-lg px-3 py-2.5", i < winners ? "bg-white/[0.07]" : "", n.me && "picked")}>
            <TeamMark id={n.org} name={n.team} size={i < winners ? "md" : "sm"} />
            <span className="min-w-0 flex-1">
              <span className={cx("block truncate font-semibold", i < winners ? "text-[17px] text-ink" : "text-[15px] text-sub")}>{n.n}</span>
              <span className="block truncate text-[13px] text-sub">{C.REVIEW.reason(n.pts, num(C, n.rating, 1), n.titles)}</span>
            </span>
            {i < winners && !n.me ? <span className="shrink-0 text-[13px] font-semibold text-amber-300">{C.REVIEW.winner}</span> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function SeasonReviewPage({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const R = C.REVIEW;
  const r = s.review!;
  const steps = (["season", "gala", "next"] as const).filter((x) => x !== "gala" || r.gala.length > 0);
  const [at, setAt] = useState(0);
  const [trait, setTrait] = useState<TraitId | null>(null);
  const [asking, setAsking] = useState(false);
  const step = steps[at];
  const label = seasonLabel(s.clock.s);
  const last = at === steps.length - 1;
  const next = s.clock.s + 1;
  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="page-title">
          <span className="title-slab">{step === "gala" ? R.gala : step === "next" ? R.steps.next : R.title(label)}</span>
        </h1>
        <ol className="flex gap-4 text-[15px]">
          {steps.map((x, i) => (
            <li key={x} aria-current={i === at ? "step" : undefined} className={i === at ? "font-semibold text-ink" : i < at ? "text-sub" : "text-faint"}>
              {R.steps[x]}
            </li>
          ))}
        </ol>
      </div>
      {step === "season" ? (
        <Season C={C} s={s} />
      ) : step === "gala" ? (
        <>
          <p className="mb-3 text-[15px] text-sub">{R.galaNote}</p>
          <div className="grid gap-4 md:grid-cols-2">
            {r.gala.map((a) => (
              <Award key={a.id} C={C} a={a} />
            ))}
          </div>
        </>
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <section className="panel self-start p-4 sm:p-6">
          {r.traits.length ? (
            <>
              <h2 className="card-title flex items-center gap-1.5">
                {R.pick}
                <Hint label={R.pick}>{R.pickNote}</Hint>
              </h2>
              <div role="radiogroup" aria-label={R.pick} className="mt-4 grid gap-2">
                {r.traits.map((t) => (
                  <Choice key={t} on={trait === t} onClick={() => (sfx.pick(), setTrait(t))} title={C.TRAIT[t].n} desc={C.TRAIT[t].d} className="!p-4" />
                ))}
              </div>
            </>
          ) : (
            <p className="text-[15px] text-sub">{R.noPick}</p>
          )}
        </section>
        <ChapterBoard C={C} s={s} />
        </div>
      )}
      <div className="action-dock mt-5 flex flex-wrap items-center gap-2">
        <Button
          variant="primary"
          size="lg"
          className="max-sm:flex-1"
          disabled={last && r.traits.length > 0 && !trait}
          onClick={() => {
            if (!last) {
              sfx.click();
              setAt(at + 1);
              window.scrollTo(0, 0);
              return;
            }
            sfx.start();
            playerActions.startSeason(trait);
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
