import { describe, expect, it } from "vitest";
import {
  CAREER_CLOUD_ROWS,
  baseFor,
  emptyBook,
  parseBook,
  planSync,
  withBase,
  withLocalDelete,
  type CloudSlotMeta,
  type LocalSlotInfo,
  type PlanInput,
  type SlotBase,
} from "./careerCloud";

const MAX = 5;
const local = (over: Partial<LocalSlotInfo> = {}): LocalSlotInfo => ({ careerId: "A", stamp: 100, seq: 7, saveVersion: MAX, ended: false, seasonIndex: 0, day: 0, ...over });
const cloud = (over: Partial<CloudSlotMeta> = {}): CloudSlotMeta => ({
  slot: 0,
  careerId: "A",
  saveVersion: MAX,
  seq: 7,
  revision: 3,
  savedAt: 100,
  updatedAt: 999,
  deviceId: "d",
  summary: {},
  ...over,
});
const base = (over: Partial<SlotBase> = {}): SlotBase => ({ careerId: "A", revision: 3, stamp: 100, ...over });

/** Four places, from the ones given by index. */
const four = <T,>(at: Record<number, T>): (T | null)[] => [0, 1, 2, 3].map((i) => at[i] ?? null);
const plan = (i: { local?: Record<number, LocalSlotInfo>; cloud?: Record<number, CloudSlotMeta>; base?: Record<number, SlotBase>; room?: number }) => {
  const local = four(i.local ?? {});
  return planSync({ local, cloud: four(i.cloud ?? {}), base: four(i.base ?? {}), maxSaveVersion: MAX, room: i.room ?? 4 - local.filter(Boolean).length });
};

describe("planSync: a career on one side only", () => {
  it("a record from before v2.4.12 whose row was given to another career: both are kept", () => {
    const other = { 0: cloud({ careerId: "B", revision: 9 }) };
    const p = plan({ local: { 0: local() }, cloud: other, base: { 0: base({ bySlot: true }) } });
    expect(p.steps.filter((x) => x.type.startsWith("delete"))).toEqual([]);
    expect(p.steps).toContainEqual({ type: "upload", slot: 0, row: 1, expectedRevision: null });
    expect(p.steps).toContainEqual({ type: "download", row: 0, slot: 1 });
    // Recorded by this build, the same picture is a delete elsewhere and a new career in its row.
    expect(plan({ local: { 0: local() }, cloud: other, base: { 0: base() } }).steps).toContainEqual({ type: "delete-local", slot: 0, row: 0 });
    // And an old record whose row is empty was a delete too.
    expect(plan({ local: { 0: local() }, base: { 0: base({ bySlot: true }) } }).steps).toEqual([{ type: "delete-local", slot: 0, row: 0 }]);
  });

  it("nothing anywhere: nothing to do; a record of a career gone from both is forgotten", () => {
    expect(plan({}).steps).toEqual([]);
    expect(plan({ base: { 1: base() } }).steps).toEqual([{ type: "record", row: 1, base: null }]);
  });

  it("only here: it goes to the row of its slot, or the first free one", () => {
    expect(plan({ local: { 2: local() } }).steps).toEqual([{ type: "upload", slot: 2, row: 2, expectedRevision: null }]);
    const taken = plan({ local: { 0: local() }, cloud: { 0: cloud({ careerId: "B" }) }, room: 0 });
    expect(taken.steps).toEqual([{ type: "upload", slot: 0, row: 1, expectedRevision: null }]);
    expect(taken.waiting).toBe(1);
  });

  it("only here, and the account is full: left as it is, and said", () => {
    const rows = { 0: cloud({ careerId: "B" }), 1: cloud({ careerId: "C" }), 2: cloud({ careerId: "D" }), 3: cloud({ careerId: "E" }) };
    const p = plan({ local: { 0: local() }, cloud: rows, room: 0 });
    expect(p).toMatchObject({ steps: [], unsaved: [0], waiting: 4 });
  });

  it("only here, agreed before and untouched since: deleted elsewhere. Played since: it goes back up", () => {
    expect(plan({ local: { 0: local() }, base: { 0: base() } }).steps).toEqual([{ type: "delete-local", slot: 0, row: 0 }]);
    expect(plan({ local: { 0: local() }, base: { 0: base({ stamp: 50 }) } }).steps).toEqual([{ type: "upload", slot: 0, row: 0, expectedRevision: null }]);
    expect(plan({ local: { 0: local() }, base: { 0: base({ deleted: true }) } }).steps).toEqual([{ type: "upload", slot: 0, row: 0, expectedRevision: null }]);
  });

  it("only in the account: it takes a free slot, the last played first, while there is a place", () => {
    const rows = { 1: cloud({ careerId: "B", savedAt: 100 }), 3: cloud({ careerId: "C", savedAt: 200 }) };
    expect(plan({ cloud: rows }).steps).toEqual([
      { type: "download", row: 3, slot: 3 },
      { type: "download", row: 1, slot: 1 },
    ]);
    const one = plan({ local: { 3: local({ careerId: "Z" }) }, cloud: rows, room: 1 });
    expect(one.steps).toEqual([
      { type: "upload", slot: 3, row: 0, expectedRevision: null },
      { type: "download", row: 3, slot: 0 },
    ]);
    expect(one.waiting).toBe(1);
    expect(plan({ cloud: rows, room: -2 })).toMatchObject({ steps: [], waiting: 2 });
  });

  it("deleted here: the account copy goes, even with no place; written since, it comes back", () => {
    expect(plan({ cloud: { 0: cloud() }, base: { 0: base({ deleted: true }) }, room: 0 }).steps).toEqual([{ type: "delete-cloud", row: 0, careerId: "A", revision: 3 }]);
    expect(plan({ cloud: { 0: cloud({ revision: 4 }) }, base: { 0: base({ deleted: true }) } }).steps).toEqual([{ type: "download", row: 0, slot: 0 }]);
  });

  it("a newer build's copy is neither brought down nor deleted", () => {
    const newer = cloud({ saveVersion: MAX + 1 });
    expect(plan({ cloud: { 0: newer }, base: { 0: base({ deleted: true }) } }).steps).toEqual([]);
    expect(plan({ local: { 0: local({ stamp: 150 }) }, cloud: { 0: newer }, base: { 0: base() } })).toMatchObject({ steps: [], newer: [0] });
  });
});

