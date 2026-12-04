"use client";

/**
 * Club era rc.3 (front C, SPEC-PYRAMID §3.3, §3.5): the two marks a club
 * official series carries on every screen that shows it — the match weight
 * (one to three bars, the plan cards' reach recipe) and the stakes (what a
 * win and a loss pay and where they leave the table). The HQ preparation
 * card, the pre-series screen and the lobby share them.
 */

import type { CareerCopy } from "@/content/careerCopy";
import type { Stakes } from "@/engine/career/clubPrep";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { cupRoundNameOf } from "@/components/career/clubPyramidView";

/** The stake's name: "A Finale slot", "Cup: Semifinal", … */
export function stakeLabelText(C: CareerCopy, stakes: Stakes): string {
  const L = C.clubPrep.stakes.label;
  if (stakes.label === "cupRound") return L.cupRound(cupRoundNameOf(C, stakes.roundLabel));
  return (L as unknown as Record<string, string>)[stakes.label] ?? "";
}

/** The match weight as one to three rising bars and its word (a decider raises its voice in orange). */
export function WeightMark({ weight, C, className }: { weight: 1 | 2 | 3; C: CareerCopy; className?: string }) {
  const W = C.clubPrep.weight;
  const word = weight === 3 ? W.w3 : weight === 2 ? W.w2 : W.w1;
  return (
    <span className={cx("inline-flex items-center gap-2", className)} role="img" aria-label={`${W.marks(weight)}: ${word}`} title={W.hint}>
      <span aria-hidden className="flex items-end gap-0.5">
        {[1, 2, 3].map((i) => (
          <span
            key={i}
            className={cx("w-1.5 rounded-[1px]", i <= weight ? (weight === 3 ? "bg-orange-bright" : "bg-ink/80") : "bg-white/10")}
            style={{ height: 4 + i * 4 }}
          />
        ))}
      </span>
      <span
        aria-hidden
        className={cx(
          "display text-xs font-medium uppercase tracking-[0.06em]",
          weight === 3 ? "text-orange-bright" : weight === 2 ? "text-ink" : "text-sub",
        )}
      >
        {word}
      </span>
    </span>
  );
}

/**
 * What is at stake (§3.5): the stake's name, then a win and a loss side by
 * side — the money paid at once (the match fee, the Cup's prize for going
 * through), the table after this round and the line it can cross, the Club
 * Points range for a partner. A multi-opponent event shows its name only.
 */
export function StakesBlock({ C, stakes, className }: { C: CareerCopy; stakes: Stakes; className?: string }) {
  const S = C.clubPrep.stakes;
  const t = stakes.table;
  const line = t?.lines.find((l) => l.crosses) ?? null;
  const lineName = line ? (S.label as unknown as Record<string, string>)[line.label] : "";
  const cup = stakes.label === "cupRound";
  const sides = [
    { key: "win", title: S.withWin, tone: "text-good", money: stakes.money?.win ?? null, place: t?.after.win ?? null, line: line?.win ?? null, pts: stakes.clubPoints?.win ?? null },
    { key: "loss", title: S.withLoss, tone: "text-bad", money: stakes.money?.loss ?? null, place: t?.after.loss ?? null, line: line?.loss ?? null, pts: stakes.clubPoints?.loss ?? null },
  ];
  const detailed = Boolean(stakes.money || t || stakes.clubPoints);
  return (
    <div className={cx("min-w-0", className)}>
      <p className="kicker">{S.title}</p>
      <p className="display mt-1 text-xl font-semibold leading-tight text-ink">{stakeLabelText(C, stakes)}</p>
      {detailed ? (
        <div className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-[10px] border border-line bg-line">
          {sides.map((s) => (
            <div key={s.key} className="min-w-0 bg-surface p-3">
              <p className={cx("kicker", s.tone)}>{s.title}</p>
              {s.money !== null ? (
                <>
                  <p className={cx("display mt-1.5 font-bold leading-none tabular-nums", s.money > 0 ? cx("text-2xl", s.tone) : "text-lg text-faint")}>
                    {s.money > 0 ? `+${formatMoney(s.money, { compact: true })}` : cup ? C.clubEra.pyramid.result.cupOut : "–"}
                  </p>
                  {s.money > 0 ? <p className="mt-1 text-xs text-faint">{cup ? S.advance : S.fee}</p> : null}
                </>
              ) : null}
              {s.place ? (
                <p className="mt-2 flex flex-wrap items-baseline gap-x-1.5 text-sm">
                  <span className="text-faint">{S.table}</span>
                  <span className="display font-semibold tabular-nums text-ink">{S.place(s.place[0], s.place[1])}</span>
                </p>
              ) : null}
              {line && s.line ? (
                <p className="mt-0.5 text-xs text-sub">
                  {lineName}: <span className={s.line === "in" ? "text-good" : s.line === "out" ? "text-bad" : "text-ink"}>{S.line[s.line]}</span>
                </p>
              ) : null}
              {s.pts ? <p className="mt-0.5 text-xs tabular-nums text-sub">{S.clubPoints(s.pts[0], s.pts[1])}</p> : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
