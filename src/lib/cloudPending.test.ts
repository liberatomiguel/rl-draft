import { describe, expect, it } from "vitest";
import type { CloudSlotMeta, SlotBase } from "./careerCloud";
import { kindPending } from "./cloudPending";

const row = { careerId: "A", revision: 2 } as CloudSlotMeta;
const base: SlotBase = { careerId: "A", revision: 2, stamp: 10 };

describe("kindPending: does the home need the career stores", () => {
  it("no when there is nothing, when both sides agree, or when the account's career has no place here", () => {
    expect(kindPending([], [], [], 4)).toBe(false);
    expect(kindPending([], [], [base], 4)).toBe(false);
    expect(kindPending([10], [row], [base], 3)).toBe(false);
    expect(kindPending([10], [row, { ...row, careerId: "B" }], [base], 0)).toBe(false);
  });
  it.each([
    ["a career only in the account", [], [row], [], 4],
    ["a career only here", [10], [], [], 3],
    ["played here since", [11], [row], [base], 3],
    ["written elsewhere since", [10], [{ ...row, revision: 3 }], [base], 3],
    ["deleted elsewhere", [10], [], [base], 3],
    ["deleted here", [], [row], [{ ...base, deleted: true }], 0],
    ["deleted elsewhere, another career with the same stamp", [10, 10], [row], [base, { ...base, careerId: "B" }], 2],
  ] as const)("yes: %s", (_n, stamps, rows, bases, room) => {
    expect(kindPending(stamps, rows, bases, room)).toBe(true);
  });
});
