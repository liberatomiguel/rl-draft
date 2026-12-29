"use client";

/**
 * 2.2.0: the one-off HQ card for a career started before the match viewer.
 * Who: a save that never chose a match view (`prefs.matchView` absent; every
 * career set up since 2.2.0 picks one, "off" included). Once per save: any of
 * the three answers stamps UPDATE22_FLAG. A card on the HQ, not a dialog, so it
 * never stands between the player and the day.
 */
import { useState, type ReactNode } from "react";
import { FEATURES } from "@/config/balance";
import { useCareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import { MATCH_VIEW_DEFAULT } from "@/components/career/MatchViewChoices";
import { useCareerStore } from "@/store/careerStore";
import { Button } from "@/components/ui/Button";
import { CloseIcon } from "@/components/ui/icons";
import { Panel } from "@/components/ui/Panel";

export const UPDATE22_FLAG = "update.2.2";

export function update22Due(save: Pick<CareerSave, "prefs" | "flags" | "phase">): boolean {
  return (
    FEATURES.matchViewer &&
    FEATURES.matchdayDecisions &&
    save.phase === "running" &&
    save.prefs.matchView === undefined &&
    !save.flags[UPDATE22_FLAG]
  );
}

/** `fallback`: the HQ card shown when this one is not due (one card at a time). */
export function UpdateNotice22({ save, fallback }: { save: CareerSave; fallback?: ReactNode }) {
  const C = useCareerCopy().update22;
  const markFlag = useCareerStore((s) => s.markFlag);
  const setMatchView = useCareerStore((s) => s.setMatchView);
  // "enabled": the confirmation line stays until the player closes it.
  const [state, setState] = useState<"due" | "enabled" | "closed">("due");

  if (state === "closed") return null;
  if (state === "due" && !update22Due(save)) return <>{fallback}</>;

  if (state === "enabled") {
    return (
      <Panel className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-5">
        <p className="min-w-0 flex-1 basis-56 text-sm text-ink">{C.enabled}</p>
        <Button variant="ghost" size="sm" className="shrink-0" onClick={() => setState("closed")}>
          {C.ok}
        </Button>
      </Panel>
    );
  }

  const answer = (choice: "enable" | "dismiss") => {
    markFlag(UPDATE22_FLAG);
    if (choice === "enable") {
      setMatchView(MATCH_VIEW_DEFAULT);
      setState("enabled");
      return;
    }
    setState("closed");
  };

  return (
    <Panel className="rise-in flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 max-sm:gap-x-2 max-sm:py-1 min-[375px]:max-sm:flex-nowrap max-sm:pr-1 sm:px-5">
      <p className="min-w-0 flex-1 basis-56 text-sm leading-tight text-ink max-sm:basis-0 max-[374px]:!basis-full max-[374px]:pt-2">{C.title}</p>
      <div className="flex shrink-0 gap-1">
        <Button variant="secondary" size="sm" onClick={() => answer("enable")}>
          {C.enable}
        </Button>
        <Button variant="ghost" size="sm" aria-label={C.dismiss} onClick={() => answer("dismiss")}>
          <span className="max-sm:hidden">{C.dismiss}</span>
          <CloseIcon className="size-4 sm:hidden" />
        </Button>
      </div>
    </Panel>
  );
}
