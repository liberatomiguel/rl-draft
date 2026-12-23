"use client";

/** A founded club's upgrades: equipment, bootcamps and staff in one list, what can be bought now first. */

import { Fragment, useState, type ReactNode } from "react";
import { CAREER_STAFF } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { careerNewSummary, toolboxNewKey, type ToolboxItemId } from "@/engine/career/careerNew";
import { staffOn, staffPerSplitFor, weeklyOf } from "@/engine/career/economy";
import type { LadderRungId } from "@/engine/career/ladder";
import type { CareerSave, StaffId } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { gearBlockerOf, toolboxOf, toolboxRefusalOf, type ToolboxItem } from "@/store/careerHq";
import { useCareerStore } from "@/store/careerStore";
import { dateOfDay } from "@/components/career/careerUi";
import { formatDateTiny } from "@/components/career/dateText";
import { RungIcon } from "@/components/career/ladder/LadderParts";
import { BoardHead } from "@/components/ui/BoardHead";
import { Button } from "@/components/ui/Button";
import { CheckIcon, LockIcon } from "@/components/ui/icons";
import { NewTag } from "@/components/ui/NewDot";
import { refusalTextOf } from "./refusals";
import { RowState, UpgradeRow } from "./UpgradeRow";

const SHOWN = 6;
const compact = (n: number) => formatMoney(n, { compact: true });
const RUNG_OF: Record<ToolboxItemId, LadderRungId> = {
  peripherals: "peripherals",
  monitors: "monitors",
  pcs: "pcs",
  perfCenter: "perfCenter",
  bootcamp1: "bootcamp1",
  bootcamp2: "bootcamp2",
  psych: "psychologist",
};

/** What can be acted on, then what comes next, then what is done. */
const RANK = { open: 0, on: 1, next: 2, locked: 3, owned: 4 } as const;
interface Row { key: string; rank: number; gate: number; node: ReactNode }

