"use client";

/**
 * Setup for the selected draft mode: difficulty, region and overall visibility.
 * Pre-selects whatever the player used last (v0.3). Daily challenges skip
 * this screen entirely — their rules are fixed by the date.
 *
 * The choices are the shared parts of `components/setup`; beside them (a bar at
 * the bottom of a phone) what they add up to and the start.
 */

import { useState } from "react";
import { DIFFICULTY, REGION_LOCK } from "@/config/balance";
import { useCopy } from "@/content/copy";
import type { Difficulty, Region } from "@/engine/types";
import { selectHardUnlocked, selectLegacyUnlocked, useProfileStore } from "@/store/profileStore";
import { useRunStore } from "@/store/runStore";
import { DifficultyPicker, OverallsBoard, RegionPicker, SetupLayout, SlotsFigure } from "@/components/setup/SetupParts";
import { AppLink } from "@/components/ui/AppLink";
import { Button } from "@/components/ui/Button";
import { PageTitle } from "@/components/ui/PageTitle";

export function SetupScreen() {
  const { HOME, SETUP, DIFFICULTY_LABELS } = useCopy();
  const startRun = useRunStore((s) => s.startRun);
  // The mode comes from the menu card the player clicked (Classic / Quick) —
  // no mode switcher here by design.
  const mode = useRunStore((s) => s.setupMode);
  const legacyUnlocked = useProfileStore(selectLegacyUnlocked);
  const hardUnlocked = useProfileStore(selectHardUnlocked);
  const settings = useProfileStore((s) => s.settings);
  const isLocked = (d: Difficulty) => (Boolean(DIFFICULTY[d].requiresLegacyUnlock) && !legacyUnlocked) || (d === "hard" && !hardUnlocked);

  const [difficulty, setDifficulty] = useState<Difficulty>(() => (isLocked(settings.lastDifficulty) ? "normal" : settings.lastDifficulty));
  const [showOverall, setShowOverall] = useState(settings.lastShowOverall);
  // A remembered region that is no longer offered falls back to worldwide.
  const [regionLock, setRegionLock] = useState<Region | null>(() => {
    const last = settings.lastRegionLock ?? null;
    return last && REGION_LOCK.regions.includes(last) ? last : null;
  });

  const rules = DIFFICULTY[difficulty];
  const locked = rules.overallLockedHidden;
  const overalls = !locked && showOverall ? SETUP.overallsShown : SETUP.overallsHidden;
  const start = () => startRun({ mode, difficulty, showOverall, regionLock });
  const pickDifficulty = (next: Difficulty) => {
    // Switching from a hidden-locked difficulty (Hard/Legacy) back to an open
    // one re-enables overalls automatically (v1.2.0 fix).
    if (locked && !DIFFICULTY[next].overallLockedHidden) setShowOverall(true);
    setDifficulty(next);
  };

  return (
    <div className="rise-in">
      <PageTitle
        title={mode === "quick" ? SETUP.modeQuick : SETUP.modeClassic}
        right={
          <AppLink href="/how-to-play" className="inline-flex min-h-11 items-center text-sm text-sub underline underline-offset-4 hover:text-ink">
            {HOME.howToPlay}
          </AppLink>
        }
        className="!mb-3 flex-nowrap sm:!mb-5"
      />
      <SetupLayout
        side={
          <aside className="panel p-5">
            <div className="text-sub">
              <SlotsFigure mode={mode === "quick" ? "quick" : "classic"} large />
            </div>
            <h2 className="section-title mt-5">{DIFFICULTY_LABELS[difficulty].label}</h2>
            <p className="mt-1.5 min-h-10 text-sm text-sub">{DIFFICULTY_LABELS[difficulty].tagline}</p>
            <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
              <Fact label={SETUP.slots} value={mode === "quick" ? SETUP.slotsQuick : SETUP.slotsClassic} />
              <Fact label={SETUP.format} value={mode === "quick" ? SETUP.formatQuick : SETUP.formatClassic} />
              <Fact label={SETUP.region} value={regionLock ? SETUP.regionNames[regionLock] : SETUP.regionWorldwide} />
              <Fact label={SETUP.rerollLabel} value={String(rules.rerolls)} />
              <Fact label={SETUP.overalls} value={overalls} />
            </dl>
            <Button heavy variant="primary" size="lg" full className="mt-5" onClick={start}>
              {SETUP.start}
            </Button>
          </aside>
        }
      >
        <DifficultyPicker value={difficulty} onChange={pickDifficulty} isLocked={isLocked} />
        <RegionPicker value={regionLock} onChange={setRegionLock} />
        <OverallsBoard checked={showOverall} onChange={setShowOverall} locked={locked} region={regionLock} hint={locked ? SETUP.overallLocked : SETUP.showOverallHint} />
      </SetupLayout>

      {/* Below `lg` the side board is a bar that stays in reach, over the phone's navigation. */}
      <div className="sticky bottom-[calc(57px+env(safe-area-inset-bottom))] z-20 -mx-3 mt-5 flex items-center gap-4 border-t border-line bg-bg px-3 py-3 sm:-mx-4 sm:px-4 md:bottom-0 lg:hidden">
        <p className="min-w-0 flex-1 text-[13px] leading-snug text-sub">
          <span className="display block truncate text-base font-bold uppercase text-ink">{DIFFICULTY_LABELS[difficulty].label}</span>
          {SETUP.rerolls(rules.rerolls)}
        </p>
        <Button heavy variant="primary" size="lg" className="shrink-0" onClick={start}>
          {SETUP.start}
        </Button>
      </div>
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 py-2.5">
      <dt className="shrink-0 text-faint">{label}</dt>
      <dd className="text-right font-medium text-ink">{value}</dd>
    </div>
  );
}
