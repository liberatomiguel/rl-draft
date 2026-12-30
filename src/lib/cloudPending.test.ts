import { describe, expect, it } from "vitest";
import type { CloudSlotMeta, SlotBase } from "./careerCloud";
import { kindPending } from "./cloudPending";

const row = { careerId: "A", revision: 2 } as CloudSlotMeta;
const base: SlotBase = { careerId: "A", revision: 2, stamp: 10 };

describe("kindPending: does the home need the career stores", () => {
  it("no when there is nothing, or when both sides agree", () => {
    expect(kindPending([], [], [])).toBe(false);
    expect(kindPending([], [], [base])).toBe(false);
    expect(kindPending([10], [row], [base])).toBe(false);
  });
  it.each([
    ["a career only in the account", [], [row], []],
    ["one more in the account than here", [10], [row, { ...row, careerId: "B" }], [base]],
    ["a career only here", [10], [], []],
    ["played here since", [11], [row], [base]],
    ["written elsewhere since", [10], [{ ...row, revision: 3 }], [base]],
    ["deleted elsewhere", [10], [], [base]],
    ["deleted here", [], [row], [{ ...base, deleted: true }]],
    ["deleted elsewhere, another career with the same stamp", [10, 10], [row], [base, { ...base, careerId: "B" }]],
  ] as const)("yes: %s", (_n, stamps, rows, bases) => {
    expect(kindPending(stamps, rows, bases)).toBe(true);
  });
});
