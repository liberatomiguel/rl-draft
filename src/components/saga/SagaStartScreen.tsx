"use client";

/**
 * The first question of a new career, for whoever has finished one: the rules
 * of its world, the champion that comes back and a story to try. Both careers
 * use it; what they do with the answer is theirs.
 */

import type { SagaMode } from "@/config/sagas";
import { useCopy } from "@/content/copy";
import { useSagaCopy } from "@/content/sagaCopy";
import { BackButton, ChoiceTile } from "@/components/career/wizard/SetupFrame";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { PageTitle } from "@/components/ui/PageTitle";
import { CheckIcon, LockIcon } from "@/components/ui/icons";
import { cx } from "@/lib/util";
import { GhostRow, RuleText, Stars } from "./parts";
import type { SagaStart } from "./useSagaStart";

export function SagaStartScreen({ mode, start, back, onBack, onNext }: { mode: SagaMode; start: SagaStart; back: string; onBack: () => void; onNext: () => void }) {
  const S = useSagaCopy();
  const T = S.start;
  const { SETUP } = useCopy();
  const { ghost } = start;
  const next = <Button heavy variant="primary" size="lg" full onClick={onNext}>{T.next}</Button>;
  return (
    <div className="mx-auto max-w-6xl px-3 py-3 sm:px-4 sm:py-6">
      <BackButton onClick={onBack} label={back} />
      <PageTitle title={T.title} className="!mb-3 sm:!mb-5" />
      <div className="space-y-7 max-sm:space-y-5">
        <section>
          <div className="mb-3 flex min-h-11 items-center justify-between gap-3">
            <h2 className="section-title flex items-center gap-1.5">{T.world}<Hint label={T.world}>{T.worldHint}</Hint></h2>
            {start.redraw ? <Button variant="secondary" size="sm" onClick={start.redraw}>{T.drawAgain}</Button> : null}
          </div>
          <div role="radiogroup" aria-label={T.world} className="grid gap-3 max-sm:gap-2 md:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
            <ChoiceTile active={start.on} onPick={() => start.setOn(true)} label={T.drawn} className="sm:!p-5">
              <span className="grid gap-5 max-sm:gap-3.5 sm:grid-cols-2">
                {start.rules.map((r) => <RuleText key={r.id} S={S} r={r} mode={mode} />)}
              </span>
            </ChoiceTile>
            <ChoiceTile active={!start.on} onPick={() => start.setOn(false)} className="sm:!p-5">
              <span className="block text-base font-bold leading-tight text-ink">{T.ordinary}</span>
            </ChoiceTile>
          </div>
        </section>

        {ghost ? (
          <section>
            <h2 className="section-title mb-3">{T.ghost}</h2>
            <GhostRow S={S} ghost={ghost} mode={mode} regionName={SETUP.regionNames[ghost.region]} className="panel p-4 sm:p-5" />
          </section>
        ) : null}

        <section>
          <h2 className="section-title mb-3 flex items-center gap-1.5">{T.story}<Hint label={T.story}>{T.storyHint}</Hint></h2>
          <div role="radiogroup" aria-label={T.story} className="grid gap-3 max-sm:gap-2 sm:grid-cols-2 lg:grid-cols-4">
            <ChoiceTile active={start.story === null} onPick={() => start.setStory(null)} className="max-sm:!py-3">
              <span className="block text-base font-bold leading-tight text-ink">{T.free}</span>
              <span className="mt-1 block text-sm leading-snug text-sub">{T.freeLine}</span>
            </ChoiceTile>
            {start.stories.map((x) =>
              x.lock ? (
                <div key={x.id} className="flex min-w-0 flex-col rounded-xl border border-line p-4 max-sm:py-3">
                  <span className="flex items-start justify-between gap-3">
                    <span className="block text-base font-bold leading-tight text-sub">{S.story[x.id].n}</span>
                    <Stars S={S} n={x.stars} className="opacity-60" />
                  </span>
                  <span className="mt-1 block text-sm leading-snug text-sub">{S.story[x.id].d}</span>
                  <span className="mt-auto flex items-center gap-1.5 pt-3 text-[13px] font-semibold text-ink"><LockIcon className="size-4 shrink-0" />{x.lock === "ghost" ? T.needGhost : T.needStars(x.need)}</span>
                </div>
              ) : (
                <ChoiceTile key={x.id} active={start.story === x.id} onPick={() => start.setStory(x.id)} className="flex flex-col max-sm:!py-3">
                  <span className="flex w-full items-start justify-between gap-3">
                    <span className="block text-base font-bold leading-tight text-ink">{S.story[x.id].n}</span>
                    <Stars S={S} n={x.stars} />
                  </span>
                  <span className="mt-1 block text-sm leading-snug text-sub">{S.story[x.id].d}</span>
                  {x.kept ? <span className="mt-auto flex items-center gap-1.5 pt-3 text-[13px] font-semibold text-good"><CheckIcon className="size-4 shrink-0" />{T.kept}</span> : null}
                </ChoiceTile>
              ),
            )}
          </div>
        </section>
      </div>
      <div className="mt-7 hidden justify-end lg:flex"><div className="w-80">{next}</div></div>
      <div className={cx("action-dock mt-6 lg:hidden")}>{next}</div>
    </div>
  );
}
