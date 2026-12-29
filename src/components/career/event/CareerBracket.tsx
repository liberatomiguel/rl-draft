"use client";

/**
 * Road to Worlds — playoff bracket (v0.2 rebuild).
 *
 * Two layouts over the same cells:
 *  - "wide"   (16-team officials): UPPER / LOWER rows of horizontal columns,
 *    scrolling inside the panel. A phone shows one round at a time instead,
 *    opening on the live one, else on the player's latest.
 *  - "column" (8-team unofficials): rounds stacked vertically, sized for the
 *    side rail — the whole knockout visible with zero scrolling.
 *
 * Spoiler rules: a simulated series shows its PAIRING once every EARLIER round
 * is fully revealed (v2.0: a later round's pairings give away who dropped out of
 * the round still animating) and hides the score until its key lands in
 * `revealed`; un-simulated rounds show the engine's next pairings only once
 * everything simulated has been revealed.
 * The player's own series have their ground, the one being played its outline.
 */

import { useEffect, useRef } from "react";
import { useCopy } from "@/content/copy";
import { useCareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import type { PlayoffRoundName, PlayoffState, SeriesResult } from "@/engine/types";
import { nextPlayoffPairings, roundOrderFor } from "@/engine/playoffs";
import { useUrlState } from "@/lib/urlState";
import { cx } from "@/lib/util";
import { OrgMark } from "@/components/career/OrgMark";
import { EventTeamButton } from "./EventRosters";
import { BoardHead } from "@/components/ui/BoardHead";
import { Panel } from "@/components/ui/Panel";
import { Tabs } from "@/components/ui/Tabs";

/** Only presentation fields are required; compact spectator records never re-simulate. */
export type BracketSeries = Pick<SeriesResult, "teamAId" | "teamBId" | "score" | "winnerTeamId">;
export interface BracketTournament {
  teams: Record<string, { name: string }>;
  playoffs: PlayoffState | (Pick<PlayoffState, "format" | "seeds" | "championTeamId"> & {
    finished: true;
    rounds: { name: PlayoffRoundName; series: BracketSeries[] }[];
  }) | null;
}

const UPPER_COLUMNS: PlayoffRoundName[] = [
  "ub_quarterfinal",
  "ub_semifinal",
  "ub_final",
  "grand_final",
];
const LOWER_COLUMNS: PlayoffRoundName[] = [
  "lb_round1",
  "lb_round2",
  "lb_semifinal",
  "lb_final",
  "third_place",
];
const SINGLE_COLUMNS: PlayoffRoundName[] = ["quarterfinal", "semifinal", "final"];

const SLOTS: Record<PlayoffRoundName, number> = {
  ub_quarterfinal: 4,
  lb_round1: 2,
  ub_semifinal: 2,
  lb_round2: 2,
  ub_final: 1,
  lb_semifinal: 1,
  lb_final: 1,
  third_place: 1,
  grand_final: 1,
  quarterfinal: 4,
  semifinal: 2,
  final: 1,
  // v2.2 event formats (career-only brackets)
  upper_round: 2,
  lower_round1: 4,
  lower_round2: 2,
  ko_round1: 4,
  ub_round1: 8,
  lb_round3: 2,
  lb_round4: 2,
  // Club era (London, a league matchday)
  ub_round2: 8,
  lb_round5: 2,
  matchday: 6,
};

/**
 * v2.2 event formats: each career-only bracket's rows of columns (upper /
 * lower, or one knockout row). The hybrids' quarterfinal sits with the lower
 * bracket (upper losers drop into it), their semifinal and final with the upper.
 */
type BracketRow = { side: "upper" | "lower" | null; columns: PlayoffRoundName[] };
const LAYOUT_ROWS: Partial<Record<PlayoffState["format"], BracketRow[]>> = {
  single8: [{ side: null, columns: ["quarterfinal", "semifinal", "grand_final"] }],
  single12: [{ side: null, columns: ["ko_round1", "quarterfinal", "semifinal", "grand_final"] }],
  hybrid8: [
    { side: "upper", columns: ["upper_round", "semifinal", "grand_final"] },
    { side: "lower", columns: ["lower_round1", "quarterfinal"] },
  ],
  hybrid12: [
    { side: "upper", columns: ["upper_round", "semifinal", "grand_final"] },
    { side: "lower", columns: ["lower_round1", "lower_round2", "quarterfinal"] },
  ],
  double16: [
    { side: "upper", columns: ["ub_round1", "ub_quarterfinal", "ub_semifinal", "ub_final", "grand_final"] },
    { side: "lower", columns: ["lb_round1", "lb_round2", "lb_round3", "lb_round4", "lb_semifinal", "lb_final"] },
  ],
  // Club era: a league matchday (one column of series), the Challenger playoffs (a top-4 knockout).
  round: [{ side: null, columns: ["matchday"] }],
  single4: [{ side: null, columns: ["semifinal", "grand_final"] }],
  // Club era: London's 24 (round 1 for seeds 9-24, round 2 where seeds 1-8 enter).
  double24: [
    { side: "upper", columns: ["ub_round1", "ub_round2", "ub_quarterfinal", "ub_semifinal", "ub_final", "grand_final"] },
    { side: "lower", columns: ["lb_round1", "lb_round2", "lb_round3", "lb_round4", "lb_round5", "lb_semifinal", "lb_final"] },
  ],
};

/** Cells a round shows: the classic table, but the hybrids' quarterfinal (and the 8-team one's lower round 1) has two series. */
function slotsOf(format: PlayoffState["format"], name: PlayoffRoundName): number {
  if (format === "hybrid8" && name === "lower_round1") return 2;
  if ((format === "hybrid8" || format === "hybrid12") && name === "quarterfinal") return 2;
  if (format === "double16") {
    if (name === "ub_quarterfinal" || name === "lb_round1" || name === "lb_round2") return 4;
  }
  if (format === "double24") {
    if (name === "lb_round1") return 8;
    if (name === "lb_round2" || name === "lb_round3") return 4;
  }
  return SLOTS[name];
}

export function CareerBracket({
  save,
  t,
  revealed,
  liveKey,
  showUpcoming,
  layout,
  onInspect,
}: {
  save: CareerSave;
  t: BracketTournament;
  revealed: Set<string>;
  /** Key of the user series currently animating. */
  liveKey: string | null;
  /** True once every simulated round is revealed — safe to name next pairings. */
  showUpcoming: boolean;
  layout: "wide" | "column";
  onInspect?: (key: string) => void;
}) {
  const copy = useCopy();
  const C = useCareerCopy();
  const T = copy.TOURNAMENT_UI;
  const p = t.playoffs;
  const isSingle = p?.format === "single";
  // v2.2 event formats: a career-only bracket draws its own rows (no seed numbers: its seeds are slots).
  const layoutRows = (p && LAYOUT_ROWS[p.format]) ?? null;
  const rows: BracketRow[] = layoutRows ?? (isSingle ? [{ side: null, columns: SINGLE_COLUMNS }] : [{ side: "upper", columns: UPPER_COLUMNS }, { side: "lower", columns: LOWER_COLUMNS }]);
  const names = rows.flatMap((r) => r.columns);

  // The phone's round: only rounds already on screen may be the one it opens on.
  const seen = (p?.rounds ?? []).filter((r, ri) => r.series.some((_, si) => revealed.has(`po:${ri}:${si}`) || liveKey === `po:${ri}:${si}`));
  const opensOn = (seen.findLast((r) => r.series.some((s) => s.teamAId === "user" || s.teamBId === "user")) ?? seen.at(-1))?.name;
  const [phoneRound, setPhoneRound] = useUrlState<PlayoffRoundName>("round", names, opensOn && names.includes(opensOn) ? opensOn : names[0]);
  const picker = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const list = picker.current?.querySelector<HTMLElement>("[role=tablist]");
    const tab = list?.querySelector<HTMLElement>("[aria-selected=true]");
    if (list && tab) list.scrollLeft += tab.getBoundingClientRect().left - list.getBoundingClientRect().left - (list.clientWidth - tab.clientWidth) / 2;
  }, [phoneRound]);
  if (!p) return null;

  const roundIndexByName = new Map(p.rounds.map((r, i) => [r.name, i]));
  const nextRoundName = roundOrderFor(p.format)[p.rounds.length] ?? null;
  const upcomingPairs =
    !p.finished && showUpcoming && nextRoundName ? nextPlayoffPairings(p) : null;
  const seedOf = (id: string): number | null => {
    const i = p.seeds.indexOf(id);
    return i === -1 ? null : i + 1;
  };
  // v2.0 spoiler guard: rounds beyond the first not-fully-revealed one stay TBD.
  let revealedRounds = 0;
  for (let ri = 0; ri < p.rounds.length; ri++) {
    if (p.rounds[ri].series.every((_, si) => revealed.has(`po:${ri}:${si}`))) revealedRounds += 1;
    else break;
  }

  const renderCells = (name: PlayoffRoundName) => {
    const ri = roundIndexByName.get(name);
    const spoiler = ri !== undefined && ri > revealedRounds;
    const series = ri !== undefined && !spoiler ? p.rounds[ri].series : null;
    return Array.from({ length: slotsOf(p.format, name) }).map((_, si) => {
      const s = series?.[si] ?? null;
      const key = ri !== undefined ? `po:${ri}:${si}` : null;
      const isRevealed = Boolean(key && revealed.has(key));
      const isLive = Boolean(key && key === liveKey);
      const pair = !s && name === nextRoundName && upcomingPairs ? upcomingPairs[si] : null;
      return (
        <BracketCell
          key={si}
          save={save}
          t={t}
          series={s}
          revealed={isRevealed}
          live={isLive}
          pair={pair ?? undefined}
          seedOf={!layoutRows && (name === "ub_quarterfinal" || name === "quarterfinal") ? seedOf : undefined}
          tbdLabel={T.tbd}
          onClick={isRevealed && key && onInspect ? () => onInspect(key) : undefined}
        />
      );
    });
  };

  const wideColumn = (name: PlayoffRoundName) => (
    <div key={name} className={cx("flex min-w-0 flex-1 flex-col justify-around gap-2 sm:min-w-[150px]", name !== phoneRound ? "max-sm:hidden" : p && slotsOf(p.format, name) >= 4 && "max-sm:grid max-sm:grid-cols-2")}>
      <p className="text-center text-[13px] font-semibold text-sub max-sm:sr-only">{T.roundNames[name] ?? name}</p>
      {renderCells(name)}
    </div>
  );

  const stackedSection = (name: PlayoffRoundName) => (
    <div key={name}>
      <p className="mb-1.5 text-[13px] font-semibold text-sub">{T.roundNames[name] ?? name}</p>
      <div className="space-y-1.5">{renderCells(name)}</div>
    </div>
  );

  const minWidth = (columns: number) => (columns <= 3 ? "sm:min-w-[500px]" : columns <= 5 ? "sm:min-w-[640px]" : "sm:min-w-[860px]");

  return (
    <Panel className="p-4 sm:p-5">
      <BoardHead title={C.event.bracket} />

      {layout === "column" ? (
        <div className="space-y-4">{names.map(stackedSection)}</div>
      ) : (
        <>
          {names.length > 1 ? (
            <div ref={picker} className="mb-3 sm:hidden">
              <Tabs size="sm" items={names.map((name) => ({ value: name, label: T.roundNames[name] ?? name }))} value={phoneRound} onChange={setPhoneRound} label={C.event.bracket} />
            </div>
          ) : null}
          <div className="sm:space-y-6 sm:overflow-x-auto sm:pb-1">
            {rows.map((r) => (
              <div key={r.side ?? "ko"} className={cx(!r.columns.includes(phoneRound) && "max-sm:hidden")}>
                {r.side ? <h3 className="mb-2.5 text-[15px] font-semibold text-ink max-sm:sr-only">{r.side === "upper" ? C.event.upperBracket : C.event.lowerBracket}</h3> : null}
                <div className={cx("mobile-bracket flex gap-3", minWidth(r.columns.length))}>{r.columns.map(wideColumn)}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </Panel>
  );
}

function BracketCell({
  save,
  t,
  series,
  revealed,
  live,
  pair,
  seedOf,
  tbdLabel,
  onClick,
}: {
  save: CareerSave;
  t: BracketTournament;
  series: BracketSeries | null;
  revealed: boolean;
  live: boolean;
  pair?: [string, string];
  /** Seed lookup — shown on the opening round only. */
  seedOf?: (id: string) => number | null;
  tbdLabel: string;
  onClick?: () => void;
}) {
  const userIn = series
    ? series.teamAId === "user" || series.teamBId === "user"
    : pair
      ? pair.includes("user")
      : false;

  const row = (teamId: string | null, score: number | null, won: boolean | null) => {
    const team = teamId ? t.teams[teamId] : null;
    const seed = teamId && seedOf ? seedOf(teamId) : null;
    const name = <span className={cx("min-w-0 flex-1 truncate", team ? "font-semibold" : "text-faint", team && (won === false ? "text-faint" : "text-ink"))}>{team?.name ?? tbdLabel}</span>;
    const crest = teamId ? <OrgMark save={save} orgRef={teamId} size="xs" className="shrink-0" /> : <span className="size-5 shrink-0 rounded bg-white/5" aria-hidden />;
    return (
      <span className="flex min-h-7 items-center gap-2 text-[13px]">
        {/* A finished series opens as one target; before that each side opens its roster. */}
        {teamId && !onClick ? <EventTeamButton teamId={teamId} name={team?.name ?? teamId} className="flex min-w-0 flex-1 items-center gap-2">{crest}{name}</EventTeamButton> : <>{crest}{name}</>}
        {seed !== null && score === null ? <span className="shrink-0 text-xs tabular-nums text-faint">#{seed}</span> : null}
        {score !== null ? <span className={cx("display shrink-0 text-base font-bold tabular-nums", won ? "text-ink" : "text-faint")}>{score}</span> : null}
      </span>
    );
  };

  const [a, b] = series ? [series.teamAId, series.teamBId] : (pair ?? [null, null]);
  const score = series && revealed ? series.score : null;
  const wonBy = (id: string | null) => (score && series ? series.winnerTeamId === id : null);
  const body = (
    <>
      {row(a, score ? score[0] : null, wonBy(a))}
      {row(b, score ? score[1] : null, wonBy(b))}
    </>
  );
  const className = cx("block w-full rounded-lg border border-line px-2.5 py-1 text-left", live ? "picked" : userIn ? "bg-picked" : "bg-white/[0.04]");
  if (!onClick) return <div className={className}>{body}</div>;
  return <button type="button" onClick={onClick} className={cx(className, "pop-in transition-colors", !userIn && "hover:bg-white/[0.08]")}>{body}</button>;
}
