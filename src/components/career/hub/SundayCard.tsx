"use client";

/**
 * HQ's weekend (SUN-01..03, R88).
 *
 *  NowSunday  The evening after the user's Saturday: on the club's field, who
 *             waits on Sunday, the coach's briefing (each effect shown) and the
 *             start. Out on day one, a plain card: watch, results or skip.
 *  NowFollow  An event the user is out of (never holds the clock): Sunday
 *             without them, or a followed event whose results are in.
 *
 * Game logic stays in the flow (store/careerSunday); these only render it.
 */

import { beginCareerNavigation } from "../careerNavigation";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CAREER_SUNDAY } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { useCopy } from "@/content/copy";
import { briefingEffectOf, championshipBucketsAhead, SUNDAY_BRIEFINGS } from "@/engine/career/sunday";
import type { CareerSave, FollowEventState, SundayBriefingChoice } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import type { SundayAhead, SundayWithoutYou } from "@/store/careerSunday";
import { dateOfDay, eventTeamPreview, nameOfRef } from "@/components/career/careerUi";
import { OrgMark } from "@/components/career/OrgMark";
import { lobbyFieldRefs } from "@/components/career/event/lobbyField";
import { advancedSeedsOf, openingOpponentOf, userSeedOf, userSundaySideOf } from "@/components/career/event/weekendView";
import { userEventRecordOf } from "@/components/career/hub/eventDayView";
import { EventStage } from "@/components/career/hub/EventHero";
import { DECISION_TITLE } from "@/components/career/hub/hubShared";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { TrophyIcon } from "@/components/ui/icons";
import { eventNameOf } from "@/components/career/clubEraUi";

