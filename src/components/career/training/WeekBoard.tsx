"use client";

/**
 * R471 / R472: the training, the lead of its screen. First the one choice that
 * lasts, what the training is for, each with what a week of it gives: from
 * there on every week is planned inside it (the coach, or the staff on Easy)
 * or repeats, and nothing here asks for a visit a week. Under it the running
 * week: five days, one session each; a tap opens what a day can go to. Then
 * what the week gives, its load and the scrims' level. Changing any of those
 * makes the week the manager's own; picking a focus hands it back.
 */

import { useMemo, useState } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import { sessionsFor, TRAINING_FOCUSES } from "@/engine/career/trainingWeek";
import { SCRIM_LEVELS, WORKLOADS } from "@/engine/career/training";
import type { CareerSave, ScrimLevel, TrainingAim, TrainingPackage, TrainingSession, TrainingWorkload } from "@/engine/career/types";
import type { StylePick } from "@/engine/types";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import { clubPrepOn } from "@/store/clubPrepFlow";
import { focusPackageOf, weekOutlookOf, weeksToLevel, type TrainingDayView, type TrainingWeekView, type WeekOutlook } from "@/store/careerTraining";
import { FitMeter } from "@/components/career/plan/planParts";
import { SESSION_TONE, SessionIcon, sessionLine, sessionSubject } from "@/components/career/training/sessionUi";
import { AppLink } from "@/components/ui/AppLink";
import { Hint } from "@/components/ui/Hint";
import { CheckIcon, ChevronRightIcon } from "@/components/ui/icons";

/** One day of the week: its session, and where the week is. */
function DayTile({ day, plan, level, open, disabled, onOpen, C }: { day: TrainingDayView; plan: StylePick; /** The scrims' level, named. */ level: string | null; open: boolean; disabled: boolean; onOpen: () => void; C: CareerCopy }) {
  const W = C.training.week;
  const session = day.session;
  const subject = session === "scrim" ? level : session ? sessionSubject(C, session, plan) : null;
  const gone = day.ran || day.when === "past";
  return (
    <button
      type="button"
      aria-expanded={open}
      disabled={disabled}
      onClick={onOpen}
      className={cx(
        "flex min-w-0 flex-col items-center rounded-xl border px-0.5 py-2 text-center transition-colors sm:items-start sm:p-3.5 sm:text-left",
        open ? "border-blue-bright bg-picked" : day.when === "today" ? "border-line-strong bg-white/[0.08]" : "border-line bg-white/[0.03]",
        !open && "enabled:hover:border-line-strong enabled:hover:bg-white/[0.08]",
      )}
    >
      <span className="flex shrink-0 items-center justify-between gap-1 text-[13px] sm:w-full sm:gap-2">
        <span className={cx("font-semibold", day.when === "today" ? "text-ink" : "text-sub")}>
          {C.dates.weekdays[day.dow - 1]}
        </span>
        <span className="flex items-center gap-1.5 text-sub">
          {day.when === "today" ? <span className="max-sm:hidden">{W.today}</span> : null}
          {day.ran ? <CheckIcon className="size-3.5 text-good" /> : null}
        </span>
      </span>
      <span aria-hidden className={cx("mt-1.5 flex size-10 shrink-0 items-center justify-center rounded-lg sm:mt-3 sm:size-12", session ? SESSION_TONE[session].solid : "bg-white/10 text-ink", gone && !open && "opacity-50")}>
        {session ? <SessionIcon session={session} className="size-5 sm:size-6" /> : <SessionIcon session="scrim" className="size-5 sm:size-6" />}
      </span>
      <span className="mt-1.5 w-full min-w-0 flex-1 sm:mt-3">
        <span className="block text-[15px] font-semibold leading-tight text-ink max-sm:text-[11px]">{session ? W.sessions[session] : W.match}</span>
        <span className="mt-0.5 block truncate text-[13px] leading-snug text-sub max-sm:hidden sm:min-h-[1.15rem]">{subject}</span>
      </span>
    </button>
  );
}