export function UpgradesBoard({ save, C, primaryAllowed }: { save: CareerSave; C: CareerCopy; primaryAllowed: boolean }) {
  const buyGear = useCareerStore((s) => s.buyGear);
  const setPsychologist = useCareerStore((s) => s.setPsychologist);
  const setStaff = useCareerStore((s) => s.setStaff);
  const runBootcamp = useCareerStore((s) => s.runBootcamp);
  const [all, setAll] = useState(false);
  const K = C.finances.desk;
  const T = C.toolbox;
  const E = C.orgmode.org;
  const fresh = careerNewSummary(save).keys;
  const ended = save.phase === "ended";
  const gate = (n: number) => <RowState icon={<LockIcon />}>{K.reputation(n)}</RowState>;
  const dismiss = (off: () => void) => (ended ? null : <Button variant="ghost" size="sm" full onClick={off}>{K.dismiss}</Button>);

  const toolRow = (item: ToolboxItem): Row => {
    const isNew = fresh.has(toolboxNewKey(item.id));
    const base = { icon: <RungIcon id={RUNG_OF[item.id]} />, name: C.ladder.rung[RUNG_OF[item.id]], tag: isNew ? <NewTag>{T.newTag}</NewTag> : null };
    const refusal = item.status === "buyable" ? toolboxRefusalOf(save, item.id) : null;
    const note = refusal ? refusalTextOf(C, refusal) : null;
    const locked = item.status === "locked";

    if (item.kind === "psychologist") {
      const on = item.status === "owned";
      return {
        key: item.id,
        rank: on ? RANK.on : locked ? RANK.locked : RANK.open,
        gate: item.repGate,
        node: (
          <UpgradeRow
            {...base}
            effect={E.deptEffect.deptPsychology(item.stats?.clutch ?? 0, item.stats?.consistency ?? 0)}
            note={note}
            price={compact(item.weekly)}
            unit={C.orgmode.ops.weekly}
            quiet={locked}
            action={locked ? gate(item.repGate) : on ? dismiss(() => setPsychologist(false)) : <Button size="sm" full disabled={ended || Boolean(refusal)} onClick={() => setPsychologist(true)}>{T.hire}</Button>}
          />
        ),
      };
    }

    if (item.kind === "bootcamp") {
      const running = item.status === "active";
      const until = item.duration.kind === "until" ? formatDateTiny(C.dates, dateOfDay(item.duration.seasonIndex, item.duration.day, save)) : null;
      return {
        key: item.id,
        rank: running || item.status === "used" ? RANK.on : locked ? RANK.locked : RANK.open,
        gate: item.repGate,
        node: (
          <UpgradeRow
            {...base}
            effect={K.campEffect(String(item.ratingEdge))}
            note={note}
            price={running || item.status === "used" ? null : item.free ? C.common.free : compact(item.price)}
            base={item.free && item.status === "buyable" ? compact(item.listPrice) : null}
            quiet={locked}
            action={
              locked ? gate(item.repGate)
              : running ? <RowState icon={<CheckIcon />}>{until ? T.until(until) : T.active}</RowState>
              : item.status === "used" ? <RowState>{T.used}</RowState>
              : <Button size="sm" full disabled={ended || Boolean(refusal)} onClick={runBootcamp}>{K.run}</Button>
            }
          />
        ),
      };
    }

    const owned = item.status === "owned";
    const blocker = item.status === "queued" ? gearBlockerOf(save, item.id) : null;
    const open = item.status === "buyable";
    return {
      key: item.id,
      rank: owned ? RANK.owned : open ? RANK.open : blocker ? RANK.next : RANK.locked,
      gate: item.repGate,
      node: (
        <UpgradeRow
          {...base}
          effect={E.levelEffect(item.trainingPct, item.buffLevels, item.ratingEdge)}
          note={note ?? (!owned && item.weekly > 0 ? K.upkeep(compact(item.weekly)) : null)}
          price={owned ? null : compact(item.price)}
          base={open && item.price < item.listPrice ? compact(item.listPrice) : null}
          quiet={!open}
          action={
            owned ? <RowState icon={<CheckIcon />}>{K.owned}</RowState>
            : open ? <Button variant={primaryAllowed && !refusal ? "primary" : "secondary"} size="sm" full disabled={ended || Boolean(refusal)} onClick={() => buyGear(item.id as Parameters<typeof buyGear>[0])}>{T.buy}</Button>
            : blocker ? <RowState>{T.after(C.ladder.rung[RUNG_OF[blocker]])}</RowState>
            : gate(item.repGate)
          }
        />
      ),
    };
  };

  const staffRow = (id: StaffId): Row => {
    const role = CAREER_STAFF.roles[id];
    const on = staffOn(save.finances.gear, id);
    const locked = !on && save.reputation < role.repGate;
    return {
      key: id,
      rank: on ? RANK.on : locked ? RANK.locked : RANK.open,
      gate: role.repGate,
      node: (
        <UpgradeRow
          icon={<RungIcon id={id} />}
          name={C.finances.staff[id].title}
          effect={C.finances.staff[id].desc}
          price={compact(weeklyOf(staffPerSplitFor(id, save.clock.seasonIndex)))}
          unit={C.orgmode.ops.weekly}
          quiet={locked}
          action={locked ? gate(role.repGate) : on ? dismiss(() => setStaff(id, false)) : <Button size="sm" full disabled={ended} onClick={() => setStaff(id, true)}>{T.hire}</Button>}
        />
      ),
    };
  };

  const rows = [...toolboxOf(save).filter((i) => i.status !== "superseded").map(toolRow), ...CAREER_STAFF.order.map(staffRow)].sort((a, b) => a.rank - b.rank || a.gate - b.gate);
  // Everything that can be bought or let go stays in sight; the rest waits behind "Show more".
  const shown = all ? rows.length : Math.max(SHOWN, rows.filter((r) => r.rank <= RANK.on).length);

  return (
    <section id="career-ladder" data-tour="finances-progress" className="panel scroll-mt-24 p-4 sm:p-5">
      <BoardHead title={C.nav.upgrades} right={<span className="text-[13px] tabular-nums text-sub">{K.reputation(Math.round(save.reputation))}</span>} className="!mb-1" />
      <ul>{rows.slice(0, shown).map((r) => <Fragment key={r.key}>{r.node}</Fragment>)}</ul>
      {rows.length > shown || all ? (
        <Button variant="ghost" size="sm" className="-ml-3.5 mt-1" aria-expanded={all} onClick={() => setAll((v) => !v)}>{all ? C.achievements.showLess : C.common.showMore}</Button>
      ) : null}
    </section>
  );
}
