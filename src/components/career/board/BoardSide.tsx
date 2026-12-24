"use client";

/** The Board page's side: the upgrade the board offers to fund, and the manager's own terms. */

import type { CareerCopy } from "@/content/careerCopy";
import { seasonLabelFor } from "@/engine/career/calendar";
import { careerSeasonOf } from "@/engine/career/era";
import type { ManagerPast } from "@/engine/career/heir";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { useCareerStore } from "@/store/careerStore";
import { boardUpgradeOptionsOf } from "@/store/boardFlow";
import { Line } from "@/components/career/finances/Line";
import { BoardHead } from "@/components/ui/BoardHead";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";

/** The one-time board-funded upgrade (top confidence): the next installation or a staff role. */
export function BoardUpgradePanel({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const choose = useCareerStore((s) => s.chooseBoardUpgrade);
  const up = save.board?.upgrade;
  if (!up) return null;
  const U = C.board.upgrade;
  const rung = C.ladder.rung as Record<string, string>;
  const options = up.taken ? [] : boardUpgradeOptionsOf(save);
  if (!up.taken && options.length === 0) return null;
  return (
    <section className="panel min-w-0 p-4 sm:p-5">
      <div className="card-head">
        <h2 className="card-title flex items-center gap-2">{U.title}<Hint label={U.title}>{U.body}</Hint></h2>
      </div>
      {up.taken ? (
        <p className="text-[15px] font-semibold text-ink">{rung[up.taken] ?? up.taken}</p>
      ) : (
        <ul>
          {options.map((o) => (
            <li key={o.id} className="flex min-h-12 items-center gap-3 py-1">
              <span className="min-w-0 flex-1 text-[15px] font-semibold leading-snug text-ink">{rung[o.item ?? o.id] ?? o.id}</span>
              <span className="text-[15px] tabular-nums text-sub">{formatMoney(o.cost, { compact: true })}</span>
              <Button variant="secondary" size="sm" onClick={() => choose(o.id)}>{U.pick}</Button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** The manager: contract and reputation, then the clubs managed once there is more than one. */
export function ManagerPanel({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const m = save.manager;
  if (!m) return null;
  return (
    <section className="panel min-w-0 p-4 sm:p-5">
      <BoardHead title={save.identity.managerName} />
      <dl>
        <Line label={C.board.contractLabel} value={C.board.contractValue(careerSeasonOf(save, m.contractUntil) + 1)} />
        <Line label={C.board.managerRep} value={Math.round(m.reputation)} />
      </dl>
      {m.spells.length > 1 ? (
        <ul className="mt-3 text-[15px] leading-snug text-sub">
          {m.spells.map((s, i) => (
            <li key={i} className="py-1">{C.board.spell(s.orgName, careerSeasonOf(save, s.fromSeason), s.toSeason !== undefined ? String(careerSeasonOf(save, s.toSeason) + 1) : C.board.now)}</li>
          ))}
        </ul>
      ) : null}
      {save.past ? <PastRecord p={save.past} C={C} /> : null}
    </section>
  );
}

/** What he won before the job, when the manager came from the player career. */
function PastRecord({ p, C }: { p: ManagerPast; C: CareerCopy }) {
  const P = C.board.past;
  const won = [[P.worlds, p.worlds], [P.majors, p.majors], [P.regionals, p.regionals]] as const;
  return (
    <div className="mt-4 border-t border-line pt-4">
      <h3 className="text-[15px] font-semibold text-ink">{P.title}</h3>
      <p className="mt-0.5 text-[15px] text-sub">{P.years(seasonLabelFor(p.from), seasonLabelFor(p.to))}</p>
      <dl className="mt-2">
        <Line label={P.peak} value={p.peak} />
        {won.filter(([, n]) => n > 0).map(([label, n]) => <Line key={label} label={label} value={n} />)}
      </dl>
      {p.clubs.length ? <p className="mt-2 text-[15px] leading-snug text-sub">{P.clubs}: {p.clubs.join(", ")}</p> : null}
    </div>
  );
}
