/**
 * A player's road drawn as one bar: where he is, where the cycle leaves him,
 * and the next points ahead, as far as his potential goes. Positions run 0..1. The cards print
 * the rounded overall, so the number N is reached at N − 0.5.
 */

export interface GrowthRoad {
  /** The filled part: what he holds today and at the cycle's end. */
  fill: number;
  /** The part the cycle adds (or takes). */
  move: { from: number; to: number; up: boolean };
  /** The next points ahead of him, within his potential. */
  marks: { point: number; at: number }[];
  /** Where the range of his potential starts; it runs to the end. */
  bandFrom: number;
}

/** The points a bar shows ahead: past these the numbers no longer fit a card. */
export const ROAD_POINTS = 3;

export function growthRoadOf({ now, end, band }: { now: number; end: number; band: { min: number; max: number } }): GrowthRoad {
  const shown = Math.round(now);
  const from = Math.min(shown - 0.5, end);
  const top = Math.min(band.max, Math.max(shown, Math.round(end)) + ROAD_POINTS);
  const to = Math.max(top > shown ? top : shown + 0.5, end);
  const at = (v: number) => Math.max(0, Math.min(1, (v - from) / (to - from)));
  const marks: GrowthRoad["marks"] = [];
  for (let n = shown + 1; n <= top; n++) marks.push({ point: n, at: at(n - 0.5) });
  return {
    fill: at(Math.min(now, end)),
    move: { from: at(Math.min(now, end)), to: at(Math.max(now, end)), up: end >= now },
    marks,
    bandFrom: band.max > shown ? at(Math.max(now, end, band.min - 0.5)) : 1,
  };
}
