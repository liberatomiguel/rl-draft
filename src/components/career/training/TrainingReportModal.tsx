"use client";

/**
 * The results of the newest finished cycle the manager has not seen
 * (`careerTraining.trainingReportOf`; a period on the base is filed quietly).
 * Mounted once in the career shell. Closing stamps `training.reportSeen` in
 * the save, so it survives a reload and never repeats. It waits while a money
 * notice is up.
 */

import { useEffect, useState } from "react";
import { useCareerCopy } from "@/content/careerCopy";
import { useCopy } from "@/content/copy";
import { seasonLabelFor } from "@/engine/career/calendar";
import { cx } from "@/lib/util";
import { moneyNoticeOf } from "@/store/careerFlow";
import { selectActiveSave, useCareerStore } from "@/store/careerStore";
import { coachPlansOf, trainingReportOf } from "@/store/careerTraining";
import { useSettings } from "@/store/settingsStore";
import { buttonClass, Button } from "@/components/ui/Button";
import { AppLink } from "@/components/ui/AppLink";
import { Modal } from "@/components/ui/Modal";
import {
  CycleReportBody,
  ObjectiveIcon,
  planFactsOf,
  reportAvgOf,
} from "@/components/career/training/TrainingPackageParts";

export function TrainingReportModal() {
  const C = useCareerCopy();
  const t = useCopy();
  const save = useCareerStore(selectActiveSave);
  const acknowledge = useCareerStore((s) => s.acknowledgeTrainingReport);
  const continueReport = useCareerStore((s) => s.continueTrainingReport);
  const showReports = useSettings((s) => s.careerTrainingReports);
  const setSettings = useSettings((s) => s.set);
  const [dontShow, setDontShow] = useState(false);
  const report = save ? trainingReportOf(save) : null;
  // Hiding the recap must have the same lifecycle as its Continue button.
  useEffect(() => {
    if (!showReports && report) continueReport();
  }, [showReports, report, continueReport]);
  if (!showReports || !save || !report || moneyNoticeOf(save)) return null;
  const remember = () => { if (dontShow) setSettings("careerTrainingReports", false); setDontShow(false); };
  const dismiss = () => { remember(); acknowledge(); };
  const Y = C.training.cycle;
  const R = Y.report;
  const objective = report.package?.objective ?? null;
  const avg = reportAvgOf(report);
  const [won, lost] = Object.values(report.scrims as Record<string, [number, number]>).reduce(([w, l], [a, b]) => [w + a, l + b], [0, 0]);
  const chem = report.chemEnd - report.chemStart;
  // The plan it ran, then what the scrims and the chemistry came to.
  const facts = [
    ...(report.package ? planFactsOf(report.package, C).slice(0, 2) : []),
    ...(won + lost > 0 ? [{ label: Y.scrims, value: Y.record(won, lost) }] : []),
    { label: Y.chemistry, value: `${report.chemEnd}% (${chem < 0 ? "−" : "+"}${Math.abs(chem)})` },
  ];
  const canRepeat = save.phase === "running" && report.package !== null;
  const coachRuns = coachPlansOf(save) && Boolean(save.training?.plan?.package) && save.coach;
  return (
    <Modal
      open
      wide
      title={R.title(report.periodIndex + 1, seasonLabelFor(report.seasonIndex))}
      onClose={dismiss}
      actions={
        <>
          <AppLink href="/career/training?edit=1" className={cx(buttonClass("secondary", "md"), "min-h-11")} onClick={dismiss}>
            {R.planNext}
          </AppLink>
          <Button variant="primary" size="md" className="min-h-11" disabled={!canRepeat} onClick={() => { remember(); continueReport(); }}>{R.close}</Button>
        </>
      }
    >
      <div className="space-y-6 pr-1.5">
        <div className="rounded-xl bg-club p-4 text-club-ink sm:p-5">
          <div className="flex items-start justify-between gap-4">
            <p className="display flex min-w-0 items-center gap-3 text-2xl font-bold uppercase leading-none sm:text-3xl">
              <ObjectiveIcon objective={objective} className="size-7 shrink-0" />
              <span className="truncate">{objective ? Y.objectives[objective] : Y.by.base}</span>
            </p>
            <div className="shrink-0 text-right">
              <p className="display text-4xl font-bold leading-none tabular-nums">{avg < 0 ? "−" : "+"}{Math.abs(avg).toFixed(2)}</p>
              <p className="mt-1.5 text-[13px]">{R.avg}</p>
            </div>
          </div>
          <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-[13px] opacity-75">{f.label}</dt>
                <dd className="mt-0.5 text-[15px] font-semibold tabular-nums">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <CycleReportBody summary={report} C={C} statLabels={t.STAT_LABELS} />
        {coachRuns && save.coach ? <p className="text-sm text-sub">{R.coachNext(save.coach.name)}</p> : null}
        <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm text-sub">
          <input type="checkbox" checked={dontShow} onChange={(e) => setDontShow(e.target.checked)} className="size-4 accent-orange" />
          {R.dontShowAgain}
        </label>
      </div>
    </Modal>
  );
}
