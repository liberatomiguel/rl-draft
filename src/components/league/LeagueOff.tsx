"use client";

/** v2.3 friends league: /league on a build where the league is off. Says where to go instead. */

import { useCopy } from "@/content/copy";
import { AppLink } from "@/components/ui/AppLink";
import { buttonClass } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";

export function LeagueOff() {
  const { LEAGUE_UI: L, DUEL_MATCH_UI: D } = useCopy();
  return (
    <div className="mx-auto max-w-xl pb-8 rise-in">
      <Panel strong className="p-5 sm:p-8">
        <h1 className="display text-2xl font-bold uppercase leading-tight tracking-[0.03em] text-ink">{L.errorTitle}</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-sub">{L.errors.unsupported}</p>
        <div className="mt-6">
          <AppLink href="/duel" className={buttonClass("primary", "lg")}>
            {D.startTitle}
          </AppLink>
        </div>
      </Panel>
    </div>
  );
}
