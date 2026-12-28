"use client";

/** The cars of a 3D match in liveries of their own (`MatchStage`'s `skins`): each goes on as soon as it is painted; until then the car wears its team's colours. */

import { useEffect, useMemo, useState } from "react";
import type { ViewerSkin } from "@/components/match/viewer/viewerApi";
import { onlineCar } from "@/engine/onlineGarage";
import type { CarLook } from "@/lib/garage/config";
import { onSide } from "@/lib/garage/look";
import { useProfileStore } from "@/store/profileStore";
import { liveryCanvas } from "@/lib/garage/engine";

export interface DressedCar {
  /** 0..2 blue's roster, 3..5 orange's. */
  car: number;
  look: CarLook;
  /** The body he drives; left out, the script's. */
  body?: ViewerSkin["body"];
  mine?: boolean;
}

export function useCarSkins(cars: readonly DressedCar[]): readonly ViewerSkin[] | undefined {
  const key = JSON.stringify(cars);
  const list = useMemo(() => JSON.parse(key) as DressedCar[], [key]);
  const [done, setDone] = useState<{ key: string; skins: ViewerSkin[] }>();
  useEffect(() => {
    let gone = false;
    void (async () => {
      const skins: ViewerSkin[] = [];
      // His own first; the rest in one go, so the stage is dressed twice at most.
      const order = [...list.filter((c) => c.mine), ...list.filter((c) => !c.mine)];
      const own = order.length - list.filter((c) => !c.mine).length;
      for (const [i, c] of order.entries()) {
        const livery = await liveryCanvas(c.look, c.mine).catch(() => null);
        if (gone) return;
        if (livery) skins.push({ car: c.car, ...(c.body ? { body: c.body } : {}), livery, finish: c.look.finish === "pearl" ? "gloss" : c.look.finish });
        if (i === own - 1 || i === order.length - 1) setDone({ key, skins: [...skins] });
      }
    })();
    return () => {
      gone = true;
    };
  }, [list, key]);
  return done?.key === key ? done.skins : undefined;
}

/** The account's car, once it has been in its garage. The same object while nothing on it changes. */
export function useOnlineLook(side: CarLook["team"] = "blue"): { look: CarLook; built: boolean } {
  const key = useProfileStore((s) => JSON.stringify(onSide(onlineCar(s, s.garage), side)));
  const built = useProfileStore((s) => s.garage !== undefined);
  return useMemo(() => ({ look: JSON.parse(key) as CarLook, built }), [key, built]);
}
/** The league's stage on this screen: his three cars are the account's (`first`: his side's first car). */
export function useOnlineSkins(first: 0 | 3 | null): readonly ViewerSkin[] | undefined {
  const { look, built } = useOnlineLook(first === 3 ? "orange" : "blue");
  return useCarSkins(built && first !== null ? [0, 1, 2].map((k) => ({ car: first + k, look, body: look.car })) : []);
}
