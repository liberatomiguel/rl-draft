"use client";

/**
 * Setup for the selected draft mode: difficulty, region and overall visibility.
 * Pre-selects whatever the player used last (v0.3). Daily challenges skip
 * this screen entirely — their rules are fixed by the date.
 */

import { AppLink } from "@/components/ui/AppLink";
import { useMemo, useState } from "react";
import { DIFFICULTY, REGION_LOCK } from "@/config/balance";
import { lineupById, lineupPoolForRegion, playerCardById } from "@/data";
import { useCopy } from "@/content/copy";
import { finalOverall } from "@/engine/cardOverall";
import { resolvePlayerCard } from "@/engine/cards";
import type { Difficulty, Lineup, Region } from "@/engine/types";
import { cx } from "@/lib/util";
import { selectHardUnlocked, selectLegacyUnlocked, useProfileStore } from "@/store/profileStore";
import { useRunStore } from "@/store/runStore";
import { GameCard } from "@/components/cards/GameCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlobeIcon, LegacyEmblem, LockIcon } from "@/components/ui/icons";
import { SectionTitle } from "@/components/ui/Panel";
import { Toggle } from "@/components/ui/Toggle";

const ORDER: Difficulty[] = ["easy", "normal", "hard", "legacy"];

/** A region option: a 44px key with the code on a phone, a named tile from 640px. */
const REGION_KEY =
  "panel flex min-h-11 flex-col items-center justify-center gap-1 px-1 py-2 text-center transition-colors sm:min-h-14 sm:items-stretch sm:px-3 sm:py-2.5 sm:text-left";

/**
 * Region-lock options (v1.2.0: SAM only; v2.0: every region in
 * REGION_LOCK.regions). The rest read "Coming soon" and sort last. `rosters`
 * = the draftable depth of the region pool (national teams and easter eggs
 * are separate draws, so they are not counted).
 */
const REGIONS: { id: Region; available: boolean; rosters: number }[] = (
  ["SAM", "NA", "EU", "OCE", "MENA", "APAC", "SSA"] as Region[]
)
  .map((id) => ({
    id,
    available: REGION_LOCK.regions.includes(id),
    rosters: lineupPoolForRegion(id).filter((lid) => {
      const l = lineupById.get(lid);
      return l && !l.national && !l.rareSpawn;
    }).length,
  }))
  .sort((a, b) => Number(b.available) - Number(a.available));

/** The strongest lineup with a full bench that a region can deal (EU's stands for the world). */
function showcase(region: Region | null): Lineup | null {
  let best: Lineup | null = null;
  let top = -1;
  for (const id of lineupPoolForRegion(region ?? "EU")) {
    const l = lineupById.get(id);
    if (!l || l.national || l.rareSpawn || !l.coachId || !l.subId) continue;
    const sum = l.playerCardIds.reduce((n, c) => n + finalOverall(playerCardById.get(c)!), 0);
    if (sum > top) {
      top = sum;
      best = l;
    }
  }
  return best;
}

