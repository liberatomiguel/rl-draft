"use client";

/** Player Career: himself. Who he is and what his game asks for, the training, the mechanics, the card that inspires him, and his career. */

import type { PlayerCopy } from "@/content/playerCopy";
import { MENTOR_FROM } from "@/engine/player/programs";
import type { PlayerSave } from "@/engine/player/types";
import { Tabs } from "@/components/ui/Tabs";
import { cx } from "@/lib/util";
import { InspirationView } from "./Mentor";
import { Attributes } from "./profile/Attributes";
import { CareerView } from "./profile/Career";
import { ProfileLead } from "./profile/Lead";
import { MechanicsView } from "./profile/Mechanics";
import { InspirationBoard, StyleBoard } from "./profile/Style";
import { TrainingView } from "./profile/Training";
import { useTrain } from "./profile/useTrain";
import { go, viewOf } from "./shared";

const VIEWS = ["overview", "training", "mechanics", "inspiration", "career"] as const;
type View = (typeof VIEWS)[number];
/** Links from before the views were named like this. */
const OLD: Record<string, View> = { skills: "overview", legacy: "career" };

export function PlayerArea({ C, s, view }: { C: PlayerCopy; s: PlayerSave; view: string }) {
  const train = useTrain(C, s);
  const inspires = s.path.ch >= MENTOR_FROM;
  const views = VIEWS.filter((x) => x !== "inspiration" || inspires);
  const v = viewOf(OLD[view] ?? view, views);
  return (
    <div className="space-y-4">
      <Tabs label={C.NAV.player} items={views.map((x) => ({ value: x, label: C.SELF.tabs[x] }))} value={v} onChange={(x) => go("player", x === "overview" ? "" : x)} />
      {v === "training" ? (
        <TrainingView C={C} s={s} train={train} />
      ) : v === "mechanics" ? (
        <MechanicsView C={C} s={s} train={train} />
      ) : v === "inspiration" ? (
        <InspirationView C={C} s={s} />
      ) : v === "career" ? (
        <CareerView C={C} s={s} />
      ) : (
        <>
          <ProfileLead C={C} s={s} train={train} />
          <Attributes C={C} s={s} train={train} />
          <div className={cx("grid grid-cols-[minmax(0,1fr)] items-start gap-4", inspires && "lg:grid-cols-[minmax(0,1fr)_21.5rem]")}>
            <StyleBoard C={C} s={s} />
            {inspires ? <InspirationBoard C={C} s={s} /> : null}
          </div>
        </>
      )}
      {train.stage}
    </div>
  );
}
