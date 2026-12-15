"use client";

/**
 * v2.3 friends league: the league's own link (`#v=`), every team in it. It
 * plays the same league on every screen, step by step, for the friends who
 * were not in the room and for anyone they send it to.
 */

import { useMemo, useState } from "react";
import { useCopy } from "@/content/copy";
import type { LeagueEntrant, LeagueSetup } from "@/engine/league/leagueRules";
import { leagueSeatId } from "@/store/leagueStore";
import { Badge } from "@/components/ui/Badge";
import { LeagueShow, useLeagueResult } from "./LeagueShow";

export function LeagueReplay({ setup, entrants }: { setup: LeagueSetup; entrants: LeagueEntrant[]; code: string }) {
  const { LEAGUE_UI: L } = useCopy();
  const { result, steps } = useLeagueResult(setup, entrants);
  const [cursor, setCursor] = useState(0);
  // A seat of this browser's, when it played in the league.
  const me = useMemo(() => leagueSeatId(), []);

  return (
    <LeagueShow
      setup={setup}
      result={result}
      steps={steps}
      cursor={cursor}
      myId={me}
      onMove={setCursor}
      badge={<Badge tone="blue">{L.replayTag}</Badge>}
      footer={cursor === 0 ? <p className="text-sm text-sub">{L.replayLine}</p> : null}
    />
  );
}
