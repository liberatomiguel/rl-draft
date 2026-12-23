"use client";

/** Player Career: how an event went. The place first, then what it paid and taught. */

import { useEffect } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { isCup } from "@/engine/player/events";
import type { EventReport, PlayerSave } from "@/engine/player/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { playerActions } from "@/store/playerStore";
import { Fig, Gains, TeamMark, compact, eventName, num } from "./shared";

export function EventReportModal({ C, s, r }: { C: PlayerCopy; s: PlayerSave; r: EventReport }) {
  const won = r.place === 1 && r.kind !== "qualifier";
  useEffect(() => {
    if (won || r.qualified) sfx.win();
    else sfx.lose();
  }, [won, r.qualified]);
  const head = r.kind === "qualifier" ? (r.qualified ? C.REPORT.qualified : C.REPORT.notQualified) : won ? C.REPORT.champions : C.place(r.place);
  return (
    <Modal
      open
      wide
      title={eventName(C, r.kind, r.split)}
      onClose={playerActions.closeReport}
      actions={
        <Button variant="primary" onClick={playerActions.closeReport}>
          {C.REPORT.on}
        </Button>
      }
    >
      <div className="flex items-center gap-4">
        <TeamMark id={s.team?.org ?? null} name={r.team} size="lg" />
        <div className="min-w-0">
          <div className={`display text-3xl font-bold leading-none sm:text-4xl ${won || r.qualified ? "text-good" : "text-ink"}`}>{head}</div>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-sub">
            <span>{r.team}</span>
            {r.mvp ? <Badge tone="gold">{C.REPORT.mvp}</Badge> : null}
          </div>
        </div>
      </div>
      {r.played ? null : <p className="mt-3 text-sm text-sub">{C.REPORT.bench}</p>}
      <div className="mt-4 grid grid-cols-2 gap-4 border-y border-line py-4 sm:grid-cols-4">
        {r.played ? <Fig label={C.UI.rating} value={num(C, r.rating, 1)} /> : null}
        <Fig label={C.REPORT.prize} value={formatMoney(r.prize)} tone={r.prize > 0 ? "good" : undefined} />
        <Fig label={C.REPORT.fans} value={`+${compact(C, r.fans)}`} />
        {r.points ? <Fig label={isCup(r.kind) ? C.WORLD.prospectPlace : C.REPORT.points} value={`+${r.points}`} /> : null}
      </div>
      {r.series.length ? (
        <div className="mt-4">
          <div className="kicker">{C.REPORT.series}</div>
          <ul className="mt-1 divide-y divide-line">
            {r.series.map((x) => (
              <li key={x.key} className="flex items-center gap-3 py-2 text-sm">
                <span className="w-24 shrink-0 truncate text-xs text-faint sm:w-32">{C.roundName(x.round, x.roundNo, C.ROUND[x.round])}</span>
                <span className="min-w-0 flex-1 truncate text-ink">{x.opp}</span>
                <span className="display w-10 text-right font-semibold tabular-nums text-sub">{num(C, x.rating, 1)}</span>
                <span className={`display w-10 text-right font-bold tabular-nums ${x.w[0] > x.w[1] ? "text-good" : "text-bad"}`}>{`${x.w[0]}:${x.w[1]}`}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {Object.keys(r.growth).length ? (
        <div className="mt-4">
          <div className="kicker mb-1.5">{C.REPORT.growth}</div>
          <Gains C={C} g={r.growth} />
        </div>
      ) : null}
      {won ? null : <p className="mt-4 text-sm text-sub">{C.REPORT.champion(r.champion)}</p>}
    </Modal>
  );
}