describe("planSync: the same career on both sides", () => {
  const both = (l: LocalSlotInfo, c: CloudSlotMeta, b?: SlotBase) => plan({ local: { 0: l }, cloud: { 0: c }, base: b ? { 0: b } : {} }).steps;
  const up = (expectedRevision: number) => ({ type: "upload", slot: 0, row: 0, expectedRevision });
  const down = { type: "download", row: 0, slot: 0 };

  it("unchanged, one side changed", () => {
    expect(both(local(), cloud(), base())).toEqual([]);
    expect(both(local({ stamp: 150 }), cloud(), base())).toEqual([up(3)]);
    expect(both(local(), cloud({ revision: 4, savedAt: 200 }), base())).toEqual([down]);
  });

  it.each([
    ["the account further along", local({ stamp: 150, day: 10 }), { day: 12 }, down],
    ["this device further along", local({ stamp: 150, seasonIndex: 2 }), { seasonIndex: 1, day: 300 }, up(4)],
    ["over beats going on", local({ stamp: 150, ended: true }), { seasonIndex: 3 }, up(4)],
    ["same place, the account played last", local({ stamp: 150 }), {}, down],
    ["same place, this device played last", local({ stamp: 300 }), {}, up(4)],
  ])("both changed, no question: %s", (_n, l, summary, expected) => {
    expect(both(l, cloud({ revision: 4, savedAt: 200, summary }), base())).toEqual([expected]);
  });

  it("no record: the very same copy is only remembered; a different one, the further wins", () => {
    expect(both(local(), cloud())).toEqual([{ type: "record", row: 0, base: { careerId: "A", revision: 3, stamp: 100 } }]);
    expect(both(local({ stamp: 150 }), cloud())).toEqual([up(3)]);
    expect(both(local({ seq: 8 }), cloud({ summary: { day: 4 } }))).toEqual([down]);
  });

  it("it is found wherever it sits", () => {
    const p = plan({ local: { 3: local() }, cloud: { 1: cloud() }, base: { 1: base() } });
    expect(p.steps).toEqual([]);
    expect(p.rowOf).toEqual([null, null, null, 1]);
  });
});

