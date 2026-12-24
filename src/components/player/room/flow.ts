import type { MoneyLine } from "@/engine/player/types";

export type Source = MoneyLine["k"] | "other";
export interface Flow {
  /** By size, the smallest folded into one. */
  in: { k: Source; v: number }[];
  out: { k: Source; v: number }[];
  /** The longest bar of the two sides. */
  top: number;
  since: { s: number; w: number } | null;
}

const ROWS = 5;

function side(sums: Map<MoneyLine["k"], number>, sign: 1 | -1): { k: Source; v: number }[] {
  const all = [...sums].map(([k, v]) => ({ k: k as Source, v: v * sign })).filter((x) => x.v > 0).sort((a, b) => b.v - a.v);
  if (all.length <= ROWS) return all;
  return [...all.slice(0, ROWS - 1), { k: "other", v: all.slice(ROWS - 1).reduce((a, x) => a + x.v, 0) }];
}

export interface Week {
  s: number;
  w: number;
  /** One line for each source. */
  rows: Pick<MoneyLine, "k" | "ref" | "v">[];
}

/** Paid to several people, or for several things, on one line. */
const ONE: readonly MoneyLine["k"][] = ["staff", "goal"];

/** The statement by week, the newest first. */
export function weeksOf(ledger: readonly MoneyLine[]): Week[] {
  const out: Week[] = [];
  for (const l of ledger) {
    let week = out[out.length - 1];
    if (!week || week.s !== l.s || week.w !== l.w) out.push((week = { s: l.s, w: l.w, rows: [] }));
    const ref = ONE.includes(l.k) ? undefined : l.ref;
    const same = week.rows.find((x) => x.k === l.k && x.ref === ref);
    if (same) same.v += l.v;
    else week.rows.push({ k: l.k, ref, v: l.v });
  }
  return out;
}

/** Where the money of the statement came from and where it went. */
export function flowOf(ledger: readonly MoneyLine[]): Flow {
  const got = new Map<MoneyLine["k"], number>();
  const spent = new Map<MoneyLine["k"], number>();
  for (const l of ledger) {
    const m = l.v > 0 ? got : spent;
    m.set(l.k, (m.get(l.k) ?? 0) + l.v);
  }
  const a = side(got, 1);
  const b = side(spent, -1);
  const last = ledger[ledger.length - 1];
  return { in: a, out: b, top: Math.max(1, a[0]?.v ?? 0, b[0]?.v ?? 0), since: last ? { s: last.s, w: last.w } : null };
}