/** A short row of options (the load, the scrims' level), each with the colour of what it asks. */
function Scale<T extends string>({ label, options, value, onPick, titleOf, toneOf, disabled }: { label: string; options: readonly T[]; value: T; onPick: (v: T) => void; titleOf: (v: T) => string; toneOf: (v: T) => string; disabled: boolean }) {
  return (
    <div className="max-sm:flex max-sm:items-center max-sm:gap-2">
      <h3 className="mb-2 max-sm:mb-0 max-sm:w-[5.25rem] max-sm:shrink-0">
        <span className="kicker max-sm:hidden">{label}</span>
        <span className="block text-[13px] leading-tight text-sub sm:hidden">{label}</span>
      </h3>
      <div role="radiogroup" aria-label={label} className="grid grid-cols-3 gap-1.5 max-sm:flex-1 max-sm:gap-1">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={o === value}
            disabled={disabled}
            onClick={() => (o === value ? undefined : onPick(o))}
            className={cx(
              "flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-lg border px-1.5 text-sm max-sm:gap-1.5 font-semibold leading-tight transition-colors",
              o === value ? "border-blue-bright bg-picked text-ink" : "border-line bg-white/[0.03] text-sub enabled:hover:border-line-strong enabled:hover:text-ink",
            )}
          >
            <span aria-hidden className={cx("size-2 shrink-0 rounded-full", toneOf(o))} />
            {titleOf(o)}
          </button>
        ))}
      </div>
    </div>
  );
}

const LOAD_TONE: Record<TrainingWorkload, string> = { light: "bg-good", normal: "bg-blue-bright", heavy: "bg-orange" };
/** A focus, or the manager's own week. */
type FocusCard = TrainingAim | "own";
const FOCUS_WEEKS = 4;
const givesOf = (o: WeekOutlook) => ({ ovr: o.growth, plan: ((o.after.game - o.fit.game + o.after.plays - o.fit.plays) / 2) * 100 });

const signed = (n: number, digits: number) => {
  const v = n.toFixed(digits);
  return Number(v) === 0 ? (0).toFixed(digits) : n > 0 ? `+${v}` : v.replace("-", "\u2212");
};
const SCRIM_TONE: Record<ScrimLevel, string> = { easy: "bg-good", even: "bg-blue-bright", hard: "bg-orange" };