describe("planSync: two different careers never ask", () => {
  it("each takes a place: this one goes up, the other comes down", () => {
    expect(plan({ local: { 0: local() }, cloud: { 0: cloud({ careerId: "B" }) } }).steps).toEqual([
      { type: "upload", slot: 0, row: 1, expectedRevision: null },
      { type: "download", row: 0, slot: 1 },
    ]);
  });

  it("one career in two places is never doubled and never taken for a deletion", () => {
    // Two rows of one career: one is paired or brought down, the other is left alone.
    expect(plan({ local: { 0: local() }, cloud: { 0: cloud(), 1: cloud() }, base: { 0: base() } }).steps).toEqual([]);
    expect(plan({ cloud: { 0: cloud(), 1: cloud({ savedAt: 200 }) } }).steps).toEqual([{ type: "download", row: 1, slot: 1 }]);
    // The same file imported into a second slot: it stays, nothing is removed.
    expect(plan({ local: { 0: local(), 1: local() }, cloud: { 0: cloud() }, base: { 0: base() } }).steps).toEqual([]);
  });

  it("over every combination: nothing played here is removed or overwritten by another career", () => {
    const locals: (LocalSlotInfo | null)[] = [null, local(), local({ stamp: 150 }), local({ careerId: "B" })];
    const clouds: (CloudSlotMeta | null)[] = [null, cloud(), cloud({ revision: 4, savedAt: 200 }), cloud({ careerId: "B" }), cloud({ saveVersion: MAX + 1 })];
    const bases: (SlotBase | null)[] = [null, base(), base({ stamp: 50 }), base({ careerId: "B" }), base({ deleted: true }), base({ deleted: true, careerId: "B", revision: 4 })];
    for (const l0 of locals) for (const c0 of clouds) for (const c1 of clouds) for (const b0 of bases) for (const room of [0, 3]) {
      const input: PlanInput = { local: [l0, null, null, null], cloud: [c0, c1, null, null], base: [b0, null, null, null], maxSaveVersion: MAX, room };
      const why = JSON.stringify(input);
      for (const step of planSync(input).steps) {
        if (step.type === "delete-local") expect(b0?.stamp === l0?.stamp && b0?.careerId === l0?.careerId && !b0?.deleted, why).toBe(true);
        if (step.type === "delete-cloud") expect(b0?.deleted && b0.careerId === step.careerId && b0.revision === step.revision, why).toBe(true);
        if (step.type === "upload") {
          const row = input.cloud[step.row];
          expect(step.expectedRevision, why).toBe(row?.revision ?? null);
          if (row) expect(row.careerId, why).toBe(input.local[step.slot]!.careerId);
        }
        if (step.type === "download") {
          const here = input.local[step.slot];
          if (here) expect(here.careerId, why).toBe(input.cloud[step.row]!.careerId);
          else expect(room, why).toBeGreaterThan(0);
        }
      }
    }
  });
});

