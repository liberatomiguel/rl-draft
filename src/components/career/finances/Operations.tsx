"use client";

/**
 * An established org's operations on Finances, in place of the founded club's
 * upgrades: its facilities by level, its departments and the event camp, read
 * from the org catalogue (`orgOperationsOf`). Every action is the store's
 * founded action the catalogue maps onto, so prices and refusals are the engine's.
 */

import { useState } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import { ORG_DEPARTMENT_ROLE, nextLevelGearOf, orgOperationsOf, type OrgDepartment, type OrgFacility } from "@/engine/career/orgCatalogue";
import { sponsorFreeBootcampsOf } from "@/engine/career/sponsorDeals";
import type { CareerSave, StaffId } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { useCareerStore } from "@/store/careerStore";
import { backerLineOf, bootcampRefusalOf, gearRefusalOf } from "@/store/careerFlow";
import { dateOfDay } from "@/components/career/careerUi";
import { formatDateTiny } from "@/components/career/dateText";
import { RungIcon } from "@/components/career/ladder/LadderParts";
import { BoardHead } from "@/components/ui/BoardHead";
import { Button } from "@/components/ui/Button";
import { CheckIcon, HqIcon, PcIcon } from "@/components/ui/icons";
import { Modal } from "@/components/ui/Modal";
import { campEffectOf, departmentEffectOf, facilityEffectNowOf, facilityNextEffectOf, orgItemNameOf } from "./operationsView";
import { refusalTextOf } from "./refusals";
import { RowState, UpgradeRow } from "./UpgradeRow";

const compact = (n: number) => formatMoney(n, { compact: true });

