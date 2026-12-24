import { describe, expect, it } from "vitest";
import type { MoneyLine } from "@/engine/player/types";
import { flowOf, weeksOf } from "./flow";

const line = (k: MoneyLine["k"], v: number, w = 1): MoneyLine => ({ s: 0, w, k, v });

describe("the statement by week", () => {
  it("keeps the order and adds each source once", () => {
    const w = weeksOf([line("staff", -50, 9), line("staff", -70, 9), line("wage", 900, 9), line("bonus", 40, 9), line("bonus", 40, 9), line("staff", -50, 8)]);
    expect(w.map((x) => x.w)).toEqual([9, 8]);
    expect(w[0].rows.map((x) => [x.k, x.v])).toEqual([["staff", -120], ["wage", 900], ["bonus", 80]]);
  });
});

describe("money in and out", () => {
  it("adds each source once, on its side, the largest first", () => {
    const f = flowOf([line("wage", 100, 9), line("gear", -400), line("wage", 100), line("prize", 900), line("staff", -50, 3)]);
    expect(f.in).toEqual([{ k: "prize", v: 900 }, { k: "wage", v: 200 }]);
    expect(f.out).toEqual([{ k: "gear", v: 400 }, { k: "staff", v: 50 }]);
    expect(f.top).toBe(900);
    expect(f.since).toEqual({ s: 0, w: 3 });
  });

  it("folds the smallest sources into one row and loses nothing", () => {
    const f = flowOf((["wage", "bonus", "prize", "content", "sponsor", "goal", "biz"] as const).map((k, i) => line(k, (i + 1) * 10)));
    expect(f.in).toHaveLength(5);
    expect(f.in[4].k).toBe("other");
    expect(f.in.reduce((a, x) => a + x.v, 0)).toBe(280);
  });

  it("is empty with no statement", () => {
    expect(flowOf([])).toEqual({ in: [], out: [], top: 1, since: null });
  });
});
