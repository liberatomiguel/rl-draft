"use client";

// The board’s objectives and the relationship with the club’s owners.

import { useState } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import { useOrgCareerCopy } from "@/components/career/orgCopy";
import { briefLinesOf } from "./briefLines";
import { CAREER_BOARD } from "@/config/balance";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { seasonLabelFor, useCareerSave } from "@/components/career/careerUi";
import { UserOrgMark } from "@/components/career/OrgMark";
import { AppLink } from "@/components/ui/AppLink";
import { SectionTitle } from "@/components/ui/Panel";
import { useMounted } from "@/store/useMounted";
import { mandateOf, pendingMandateOf, pendingPackageOf } from "@/store/boardFlow";
import { orgIssuesOf } from "@/engine/career/mandate";
import { MandateGoals, MandateIssues } from "./MandateParts";
import {
  AlsoAsked,
  BoardMandateInline,
  BoardPackageChoice,
  BoardSeasonPanel,
  BoardTerms,
  BoardUpgradePanel,
  boardObjectiveProgressOf,
  BudgetStrip,
  ConfidencePanel,
  ManagerPanel,
  ObjectiveBoard,
  StandingTrack,
  UltimatumBoard,
} from "./BoardParts";

/** The board's last word: the brief it set the season on, as its own board (rc9 ORG-UI #277). */
function LastWord({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const lines = briefLinesOf(C, save.board?.season?.brief, save.identity.orgName);
  if (!lines) return null;
  return (
    <section className="panel p-3 sm:p-5">
      <h3 className="card-title">{C.board.brief.heading}</h3>
      <p className="mt-1.5 max-w-2xl text-sm leading-snug text-ink sm:mt-2 sm:text-[15px]">{lines.reason}</p>
      {lines.facts.length ? <p className="mt-1 text-xs text-sub sm:mt-1.5 sm:text-sm">{lines.facts.join(" ")}</p> : null}
    </section>
  );
}

export function BoardScreen() {
  const mounted = useMounted();
  const save = useCareerSave();
  // rc9 ORG-UI (#277): an established org reads its own words (the board's upgrade names catalogue items).
  const C = useOrgCareerCopy(save);
  const [mobileTab, setMobileTab] = useState<"mandate" | "standing" | "terms">("mandate");
  if (!mounted || !save) return <div className="mx-auto h-56 max-w-6xl animate-pulse px-3 py-5" aria-busy />;
  const board = save.board;
  const own = board?.kind === "owners";
  const pending = Boolean(pendingPackageOf(save));
  const mandatePending = Boolean(pendingMandateOf(save));
  const mandate = mandateOf(save);
  const tier = board && board.stature !== "owners" ? C.board.stature[board.stature] : null;
  const verdictOnly =
    save.phase === "seasonReview" &&
    board?.season?.met !== null &&
    board?.season?.met !== undefined &&
    board.dismissedSeason !== save.clock.seasonIndex &&
    !(save.manager?.offers?.length) &&
    !save.manager?.accepted;

  const decision = mandatePending ? (
    <div className="panel-strong p-4 sm:p-6">
      <BoardMandateInline save={save} C={C} />
    </div>
  ) : pending ? (
    <div className="panel-strong p-4 sm:p-6">
      <BoardPackageChoice save={save} C={C} />
    </div>
  ) : null;

  return (
    <div className="mx-auto max-w-6xl space-y-3.5 px-3 py-3 sm:space-y-4 sm:px-4 sm:py-5">
      {/* rc9 ORG-UI (#277): no kicker under the title (it restated "Board"). */}
      <SectionTitle
        title={own ? C.board.ownersTitle : C.board.title}
        className="rise-in"
        right={
          <div className="flex items-center gap-3 max-sm:hidden">
            <UserOrgMark identity={save.identity} seasonIndex={save.clock.seasonIndex} size="md" />
            <div className="min-w-0 leading-tight">
              <p className="truncate text-sm font-semibold leading-tight text-ink">{save.identity.orgName}</p>
              <p className="mt-1 text-xs text-sub">{[tier, seasonLabelFor(save.clock.seasonIndex)].filter(Boolean).join(" · ")}</p>
            </div>
          </div>
        }
      />

      {!board ? <p className="text-sm text-sub">{C.board.logEmpty}</p> : null}

      {/* A decision the board waits on (the mandate to read, the plan to choose) is the page's object. */}
      {board && decision ? decision : null}

      {/*
        rc9 ORG-UI (#277), Miguel: the board in the order the job is read: how much the board
        trusts you (confidence and why it moved), how the mandate is going, then the board's
        last word. At the season review the verdict is that last word and leads instead.
      */}
      {board ? (
        <>
          {/* Mobile: Confidence hero pinned at top (previously buried at position #9 at the bottom) + 3-tab switcher */}
          {(() => {
            const c = Math.round(board.confidence);
            const L = CAREER_BOARD.confidence;
            return (
              <div className="space-y-2.5 sm:hidden">
                <section className="panel-strong p-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="kicker">{own ? C.board.ownersConfidence : C.board.confidence}</span>
                    <span className={cx("display text-xs font-bold uppercase", confidenceTone(c))}>{C.board.band(c)}</span>
                  </div>
                  <div className="mt-1.5 flex items-baseline gap-2">
                    <span className="display text-2xl font-bold leading-none tabular-nums text-ink">{c}</span>
                    <span className="text-xs text-faint">{C.board.outOf}</span>
                    <span className="ml-auto truncate text-xs text-sub">{[tier, seasonLabelFor(save.clock.seasonIndex)].filter(Boolean).join(" · ")}</span>
                  </div>
                  <div className="relative mt-2.5 h-1.5 rounded-sm bg-white/10" aria-hidden>
                    <span className={cx("block h-1.5 rounded-sm", c >= L.warn ? "bg-ink" : c >= L.ultimatum ? "bg-orange-bright" : "bg-bad")} style={{ width: `${Math.max(0, Math.min(100, c))}%` }} />
                    <span className="absolute -top-0.5 h-2.5 w-px bg-orange-bright" style={{ left: `${L.warn}%` }} />
                    <span className="absolute -top-0.5 h-2.5 w-px bg-bad" style={{ left: `${L.ultimatum}%` }} />
                  </div>
                </section>
                <div role="tablist" aria-label={own ? C.board.ownersTitle : C.board.title} className="mobile-tabs-scroll flex border-b border-line">
                  {(
                    [
                      { key: "mandate" as const, label: C.nav.mandate },
                      { key: "standing" as const, label: C.nav.standing },
                      { key: "terms" as const, label: C.nav.terms },
                    ]
                  ).map((item) => {
                    const active = mobileTab === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setMobileTab(item.key)}
                        className={cx(
                          "display flex min-h-11 flex-1 items-center justify-center whitespace-nowrap border-b-2 px-3 text-xs font-bold uppercase tracking-[0.06em] transition-colors !min-w-0",
                          active ? "-mb-px border-orange text-ink" : "border-transparent text-sub",
                        )}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          {verdictOnly ? <BoardSeasonPanel save={save} C={C} /> : null}
          <UltimatumBoard save={save} C={C} />
          <div className="flex flex-col gap-4 sm:gap-5 lg:grid lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:items-start lg:gap-4">
            <div className={cx("min-w-0 space-y-3.5 sm:space-y-4", mobileTab === "standing" && "max-sm:hidden")}>
              <div className={cx("space-y-3.5 sm:space-y-4", mobileTab !== "mandate" && "max-sm:hidden")}>
                {decision ? null : (
                  <>
                    {/* At the review the verdict states the objective and its result; the object would repeat it. */}
                    {verdictOnly ? null : <ObjectiveBoard save={save} C={C} />}
                    {verdictOnly ? null : <MandateGoals save={save} C={C} />}
                    {verdictOnly ? null : <BoardSeasonPanel save={save} C={C} />}
                    <LastWord save={save} C={C} />
                  </>
                )}
                {/* v2.2 MANDATE: what needs fixing at the org, read live (the mandate was set on the problems of its first day). */}
                {mandate ? <MandateIssues issues={orgIssuesOf(save)} C={C} title={C.board.mandate.issuesNow} /> : null}
              </div>
              <div className={cx("space-y-3.5 sm:space-y-4", mobileTab !== "terms" && "max-sm:hidden")}>
                <AlsoAsked save={save} C={C} />
                {/* The season's money lives in Finances for an established org (one board that adds up). */}
                {own ? <BudgetStrip save={save} C={C} /> : null}
                <BoardTerms save={save} C={C} />
              </div>
            </div>
            {/* The relationship beyond the season: the board's upgrade, the org's standing, the manager. */}
            <div className={cx("min-w-0 space-y-3.5 sm:space-y-4", mobileTab !== "standing" && "max-sm:hidden")}>
              <ConfidencePanel board={board} C={C} save={save} />
              <StandingTrack save={save} C={C} />
              <BoardUpgradePanel save={save} C={C} />
              <ManagerPanel save={save} C={C} />
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}

function confidenceTone(c: number): string {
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
 * page. A phone reads the same figure from HubGlance.
 */
export function BoardLink({ save, C }: { save: CareerSave; C: CareerCopy }) {
  if (!save.board) return null;
  const c = Math.round(save.board.confidence);
  const L = CAREER_BOARD.confidence;
  const note = boardGlanceNoteOf(save, C);
  const own = save.board.kind === "owners";
  return (
    <AppLink href="/career/board" className="group mt-3 block border-t border-line pt-3 max-sm:hidden">
      <span className="flex items-end justify-between gap-3">
        <span className="min-w-0">
          <span className="block text-xs text-sub">{own ? C.board.ownersConfidence : C.board.confidence}</span>
          <span className="display mt-1 block text-3xl font-bold leading-none tabular-nums text-ink">
            {c}
            <span className="ml-1 text-sm text-faint">{C.board.outOf}</span>
          </span>
        </span>
        <span className={cx("display pb-0.5 text-sm font-bold uppercase leading-none", confidenceTone(c))}>{C.board.band(c)}</span>
      </span>
      <span className="relative mt-2.5 block h-1.5 rounded-sm bg-white/10" aria-hidden>
        <span className={cx("block h-1.5 rounded-sm", c >= L.warn ? "bg-ink" : c >= L.ultimatum ? "bg-orange-bright" : "bg-bad")} style={{ width: `${Math.max(0, Math.min(100, c))}%` }} />
        <span className="absolute -top-0.5 h-2.5 w-px bg-orange-bright" style={{ left: `${L.warn}%` }} />
        <span className="absolute -top-0.5 h-2.5 w-px bg-bad" style={{ left: `${L.ultimatum}%` }} />
      </span>
      <span className="mt-2.5 flex min-h-8 items-center justify-between gap-3 text-xs">
        <span className={cx(note.tone === "warn" ? "font-semibold text-orange-bright" : note.tone === "good" ? "text-good" : note.tone === "bad" ? "text-bad" : "text-sub")}>{note.text}</span>
        <span className="inline-flex items-center gap-1 font-semibold text-blue-bright group-hover:underline">{C.board.openBoard}</span>
      </span>
    </AppLink>
  );
}
