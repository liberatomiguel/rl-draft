/**
 * v2.3.11 (#400): the career on a browser with two tabs open, or with no room
 * left. Each "tab" is a fresh copy of the store modules on one shared stand-in
 * localStorage; a write reaches the other tab through its `storage` listener,
 * unless the test holds the events back (a frozen tab gets none).
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { CreateCareerInput } from "./careerFlow";

vi.mock("@/lib/analytics", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/analytics")>()),
  trackEvent: () => {},
}));

const KEY = "rocket-draft:career:v1";
const INPUT: CreateCareerInput = {
  identity: {
    orgName: "Immutable",
    abbrev: "IMM",
    managerName: "Bot",
    country: "BR",
    region: "SAM",
    crestId: "shield",
    colors: { primary: "#f97316", secondary: "#fde68a" },
    buffType: "consistency",
  },
  difficulty: "normal",
  rosterKey: "balanced",
};

const data = new Map<string, string>();
let full = false;
let writes = 0;

interface Tab {
  career: typeof import("./careerStore");
  profile: typeof import("./profileStore");
  health: typeof import("./saveHealth");
  /** The other tab wrote `key`. */
  storage: (key: string) => void;
  /** The player comes back to this tab. */
  show: () => void;
}

async function openTab(): Promise<Tab> {
  const on: Record<string, ((e: unknown) => void)[]> = {};
  const add = (type: string, cb: (e: unknown) => void) => void (on[type] ??= []).push(cb);
  const localStorage = {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => {
      if (full) throw Object.assign(new Error("full"), { name: "QuotaExceededError" });
      writes += 1;
      data.set(k, v);
    },
    removeItem: (k: string) => void data.delete(k),
  };
  vi.stubGlobal("localStorage", localStorage);
  vi.stubGlobal("window", { localStorage, addEventListener: add, removeEventListener: () => {}, location: { hostname: "localhost", href: "http://localhost/", pathname: "/" } });
  vi.stubGlobal("document", { visibilityState: "visible", addEventListener: add, removeEventListener: () => {} });
  vi.resetModules();
  const career = await import("./careerStore");
  const profile = await import("./profileStore");
  const health = await import("./saveHealth");
  return {
    career,
    profile,
    health,
    storage: (key) => (on.storage ?? []).forEach((cb) => cb({ key })),
    show: () => (on.visibilitychange ?? []).forEach((cb) => cb({})),
  };
}

const store = (tab: Tab) => tab.career.useCareerStore;
const dayOf = (tab: Tab, slot: number) => store(tab).getState().slots[slot]?.clock.day ?? null;
const onDisk = () => (JSON.parse(data.get(KEY)!) as { state: { slots: ({ clock: { day: number }; identity: { orgName: string } } | null)[]; activeSlot: number | null } }).state;
const tick = () => new Promise<void>((r) => setTimeout(r, 0));
const play = (tab: Tab, days: number) => {
  for (let i = 0; i < days; i++) {
    store(tab).setState({ scrimPlayback: null }); // R471: a week with a scrim always runs, and the clock waits for its playback
    store(tab).getState().advanceDay();
  }
};

beforeEach(() => {
  data.clear();
  full = false;
  writes = 0;
});

