"use client";

/** How much the board trusts the manager: the figure on the club's field with the two lines under it, and what moved it. */

import { useState } from "react";
import { CAREER_BOARD } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import type { BoardState } from "@/engine/career/boardTypes";
import { careerSeasonOf } from "@/engine/career/era";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { ClubField } from "@/components/career/ClubField";
import { dateOfDay } from "@/components/career/careerUi";
import { formatDateTiny } from "@/components/career/dateText";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";

const L = CAREER_BOARD.confidence;
const SHOWN = 5;

/** What is in force beyond the season's goals: a hiring freeze, a title's protection, next season's budget. */
function inForceOf(save: CareerSave, board: BoardState, C: CareerCopy): string[] {
  const lines: string[] = [];
  if (board.freeze && board.freeze.seasonIndex === save.clock.seasonIndex) lines.push(C.board.freeze);
  if (board.protectedUntil !== null && board.protectedUntil >= save.clock.seasonIndex) lines.push(C.board.protectedUntil(careerSeasonOf(save, board.protectedUntil) + 1));
  if (Math.abs(board.budgetMult - 1) > 0.005) lines.push(C.board.budgetChange(Math.round((board.budgetMult - 1) * 100)));
  return lines;
}

export function ConfidenceField({ save, board, C }: { save: CareerSave; board: BoardState; C: CareerCopy }) {
  const c = Math.max(0, Math.min(100, Math.round(board.confidence)));
  const title = board.kind === "owners" ? C.board.ownersConfidence : C.board.confidence;
  const lines = inForceOf(save, board, C);
  const marks = [
    { at: L.ultimatum, text: C.board.ultimatum.title },
    { at: L.warn, text: C.board.warning },
  ];
  return (
    <ClubField identity={save.identity} className="rise-in">
      <div className="p-4 sm:p-6">
        <h2 className="text-[15px] font-semibold max-sm:text-sm">{title}</h2>
        <div className="mt-3 flex items-end gap-4 max-sm:mt-1.5 max-sm:gap-3 sm:gap-5">
          <p className="display text-4xl font-bold leading-[0.85] tabular-nums sm:text-6xl">{c}</p>
          <p className="display text-xl font-bold leading-none sm:text-[2rem]">{C.board.band(c)}</p>
        </div>
        <div role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={c} aria-label={title} className="relative mt-6 h-2.5 rounded-full max-sm:mt-3 max-sm:h-2" style={{ background: "color-mix(in srgb, var(--club-ink) 18%, transparent)" }}>
          <div className="h-full rounded-full" style={{ width: `${c}%`, background: "var(--club-ink)" }} />
          {marks.map((m) => (
            <span key={m.at} aria-hidden className="absolute -inset-y-1 w-0.5" style={{ left: `${m.at}%`, background: m.at < c ? "var(--club)" : "var(--club-ink)" }} />
          ))}
        </div>
        <div aria-hidden className="relative mt-2.5 h-5 text-[13px] max-sm:mt-1.5 max-sm:h-4 max-sm:text-xs font-semibold leading-tight">
          {marks.map((m, i) => (
            <span key={m.at} className={cx("absolute whitespace-nowrap", i === 0 && "-translate-x-full pr-1")} style={{ left: `${m.at}%` }}>{m.text}</span>
          ))}
        </div>
        {lines.length ? (
          <ul className="mt-3 space-y-1 text-[15px] font-semibold leading-snug">
            {lines.map((l) => <li key={l}>{l}</li>)}
          </ul>
        ) : null}
      </div>
    </ClubField>
  );
}

export function ConfidenceLog({ save, board, C }: { save: CareerSave; board: BoardState; C: CareerCopy }) {
  const [all, setAll] = useState(false);
  const log = board.log.filter((e) => e.delta !== 0);
  if (log.length === 0) return null;
  return (
    <section className="panel min-w-0 p-4 sm:p-5">
      <div className="card-head">
        <h2 className="card-title flex items-center gap-2">
          {C.board.log}
          <Hint label={C.board.log}>{C.board.lines(L.warn, L.ultimatum)}</Hint>
        </h2>
      </div>
      <ul>
        {(all ? log : log.slice(0, SHOWN)).map((e, i) => (
          <li key={`${e.seasonIndex}:${e.day}:${i}`} className="flex min-h-9 items-center gap-3 py-1 text-[15px]">
            <span className={cx("display w-9 shrink-0 text-lg font-bold leading-none tabular-nums", e.delta > 0 ? "text-good" : "text-bad")}>
              {e.delta > 0 ? `+${e.delta}` : `−${Math.abs(e.delta)}`}
            </span>
            <span className="min-w-0 flex-1 leading-snug text-ink">{C.board.reasons[e.reason] ?? e.reason}</span>
            <span className="shrink-0 text-[13px] tabular-nums text-faint">{formatDateTiny(C.dates, dateOfDay(e.seasonIndex, e.day, save))}</span>
          </li>
        ))}
      </ul>
      {log.length > SHOWN ? (
        <Button variant="ghost" size="sm" className="-ml-3.5 mt-1" aria-expanded={all} onClick={() => setAll((v) => !v)}>{all ? C.achievements.showLess : C.common.showMore}</Button>
      ) : null}
    </section>
  );
}
