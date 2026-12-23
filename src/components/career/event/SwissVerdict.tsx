"use client";

/**
 * The player's Swiss verdict, where the Swiss decides more than the next round
 * (a qualifier, a Major / Worlds Saturday). It lands with the decisive series
 * and stays up for the rest of the stage. The wrapper is a polite live region,
 * mounted before the verdict exists, so a screen reader announces it.
 */

import type { EventStageKind } from "@/engine/types";
import { useCopy } from "@/content/copy";
import { useCareerCopy } from "@/content/careerCopy";
import { CheckIcon, CloseIcon } from "@/components/ui/icons";
import type { SwissVerdict as Verdict } from "./weekendView";

export function SwissVerdict({
  verdict,
  context,
  regionalName,
  seed = null,
  stageKind,
  openFinals = null,
}: {
  verdict: Verdict | null;
  context: "qualifier" | "twoDay";
  /** The regional a qualifier feeds (its Sunday). */
  regionalName: string;
  /** rc.29: the locked seed once every Swiss round is on screen (Major / Worlds). */
  seed?: number | null;
  /** v2.2 event formats: the stage of a Major / Worlds in its season's shape. */
  stageKind?: EventStageKind;
  /** rc4 F1 (R366): a Kick-Off / League Open's Swiss feeds its own finals a week later, not a Sunday regional. */
  openFinals?: { name: string; date: string } | null;
}) {
  const C = useCareerCopy();
  const T = useCopy().TOURNAMENT_UI;
  const through = verdict?.outcome === "advanced";
  const title = !verdict
    ? ""
    : through
      ? context === "qualifier"
        ? openFinals
          ? C.rc4Flows.openQualified
          : C.event.qualifiedForSunday
        : C.event.throughToSunday
      : stageKind
        ? C.event.formats.eliminatedIn[stageKind]
        : C.event.eliminatedInSwiss;
  const sub = !verdict
    ? ""
    : context === "qualifier"
      ? openFinals
        ? through
          ? C.rc4Flows.openThrough(openFinals.name, openFinals.date)
          : C.rc4Flows.openWithout(openFinals.name, openFinals.date)
        : through
          ? C.event.qualifiedFor(regionalName)
          : C.event.regionalWithoutYou(regionalName)
      : through
        ? seed !== null
          ? C.event.yourSeed(seed)
          : C.event.seedLocks
        : C.event.sundayWithoutYou;

  return (
    <div role="status" className={verdict ? undefined : "sr-only"}>
      {verdict ? (
        <div className="panel pop-in flex items-center gap-3 px-4 py-3 sm:px-5">
          {through ? <CheckIcon className="size-6 shrink-0 text-good" /> : <CloseIcon className="size-6 shrink-0 text-bad" />}
          <div className="min-w-0 flex-1">
            <p className="display text-lg font-bold leading-tight text-ink">{title}</p>
            <p className="text-sm text-sub">{sub}</p>
          </div>
          <span className="display shrink-0 text-2xl font-bold tabular-nums text-ink">{T.record(verdict.wins, verdict.losses)}</span>
        </div>
      ) : null}
    </div>
  );
}
