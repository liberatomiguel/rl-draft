"use client";

/** The cars of a 3D match in liveries of their own (`MatchStage`'s `skins`): each goes on as soon as it is painted; until then the car wears its team's colours. */

import { useEffect, useMemo, useState } from "react";
import type { ViewerSkin } from "@/components/match/viewer/viewerApi";
import { onlineCar } from "@/engine/onlineGarage";
import type { CarLook } from "@/lib/garage/config";
import { parseCar } from "@/lib/garage/code";
import { onSide, strangerLook } from "@/lib/garage/look";
import { useProfileStore } from "@/store/profileStore";
import { liveryCanvas } from "@/lib/garage/engine";

export interface DressedCar {
  /** 0..2 blue's roster, 3..5 orange's. */
  car: number;
  look: CarLook;
  /** The body he drives; left out, the script's. */
  body?: ViewerSkin["body"];
  mine?: boolean;
  /** Somebody built it: its wheels, boost and goal explosion are his too. A team's car and a dealt one keep the stage's. */
  built?: boolean;
}

/** What the stage draws beside the livery: the finish, and the items of a car somebody built. */
export function skinItems({ look, built }: Pick<DressedCar, "look" | "built">): Omit<ViewerSkin, "car" | "body" | "livery"> {
  const { finish, wheels, wheelColor, boost, boostColor, goal, goalColor } = look;
  return built ? { finish, wheels, wheelColor, boost, boostColor, goal, goalColor } : { finish };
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
        if (livery) skins.push({ car: c.car, ...(c.body ? { body: c.body } : {}), livery, ...skinItems(c) });
        if (i === own - 1 || i === order.length - 1) setDone({ key, skins: [...skins] });
      }
    })();
    return () => {
      gone = true;
    };
  }, [list, key]);
  return done?.key === key ? done.skins : undefined;
}

/** The account's car. The same object while nothing on it changes. */
export function useOnlineLook(side: CarLook["team"] = "blue"): CarLook {
  const key = useProfileStore((s) => JSON.stringify(onSide(onlineCar(s, s.garage), side)));
  return useMemo(() => JSON.parse(key) as CarLook, [key]);
}
/** A league seat's car: the one its friend built, else one dealt from the seat's name (a bot, or a page from before the cars). */
export function seatLook(seat: { id: string; name: string; car?: string }, side: CarLook["team"]): CarLook {
  const car = parseCar(seat.car);
  return car ? onSide(car, side) : strangerLook(`${seat.id}:${seat.name}`, side);
}
/** A league's stage: each side's three cars are its seat's, the same on every screen (#440). `mine`: this screen's seat, dressed first. */
export function useSeatSkins(blue: { id: string; name: string; car?: string }, orange: { id: string; name: string; car?: string }, mine: 0 | 1 | null): readonly ViewerSkin[] | undefined {
  return useCarSkins(
    [blue, orange].flatMap((seat, side) => {
      const look = seatLook(seat, side ? "orange" : "blue");
      return [0, 1, 2].map((k) => ({ car: side * 3 + k, look, body: look.car, mine: mine === side, built: parseCar(seat.car) !== null }));
    }),
  );
}
