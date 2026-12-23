"use client";

/**
 * The Swiss (or group) table, from the results already on screen: records come
 * from eventPlayback's swissRecordsFrom over fully revealed rounds, and the
 * body is keyed by `throughRound` so every step re-enters. The player's row
 * has its own ground; sides through say so, sides out step back.
 *
 * A group stage (`stage.kind`) draws the table once per group. A group of four
 * tags only when its last round is on screen (it is decided by the table).
 */

import { useCopy } from "@/content/copy";
import { useCareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import { groupTable, stageRuleOf } from "@/engine/eventLayouts";
import type { SwissState, TournamentTeam } from "@/engine/types";
import { cx } from "@/lib/util";
import { OrgMark } from "@/components/career/OrgMark";
import { EventTeamButton } from "./EventRosters";
import { Badge } from "@/components/ui/Badge";
import { BoardHead } from "@/components/ui/BoardHead";
import { Panel } from "@/components/ui/Panel";
import type { DerivedRecord } from "./eventPlayback";

type Teams = Record<string, { name: string; rating: { total: number } }>;
type StageView = Pick<SwissState, "kind" | "groups" | "records" | "rounds" | "finished">;

const EMPTY = { wins: 0, losses: 0, gameDiff: 0 };

export function CareerSwissStandings({
  save,
  t,
  records,
  throughRound,
  nextUpRef,
  title,
  stage,
}: {
  save: CareerSave;
  t: { teams: Teams };
  /** Records derived from fully revealed rounds only (never spoils). */
  records: Map<string, DerivedRecord>;
  throughRound: number;
  /** Known next opponent (only once every simulated round is revealed). */
  nextUpRef?: string | null;
  title?: string;
  /** v2.2 event formats: the event's stage, when it is a group stage. */
  stage?: StageView;
}) {
  const C = useCareerCopy();
  const T = useCopy().TOURNAMENT_UI;

  const byRecord = (ids: string[]) =>
    [...ids].sort((a, b) => {
      const ra = records.get(a) ?? EMPTY;
      const rb = records.get(b) ?? EMPTY;
      return (
        rb.wins - ra.wins ||
        ra.losses - rb.losses ||
        rb.gameDiff - ra.gameDiff ||
        (t.teams[b]?.rating.total ?? 0) - (t.teams[a]?.rating.total ?? 0) ||
        a.localeCompare(b)
      );
    });

  const rule = stage ? stageRuleOf(stage) : stageRuleOf({});
  // A group of four is decided by its table: tags only once the whole stage is on screen.
  const final = Boolean(stage?.finished && throughRound >= stage.rounds.length);
  const tagOf = (id: string): "through" | "out" | null => {
    if (rule === "table") {
      if (!final) return null;
      const status = stage!.records.find((r) => r.teamId === id)?.status;
      return status === "advanced" ? "through" : status === "eliminated" ? "out" : null;
    }
    const r = records.get(id) ?? EMPTY;
    if (r.wins >= rule.wins) return "through";
    if (r.losses >= rule.losses) return "out";
    return null;
  };

  const groups = stage?.kind && stage.groups ? stage.groups : null;
  const tables = groups
    ? groups.map((g, i) => ({
        label: C.event.formats.group(String.fromCharCode(65 + i)),
        ids: final ? groupTable(stage!, g, t.teams as unknown as Record<string, TournamentTeam>) : byRecord(g),
      }))
    : [{ label: null as string | null, ids: byRecord(Object.keys(t.teams)) }];
  // The player's own group reads first.
  tables.sort((a, b) => Number(b.ids.includes("user")) - Number(a.ids.includes("user")));

  return (
    <Panel className="p-4 sm:p-5">
      <BoardHead title={title ?? (groups ? C.event.formats.groupStandings : C.event.standings)} />
      <div className={cx(groups && "space-y-5")}>
        {tables.map((table, i) => (
          <table key={table.label ?? "all"} className="w-full table-fixed text-left text-sm">
            <colgroup>
              <col />
              <col className="w-14" />
              <col className="w-11" />
            </colgroup>
            <thead>
              <tr className="text-[13px] text-faint">
                <th className={cx("pb-1.5 pl-2", table.label ? "font-semibold text-ink" : "font-normal")} scope="col">{table.label ?? <span className="sr-only">{T.team}</span>}</th>
                <th className="pb-1.5 text-center font-normal" scope="col">{i === 0 ? C.event.record : <span className="sr-only">{C.event.record}</span>}</th>
                <th className="pb-1.5 pr-2 text-right font-normal" scope="col">{i === 0 ? C.event.gameDiff : <span className="sr-only">{C.event.gameDiff}</span>}</th>
              </tr>
            </thead>
            {/* keyed by round: the body re-enters when the standings step */}
            <tbody key={throughRound} className="rise-in">
              {table.ids.map((teamId) => {
                const name = t.teams[teamId]?.name ?? teamId;
                const r = records.get(teamId) ?? EMPTY;
                const tag = tagOf(teamId);
                return (
                  <tr key={teamId} className={cx("border-t border-line", teamId === "user" && "bg-picked", tag === "out" && "opacity-50")}>
                    <td className="py-1.5 pl-2 pr-2">
                      <span className="flex min-w-0 items-center gap-2">
                        <EventTeamButton teamId={teamId} name={name} className="flex min-h-7 min-w-0 items-center gap-2">
                          <OrgMark save={save} orgRef={teamId} size="xs" className="shrink-0" />
                          <span title={name} className="min-w-0 truncate font-semibold text-ink">{name}</span>
                        </EventTeamButton>
                        {tag ? <span className={tag === "through" ? "shrink-0 text-[13px] font-semibold text-good" : "sr-only"}>{tag === "through" ? C.event.advancedTag : C.event.eliminatedTag}</span> : null}
                        {teamId === nextUpRef ? <Badge className="shrink-0">{C.event.nextUp}</Badge> : null}
                      </span>
                    </td>
                    <td className="display whitespace-nowrap py-1.5 text-center font-bold tabular-nums text-ink">{r.wins}-{r.losses}</td>
                    <td className="py-1.5 pr-2 text-right tabular-nums text-sub">{r.gameDiff > 0 ? `+${r.gameDiff}` : r.gameDiff}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ))}
      </div>
    </Panel>
  );
}