export function SetupScreen() {
  const { HOME, SETUP, DIFFICULTY_LABELS } = useCopy();
  const startRun = useRunStore((s) => s.startRun);
  // The mode comes from the menu card the player clicked (Classic / Quick) —
  // no mode switcher here by design.
  const mode = useRunStore((s) => s.setupMode);
  const legacyUnlocked = useProfileStore(selectLegacyUnlocked);
  const hardUnlocked = useProfileStore(selectHardUnlocked);
  const settings = useProfileStore((s) => s.settings);

  const [difficulty, setDifficulty] = useState<Difficulty>(() => {
    const last = settings.lastDifficulty;
    if (last === "legacy" && !legacyUnlocked) return "normal";
    if (last === "hard" && !hardUnlocked) return "normal";
    return last;
  });
  const [showOverall, setShowOverall] = useState(settings.lastShowOverall);
  // A remembered region that is no longer offered falls back to worldwide.
  const [regionLock, setRegionLock] = useState<Region | null>(() => {
    const last = settings.lastRegionLock ?? null;
    return last && REGION_LOCK.regions.includes(last) ? last : null;
  });

  const profile = DIFFICULTY[difficulty];
  const locked = profile.overallLockedHidden;
  const preview = useMemo(() => showcase(regionLock)?.playerCardIds.map((id) => resolvePlayerCard(id)) ?? [], [regionLock]);

  return (
    <div className="rise-in mx-auto max-w-5xl">
      <SectionTitle title={SETUP.newDraft} className="mb-3 sm:mb-6" />
      <div className="grid items-start gap-4 sm:gap-5 md:grid-cols-[minmax(0,1fr)_18rem] lg:gap-7">
        <div className="min-w-0 space-y-3.5 sm:space-y-5">
          <section>
            <h2 className="card-title mb-2 sm:mb-2.5">{SETUP.difficulty}</h2>
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2" role="radiogroup" aria-label={SETUP.difficulty}>
              {ORDER.map((id) => {
                const d = DIFFICULTY[id];
                const isLegacyLocked = Boolean(d.requiresLegacyUnlock) && !legacyUnlocked;
                const isHardLocked = id === "hard" && !hardUnlocked;
                const isLocked = isLegacyLocked || isHardLocked;
                const active = difficulty === id;
                return (
                  <button
                    key={id}
                    role="radio"
                    aria-checked={active}
                    disabled={isLocked}
                    onClick={() => {
                      // Switching from a hidden-locked difficulty (Hard/Legacy) back
                      // to an open one re-enables overalls automatically (v1.2.0 fix).
                      if (profile.overallLockedHidden && !d.overallLockedHidden) {
                        setShowOverall(true);
                      }
                      setDifficulty(id);
                    }}
                    className={cx(
                      "panel flex min-w-0 flex-col items-start px-2.5 py-2 text-left transition-colors sm:px-3 sm:py-2.5",
                      active && "panel-glow-orange",
                      !active && !isLocked && "sm:hover:!border-line-strong",
                      isLocked && "cursor-not-allowed opacity-50",
                    )}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="display flex items-center gap-2 text-sm font-bold uppercase leading-tight text-ink sm:text-base">
                        {id === "legacy" ? (
                          <LegacyEmblem className="h-5 w-5 shrink-0" gradientId="legacyGradSetup" />
                        ) : null}
                        {DIFFICULTY_LABELS[id].label}
                      </span>
                      <span className="mt-1 flex items-center gap-1.5 text-xs leading-snug text-sub">
                        {isLocked ? <LockIcon className="size-3 shrink-0" /> : null}
                        {isHardLocked ? SETUP.hardLocked : isLegacyLocked ? SETUP.legacyLocked : d.overallLockedHidden ? SETUP.ovrHidden : SETUP.rerolls(d.rerolls)}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section>
            <h2 className="card-title mb-2 sm:mb-2.5">{SETUP.region}</h2>
            <div role="radiogroup" aria-label={SETUP.region}>
              <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                <button
                  type="button"
                  role="radio"
                  aria-checked={regionLock === null}
                  onClick={() => setRegionLock(null)}
                  className={cx(
                    REGION_KEY,
                    "max-sm:col-span-4",
                    regionLock === null ? "panel-glow-orange max-sm:bg-orange/10" : "sm:hover:!border-line-strong",
                  )}
                >
                  <span className="display flex items-center gap-1.5 text-sm font-bold uppercase leading-none text-ink sm:text-base">
                    <GlobeIcon className="h-4 w-4 shrink-0 text-sub max-sm:hidden" />
                    {SETUP.regionWorldwide}
                  </span>
                </button>
                {REGIONS.map(({ id, available }) => {
                  const active = regionLock === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      disabled={!available}
                      onClick={() => available && setRegionLock(id)}
                      className={cx(
                        REGION_KEY,
                        active && "panel-glow-orange max-sm:bg-orange/10",
                        !available && "cursor-not-allowed opacity-50",
                        available && !active && "sm:hover:!border-line-strong",
                      )}
                    >
                      <span className={cx("display text-sm font-bold uppercase leading-none sm:text-base", available ? "text-ink" : "text-faint")}>
                        {id}
                      </span>
                      {/* "Coming soon" is a real state, so it keeps its tag. On a phone
                          the key is the code alone: the line under the grid names the
                          chosen region, and a region not open yet is dimmed. */}
                      {available ? (
                        <span className="truncate text-xs leading-tight text-sub max-sm:hidden">{SETUP.regionNames[id]}</span>
                      ) : (
                        <Badge tone="neutral" className="w-fit max-sm:hidden">{SETUP.regionComingSoon}</Badge>
                      )}
                    </button>
                  );
                })}
              </div>

              <p className="mt-1.5 text-[11px] text-sub sm:mt-2.5 sm:text-xs">
                {regionLock
                  ? SETUP.regionDescLocked(
                      SETUP.regionNames[regionLock],
                      REGIONS.find((r) => r.id === regionLock)?.rosters ?? 0,
                    )
                  : SETUP.regionWorldwideHint}
              </p>
            </div>
          </section>
      {/* The switch and what it does: three cards of the region, with or without their numbers. */}
      <div className="panel p-3 sm:p-4">
        <Toggle
          checked={locked ? false : showOverall}
          onChange={setShowOverall}
          disabled={locked}
          label={SETUP.showOverall}
          hint={locked ? SETUP.overallLocked : SETUP.showOverallHint}
        />
        <div className="mt-4 grid max-w-md grid-cols-3 gap-3 max-sm:hidden" aria-hidden>
          {preview.map((card, i) => <GameCard key={i} card={card} showOverall={!locked && showOverall} size="sm" fluid tilt="off" />)}
        </div>
      </div>

        </div>

        <aside className="panel min-w-0 p-4 max-sm:hidden md:sticky md:top-20">
          <h2 className="card-title">{mode === "quick" ? SETUP.modeQuick : SETUP.modeClassic}</h2>
          <p className="mt-1.5 text-sm text-sub">{DIFFICULTY_LABELS[difficulty].tagline}</p>
          <dl className="mt-3 divide-y divide-line border-y border-line text-sm">
            <SummaryDetail label={SETUP.format} value={mode === "quick" ? SETUP.modeQuickHint : SETUP.modeClassicHint} />
            <SummaryDetail label={SETUP.rerollLabel} value={String(profile.rerolls)} />
            <SummaryDetail label={SETUP.overalls} value={!locked && showOverall ? SETUP.overallsShown : SETUP.ovrHidden} />
          </dl>
          <div className="mt-4 flex flex-col gap-2.5">
            <Button variant="primary" size="lg" onClick={() => startRun({ mode, difficulty, showOverall, regionLock })}>
              {SETUP.start}
            </Button>
            <AppLink href="/how-to-play" className="min-h-8 content-center text-center text-sm text-blue-bright hover:underline">
              {HOME.howToPlay}
            </AppLink>
          </div>
        </aside>
      </div>

      {/* Phone: concise recap + primary launch CTA immediately reachable without scrolling past a summary panel */}
      <div className="mt-4 space-y-2 border-t border-line pt-3 sm:hidden">
        <div className="flex items-center justify-between gap-2 text-xs text-sub">
          <span className="min-w-0 truncate">
            <span className="font-semibold text-ink">{DIFFICULTY_LABELS[difficulty].label}</span>
            {" · "}
            {SETUP.rerolls(profile.rerolls)}
            {" · "}
            {!locked && showOverall ? SETUP.overallsShown : SETUP.ovrHidden}
          </span>
          <AppLink href="/how-to-play" className="shrink-0 font-semibold text-blue-bright">
            {HOME.howToPlay}
          </AppLink>
        </div>
        <Button variant="primary" size="lg" full onClick={() => startRun({ mode, difficulty, showOverall, regionLock })}>
          {SETUP.start}
        </Button>
      </div>
    </div>
  );
}

function SummaryDetail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3 py-2.5">
      <dt className="shrink-0 text-faint">{label}</dt>
      <dd className="text-right font-medium text-ink">{value}</dd>
    </div>
  );
}