/** A row of crests under its name (the ones who went through, Sunday's sides). */
function CrestStrip({ save, refs, label }: { save: CareerSave; refs: readonly string[]; label: string }) {
  if (refs.length === 0) return null;
  return (
    <div className="mt-4">
      <h3 className="text-sm font-semibold text-sub">{label}</h3>
      <ul className="mt-3 grid grid-cols-8 gap-2 sm:flex sm:flex-wrap sm:gap-4">
        {refs.map((ref) => (
          <li key={ref} className="flex justify-center" title={nameOfRef(save, ref)}>
            <OrgMark save={save} orgRef={ref} size="md" className="max-sm:!size-8" />
            <span className="sr-only">{nameOfRef(save, ref)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** SUN-01: Saturday evening — the Sunday ahead, the optional briefing, "Start Sunday". */
export function NowSunday({ save, C, ahead }: { save: CareerSave; C: CareerCopy; ahead: SundayAhead }) {
  const router = useRouter();
  const setAutoAdvance = useCareerStore(s => s.setAutoAdvance);
  const startSunday = useCareerStore((s) => s.startSunday);
  const [choice, setChoice] = useState<SundayBriefingChoice>(CAREER_SUNDAY.defaultBriefing);
  const T = useCopy().TOURNAMENT_UI;
  const def = ahead.def;
  const t = save.activeEvent?.def.id === def.id ? save.activeEvent.tournament : null;
  const record = t?.swiss.records.find((r) => r.teamId === "user") ?? null;
  // rc4 F1 (R363): a bracket with no stage (London, the 16-team double elimination) reads its own record, never a Swiss one.
  const bracketRecord = t?.layout?.stage === "none" ? userEventRecordOf(t) : null;
  const recordText = bracketRecord ? T.record(bracketRecord.wins, bracketRecord.losses) : record ? T.record(record.wins, record.losses) : "";
  // rc4 F1 (R361): the day names come from the calendar (the day one was played on, the day ahead).
  const dowOf = (day: number) => dateOfDay(save.clock.seasonIndex, day, save).dow;

  const go = (pick: SundayBriefingChoice | null, mode?: "watch" | "results" | "skip") => {
    if (mode !== "skip") beginCareerNavigation("/career/event");
    startSunday(pick, mode);
    // Watching (or playing) Sunday opens the event; a skipped Sunday stays in HQ.
    if (mode !== "skip") router.push("/career/event");
    else setAutoAdvance(true);
  };

  // Out on day one: the playoffs go on without the user (SUN-03's Sunday side).
  // rc4 F1 (R362, R363): said in the event's own words (London has no Swiss), and the three ways on.
  if (ahead.kind === "championship" && !ahead.playing) {
    // v2.2 event formats: Sunday's sides in standing order (a 16-team double elimination keeps eight).
    const seeds = t?.layout ? advancedSeedsOf(t).map((r) => r.id) : (t?.playoffs?.seeds ?? []);
    const stage = t?.layout?.stage;
    const outLine =
      stage === "none"
        ? C.rc4Flows.outDouble(dowOf(def.day), recordText)
        : stage === "groups4" || stage === "gsl8"
          ? C.rc4Flows.outGroups(recordText)
          : C.rc4Flows.outSwiss(recordText);
    const dow = dowOf(ahead.sundayDay);
    return (
      <div>
        <h2 className={DECISION_TITLE}>{C.rc4Flows.outTitle(eventNameOf(C, def), dow)}</h2>
        <p className="mt-2 text-[15px] leading-snug text-sub">{outLine}</p>
        <CrestStrip
          save={save}
          refs={seeds}
          label={t?.layout ? (t.layout.stage === "none" ? C.event.formats.lastEight : C.event.formats.sundayField(seeds.length)) : C.event.playoffEight}
        />
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="lg" className="max-sm:w-full" onClick={() => go(null, "watch")}>{C.rc4Flows.watchDay(dow)}</Button>
          <Button variant="ghost" size="lg" className="max-sm:flex-1" onClick={() => go(null, "results")}>{C.rc4Flows.resultsOnly}</Button>
          <Button variant="ghost" size="lg" className="max-sm:flex-1" onClick={() => go(null, "skip")}>{C.rc4Flows.skipIt}</Button>
        </div>
      </div>
    );
  }

  const championship = ahead.kind === "championship";
  const seed = t ? userSeedOf(t) : null;
  const openerId = t ? openingOpponentOf(t.playoffs) : null;
  const openerSeed =
    openerId && t?.playoffs
      ? (t.layout ? advancedSeedsOf(t).map((r) => r.id) : t.playoffs.seeds).indexOf(openerId) + 1
      : null;
  const openerName = openerId ? (t?.teams[openerId]?.name ?? nameOfRef(save, openerId)) : null;
  // rc4 F1 (R363): a layout bracket names the side the user plays Sunday from, not a Swiss.
  const seedText =
    championship && seed !== null
      ? t?.layout && userSundaySideOf(t)
        ? C.rc4Flows.sideLine(seed, userSundaySideOf(t) === "lower" ? C.rc4Flows.lower : C.rc4Flows.upper, recordText)
        : C.sunday.seedLine(seed, recordText)
      : C.sunday.qualifiedLine;

  const effectOf = (c: SundayBriefingChoice): string => {
    const fx = briefingEffectOf(c);
    if (championship) {
      const playoffFx = CAREER_SUNDAY.championshipBriefing[c];
      // rc4 F1 (R364): name only the rounds the day ahead has (London's Sunday has no quarterfinal).
      if (t?.playoffs) {
        const buckets = championshipBucketsAhead(t.playoffs.format, t.playoffs.rounds.length);
        return C.rc4Flows.effect(buckets.map((b) => C.rc4Flows.effectPart(C.rc4Flows.effectBuckets[b], playoffFx[b])));
      }
      return C.sunday.effectChampionship(playoffFx.quarters, playoffFx.semis, playoffFx.other, playoffFx.final);
    }
    if (c === "keep") return C.sunday.effectContinuity(fx.swiss);
    return C.sunday.effectTradeoff(fx.swiss, fx.playoffs);
  };

  return (
    <EventStage
      save={save}
      title={eventNameOf(C, def)}
      stage={championship ? C.event.championshipSunday : null}
      facts={[seedText]}
      vs={C.rc4Flows.single.vs}
      user={{ ref: "user", line: championship && openerId && seed !== null ? `#${seed}` : null }}
      opponent={championship && openerId ? { ref: openerId, name: openerName ?? undefined, line: openerSeed ? `#${openerSeed}` : null } : null}
      field={championship ? [] : lobbyFieldRefs(save, def, eventTeamPreview(save, def).rating.total)}
      fieldLabel={C.sunday.fieldLabel}
      pending={C.rc4Flows.path.notPaired}
    >

      {/* Only a hired coach can give a briefing. */}
      {save.coach ? (
        <div className="mb-5">
          <h2 className="flex items-center gap-2 text-base font-semibold">
            {C.sunday.briefingTitle}
            <Hint label={C.sunday.briefingTitle}>{C.sunday.briefingHint}</Hint>
          </h2>
          <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-3 sm:gap-2" role="radiogroup" aria-label={C.sunday.briefingTitle}>
            {SUNDAY_BRIEFINGS.map((c) => (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={choice === c}
                onClick={() => setChoice(c)}
                className={cx("min-h-14 rounded-xl px-4 py-3 text-left transition-colors", choice === c ? "bg-paper text-paper-ink" : "bg-bg/45 hover:bg-bg/65")}
              >
                <span className="display block text-lg font-bold leading-tight">{championship ? C.sunday.championshipBriefing[c] : C.sunday.briefing[c]}</span>
                <span className="mt-1 block text-sm leading-snug">{effectOf(c)}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="flex items-center gap-3">
        <Button variant="primary" size="lg" className="max-sm:flex-1 sm:min-w-52" onClick={() => go(choice)}>
          {C.rc4Flows.startDay(dowOf(ahead.sundayDay))}
        </Button>
        {/* Only when the button moves the clock (Saturday evening). */}
        {ahead.sundayDay === save.clock.day ? null : <Hint label={C.rc4Flows.startDay(dowOf(ahead.sundayDay))}>{C.sunday.startHint}</Hint>}
      </div>
    </EventStage>
  );
}

/** SUN-03: an event the user is out of — before Sunday (the eliminated Saturday) or once its results are in. */
export function NowFollow({
  save,
  C,
  out,
  follow,
}: {
  save: CareerSave;
  C: CareerCopy;
  /** The eliminated Saturday: Sunday's regional tomorrow, without the user. */
  out: SundayWithoutYou | null;
  /** A followed event whose results are in (HQ offers it for CAREER_SUNDAY.followCardDays). */
  follow: FollowEventState | null;
}) {
  const router = useRouter();
  const followSunday = useCareerStore((s) => s.followSunday);
  const openFollow = useCareerStore((s) => s.openFollow);

  if (out) {
    const watch = () => {
      beginCareerNavigation("/career/follow");
      followSunday("watch");
      router.push("/career/follow");
    };
    return (
      <div>
        <h2 className={DECISION_TITLE}>{C.sunday.withoutYouTitle(eventNameOf(C, out.def))}</h2>
        <CrestStrip save={save} refs={out.qualifiedIds} label={C.sunday.whoQualified} />
        <div className="mt-4"><Button variant="secondary" size="md" className="min-h-11" onClick={watch}>{C.sunday.watch}</Button></div>
      </div>
    );
  }

  if (!follow) return null;
  const champion = follow.champion;
  const championName = champion ? (follow.teams.find((t) => t.id === champion)?.name ?? nameOfRef(save, champion)) : "";
  const open = () => {
    beginCareerNavigation("/career/follow");
    openFollow("watch");
    router.push("/career/follow");
  };
  return (
    <div>
      <h2 className={DECISION_TITLE}>{C.sunday.resultsInTitle(eventNameOf(C, follow.def))}</h2>
      {champion ? (
        <p className="mt-4 flex items-center gap-3">
          <TrophyIcon className="size-5 shrink-0 text-amber-300" />
          <span className="text-[15px] text-sub">{C.follow.champion}</span>
          <OrgMark save={save} orgRef={champion} size="sm" className="shrink-0" />
          <span className="display min-w-0 truncate text-lg font-bold text-ink">{championName}</span>
        </p>
      ) : null}
      <div className="mt-4"><Button variant="secondary" size="md" className="min-h-11" onClick={open}>{C.sunday.watch}</Button></div>
    </div>
  );
}
