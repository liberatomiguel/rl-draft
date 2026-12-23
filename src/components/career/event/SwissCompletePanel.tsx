"use client";

/**
 * A Major / Worlds Saturday once its stage is played: the event waits for
 * Championship Sunday. Through (with a seed or a side of the bracket) or out,
 * the weekend, the one way on, and the stage's final table. All of it is
 * derived from the persisted save, so a reload lands right back here.
 * rc.36 (SUN-01, R88): with CAREER_SUNDAY.saturdayStop the way on is HQ, where
 * Sunday is started (the optional coach briefing).
 */

import { useRouter } from "next/navigation";
import { CAREER_SUNDAY } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { useCareerCopy } from "@/content/careerCopy";
import type { ActiveEventState, CareerSave } from "@/engine/career/types";
import { useCareerStore } from "@/store/careerStore";
import { CareerBracket } from "./CareerBracket";
import { CareerSwissStandings } from "./CareerSwissStandings";
import { EventHero } from "./EventHero";
import { ContinueToSundayLabel, WeekendPlan } from "./WeekendPlan";
import { userSeedOf, userSundaySideOf } from "./weekendView";
import { eventNameOf } from "@/components/career/clubEraUi";

export function SwissCompletePanel({ save, ev }: { save: CareerSave; ev: ActiveEventState }) {
  const C = useCareerCopy();
  const T = useCopy().TOURNAMENT_UI;
  const router = useRouter();
  const continueEventToNextDay = useCareerStore((s) => s.continueEventToNextDay);

  const def = ev.def;
  const t = ev.tournament;
  const seed = userSeedOf(t);
  const through = seed !== null;
  // v2.2 event formats: a 16-team double elimination has no stage; its Saturday record is the bracket's.
  const bracketRecord = () => {
    let wins = 0;
    let losses = 0;
    for (const r of t.playoffs?.rounds ?? []) {
      for (const x of r.series) {
        if (x.teamAId !== "user" && x.teamBId !== "user") continue;
        if (x.winnerTeamId === "user") wins += 1;
        else losses += 1;
      }
    }
    return { wins, losses };
  };
  const record =
    t.layout?.stage === "none"
      ? bracketRecord()
      : (t.swiss.records.find((r) => r.teamId === "user") ?? { wins: 0, losses: 0 });
  const records = new Map(
    t.swiss.records.map((r) => [r.teamId, { wins: r.wins, losses: r.losses, gameDiff: r.gameDiff }]),
  );
  // v2.2 event formats: the stage's own words, the side the user starts Sunday on.
  const F = C.event.formats;
  const stageKind = t.layout?.stage;
  const side = userSundaySideOf(t);
  const standing = side ? F.side[side] : seed !== null ? C.event.yourSeed(seed) : null;
  const toHq = () => router.push("/career");

  return (
    <div className="mx-auto max-w-6xl space-y-4 px-3 py-4 sm:px-4 sm:py-6">
      <EventHero
        save={save}
        title={through ? C.event.throughToSunday : stageKind ? F.eliminatedIn[stageKind] : C.event.eliminatedInSwiss}
        right={<span className="display shrink-0 text-[2rem] font-bold leading-[0.95] tabular-nums sm:text-[3.25rem]" title={C.event.swissRecord}>{T.record(record.wins, record.losses)}</span>}
      >
        <p className="mt-2 text-base font-semibold sm:text-lg">{eventNameOf(C, def)}</p>
        <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
          {CAREER_SUNDAY.saturdayStop ? (
            <button type="button" className="club-button max-sm:w-full" onClick={toHq}>{C.event.continueToHq}</button>
          ) : (
            <>
              <button type="button" className="club-button max-sm:w-full" onClick={() => continueEventToNextDay()}><ContinueToSundayLabel /></button>
              <button type="button" className="club-button club-button-quiet max-sm:w-full" onClick={toHq}>{C.event.continueToHq}</button>
            </>
          )}
        </div>
        <WeekendPlan save={save} def={def} doneRoles={["swissDay"]} className="mt-5 sm:mt-6" notes={standing ? { championshipSunday: standing } : undefined} />
      </EventHero>

      {stageKind === "none" ? (
        <CareerBracket
          save={save}
          t={t}
          revealed={new Set((t.playoffs?.rounds ?? []).flatMap((r, ri) => r.series.map((_, si) => `po:${ri}:${si}`)))}
          liveKey={null}
          showUpcoming
          layout="wide"
        />
      ) : (
        <CareerSwissStandings save={save} t={t} records={records} throughRound={t.swiss.rounds.length} stage={t.swiss.kind ? t.swiss : undefined} />
      )}
    </div>
  );
}
