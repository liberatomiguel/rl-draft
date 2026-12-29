"use client";

/**
 * Board: how much the board trusts the manager, and what it wants this season.
 * A decision it waits on (the mandate to read, the plan to choose) takes the
 * page; otherwise confidence leads, then the season's goals beside what moved
 * it, what needs fixing and the manager's own terms.
 */

import { CAREER_BOARD } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { orgIssuesOf } from "@/engine/career/mandate";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { mandateOf, pendingMandateOf, pendingPackageOf } from "@/store/boardFlow";
import { useMounted } from "@/store/useMounted";
import { CareerPageTitle } from "@/components/career/CareerPageTitle";
import { useCareerSave } from "@/components/career/careerUi";
import { useOrgCareerCopy } from "@/components/career/orgCopy";
import { BoardHead } from "@/components/ui/BoardHead";
import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { BoardMandateInline, BoardPackageChoice, BoardSeasonPanel, boardObjectiveProgressOf } from "./BoardParts";
import { BoardUpgradePanel, ManagerPanel } from "./BoardSide";
import { ConfidenceField, ConfidenceLog } from "./Confidence";
import { MandateIssues } from "./MandateParts";
import { SeasonGoals, UltimatumBoard } from "./SeasonGoals";

/** The screen's views on a phone: the goals under the confidence, then what else there is to know. */
const VIEWS = ["goals", "side"] as const;
const PAGE = "mx-auto max-w-6xl max-sm:grid max-sm:grid-cols-[minmax(0,1fr)] max-sm:gap-3 px-3 py-3 sm:space-y-4 sm:px-4 sm:py-6";

export function BoardScreen() {
  const mounted = useMounted();
  const save = useCareerSave();
  const C = useOrgCareerCopy(save);
  const phone = usePhoneView(VIEWS);
  if (!mounted || !save) {
    return (
      <div className={PAGE} aria-busy>
        <div className="h-9 w-56 animate-pulse rounded-lg bg-white/5" />
        <div className="h-56 animate-pulse rounded-2xl bg-white/5" />
        <div className="grid gap-4 lg:grid-cols-5">
          <div className="h-96 animate-pulse rounded-xl bg-white/5 lg:col-span-3" />
          <div className="h-96 animate-pulse rounded-xl bg-white/5 lg:col-span-2" />
        </div>
      </div>
    );
  }
  const board = save.board;
  const mandatePending = Boolean(pendingMandateOf(save));
  const pending = mandatePending || Boolean(pendingPackageOf(save));
  const issues = mandateOf(save) && board?.dismissedSeason !== save.clock.seasonIndex ? orgIssuesOf(save) : [];
  // At the review the verdict states the goals and their results: the rows would repeat them.
  const verdict =
    save.phase === "seasonReview" &&
    board?.season?.met !== null &&
    board?.season?.met !== undefined &&
    board.dismissedSeason !== save.clock.seasonIndex &&
    !(save.manager?.offers?.length) &&
    !save.manager?.accepted;

  const fixing = issues.length ? (
    <section className="panel min-w-0 p-4 sm:p-5">
      <BoardHead title={C.board.mandate.issuesNow} />
      <MandateIssues issues={issues} C={C} />
    </section>
  ) : null;
  const side = board ? (
    <>
      <ConfidenceLog save={save} board={board} C={C} />
      <ManagerPanel save={save} C={C} />
    </>
  ) : null;

  return (
    <div className={PAGE}>
      <CareerPageTitle />
      {!board ? null : pending ? (
        <section className="panel p-4 sm:p-6">{mandatePending ? <BoardMandateInline save={save} C={C} /> : <BoardPackageChoice save={save} C={C} />}</section>
      ) : (
        <>
          <PhoneTabs
        className="!-mb-1.5"
            label={C.nav.board}
            value={phone.view}
            onChange={phone.setView}
            items={[{ value: "goals", label: C.board.views.goals }, { value: "side", label: C.board.views.side, count: issues.length }]}
          />
          <div className={phone.only("goals")}><ConfidenceField save={save} board={board} C={C} /></div>
        </>
      )}
      {!board ? null : pending ? (
        <div className="grid items-start gap-4 lg:grid-cols-2">{fixing}<BoardUpgradePanel save={save} C={C} />{side}</div>
      ) : (
        <div className="grid items-start gap-3 sm:gap-4 lg:grid-cols-5">
          <div className={cx("grid min-w-0 gap-3 sm:gap-4 lg:col-span-3", phone.only("goals"))}>
            <UltimatumBoard save={save} C={C} />
            <BoardSeasonPanel save={save} C={C} here />
            {verdict ? null : <SeasonGoals save={save} C={C} />}
          </div>
          <div className="grid min-w-0 gap-3 max-sm:contents sm:gap-4 lg:col-span-2">
            <div className={cx("contents", phone.only("side"))}>{fixing}</div>
            <div className={cx("contents", phone.only("goals"))}><BoardUpgradePanel save={save} C={C} /></div>
            <div className={cx("contents", phone.only("side"))}>{side}</div>
          </div>
        </div>
      )}
    </div>
  );
}

export function confidenceTone(c: number): string {
  const L = CAREER_BOARD.confidence;
  return c >= L.warn ? "text-ink" : c >= L.ultimatum ? "text-orange-bright" : "text-bad";
}

/** What the HQ says about the board in one line: the plan to choose, an ultimatum, the objective's progress. */
export function boardGlanceNoteOf(save: CareerSave, C: CareerCopy): { text: string; tone: "sub" | "warn" | "good" | "bad" } {
  const G = C.board.glance;
  if (pendingMandateOf(save)) return { text: G.pendingMandate, tone: "warn" };
  if (pendingPackageOf(save)) return { text: G.pending, tone: "warn" };
  const u = save.board?.ultimatum;
  if (u && u.issuedSeason === save.clock.seasonIndex && u.status === "open") return { text: G.ultimatum, tone: "warn" };
  const p = boardObjectiveProgressOf(save);
  if (!p) return { text: C.board.band(Math.round(save.board?.confidence ?? 0)), tone: "sub" };
  if (p.met === true) return { text: G.met, tone: "good" };
  if (p.met === false) return { text: G.missed, tone: "bad" };
  return { text: G.progress(p.done, p.target), tone: p.out ? "bad" : "sub" };
}

/**
 * HQ's board block (desktop, under the season goal): confidence as a figure
 * with its state and a small meter, the objective's line, opening the Board
 * page.
 */
export function BoardLink({ save, C }: { save: CareerSave; C: CareerCopy }) {
  if (!save.board) return null;
  const c = Math.round(save.board.confidence);
  const L = CAREER_BOARD.confidence;
  const note = boardGlanceNoteOf(save, C);
  return (
    <div className="mt-4 sm:mt-5">
      <div className="flex items-baseline justify-between gap-3">
        <span className="kicker">{save.board.kind === "owners" ? C.board.ownersConfidence : C.board.confidence}</span>
        <span className={cx("text-sm font-semibold", confidenceTone(c))}>{C.board.band(c)}</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden>
        <span className={cx("block h-full rounded-full", c >= L.warn ? "bg-ink" : c >= L.ultimatum ? "bg-orange-bright" : "bg-bad")} style={{ width: `${Math.max(0, Math.min(100, c))}%` }} />
      </div>
      {note.tone === "warn" || note.tone === "bad" ? <p className={cx("mt-2 text-sm", note.tone === "warn" ? "text-orange-bright" : "text-bad")}>{note.text}</p> : null}
    </div>
  );
}
