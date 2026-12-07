"use client";

/**
 * Road to Worlds hub, phone only (mobile redesign, 24/11): HQ at a glance.
 *
 * Under 640px HQ shows what matters today (the day card, the inbox, the
 * season goal, the wire's headline) and this board: the four subjects that
 * have a tab of their own as one figure each, two to a row, and the
 * progression as its closing row. Each cell opens its tab, where the whole
 * block lives. The full blocks stay on HQ from 640px up (`max-sm:hidden` in
 * HubScreen); nothing here is computed twice: the figures come from the same
 * view-models the blocks read.
 */

import { useMemo } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import type { TournamentTeam } from "@/engine/types";
import { ladderOf } from "@/engine/career/ladder";
import { formatMoney, formatMoneyDelta } from "@/lib/format";
import { cx } from "@/lib/util";
import { hqFinanceOf, toolboxOf, toolboxRefusalOf } from "@/store/careerHq";
import { trainingBlockOf } from "@/store/careerTraining";
import { raceLineOf, raceTableOf } from "@/components/career/careerUi";
import { defaultRaceKind } from "@/components/career/hub/RaceBlock";
import { clubLineOf, clubSeasonOf, clubTableViewOf, userClubTableKind } from "@/components/career/clubRaceView";
import { clubLineText } from "@/components/career/standings/ClubStandings";
import { toolboxNameOf } from "@/components/career/hub/ToolboxBlock";
import { nextPurchaseLineOf } from "@/components/career/hub/OperationsBlock";
import { runningCostOf } from "@/components/career/finances/operationsView";
import { operationsOf } from "@/engine/career/established";
import { backerLineOf } from "@/store/careerFlow";
import { AppLink } from "@/components/ui/AppLink";
import { boardGlanceNoteOf } from "@/components/career/board/BoardScreen";

type Tone = "ink" | "good" | "bad" | "warn" | "sub";

const TONE: Record<Tone, string> = {
  ink: "text-ink",
  good: "text-good",
  bad: "text-bad",
  warn: "text-orange-bright",
  sub: "text-sub",
};

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 text-faint" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Cell({
  href,
  title,
  figure,
  unit,
  note,
  figureTone = "ink",
  noteTone = "sub",
  wordy = false,
  tour,
  className,
}: {
  href: string;
  title: string;
  figure: string;
  unit?: string;
  note: string;
  figureTone?: Tone;
  noteTone?: Tone;
  /** The figure is words (a training plan's name), not a number: set smaller, on two lines at most. */
  wordy?: boolean;
  tour?: string;
  className?: string;
}) {
  return (
    <AppLink href={href} data-tour={tour} className={cx("flex min-h-[5.5rem] min-w-0 flex-col justify-between gap-2 p-3", className)}>
      <span className="flex items-center justify-between gap-2">
        {/* Tighter than `.kicker`: "Road to Worlds" has to fit half a phone. */}
        <span className="display truncate text-xs font-semibold uppercase tracking-[0.06em] text-sub">{title}</span>
        <span className="max-[359px]:hidden"><Chevron /></span>
      </span>
      <span className="min-w-0">
        <span className={cx("display block font-bold tabular-nums", wordy ? "line-clamp-2 text-base leading-tight" : "truncate text-xl leading-none", TONE[figureTone])}>
          {figure}
          {unit ? <span className="ml-1 text-xs font-semibold text-faint">{unit}</span> : null}
        </span>
        <span className={cx("mt-1.5 block truncate text-xs", TONE[noteTone], noteTone !== "sub" && "font-semibold")}>{note}</span>
      </span>
    </AppLink>
  );
}

