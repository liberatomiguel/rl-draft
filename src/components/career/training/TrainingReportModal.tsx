"use client";

/**
 * The results of the newest finished four weeks the manager has not seen
 * (`careerTraining.trainingReportOf`; a period on the base is filed quietly).
 * Mounted once in the career shell. Closing stamps `training.reportSeen` in
 * the save, so it survives a reload and never repeats. It waits while a money
 * notice is up. On a phone it never opens by itself: HQ has a row for it
 * (`TrainingReportRow`) until it is read or the next one comes, and the clock does not wait.
 */

import { useEffect, useState } from "react";
import { useCareerCopy } from "@/content/careerCopy";
import { useCopy } from "@/content/copy";
import { seasonLabelFor } from "@/engine/career/calendar";
import { usePhone } from "@/lib/usePhone";
import { cx } from "@/lib/util";
import { moneyNoticeOf } from "@/store/careerFlow";
import { selectActiveSave, useCareerStore } from "@/store/careerStore";
import { trainingReportOf } from "@/store/careerTraining";
import { useSettings } from "@/store/settingsStore";
import { buttonClass, Button } from "@/components/ui/Button";
import { AppLink } from "@/components/ui/AppLink";
import { Modal } from "@/components/ui/Modal";
import { ChevronRightIcon } from "@/components/ui/icons";
import { FitMeter } from "@/components/career/plan/planParts";
import { CycleReportBody, reportAvgOf } from "@/components/career/training/TrainingPackageParts";

/** The pop-up of a wider screen. */
export function TrainingReportModal() {
  return usePhone() ? null : <TrainingReport />;
}

/** HQ on a phone: the newest report in one line; a tap opens it. */
export function TrainingReportRow() {
  const C = useCareerCopy();
  const save = useCareerStore(selectActiveSave);
  const phone = usePhone();
  const showReports = useSettings((s) => s.careerTrainingReports);
  const [open, setOpen] = useState(false);
  const report = save && phone ? trainingReportOf(save) : null;
  if (!report) return null;
  if (!showReports || open) return <TrainingReport />;
  const avg = reportAvgOf(report);
  return (
    <button type="button" onClick={() => setOpen(true)} className="panel row-link w-full !px-4 !py-2.5 sm:hidden">
      <span className="min-w-0 flex-1 truncate text-[15px] text-ink">{C.training.cycle.report.short}</span>
      <span className={cx("display text-lg font-bold leading-none tabular-nums", avg < 0 ? "text-bad" : "text-good")}>{avg < 0 ? "−" : "+"}{Math.abs(avg).toFixed(2)}</span>
      <ChevronRightIcon className="row-chevron size-4" />
    </button>
  );
}

function TrainingReport() {
  const C = useCareerCopy();
  const t = useCopy();
  const save = useCareerStore(selectActiveSave);
  const acknowledge = useCareerStore((s) => s.acknowledgeTrainingReport);
  const showReports = useSettings((s) => s.careerTrainingReports);
  const setSettings = useSettings((s) => s.set);
  const [dontShow, setDontShow] = useState(false);
  const report = save ? trainingReportOf(save) : null;
  // Hiding the recap must have the same lifecycle as its Continue button.
  useEffect(() => {
    if (!showReports && report) acknowledge();
  }, [showReports, report, acknowledge]);
  if (!showReports || !save || !report || moneyNoticeOf(save)) return null;
  const remember = () => { if (dontShow) setSettings("careerTrainingReports", false); setDontShow(false); };
  const dismiss = () => { remember(); acknowledge(); };
  const Y = C.training.cycle;
  const R = Y.report;
  const avg = reportAvgOf(report);
  const [won, lost] = Object.values(report.scrims as Record<string, [number, number]>).reduce(([w, l], [a, b]) => [w + a, l + b], [0, 0]);
  const chem = report.chemEnd - report.chemStart;
  const facts = [
    ...(won + lost > 0 ? [{ label: Y.scrims, value: Y.record(won, lost) }] : []),
    { label: Y.chemistry, value: `${report.chemEnd}% (${chem < 0 ? "−" : "+"}${Math.abs(chem)})` },
  ];
  const { fitStart, fitEnd } = report;
  return (
    <Modal
      open
      wide
      title={R.title(report.periodIndex + 1, seasonLabelFor(report.seasonIndex))}
      onClose={dismiss}
      actions={
        <>
          <AppLink href="/career/training" className={cx(buttonClass("secondary", "md"), "min-h-11")} onClick={dismiss}>
            {R.planNext}
          </AppLink>
          <Button variant="primary" size="md" className="min-h-11" onClick={dismiss}>{R.close}</Button>
        </>
      }
    >
      <div className="space-y-6 pr-1.5">
        <div className="flex flex-wrap items-center gap-x-10 gap-y-4 rounded-xl bg-club p-4 text-club-ink sm:p-5">
          <div>
            <p className="display text-4xl font-bold leading-none tabular-nums sm:text-5xl">{avg < 0 ? "−" : "+"}{Math.abs(avg).toFixed(2)}</p>
            <p className="mt-1.5 text-[13px]">{R.avg}</p>
          </div>
          <dl className="flex flex-wrap gap-x-8 gap-y-3">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-[13px] opacity-75">{f.label}</dt>
                <dd className="mt-0.5 text-[15px] font-semibold tabular-nums">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        {fitStart && fitEnd ? (
          <section>
            <h3 className="card-title mb-3">{R.plan}</h3>
            <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {(["game", "plays"] as const).map((axis) => (
                <div key={axis}>
                  <p className="mb-1.5 text-[15px] font-semibold text-ink">{C.gamePlan.axes[axis]}</p>
                  <FitMeter fit={fitEnd[axis]} was={fitStart[axis]} label={C.gamePlan.axes[axis]} />
                </div>
              ))}
            </div>
          </section>
        ) : null}
        <section>
          <h3 className="card-title mb-3">{R.players}</h3>
          <CycleReportBody summary={report} C={C} statLabels={t.STAT_LABELS} />
        </section>
        <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm text-sub">
          <input type="checkbox" checked={dontShow} onChange={(e) => setDontShow(e.target.checked)} className="size-4 accent-orange" />
          {R.dontShowAgain}
        </label>
      </div>
    </Modal>
  );
}