describe("two tabs on one career", () => {
  it("a tab that missed everything does not write its old copy over the other tab's days", async () => {
    const a = await openTab();
    store(a).getState().createCareer(0, INPUT, 77);
    const b = await openTab();
    expect(dayOf(b, 0)).toBe(dayOf(a, 0));
    play(a, 4);
    const ahead = dayOf(a, 0)!;
    expect(dayOf(b, 0)).toBeLessThan(ahead);

    play(b, 1); // the stale click
    expect(onDisk().slots[0]!.clock.day).toBe(ahead);
    await tick();
    expect(dayOf(b, 0)).toBe(ahead);
    expect(store(b).getState().activeSlot).toBe(0);
    play(b, 1); // and from here on it plays the real career
    expect(onDisk().slots[0]!.clock.day).toBe(dayOf(b, 0));
    expect(dayOf(b, 0)).toBeGreaterThan(ahead);
  });

  it("follows the other tab as it writes and when the player comes back, without writing anything itself", async () => {
    const a = await openTab();
    store(a).getState().createCareer(0, INPUT, 77);
    const b = await openTab();
    play(a, 2);
    writes = 0;
    b.storage(KEY);
    expect(dayOf(b, 0)).toBe(dayOf(a, 0));
    play(a, 1);
    const mine = writes;
    b.show();
    expect(dayOf(b, 0)).toBe(dayOf(a, 0));
    expect(writes).toBe(mine);
  });

  it("two careers played in two tabs are both kept, and each tab keeps its own open", async () => {
    const a = await openTab();
    store(a).getState().createCareer(0, INPUT, 77);
    const b = await openTab();
    store(b).getState().createCareer(1, { ...INPUT, identity: { ...INPUT.identity, orgName: "Second" } }, 78);
    play(a, 3); // a never heard of slot 1
    await tick();
    expect(onDisk().slots[1]!.identity.orgName).toBe("Second");
    expect(onDisk().slots[0]!.clock.day).toBe(dayOf(a, 0));
    b.storage(KEY);
    expect(dayOf(b, 0)).toBe(dayOf(a, 0));
    expect(store(b).getState().activeSlot).toBe(1);
    expect(store(a).getState().activeSlot).toBe(0);
  });

  it("a career deleted in one tab stays deleted and closes in the other", async () => {
    const a = await openTab();
    store(a).getState().createCareer(0, INPUT, 77);
    const b = await openTab();
    store(a).getState().deleteSlot(0);
    play(b, 1);
    expect(onDisk().slots[0]).toBeNull();
    await tick();
    expect(store(b).getState().slots[0]).toBeNull();
    expect(store(b).getState().activeSlot).toBeNull();
  });

  it("a tab that comes back takes over the profile the other one saved", async () => {
    const a = await openTab();
    a.profile.useProfileStore.getState().grantXp(100);
    const b = await openTab();
    a.profile.useProfileStore.getState().grantXp(250);
    const xp = a.profile.useProfileStore.getState().xp;
    expect(b.profile.useProfileStore.getState().xp).toBeLessThan(xp);
    b.show();
    expect(b.profile.useProfileStore.getState().xp).toBe(xp);
  });

  it("the bytes on disk are what plain JSON gives", async () => {
    const a = await openTab();
    store(a).getState().createCareer(1, INPUT, 77);
    play(a, 2);
    const { slots, activeSlot, achievements } = store(a).getState();
    expect(data.get(KEY)).toBe(JSON.stringify({ state: { slots, activeSlot, achievements }, version: 3 }));
  });
});

describe("no room left", () => {
  it("the career goes on, the failure is known, and the first write that fits clears it", async () => {
    const a = await openTab();
    store(a).getState().createCareer(0, INPUT, 77);
    const start = dayOf(a, 0)!;
    full = true;
    a.profile.useProfileStore.getState().grantXp(70);
    play(a, 3);
    const xp = a.profile.useProfileStore.getState().xp;
    expect(a.health.saveFailing("profile")).toBe(true);
    expect(dayOf(a, 0)).toBeGreaterThan(start);
    expect(store(a).getState().lastError).toBeNull();
    expect(a.health.saveFailing("career")).toBe(true);
    expect(onDisk().slots[0]!.clock.day).toBe(start);
    a.show(); // the older copy on disk is not "another tab"
    expect(dayOf(a, 0)).toBeGreaterThan(start);
    full = false;
    play(a, 1);
    expect(a.health.useSaveHealth.getState().failing).toEqual({});
    expect(JSON.parse(data.get("rocket-draft:profile:v1")!).state.xp).toBeGreaterThanOrEqual(xp); // the profile's owed write went too
    expect(onDisk().slots[0]!.clock.day).toBe(dayOf(a, 0));
  });

  it("an imported or downloaded career that does not fit is refused and the slot is untouched", async () => {
    const a = await openTab();
    store(a).getState().createCareer(0, INPUT, 77);
    const other = structuredClone(store(a).getState().slots[0]!);
    other.identity.orgName = "Too big";
    full = true;
    expect(store(a).getState().adoptSave(0, other)).toBe(false);
    expect(store(a).getState().slots[0]!.identity.orgName).toBe("Immutable");
  });
});
