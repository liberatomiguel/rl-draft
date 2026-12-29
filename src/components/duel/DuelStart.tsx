"use client";

/**
 * rc9 duel-ui: the start of a duel. Job: set the rules and start the draft,
 * in one step. v2.3 (Miguel, 18/12): the league's setup style, the draft as
 * cards (Classic or Quick, the overalls shown or hidden) with the rerolls and
 * the region under them, the name and the one action beside them. A duel's
 * draft left half-way sits on top with Resume and Drop.
 */

import { useRouter } from "next/navigation";
import { useState } from "react";
import { DUEL_MATCH } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { makeDuelRules, type DuelMode } from "@/engine/duelRules";
import type { Region } from "@/engine/types";
import { randomSeed } from "@/lib/rng";
import { sfx } from "@/lib/sfx";
import { lastDuelName, saveDuelName } from "@/store/duelStore";
import { useRunStore } from "@/store/runStore";
import { Button } from "@/components/ui/Button";
import { Panel, SectionTitle } from "@/components/ui/Panel";
import { DuelResume } from "./DuelResume";
import { DuelNameField } from "./DuelNameField";
import { ModeChoice, OverallChoice, RegionField, RerollStepper, SetupCard } from "./SetupParts";
import { FriendsModes } from "@/components/league/FriendsModes";

export function DuelStart() {
  const { DUEL_MATCH_UI: D, LEAGUE_UI: L } = useCopy();
  const router = useRouter();
  const run = useRunStore((s) => s.run);
  const startDuelMatch = useRunStore((s) => s.startDuelMatch);
  const [rerolls, setRerolls] = useState<number>(DUEL_MATCH.defaultRerolls);
  const [showOverall, setShowOverall] = useState<boolean>(DUEL_MATCH.defaultShowOverall);
  const [mode, setMode] = useState<DuelMode>("classic");
  const [region, setRegion] = useState<Region | null>(null);
  const [name, setName] = useState<string>(() => lastDuelName());
  const [failed, setFailed] = useState(false);
  const inProgress = run?.duelMatch && !run.duelMatch.done && !run.duelMatch.league ? run : null;

  const start = () => {
    sfx.start();
    saveDuelName(name.trim());
    const rules = makeDuelRules({ mode, rerolls, showOverall, region }, randomSeed());
    if (!startDuelMatch({ rules, role: "challenger", name })) {
      setFailed(true);
      return;
    }
    router.push("/play");
  };

  return (
    <div className="mx-auto max-w-6xl pb-8 rise-in">
      {/* v2.3: a league among friends first, the duel beside it. */}
      <FriendsModes current="duel" className="mb-3 sm:mb-8" />
      {inProgress ? <DuelResume run={inProgress} className="mb-8" /> : null}

      <SectionTitle as="h1" title={D.startTitle} kicker={D.startLead} className="mb-3 sm:mb-6" />

      <div className="grid grid-cols-1 gap-2.5 sm:gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-start">
        <SetupCard title={L.draftTitle} aside={D.bestOf(DUEL_MATCH.bestOf)} className="min-w-0">
          <div className="mt-1 grid grid-cols-1 gap-5 max-sm:gap-3 md:grid-cols-2">
            <ModeChoice value={mode} onChange={setMode} />
            <OverallChoice value={showOverall} onChange={setShowOverall} hints={[D.overallVisibleHint, D.overallSecretHint]} />
          </div>
          <div className="mt-6 grid grid-cols-1 gap-5 border-t border-line pt-5 max-sm:mt-3 max-sm:gap-2.5 max-sm:pt-3 sm:grid-cols-2">
            <RerollStepper value={rerolls} max={DUEL_MATCH.maxRerolls} onChange={setRerolls} hint={D.rerollsHint} />
            <RegionField value={region} onChange={setRegion} />
          </div>
        </SetupCard>

        <Panel strong className="min-w-0 p-4 sm:p-6 lg:sticky lg:top-20">
          <DuelNameField value={name} onChange={setName} />
          {failed ? (
            <p className="mt-4 text-sm text-bad" role="alert">
              {D.startFailed}
            </p>
          ) : null}
          <Button heavy className="mt-5 max-sm:hidden" variant={inProgress ? "secondary" : "primary"} size="lg" full onClick={start}>
            {D.startDraft}
          </Button>
          <p className="mt-3 text-xs text-faint">{D.exhibition}</p>
        </Panel>
      </div>
      {/* Phone: the way in stays on the bottom edge, whatever is still to choose. */}
      <div className="action-dock mt-4 sm:hidden">
        <Button heavy variant={inProgress ? "secondary" : "primary"} size="lg" full onClick={start}>{D.startDraft}</Button>
      </div>
    </div>
  );
}
