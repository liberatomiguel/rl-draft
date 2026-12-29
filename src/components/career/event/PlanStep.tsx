"use client";

/**
 * R470 / R472: before a series. Every option is on the table and the club's
 * own plan is already picked, so Play is one tap away and so is a change: a
 * card per option, with what it is worth against what they play (as far as the
 * dossier knows) and how well our three know it. A change stays in this
 * series. The field beside it plays the plan out. Risk and marking come set by
 * the coach, one row each.
 */

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { CAREER_MATCHDAY, FEATURES, MATCH_VIEWER } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { useCareerCopy } from "@/content/careerCopy";
import { coachPlanFor, coachQualityOf, markValue, shownStyle, styleValue } from "@/engine/career/matchday";
import { fitIn, GAME_STYLES, PLAYS } from "@/engine/career/styles";
import type { CareerSave, MatchView, SquadPlayer } from "@/engine/career/types";
import type { KickoffPlan, SeriesPlan, StyleKey, StylePick, TournamentTeam } from "@/engine/types";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import { clubSeriesBriefOf } from "@/store/clubPrepFlow";
import { useSettings, viewerCameraOf } from "@/store/settingsStore";
import { FitMeter, fieldOrderOf } from "@/components/career/plan/planParts";
import { TacticBoard } from "@/components/career/plan/TacticBoard";
import { loadMatchViewer, preloadViewerGame, viewerSupported } from "@/components/match/viewer/viewerApi";
import { useMatchReducedMotion } from "@/components/match/useMatchReducedMotion";
import { ViewerChoice } from "@/components/match/viewer/ViewerControls";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { StarIcon } from "@/components/ui/icons";
import { Panel } from "@/components/ui/Panel";
import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { ClubBrief } from "./ClubBrief";
import { CallRow, EdgeMeter, KICKOFFS, RiskRange } from "./PlanBoard";
import { ScoreBug } from "./ScoreBug";
import { cameraRow, watchRow } from "./SeriesBroadcast";
import { nextViewerScript } from "./viewerPreview";

type Desk = ReturnType<typeof useCareerCopy>["seriesDesk"];
type AxisId = "game" | "plays";

export interface PlanStepProps {
  save: CareerSave;
  D: Desk;
  label: string;
  me: TournamentTeam;
  opp: TournamentTeam;
  bestOf: number;
  oppPlan: SeriesPlan;
  current: SeriesPlan;
  seed: number;
  /** v2.2.16: the career's match view ("highlights": the styles only, the coach sets the rest). */
  view: MatchView;
  simRest: { label: string; run: () => void };
  onPlay: (plan: SeriesPlan) => void;
  onSkip: (plan: SeriesPlan) => void;
}

/** On a phone: the calls, the plan drawn on the field, who is on the other side. */
const PLAN_VIEWS = ["plan", "field", "rival"] as const;

const noSubscribe = () => () => {};

/** The plan Play sends. Highlights: the user's styles, the coach's risk and marking. */
function playedPlan(p: SeriesPlan, coach: SeriesPlan, simple: boolean): SeriesPlan {
  if (!simple) return p;
  return {
    kickoff: coach.kickoff,
    ...(coach.mark !== undefined ? { mark: coach.mark } : {}),
    ...(p.game ? { game: p.game } : {}),
    ...(p.plays ? { plays: p.plays } : {}),
  };
}

/** `plan` with this pick; the club's own style needs no order of its own. */
function withPick(plan: SeriesPlan, own: StylePick, pick: Partial<StylePick>): SeriesPlan {
  const next: SeriesPlan = { ...plan };
  if (pick.game) {
    if (pick.game === own.game) delete next.game;
    else next.game = pick.game;
  }
  if (pick.plays) {
    if (pick.plays === own.plays) delete next.plays;
    else next.plays = pick.plays;
  }
  return next;
}

