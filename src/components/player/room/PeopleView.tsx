"use client";

import { STAFF, STAFF_IDS, type StaffId } from "@/config/playerCareer";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import type { PlayerCopy } from "@/content/playerCopy";
import { staffOpen, staffWage, weekMoney } from "@/engine/player/life";
import type { PlayerSave } from "@/engine/player/types";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { ItemArt } from "./ItemArt";
import { Lock } from "./Showroom";

function Hired({ C, s, id }: { C: PlayerCopy; s: PlayerSave; id: StaffId }) {
  return (
    <li className="flex min-w-0 items-center gap-4 py-3 first:pt-0 last:pb-0 sm:gap-5">
      <ItemArt id={id} className="size-20 shrink-0 sm:size-24" />
      <div className="min-w-0 flex-1">
        <h3 className="text-[17px] font-semibold leading-snug text-ink">{C.STAFF[id].n}</h3>
        <p className="mt-0.5 text-[15px] leading-snug text-sub">{C.STAFF[id].d}</p>
      </div>
      <div className="shrink-0 text-right">
        <div className="text-[15px] font-semibold tabular-nums text-ink">{formatMoney(staffWage(s, id))}</div>
        <Button size="sm" variant="ghost" className="-mr-2" onClick={() => (sfx.pick(), playerActions.fire(id))}>
          {C.LIFE.fire}
        </Button>
      </div>
    </li>
  );
}

export function PeopleView({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const on = STAFF_IDS.filter((id) => s.staff.includes(id));
  const off = STAFF_IDS.filter((id) => !s.staff.includes(id));
  return (
    <div className="space-y-4">
      {on.length ? (
        <section className="panel p-4 sm:p-5">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
            <h2 className="section-title">{C.ROOM.onStaff}</h2>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold tabular-nums leading-none text-ink">{formatMoney(weekMoney(s).staff)}</span>
              <span className="text-[15px] text-sub">{C.UI.perWeek}</span>
              <Hint label={C.ROOM.payroll}>{C.ROOM.perBlock}</Hint>
            </div>
          </div>
          <ul className="mt-4 divide-y divide-line">
            {on.map((id) => (
              <Hired key={id} C={C} s={s} id={id} />
            ))}
          </ul>
        </section>
      ) : null}
      {off.length ? (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-6">
          {off.map((id, i) => {
            const wide = i < (off.length === 5 ? 2 : off.length % 3 ? off.length : 0);
            const open = staffOpen(s, id);
            const wage = staffWage(s, id);
            const poor = s.me.money < wage * 2;
            return (
              <section
                key={id}
                className={cx(
                  "panel grid min-w-0 grid-cols-[5rem_minmax(0,1fr)] items-center gap-x-4 p-4 max-sm:grid-cols-[3.5rem_minmax(0,1fr)] max-sm:gap-x-3 max-sm:!py-2.5",
                  wide ? cx("sm:grid-cols-[8rem_minmax(0,1fr)]", off.length === 1 ? "sm:col-span-6" : "sm:col-span-3") : "sm:col-span-2 sm:flex sm:flex-col sm:items-stretch",
                )}
              >
                <ItemArt id={id} className={cx("size-20 max-sm:row-span-2 max-sm:size-14", wide ? "row-span-2 sm:size-32" : "sm:mx-auto sm:h-32 sm:w-full", !open && "opacity-60")} />
                <div className={wide ? "self-end" : "sm:mt-3"}>
                  <h3 className="text-[17px] font-semibold text-ink">{C.STAFF[id].n}</h3>
                  <p className="mt-0.5 text-[15px] leading-snug text-sub max-sm:text-[13px]">{C.STAFF[id].d}</p>
                </div>
                <div className="col-start-2 mt-auto flex min-h-11 items-end justify-between gap-3 pt-2 max-sm:min-h-0 max-sm:items-center max-sm:pt-0">
                  {open ? (
                    <>
                      <span className="text-[15px] tabular-nums text-ink">{C.TEAM.wage(wage)}</span>
                      <Button size="sm" disabled={poor} title={poor ? C.LIFE.hireNeed : undefined} onClick={() => (sfx.pick(), playerActions.hire(id))}>
                        {C.LIFE.hire}
                      </Button>
                    </>
                  ) : (
                    <Lock>{C.LIFE.chapter(STAFF[id].chapter)}</Lock>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
