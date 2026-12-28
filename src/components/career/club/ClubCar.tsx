"use client";

/** The club's car in the 3D matches: its decal, and how it is earned. */

import type { CareerCopy } from "@/content/careerCopy";
import { clubDecalEarned } from "@/engine/career/clubCar";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { useProfileStore } from "@/store/profileStore";
import { clubLook } from "@/components/career/event/useCareerSkins";
import { LookStill } from "@/components/garage/Car";
import { BoardHead } from "@/components/ui/BoardHead";
import { CheckIcon, LockIcon } from "@/components/ui/icons";
import { Panel } from "@/components/ui/Panel";
import { useMemo } from "react";

export function ClubCar({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const earned = clubDecalEarned(save, useProfileStore((s) => s.careerMarks));
  const { identity } = save;
  const look = useMemo(() => clubLook({ identity }, "orange"), [identity]);
  const Icon = earned ? CheckIcon : LockIcon;
  return (
    <Panel className="p-4 sm:p-5">
      <BoardHead title={C.club.car.title} />
      <LookStill look={look} className={cx("mx-auto w-full max-w-sm", !earned && "opacity-50")} />
      <p className="mt-2 flex items-start gap-2 text-[15px] leading-snug text-sub">
        <Icon className={cx("mt-0.5 size-4 shrink-0", earned && "text-good")} />
        {earned ? C.club.car.on : C.club.car.off}
      </p>
    </Panel>
  );
}