export function WeekBoard({ save, week, plan, C }: { save: CareerSave; week: TrainingWeekView; plan: StylePick; C: CareerCopy }) {
  const setTrainingPackage = useCareerStore((s) => s.setTrainingPackage);
  const setFocus = useCareerStore((s) => s.setTrainingFocus);
  const [openDay, setOpenDay] = useState<number | null>(null);
  const W = C.training.week;
  const Y = C.training.cycle;
  const G = C.gamePlan;
  const running = save.phase === "running";
  const pkg = week.package;
  const sessions = pkg.week ?? [];
  const outlook = useMemo(() => (running ? weekOutlookOf(save, pkg) : null), [running, save, pkg]);
  const options = sessionsFor(clubPrepOn(save));
  const open = openDay !== null ? (week.days.find((d) => d.dow === openDay) ?? null) : null;

  const apply = (change: Partial<TrainingPackage>) => setTrainingPackage({ ...pkg, ...change });
  const setDay = (dow: number, session: TrainingSession) => {
    if (sessions[dow - 1] === session) return;
    apply({ week: sessions.map((s, i) => (i === dow - 1 ? session : s)) });
  };
  // What four weeks of each focus give, and of the manager's own when that is what runs: a single week is too little to tell them apart.
  const gives = useMemo(() => {
    if (!running) return null;
    return Object.fromEntries(TRAINING_FOCUSES.map((f) => [f, givesOf(weekOutlookOf(save, focusPackageOf(save, f), FOCUS_WEEKS))])) as Record<TrainingAim, { ovr: number; plan: number }>;
  }, [running, save]);
  const ownGives = useMemo(() => (running && week.focus === null ? givesOf(weekOutlookOf(save, pkg, FOCUS_WEEKS)) : null), [running, save, pkg, week.focus]);
  const picked: FocusCard = week.focus ?? "own";
  const cards: readonly FocusCard[] = [...TRAINING_FOCUSES, "own"];
  const runs = week.planner === "coach" && save.coach ? W.runs.coach(save.coach.name) : week.planner === "auto" ? W.runs.auto : W.runs.repeat;

  return (
    <section data-tour="training-cycle" className="panel p-4 sm:p-5">
      <div className="card-head flex-wrap gap-y-2 max-sm:!mb-2 max-sm:!border-b-0 max-sm:!pb-0">
        <h2 className="card-title flex items-center gap-2">
          {W.focusTitle}
          <span className="contents sm:hidden">
            <Hint label={W.focusTitle}>
              <span className="grid gap-1.5">
                <span>{runs}</span>
                {TRAINING_FOCUSES.map((f) => <span key={f}><span className="font-semibold">{W.focuses[f]}</span> <span className="text-sub">{W.focusLines[f]}</span></span>)}
              </span>
            </Hint>
          </span>
        </h2>
        {/* Each card gives two figures; a phone says once what they count. */}
        {running ? <p className="text-[13px] text-sub sm:hidden">{W.fourWeeks}</p> : null}
        <p className={cx("text-sm text-sub", running && "max-sm:hidden")}>{running ? runs : W.paused}</p>
      </div>

      <div role="radiogroup" aria-label={W.focusTitle} className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {cards.map((f) => {
          const on = f === picked;
          const g = f === "own" ? ownGives : gives?.[f];
          return (
            <button
              key={f}
              type="button"
              role="radio"
              aria-checked={on}
              disabled={!running}
              onClick={() => (on ? undefined : f === "own" ? setTrainingPackage(pkg) : setFocus(f))}
              className={cx(
                "flex min-w-0 flex-col justify-between gap-3 rounded-xl border p-3 text-left transition-colors max-sm:min-h-16 max-sm:gap-1.5 max-sm:p-2.5 sm:p-3.5",
                on ? "border-blue-bright bg-picked" : "border-line bg-white/[0.03] enabled:hover:border-line-strong enabled:hover:bg-white/[0.07]",
              )}
            >
              <span className="block">
                <span className="display block text-lg font-bold leading-[1.1] text-ink sm:text-xl">{W.focuses[f]}</span>
                <span className={cx("mt-1.5 block text-[13px] leading-snug text-sub", "max-sm:mt-1", f !== "own" && "max-sm:hidden", f === "own" && g && "max-sm:hidden")}>{W.focusLines[f]}</span>
              </span>
              {g ? (
                <span className="flex flex-wrap gap-x-5 gap-y-2.5 max-sm:gap-x-3 max-sm:gap-y-1">
                  <span className="max-sm:flex max-sm:items-baseline max-sm:gap-1">
                    <span className={cx("display block text-xl font-bold leading-none tabular-nums max-sm:text-base max-sm:leading-none", g.ovr >= 0.005 ? "text-good" : "text-ink")}>{signed(g.ovr, 2)}</span>
                    <span className="mt-1 block text-[13px] leading-tight text-sub max-sm:hidden">{W.focusOvr}</span>
                    <span className="text-xs leading-tight text-sub sm:hidden">{C.common.ovr}</span>
                  </span>
                  <span className="max-sm:flex max-sm:items-baseline max-sm:gap-1">
                    <span className={cx("display block text-xl font-bold leading-none tabular-nums max-sm:text-base max-sm:leading-none", g.plan >= 0.05 ? "text-good" : g.plan <= -0.05 ? "text-orange-bright" : "text-ink")}>{signed(g.plan, 1)}%</span>
                    <span className="mt-1 block text-[13px] leading-tight text-sub max-sm:hidden">{W.focusPlan}</span>
                    <span className="text-xs leading-tight text-sub sm:hidden">{W.focusPlanShort}</span>
                  </span>
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      <h3 className="mb-3 mt-5 flex items-center gap-2 border-t border-line pt-5 max-sm:mb-2 max-sm:mt-3 max-sm:pt-3 text-[15px] font-semibold text-ink">
        {W.title}
        <Hint label={W.title}>
          <span className="grid gap-1.5">
            {week.planner === "manager" ? null : <span>{W.planHelp}</span>}
            <span>{W.repeatHelp}</span>
          </span>
        </Hint>
      </h3>
      <div className="grid grid-cols-5 gap-1 sm:gap-2">
        {week.days.map((day) => (
          <DayTile key={day.dow} day={day} plan={plan} level={week.scrims.level ? Y.scrimChoices[week.scrims.level] : null} open={openDay === day.dow} disabled={!running} onOpen={() => setOpenDay((d) => (d === day.dow ? null : day.dow))} C={C} />
        ))}
        {open ? (
          <div className="order-last col-span-5 mt-1 rounded-xl bg-white/[0.04] p-3 sm:mt-0 sm:p-4">
            <h3 className="mb-3 text-[15px] font-semibold text-ink">{W.pickFor(C.dates.weekdaysLong[open.dow - 1])}</h3>
            <div role="radiogroup" aria-label={W.pickFor(C.dates.weekdaysLong[open.dow - 1])} className={cx("grid grid-cols-2 gap-2 sm:grid-cols-3", options.length > 5 ? "lg:grid-cols-6" : "lg:grid-cols-5")}>
              {options.map((s) => {
                const on = sessions[open.dow - 1] === s;
                return (
                  <button
                    key={s}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setDay(open.dow, s)}
                    className={cx("flex min-h-12 min-w-0 items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-colors", on ? "border-blue-bright bg-picked" : "border-line hover:border-line-strong hover:bg-white/[0.06]")}
                  >
                    <span aria-hidden className={cx("flex size-8 shrink-0 items-center justify-center rounded-md", SESSION_TONE[s].solid)}><SessionIcon session={s} className="size-4" /></span>
                    <span className="min-w-0 text-sm font-semibold leading-tight text-ink">{W.sessions[s]}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-sub">
              {sessions[open.dow - 1] ? <span className="text-ink">{sessionLine(C, sessions[open.dow - 1], plan)}</span> : null}
              {open.ran && open.when === "today" ? <span>{W.fromNext}</span> : open.ran || open.when === "past" ? <span>{W.fromNextPast}</span> : null}
            </p>
          </div>
        ) : null}
      </div>

      <div className="mt-5 grid gap-x-10 gap-y-5 border-t border-line pt-5 max-sm:mt-3 max-sm:gap-y-3 max-sm:pt-3 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <h3 className="mb-3 text-[15px] font-semibold text-ink max-sm:hidden">{W.gives}</h3>
          {/* A phone: what the week gives in one line. How well the plan is known is on the squad's plan, where it is set. */}
          <p className="flex items-center justify-between gap-3 text-[13px] text-sub sm:hidden">
            <span className="flex items-baseline gap-1.5">
              <span className="display text-xl font-bold leading-none tabular-nums text-good">+{(outlook?.growth ?? 0).toFixed(2)}</span>
              {W.growthWeek}
            </span>
            <span className="flex items-center gap-1.5">
              {W.wear}
              <span className={cx("font-semibold", week.wear === "high" || outlook?.wear === "high" ? "text-orange-bright" : "text-ink")}>{W.wearBands[outlook?.wear ?? week.wear]}</span>
              <Hint label={W.wear}>{W.wearHelp}</Hint>
            </span>
          </p>
          <div className="hidden gap-x-8 gap-y-4 sm:grid sm:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)]">
            <div className="pr-2">
              <div>
                <p className="display text-4xl font-bold leading-none tabular-nums text-good">+{(outlook?.growth ?? 0).toFixed(2)}</p>
                <p className="mt-1.5 text-[13px] text-sub">{W.growth}</p>
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-[13px] text-sub">
                {W.wear}
                <span className={cx("font-semibold", week.wear === "high" || outlook?.wear === "high" ? "text-orange-bright" : "text-ink")}>{W.wearBands[outlook?.wear ?? week.wear]}</span>
                <Hint label={W.wear}>{W.wearHelp}</Hint>
              </p>
            </div>
            {(["game", "plays"] as const).map((axis) => {
              const fit = outlook?.fit[axis] ?? week.fit[axis];
              const after = outlook?.after[axis] ?? fit;
              const pace = weeksToLevel(fit, after);
              return (
                <div key={axis} className="min-w-0">
                  <p className="kicker">{G.axes[axis]}</p>
                  <p className="display mb-2 mt-1 truncate text-lg font-bold leading-tight text-ink">{G.styles[plan[axis]]}</p>
                  <FitMeter fit={fit} after={after} label={G.styles[plan[axis]]} />
                  <p className="mt-1.5 min-h-[1.15rem] text-[13px] leading-snug text-sub">
                    {pace ? G.paceTo(G.levels[pace.level], pace.weeks) : after < fit - 0.01 ? <span className="text-orange-bright">{G.paceDown}</span> : null}
                  </p>
                </div>
              );
            })}
          </div>
          <AppLink href="/career/squad?part=plan" className="mt-1 inline-flex min-h-9 items-center gap-1 text-sm font-semibold text-sub transition-colors hover:text-ink max-sm:hidden">
            {W.setPlan}
            <ChevronRightIcon className="size-4" />
          </AppLink>
        </div>

        <div className="min-w-0 space-y-4 max-sm:space-y-1.5">
          <Scale label={C.training.week.load} options={WORKLOADS} value={pkg.workload} onPick={(workload) => apply({ workload })} titleOf={(v) => Y.intensities[v]} toneOf={(v) => LOAD_TONE[v]} disabled={!running} />
          {week.scrims.level ? (
            <Scale label={W.scrimLevel} options={SCRIM_LEVELS} value={week.scrims.level} onPick={(scrimLevel) => apply({ scrimLevel })} titleOf={(v) => Y.scrimChoices[v]} toneOf={(v) => SCRIM_TONE[v]} disabled={!running} />
          ) : null}
        </div>
      </div>
    </section>
  );
}
