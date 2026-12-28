/** A car as a short line of text, for the league's room: what a friend sends is checked item by item before it is shown. */

import { BOOST_IDS, CAR_IDS, DECAL_IDS, FINISH_IDS, GOAL_IDS, ORG_DECALS_NOW, ORG_DECALS_PAST, PAINTS, SIDE_PAINTS, WHEEL_IDS, type CarConfig } from "./config";

const SEP = "|";
const MAX = 200;
/** The parts in the order they are written. A decal drawn with a club's crest needs the club, so it never travels. */
const PARTS: readonly [keyof CarConfig, readonly string[], "item" | "color"][] = [
  ["car", CAR_IDS, "item"],
  ["primary", SIDE_PAINTS.blue, "item"],
  ["secondary", PAINTS, "item"],
  ["finish", FINISH_IDS, "item"],
  ["decal", [...DECAL_IDS, ...ORG_DECALS_NOW, ...ORG_DECALS_PAST], "item"],
  ["wheels", WHEEL_IDS, "item"],
  ["wheelColor", PAINTS, "color"],
  ["boost", BOOST_IDS, "item"],
  ["boostColor", PAINTS, "color"],
  ["goal", GOAL_IDS, "item"],
  ["goalColor", PAINTS, "color"],
];

export const carCode = (car: CarConfig): string => PARTS.map(([k]) => car[k] ?? "").join(SEP);

/** Null for anything that is not a car this build knows. */
export function parseCar(code: unknown): CarConfig | null {
  if (typeof code !== "string" || code.length > MAX) return null;
  const parts = code.split(SEP);
  if (parts.length !== PARTS.length) return null;
  const out: Record<string, string | null> = {};
  for (const [i, [k, ids, kind]] of PARTS.entries()) {
    const v = parts[i];
    if (kind === "color" && v === "") out[k] = null;
    else if (ids.includes(v)) out[k] = v;
    else return null;
  }
  return out as unknown as CarConfig;
}
