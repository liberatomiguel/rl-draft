import { deriveSeed } from "@/engine/career/seeds";
import { createRng, type Rng } from "@/lib/rng";

/** One stream per thing drawn, so nothing a player does moves another draw. */
export function rngOf(seed: number, tag: string): Rng {
  return createRng(deriveSeed(seed, `pc:${tag}`));
}

/** Linear between the points of a table; flat outside it. */
export function lerpTable(table: readonly (readonly [number, number])[], x: number): number {
  if (x <= table[0][0]) return table[0][1];
  for (let i = 1; i < table.length; i++) {
    const [x1, y1] = table[i];
    if (x <= x1) {
      const [x0, y0] = table[i - 1];
      return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
    }
  }
  return table[table.length - 1][1];
}

/** The value of the last row whose key is at or under x. */
export function stepTable(table: readonly (readonly [number, number])[], x: number): number {
  let out = table[0][1];
  for (const [k, v] of table) if (x >= k) out = v;
  return out;
}

export const round2 = (n: number): number => Math.round(n * 100) / 100 + 0; // never -0: JSON would lose it
export const clampN = (n: number, a: number, b: number): number => Math.min(b, Math.max(a, n));