export function OperationsBoard({ save, C, primaryAllowed }: { save: CareerSave; C: CareerCopy; primaryAllowed: boolean }) {
  const buyGear = useCareerStore((s) => s.buyGear);
  const setStaff = useCareerStore((s) => s.setStaff);
  const setPsychologist = useCareerStore((s) => s.setPsychologist);
  const runBootcamp = useCareerStore((s) => s.runBootcamp);
  const [release, setRelease] = useState<OrgDepartment | null>(null);

  const ops = orgOperationsOf(save, { floor: backerLineOf(save).floor });
  if (!ops) return null;
  const O = C.orgmode.ops;
  const G = C.orgmode.org;
  const K = C.finances.desk;
  const ended = save.phase === "ended";
  const fin = save.finances;
  const confidence = Math.round(save.board?.confidence ?? 0);
  const freeLeft = Math.max(0, sponsorFreeBootcampsOf(save.sponsor) - fin.freeBootcampsUsedThisSeason);
  // One filled button on the screen: the cheapest facility level the board signs now.
  const buyable = ops.facilities.filter((f) => f.next?.state === "available" && !gearRefusalOf(save, nextLevelGearOf(fin.gear, f.id)!));
  const primaryId = primaryAllowed && !ended ? ([...buyable].sort((a, b) => a.next!.price - b.next!.price)[0]?.id ?? null) : null;

  const setDepartment = (d: OrgDepartment, on: boolean) => {
    const role = ORG_DEPARTMENT_ROLE[d.id];
    if (role === "psychologist") setPsychologist(on);
    else setStaff(role as StaffId, on);
  };

  const facilityRow = (f: OrgFacility) => {
    const next = f.next;
    const gear = nextLevelGearOf(fin.gear, f.id);
    const refusal = !next || !gear || ended ? null : gearRefusalOf(save, gear);
    const canBuy = Boolean(next && next.state === "available" && !refusal && !ended);
    const blocked =
      next?.state === "needsApproval" && next.confidence !== null ? O.needs(next.confidence, confidence)
      : next?.state === "frozen" ? O.frozen
      : next?.state === "cantAfford" ? O.cantAfford
      : refusal ? refusalTextOf(C, refusal)
      : null;
    return (
      <UpgradeRow
        key={f.id}
        icon={f.id === "trainingCentre" ? <PcIcon /> : <HqIcon />}
        name={orgItemNameOf(C, f.id)}
        steps={{ level: f.level, max: f.maxLevel }}
        effect={next ? (f.maxLevel > 1 ? G.nextLine(next.level, facilityNextEffectOf(C, f)) : facilityNextEffectOf(C, f)) : facilityEffectNowOf(C, f)}
        note={blocked ?? (next && next.upkeep > 0 ? K.upkeep(compact(next.upkeep)) : null)}
        noteTone={blocked ? "text-sub" : undefined}
        price={next ? compact(next.price) : null}
        action={
          next ? (
            <Button variant={primaryId === f.id ? "primary" : "secondary"} size="sm" full disabled={!canBuy} onClick={() => gear && buyGear(gear)}>{O.buy}</Button>
          ) : (
            <RowState icon={<CheckIcon />}>{G.complete}</RowState>
          )
        }
      />
    );
  };

  const departmentRow = (d: OrgDepartment) => (
    <UpgradeRow
      key={d.id}
      icon={<RungIcon id={ORG_DEPARTMENT_ROLE[d.id]} />}
      name={orgItemNameOf(C, d.id)}
      effect={departmentEffectOf(C, d.id)}
      price={compact(d.weekly)}
      unit={O.weekly}
      action={
        ended ? null : d.staffed ? (
          <Button variant="ghost" size="sm" full onClick={() => setRelease(d)}>{O.release}</Button>
        ) : (
          <Button size="sm" full onClick={() => setDepartment(d, true)}>{O.hire}</Button>
        )
      }
    />
  );

  const campRow = () => {
    const camp = ops.camp;
    if (!camp) return null;
    const refusal = ended ? "blocked" : bootcampRefusalOf(save);
    const until = fin.bootcampUntil;
    const idle = camp.note !== "active" && camp.note !== "used";
    return (
      <UpgradeRow
        icon={<RungIcon id="bootcamp2" />}
        name={orgItemNameOf(C, camp.id)}
        effect={campEffectOf(C)}
        note={idle && refusal ? refusalTextOf(C, refusal) : null}
        price={idle ? (freeLeft > 0 ? C.common.free : compact(camp.price)) : null}
        base={idle && freeLeft > 0 ? compact(camp.price) : null}
        action={
          camp.note === "active" ? <RowState icon={<CheckIcon />}>{until ? C.toolbox.until(formatDateTiny(C.dates, dateOfDay(until.seasonIndex, until.day, save))) : C.toolbox.active}</RowState>
          : camp.note === "used" ? <RowState>{O.campUsed}</RowState>
          : ended ? null
          : <Button size="sm" full disabled={Boolean(refusal)} onClick={runBootcamp}>{K.run}</Button>
        }
      />
    );
  };

  // The board reads top down: what can still be built, the staff, then what is complete.
  const open = ops.facilities.filter((f) => f.next);
  const complete = ops.facilities.filter((f) => !f.next);
  const vacant = ops.departments.filter((d) => !d.staffed);
  const staffed = ops.departments.filter((d) => d.staffed);

  return (
    <section id="career-operations" data-tour="finances-progress" className="panel min-w-0 scroll-mt-24 p-4 sm:p-5">
      <BoardHead title={O.title} className="!mb-1" />
      <ul>
        {open.map(facilityRow)}
        {vacant.map(departmentRow)}
        {campRow()}
        {staffed.map(departmentRow)}
        {complete.map(facilityRow)}
      </ul>
      <Modal
        open={Boolean(release)}
        title={release ? O.releaseTitle(orgItemNameOf(C, release.id)) : ""}
        onClose={() => setRelease(null)}
        actions={
          <>
            <Button variant="ghost" onClick={() => setRelease(null)}>{O.keep}</Button>
            <Button
              variant="danger"
              onClick={() => {
                if (release) setDepartment(release, false);
                setRelease(null);
              }}
            >
              {O.releaseConfirm}
            </Button>
          </>
        }
      >
        {release ? <p className="text-[15px] leading-snug text-sub">{O.releaseBody(compact(release.perSplit), compact(release.weekly))}</p> : null}
      </Modal>
    </section>
  );
}