export function PlanStep({ save, D, label, me, opp, bestOf, oppPlan, current, seed, view, simRest, onPlay, onSkip }: PlanStepProps) {
  const C = useCareerCopy();
  const T = useCopy().TOURNAMENT_UI;
  const V = C.matchView;
  const G = C.gamePlan;
  const P = D.plan;
  const B = D.board;
  const quality = save.coach ? coachQualityOf(save.coach.overall) : null;
  const coach = useMemo(() => coachPlanFor(me, opp, quality, seed, "user"), [me, opp, quality, seed]);
  const [plan, setPlan] = useState<SeriesPlan>(current);
  const part = usePhoneView(PLAN_VIEWS, "plan");
  const simple = view === "highlights";
  const pitchOn = view !== "off";
  const setMatchView = useCareerStore((s) => s.setMatchView);
  const camera = viewerCameraOf(useSettings((s) => s.viewerCamera)) ?? "director";
  const setSetting = useSettings((s) => s.set);
  const reduced = useMatchReducedMotion();
  const supported = useSyncExternalStore(noSubscribe, viewerSupported, () => false);
  const canWatch = FEATURES.matchViewer && FEATURES.matchdayDecisions && supported;

  // The viewer's bundle starts on its way while the plan is read.
  useEffect(() => {
    // v2.3.0: never on a browser that cannot run it (the room falls back to the match center).
    if (pitchOn && viewerSupported()) loadMatchViewer().catch(() => {});
  }, [pitchOn]);
  // rc.6 (the viewer's waits): the first game is simulated while the plan is read, with the plan as it
  // stands; a change starts it again (viewerPreview.ts).
  useEffect(() => {
    if (!pitchOn) return;
    const id = setTimeout(() => {
      const script = nextViewerScript(save, { plan: playedPlan(plan, coach, simple) });
      if (script) preloadViewerGame(script);
    }, MATCH_VIEWER.preloadAfterMs);
    return () => clearTimeout(id);
  }, [pitchOn, save, plan, coach, simple]);

  // rc.3 club era (SPEC-PYRAMID §3.2-§3.5): an official club series brings the dossier and the stakes.
  const brief = useMemo(() => clubSeriesBriefOf(save), [save]);
  const names = useMemo(() => {
    const ids = save.activeEvent?.fieldedIds ?? save.starterIds;
    return fieldOrderOf(ids.map((id) => save.squad.find((p) => p.id === id)).filter((p): p is SquadPlayer => Boolean(p)));
  }, [save]);

  const own = shownStyle(me, {});
  const ours = shownStyle(me, plan);
  // A basic club dossier names their game style and a probable pair of plays: the plan reads both, never the true one.
  const guess = brief && brief.dossier.level === "basic" ? brief.dossier.style : null;
  const real = guess ? undefined : shownStyle(opp, oppPlan);
  const theirs: Record<AxisId, readonly StyleKey[]> = {
    game: guess ? [guess.game] : real ? [real.game] : [],
    plays: guess ? guess.plays : real ? [real.plays] : [],
  };
  /** What a style is worth a game against what they play, in the engine's rating points. */
  const worth = (axis: AxisId, key: StyleKey) => (theirs[axis].length ? theirs[axis].reduce((sum, t) => sum + styleValue(me, opp, key, t), 0) / theirs[axis].length : 0);

  const suggested = shownStyle(me, coach);
  const changed = Boolean(plan.game || plan.plays);

  const playmaker = opp.playmakerIndex;
  const pm = playmaker !== undefined ? opp.playerNames[playmaker] : undefined;
  const callsTitle = save.coach ? V.coachCalls : V.captainCalls;
  const coachMark = (coach.mark !== undefined ? opp.playerNames[coach.mark] : undefined) ?? V.nobody;
  const who = save.coach ? D.coachPick : D.captainPick;
  const finalPlan = playedPlan(plan, coach, simple);

  const axisRow = (axis: AxisId, keys: readonly StyleKey[], key: StyleKey) => {
    const them = theirs[axis];
    return (
      <div key={axis}>
        <div className="mb-2.5 flex flex-wrap max-sm:mb-1 items-baseline justify-between gap-x-4 gap-y-0.5">
          <h3 className="flex items-center gap-2 text-[15px] font-semibold text-ink">
            {G.axes[axis]}
            <Hint label={G.axes[axis]}>
              <span className="grid gap-1.5">
                <span>{G.axisHelp[axis]}</span>
                <span>{P.edgeHelp}</span>
              </span>
            </Hint>
          </h3>
          <p className="text-[13px] text-sub">
            {P.theirs}: <span className="text-[15px] font-semibold text-ink">{them.length === 0 ? P.unknown : them.map((k) => G.styles[k]).join(` ${P.or} `)}</span>
          </p>
        </div>
        <div role="radiogroup" aria-label={G.axes[axis]} className="grid grid-cols-3 gap-2">
          {keys.map((k) => {
            const on = k === key;
            return (
              <button
                key={k}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => (own ? setPlan((p) => withPick(p, own, { [axis]: k } as Partial<StylePick>)) : undefined)}
                className={cx(
                  "flex min-w-0 flex-col gap-2.5 rounded-xl border p-2.5 text-left max-sm:gap-1 max-sm:px-2 max-sm:py-1.5 max-[359px]:!px-1.5 transition-colors sm:px-3.5 sm:py-3",
                  on ? "border-blue-bright bg-picked" : "border-line bg-white/[0.03] hover:border-line-strong hover:bg-white/[0.07]",
                )}
              >
                <span className="flex w-full flex-1 flex-col justify-between gap-1">
                  <span className="display text-sm font-bold leading-[1.1] text-ink [overflow-wrap:anywhere] max-[359px]:text-xs sm:text-xl">{G.styles[k]}</span>
                  {/* Whose pick it is: the club's own plan, the coach's for this opponent. The line is kept on every card, so nothing jumps. */}
                  <span className="flex min-h-4 items-center gap-1.5 text-xs leading-tight text-sub sm:min-h-[1.125rem] sm:text-[13px]">
                    {own?.[axis] === k ? <span className="truncate">{P.own}</span> : null}
                    {suggested?.[axis] === k ? (
                      <span className="flex min-w-0 items-center gap-1 text-amber-300">
                        <StarIcon className="size-3.5 shrink-0" />
                        <span className={own?.[axis] === k ? "sr-only" : "truncate"}>{who}</span>
                      </span>
                    ) : null}
                  </span>
                </span>
                <span className="grid w-full gap-2.5 max-sm:gap-1">
                  {them.length > 0 ? <EdgeMeter value={worth(axis, k)} B={B} centered /> : null}
                  {me.style ? <FitMeter fit={fitIn(me.style, k)} label={G.styles[k]} onPicked={on} className="max-sm:flex max-sm:items-center max-sm:gap-1.5 max-sm:[&>span:first-child>span:first-child]:sr-only max-sm:[&>span:last-child]:!mt-0 max-sm:[&>span:last-child]:!h-1.5 max-sm:[&>span:last-child]:flex-1" /> : null}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const waysOut = (
    <>
      <Button heavy variant="ghost" className="min-w-0 max-sm:flex-1 max-sm:px-1 max-sm:text-[13px]" onClick={() => onSkip(finalPlan)}>{D.skip}</Button>
      <Button heavy variant="ghost" className="min-w-0 max-sm:flex-1 max-sm:px-1 max-sm:text-[13px]" onClick={simRest.run}>{simRest.label}</Button>
    </>
  );

  // R474: how to watch the series, before it starts.
  const watchChoices = canWatch ? (
    <>
      <ViewerChoice row={watchRow(V, view === "off" ? null : view, setMatchView)} />
      {reduced ? null : <ViewerChoice row={cameraRow(V, camera, (c) => setSetting("viewerCamera", c))} />}
    </>
  ) : null;

  // Without a dossier (an open event) there is nobody to read up on.
  const phoneView = part.view === "rival" && !brief ? "plan" : part.view;
  const only = (v: (typeof PLAN_VIEWS)[number]) => (phoneView === v ? undefined : "max-sm:hidden");
  const views = PLAN_VIEWS.filter((v) => (v !== "rival" || brief) && (v !== "field" || (ours && own)));

  return (
    <div className="grid grid-cols-1 gap-2">
      <ScoreBug
        compact
        save={save}
        left={{ id: me.id, name: me.name, note: Math.round(me.rating.total) }}
        right={{ id: opp.id, name: opp.name, note: Math.round(opp.rating.total) }}
      >
        <span className="text-sm font-semibold text-ink sm:text-base">{label}</span>
        <span className="mt-0.5 text-[13px] text-sub sm:text-sm">{T.bestOf(bestOf)}</span>
      </ScoreBug>

      {views.length > 1 ? <PhoneTabs label={D.planTitle} value={phoneView} onChange={part.setView} keepScroll className="!mb-0" items={views.map((v) => ({ value: v, label: D.phoneViews[v] }))} /> : null}

      {/* The rival's view on a phone keeps only the dock of this panel, under the dossier. */}
      <Panel className={cx("p-3 sm:p-5", phoneView === "rival" && "max-sm:contents")} aria-label={D.planTitle}>
        {/* Phone: how to watch it goes with the field. */}
        {watchChoices ? <div className={cx("mb-3 flex flex-col gap-1.5 sm:hidden", only("field"))}>{watchChoices}</div> : null}
        {ours && own ? (
          <div className={cx("grid items-start gap-x-8 gap-y-5 max-sm:gap-y-3 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]", phoneView === "rival" && "max-sm:hidden")}>
            <div className={cx("min-w-0 space-y-5 max-sm:space-y-2.5", only("plan"))}>
              {axisRow("game", GAME_STYLES, ours.game)}
              {axisRow("plays", PLAYS, ours.plays)}
            </div>
            <div className={only("field")}>
              <TacticBoard pick={ours} label={G.board(G.styles[ours.game], G.styles[ours.plays])} names={names} />
              <div className="mt-3 space-y-1 text-[15px] leading-snug text-ink">
                <p>{G.lines[ours.game]}</p>
                <p>{G.lines[ours.plays]}</p>
              </div>
              <div className="min-h-9">
                {changed ? (
                  <button type="button" className="min-h-9 text-sm font-semibold text-ink underline underline-offset-4" onClick={() => setPlan((p) => withPick(p, own, own))}>{P.reset}</button>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}

        <div className={cx("grid gap-x-8 gap-y-5 max-sm:gap-y-2.5", ours && "mt-4 border-t border-line pt-4 max-sm:mt-2.5 max-sm:border-t-0 max-sm:pt-0", "md:grid-cols-2", only("plan"))}>
          {/* First of the row, so it stays put when the calls beside it change with it. */}
          {watchChoices ? <div className={cx("flex flex-wrap content-start gap-x-6 gap-y-3 max-sm:hidden", !simple && "md:col-span-2")}>{watchChoices}</div> : null}
          {simple ? (
            <div className={watchChoices ? undefined : "md:col-span-2"}>
              <h3 className="mb-2 flex items-center gap-2 text-[15px] font-semibold text-ink">{callsTitle}<Hint label={callsTitle}>{save.coach ? V.coachBreaks : V.captainBreaks}</Hint></h3>
              <dl className="flex flex-wrap gap-x-8 gap-y-1.5 text-[15px]">
                <div className="flex gap-2.5"><dt className="text-sub">{D.risk}</dt><dd className="font-semibold text-ink">{D.risks[coach.kickoff]}</dd></div>
                <div className="flex gap-2.5"><dt className="text-sub">{D.shutDown}</dt><dd className="font-semibold text-ink">{coachMark}</dd></div>
              </dl>
            </div>
          ) : (
            <>
              <CallRow
                label={D.risk}
                help={<><span className="block">{B.riskHelp}</span>{pitchOn ? <span className="mt-1.5 block">{V.riskPitch[plan.kickoff]}</span> : null}</>}
                note={`${who}: ${D.risks[coach.kickoff]}`}
                options={KICKOFFS.map((k) => ({ id: k, title: D.risks[k] }))}
                value={plan.kickoff}
                onPick={(kickoff: KickoffPlan) => setPlan((p) => ({ ...p, kickoff }))}
              >
                <RiskRange scale={CAREER_MATCHDAY.kickoffScale[plan.kickoff] ?? 1} active label={B.swing} />
              </CallRow>
              {pm !== undefined && playmaker !== undefined ? (
                <CallRow
                  label={D.shutDown}
                  help={<><span className="block">{D.markNote(pm)}</span>{pitchOn ? <span className="mt-1.5 block">{plan.mark === undefined ? V.freePitch : V.markPitch(pm)}</span> : null}</>}
                  note={`${who}: ${coach.mark === undefined ? D.free : pm}`}
                  options={[{ id: "free", title: D.free }, { id: "mark", title: pm }]}
                  value={plan.mark === undefined ? "free" : "mark"}
                  onPick={(id) =>
                    setPlan((p) => {
                      const next = { ...p };
                      if (id === "mark") next.mark = playmaker;
                      else delete next.mark;
                      return next;
                    })
                  }
                >
                  <EdgeMeter value={plan.mark === undefined ? 0 : markValue(opp) + CAREER_MATCHDAY.markRightCost} B={B} />
                </CallRow>
              ) : null}
            </>
          )}
        </div>

        {/* A phone docks Play alone; the two ways past the match end the plan. */}
        <div className={cx("mt-2 flex gap-2 sm:hidden", only("plan"))}>{waysOut}</div>

        {/* Phone: docked over the bottom bar, so the decision is one thumb away (DESIGN.md "Phone"). */}
        <div className="action-dock mt-4 max-sm:order-1 max-sm:mt-2 flex flex-wrap items-center gap-2">
          <Button heavy variant="primary" size="lg" className="max-sm:w-full" onClick={() => onPlay(finalPlan)}>{D.play}</Button>
          <span className="flex flex-wrap items-center gap-2 max-sm:hidden">{waysOut}</span>
        </div>
      </Panel>

      {brief ? <div className={only("rival")}><ClubBrief brief={brief} C={C} today={real} /></div> : null}
    </div>
  );
}
