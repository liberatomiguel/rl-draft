"use client";

/** Player Career: what he has just done, on top of what comes next. There is nothing to close: the next thing he does takes its place. */

import type { PlayerCopy } from "@/content/playerCopy";
import type { BlockDone, BlockLog, PlayerSave } from "@/engine/player/types";
import { TEAM_FOCUS } from "@/config/playerCareer";
import { Badge } from "@/components/ui/Badge";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { GameChips } from "./match/Numbers";
import { ActIcon, Gains, Meter, compact, num, rankText, signed } from "./shared";

/** The one figure of a block, for the week's strip. */
export function blockFigure(C: PlayerCopy, b: BlockLog): { t: string; good?: boolean } {
  if (b.out) return { t: C.DONE.out };
  if (b.a === "ranked") return { t: C.DONE.mmr(b.mmr ?? 0), good: (b.mmr ?? 0) > 0 };
  if (b.a === "scrim") return { t: C.DONE.record(b.wins ?? 0, (b.games ?? 0) - (b.wins ?? 0)) };
  if (b.a === "content") return { t: `+${formatMoney(b.money ?? 0)}`, good: true };
  if (b.a === "rest") return { t: C.HOME.energy(Math.round(b.energy)), good: true };
  const top = Object.entries(b.g).sort((x, y) => (y[1] ?? 0) - (x[1] ?? 0))[0];
  return top ? { t: `${C.ATTR[top[0] as keyof PlayerCopy["ATTR"]]} ${signed(C, top[1] ?? 0, 2)}`, good: true } : { t: C.HOME.done };
}

export const blockName = (C: PlayerCopy, b: Pick<BlockLog, "a" | "q" | "p">): string => (b.a === "ranked" && b.q ? `${C.ACT.ranked.n} ${C.QUEUE[b.q]}` : b.a === "train" && b.p ? C.PROGRAM[b.p].n : C.ACT[b.a].n);

export function Result({ C, s, d }: { C: PlayerCopy; s: PlayerSave; d: BlockDone }) {
  const D = C.DONE;
  const { log } = d;
  const games = d.games ?? [];
  const wins = games.filter((g) => g.score[0] > g.score[1]).length;
  const org = d.org ? (s.scene.orgs[d.org]?.n ?? "") : "";
  const figures: { t: string; good?: boolean }[] = [];
  if (log.mmr !== undefined && d.kind === "ranked") figures.push({ t: D.mmr(log.mmr), good: log.mmr > 0 });
  if (log.grade !== undefined) figures.push({ t: D.grade(C.DRILL.grade[log.grade]), good: log.grade >= 2 });
  if (log.money) figures.push({ t: `+${formatMoney(log.money)}`, good: true });
  if (log.fans) figures.push({ t: `+${compact(C, log.fans)} ${C.UI.fans.toLowerCase()}`, good: true });
  if (d.kind === "rest") figures.push({ t: C.HOME.energy(Math.round(log.energy)), good: true });
  const lines: string[] = [];
  if (log.mech && log.level) lines.push(D.mech(C.MECH[log.mech].n, C.MECH_LEVEL[log.level]));
  else if (log.mech && log.mechPts) lines.push(D.progress(C.MECH[log.mech].n));
  if (log.prog) lines.push(D.level(log.prog));
  if (log.first) lines.push(D.learned);
  if (log.met) lines.push(D.met(log.met));
  if (d.kind === "tryout") lines.push(d.won ? D.tryoutWon(org) : D.tryoutLost(org));
  const report = d.kind === "scrim" ? s.team?.report : null;
  const up = log.rank && log.rank[1] > log.rank[0] ? log.rank[1] : null;
  return (
    <section role="status" className="panel p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <h2 className="card-title flex min-w-0 items-center gap-2.5">
          <ActIcon a={log.a} className="size-5 shrink-0 text-blue-bright" />
          {d.kind === "train" && log.p ? C.PROGRAM[log.p].n : D.title[d.kind]}
        </h2>
        {games.length ? <span className="text-[15px] text-sub">{D.record(wins, games.length - wins)}</span> : null}
        {d.rating && games.length ? (
          <span className="text-[15px] text-sub">
            {C.UI.rating} <span className="font-semibold text-ink">{num(C, d.rating, 1)}</span>
          </span>
        ) : null}
        <span className="ml-auto flex flex-wrap items-center gap-x-4 gap-y-1">
          {figures.map((f) => (
            <span key={f.t} className={cx("display text-xl font-bold tabular-nums leading-none", f.good ? "text-good" : "text-bad")}>
              {f.t}
            </span>
          ))}
        </span>
      </div>
      {games.length ? (
        <div className="mt-3">
          <GameChips C={C} list={games} />
        </div>
      ) : null}
      <Gains C={C} g={log.g} className="mt-3" />
      {report ? (
        <div className="mt-4 border-t border-line pt-4">
          <h3 className="text-[15px] font-semibold text-ink">{D.report}</h3>
          <div className="mt-2 grid gap-4 sm:grid-cols-3">
            {TEAM_FOCUS.map((k) => (
              <Meter key={k} label={C.TEAM.focus[k]} value={report.v[k]} tone={k === report.worst ? "orange" : "blue"} />
            ))}
          </div>
          <p className="mt-3 text-[15px] text-ink">{D.fix(C.TEAM.focus[report.worst].toLowerCase())}</p>
        </div>
      ) : null}
      {lines.length || up !== null ? (
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[15px] text-ink">
          {up !== null ? <Badge tone="gold">{D.promoted(rankText(C, up))}</Badge> : null}
          {lines.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      ) : null}
    </section>
  );
}