describe("the book", () => {
  const newId = () => "d-new";

  it.each([[null], [""], ["not json {"], ["42"], ["null"], ['"str"']])("parseBook(%j) gives an empty book with a new device id", (raw) => {
    expect(parseBook(raw, newId)).toEqual({ deviceId: "d-new", byCareer: true, users: {} });
  });

  it("marks the records of a book from before v2.4.12, and only those", () => {
    const users = { u1: { slots: [base()] } };
    const old = parseBook(JSON.stringify({ deviceId: "d", users }), newId);
    expect(baseFor(old, "u1", 0)).toEqual(base({ bySlot: true }));
    expect(baseFor(parseBook(JSON.stringify(old), newId), "u1", 0)).toEqual(base({ bySlot: true }));
    expect(baseFor(parseBook(JSON.stringify(withBase(old, "u1", 0, base())), newId), "u1", 0)).toEqual(base());
  });

  it("keeps a valid device id, replaces a missing / non-string / oversized one", () => {
    expect(parseBook(JSON.stringify({ deviceId: "mine", users: {} }), newId).deviceId).toBe("mine");
    expect(parseBook(JSON.stringify({ deviceId: 5 }), newId).deviceId).toBe("d-new");
    expect(parseBook(JSON.stringify({ deviceId: "" }), newId).deviceId).toBe("d-new");
    expect(parseBook(JSON.stringify({ deviceId: "x".repeat(65) }), newId).deviceId).toBe("d-new");
  });

  it("always gives four rows per user and drops malformed slots, keeping the delete mark", () => {
    const raw = JSON.stringify({
      deviceId: "d",
      byCareer: true,
      users: {
        u1: {
          slots: [
            { careerId: "A", revision: 2, stamp: 5, deleted: true },
            { careerId: 5, revision: 2, stamp: 5 },
            { careerId: "C", revision: "2", stamp: 5 },
            { careerId: "D", revision: 1, stamp: 1 },
          ],
        },
        u2: { slots: "nope" },
        u3: null,
        u4: {},
      },
    });
    const book = parseBook(raw, newId);
    expect(book.users.u1.slots).toEqual([{ careerId: "A", revision: 2, stamp: 5, deleted: true }, null, null, { careerId: "D", revision: 1, stamp: 1 }]);
    for (const u of ["u1", "u2", "u3", "u4"]) expect(book.users[u].slots).toHaveLength(CAREER_CLOUD_ROWS);
    expect(book.users.u2.slots).toEqual([null, null, null, null]);
  });

  it("does not carry unknown fields into a base", () => {
    const raw = JSON.stringify({ deviceId: "d", byCareer: true, users: { u: { slots: [{ careerId: "A", revision: 1, stamp: 1, extra: "x" }] } } });
    expect(parseBook(raw, newId).users.u.slots[0]).toEqual({ careerId: "A", revision: 1, stamp: 1 });
  });

  it("withBase sets one slot, creates the user, and does not mutate its input", () => {
    const b0 = emptyBook("d");
    const frozen = JSON.stringify(b0);
    const b1 = withBase(b0, "u", 1, base());
    expect(JSON.stringify(b0)).toBe(frozen);
    expect(b1.users.u.slots).toEqual([null, base(), null, null]);
    expect(baseFor(b1, "u", 1)).toEqual(base());
    expect(baseFor(b1, "u", 0)).toBeNull();
    expect(baseFor(b1, "nobody", 0)).toBeNull();
    const snapshot = JSON.stringify(b1);
    const b2 = withBase(b1, "u", 1, null);
    expect(JSON.stringify(b1)).toBe(snapshot);
    expect(b2.users.u.slots).toEqual([null, null, null, null]);
    expect(b2.deviceId).toBe("d");
  });

  describe("withLocalDelete", () => {
    const shared = () => {
      let b = emptyBook("d");
      b = withBase(b, "u1", 0, base());
      b = withBase(b, "u2", 0, base({ revision: 9 }));
      b = withBase(b, "u1", 1, base({ careerId: "B" }));
      return b;
    };

    it("signed in: marks only that account, in whatever row holds the career", () => {
      const b = shared();
      const frozen = JSON.stringify(b);
      const next = withLocalDelete(b, "A", "u1");
      expect(JSON.stringify(b)).toBe(frozen);
      expect(next.users.u1.slots[0]).toEqual({ ...base(), deleted: true });
      expect(next.users.u2.slots[0]).toEqual(base({ revision: 9 }));
      expect(next.users.u1.slots[1]).toEqual(base({ careerId: "B" }));
      expect(withLocalDelete(b, "B", "u1").users.u1.slots[1]).toEqual({ ...base({ careerId: "B" }), deleted: true });
    });

    it("never the wrong career, a user without a base, or an already marked base", () => {
      const b = shared();
      expect(withLocalDelete(b, "Z", "u1")).toEqual(b);
      expect(withLocalDelete(b, "A", "nobody")).toEqual(b);
      const marked = withLocalDelete(b, "A", "u1");
      expect(withLocalDelete(marked, "A", "u1")).toEqual(marked);
    });

    it("signed out with exactly one known account: marks that account", () => {
      const b = withBase(emptyBook("d"), "u1", 0, base());
      const frozen = JSON.stringify(b);
      expect(withLocalDelete(b, "A", null).users.u1.slots[0]).toEqual({ ...base(), deleted: true });
      expect(JSON.stringify(b)).toBe(frozen);
      expect(withLocalDelete(b, "B", null)).toEqual(b);
    });

    it("signed out with two accounts on record: nothing is marked", () => {
      const b = shared();
      expect(withLocalDelete(b, "A", null)).toEqual(b);
    });

    it("signed out with no account on record: nothing is marked", () => {
      expect(withLocalDelete(emptyBook("d"), "A", null)).toEqual(emptyBook("d"));
    });
  });
});