/** rc.6 (ORGMODE UI-B): the board as one figure (confidence) and its line (the plan, an ultimatum, the objective), opening the Board page. */
function BoardRow({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const c = Math.round(save.board?.confidence ?? 0);
  const note = boardGlanceNoteOf(save, C);
  const tone: Tone = note.tone;
  return (
    <AppLink href="/career/board" className="flex min-h-16 items-center gap-3 border-b border-line px-3 py-2.5">
      <span className="min-w-0 flex-1">
        <span className="display block truncate text-xs font-semibold uppercase tracking-[0.06em] text-sub">
          {save.board?.kind === "owners" ? C.board.glance.ownersTitle : C.board.glance.title}
        </span>
        <span className={cx("mt-1.5 block truncate text-xs", TONE[tone], tone !== "sub" && "font-semibold")}>{note.text}</span>
      </span>
      <span className="shrink-0 text-right leading-none">
        <span className="display block text-xl font-bold tabular-nums text-ink">
          {c}
          <span className="ml-1 text-xs font-semibold text-faint">{C.board.outOf}</span>
        </span>
        <span className="mt-1 block text-[11px] text-faint">{C.board.band(c)}</span>
      </span>
      <Chevron />
    </AppLink>
  );
}

export function HubGlance({
  save,
  C,
  team,
  chemTiers,
  className,
}: {
  save: CareerSave;
  C: CareerCopy;
  team: TournamentTeam;
  chemTiers: Record<string, string>;
  className?: string;
}) {
  const ended = save.phase === "ended";
  const Y = C.training.cycle;
  const L = C.ladder;

  // Training: what runs, and how long it has left (or the decision it waits on).
  const tb = useMemo(() => trainingBlockOf(save), [save]);
  const objective = tb.package?.objective ?? null;
  const plan = tb.running && objective ? Y.objectives[objective] : Y.by.base;
  const trainingNote = tb.decision ? C.hub.nowDecision : tb.cycle ? Y.daysLeft(tb.cycle.daysLeft) : Y.cycleOf(tb.period.index + 1, tb.period.count);

  // The race the season is in now (the block's own default tab).
  const table = useMemo(() => raceTableOf(save, save.identity.region, defaultRaceKind(save)), [save]);
  const line = raceLineOf(table);
  const user = table.userRow;
  const raceNote =
    line === "clinched" ? C.race.status.clinched
    : line === "out" ? C.race.status.out
    : line === "inside" ? C.hub.pointsSafe
    : line === "level" ? C.hub.pointsLevel
    : line === "behind" ? C.hub.pointsGap(table.userGap)
    : C.hub.pointsNone;
  const raceTone: Tone = line === "clinched" || line === "inside" ? "good" : line === "out" || line === "behind" ? "bad" : "sub";
  // Club era: the tile reads the user's league (or Challenger League) table, as ClubRaceBlock does.
  const clubView = useMemo(() => {
    const club = clubSeasonOf(save);
    const kind = club ? userClubTableKind(club, save.identity.region) : null;
    return club && kind ? clubTableViewOf(club, kind, save.identity.region) : null;
  }, [save]);
  const clubLine = clubView ? clubLineOf(clubView) : null;
  const race = clubView
    ? {
        title: C.clubEra.race.tabs[clubView.kind],
        figure: clubView.user && clubLine !== "unplayed" ? `#${clubView.user.rank} · ${clubView.user.wins}-${clubView.user.losses}` : "–",
        note: clubLineText(C, clubView),
        tone: (clubLine === "inside" ? "good" : clubLine === "behind" ? "bad" : "sub") as Tone,
      }
    : { title: C.hub.pointsRace, figure: user && line !== "unscored" ? C.hub.pointsRank(user.rank, user.points) : "–", note: raceNote, tone: raceTone };

  const f = useMemo(() => hqFinanceOf(save), [save]);

  // Progression: what can be bought now, else the next unlock.
  const available = useMemo(
    () => (ended ? [] : toolboxOf(save).filter((i) => i.status === "buyable" && !toolboxRefusalOf(save, i.id))),
    [save, ended],
  );
  const next = useMemo(() => ladderOf(save).find((r) => r.status === "locked") ?? null, [save]);
  const rep = Math.round(save.reputation);
  const ops = useMemo(() => {
    const o = operationsOf(save, { floor: backerLineOf(save).floor });
    return o ? { running: runningCostOf(o), next: nextPurchaseLineOf(save, C) } : null;
  }, [save, C]);

  return (
    <div className={cx("panel overflow-hidden sm:hidden", className)}>
      <div className="grid grid-cols-2">
        <Cell
          href="/career/squad"
          title={C.hub.squadTitle}
          figure={String(Math.round(team.rating.total))}
          unit={C.common.ovr}
          note={`${C.hub.chemistry} ${team.chemistry.percent}% · ${chemTiers[team.chemistry.tier] ?? team.chemistry.tier}`}
          className="border-b border-r border-line"
        />
        <Cell
          href="/career/training"
          tour="hub-training"
          title={C.hub.trainingTitle}
          figure={plan}
          wordy
          note={trainingNote}
          noteTone={tb.decision ? "warn" : "sub"}
          className="border-b border-line"
        />
        <Cell
          href="/career/standings"
          title={race.title}
          figure={race.figure}
          note={race.note}
          noteTone={race.tone}
          className="border-b border-r border-line"
        />
        <Cell
          href="/career/finances"
          tour="hub-finances"
          title={C.hub.financesTitle}
          figure={formatMoney(f.balance, { compact: true })}
          figureTone={f.balance < 0 ? "bad" : "ink"}
          note={ended ? C.hub.budget : C.hub.financePerWeek(formatMoneyDelta(f.net, { compact: true }))}
          noteTone={ended ? "sub" : f.net >= 0 ? "good" : "bad"}
          className="border-b border-line"
        />
      </div>
      {save.board ? <BoardRow save={save} C={C} /> : null}
      {/* rc.6 (ORGMODE UI-C): an established org's row is its operations and the next purchase, not the ladder. */}
      {ops ? (
        <AppLink href="/career/finances#career-operations" data-tour="hub-progress" className="flex min-h-12 items-center gap-3 px-3 py-2.5">
          <span className="min-w-0 flex-1">
            <span className="kicker block">{C.orgmode.ops.title} · {C.orgmode.ops.perWeek(formatMoney(ops.running, { compact: true }))}</span>
            {/* rc4 F7 (#353): an upgrade ready to build reads in orange here too. */}
            <span className={cx("mt-1 block truncate text-xs", ops.next.canBuy ? "font-semibold text-orange-bright" : ops.next.tone === "good" ? "font-semibold text-good" : ops.next.tone === "warn" ? "text-orange-bright" : "text-sub")}>
              {ops.next.canBuy && ops.next.name
                ? `${C.orgmode.ops.available}: ${ops.next.name} · ${formatMoney(ops.next.price ?? 0, { compact: true })}`
                : ops.next.name ? `${C.orgmode.ops.next}: ${ops.next.name} · ${ops.next.line}` : ops.next.line}
            </span>
          </span>
          <Chevron />
        </AppLink>
      ) : (
      <AppLink href="/career/finances#career-ladder" data-tour="hub-progress" className="flex min-h-12 items-center gap-3 px-3 py-2.5">
        <span className="min-w-0 flex-1">
          <span className="kicker block">{L.title} · {L.rep(rep)}</span>
          <span className={cx("mt-1 block truncate text-xs", available.length > 0 ? "font-semibold text-orange-bright" : "text-sub")}>
            {available.length > 0
              ? `${C.toolbox.available}: ${available.map((i) => toolboxNameOf(C, i.id)).join(", ")}`
              : next
                ? `${L.next}: ${L.rung[next.id]} · ${L.progress(rep, next.gate)}`
                : L.top}
          </span>
        </span>
        <Chevron />
      </AppLink>
      )}
    </div>
  );
}
