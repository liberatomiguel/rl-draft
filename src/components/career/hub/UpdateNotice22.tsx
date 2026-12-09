"use client";

/**
 * 2.2.0: the one-off HQ card for a career started before the match viewer.
 * Who: a save that never chose a match view (`prefs.matchView` absent; every
 * career set up since 2.2.0 picks one, "off" included). Once per save: any of
 * the three answers stamps UPDATE22_FLAG. A card on the HQ, not a dialog, so it
 * never stands between the player and the day.
 */
import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { FEATURES } from "@/config/balance";
import { useCareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import { MATCH_VIEW_DEFAULT } from "@/components/career/MatchViewChoices";
import { useCareerStore } from "@/store/careerStore";
import { Button } from "@/components/ui/Button";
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
  const router = useRouter();
  const markFlag = useCareerStore((s) => s.markFlag);
  const setMatchView = useCareerStore((s) => s.setMatchView);
  // "enabled": the confirmation line stays until the player closes it.
  const [state, setState] = useState<"due" | "enabled" | "closed">("due");

  if (state === "closed") return null;
  if (state === "due" && !update22Due(save)) return <>{fallback}</>;

  if (state === "enabled") {
    return (
      <Panel className="mb-4 flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <p className="min-w-0 text-sm text-sub">{C.enabled}</p>
        <Button variant="ghost" size="sm" className="shrink-0" onClick={() => setState("closed")}>
          {C.ok}
        </Button>
      </Panel>
    );
  }

  const answer = (choice: "enable" | "new" | "dismiss") => {
    markFlag(UPDATE22_FLAG);
    if (choice === "enable") {
      setMatchView(MATCH_VIEW_DEFAULT);
      setState("enabled");
      return;
    }
    setState("closed");
    if (choice === "new") router.push("/career/saves");
  };

  return (
    <Panel className="rise-in mb-4 flex flex-col gap-3 p-4 sm:p-5">
      <div className="min-w-0">
        <p className="display text-base font-bold text-ink">{C.title}</p>
        <p className="mt-1 text-sm text-sub">{C.body}</p>
        <p className="mt-1 text-sm text-sub">{C.club}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {/* Same pair as SavesNotice: the action filled, the rest quieter. */}
        <Button variant="primary" size="sm" onClick={() => answer("enable")}>
          {C.enable}
        </Button>
        <Button variant="secondary" size="sm" onClick={() => answer("new")}>
          {C.newCareer}
        </Button>
        <Button variant="ghost" size="sm" onClick={() => answer("dismiss")}>
          {C.dismiss}
        </Button>
      </div>
    </Panel>
  );
}
