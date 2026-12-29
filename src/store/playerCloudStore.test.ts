/**
 * Player Career cloud save (v2.4.12): the adapter over `cloudSlotStore`. The
 * rule and the orchestration are covered by the manager's tests; this covers
 * what is the player's own: its rows (4 to 7), its stamps, and what comes down.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createSave } from "@/engine/player/create";
import type { PlayerSave } from "@/engine/player/types";
import type { CloudSlotMeta } from "@/lib/careerCloud";
import { encodeSaveText } from "@/lib/saveCodec";

const h = vi.hoisted(() => ({
  fetchCareerMetas: vi.fn(),
  fetchCareerSave: vi.fn(),
  pushCareerSave: vi.fn(),
  deleteCareerSave: vi.fn(),
}));

vi.mock("@/lib/supabase", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/supabase")>()),
  accountsEnabled: true,
  ...h,
}));

import { useAccountStore } from "./accountStore";
import { resetPlayerCloudForTests, usePlayerCloudStore } from "./playerCloudStore";
import { playerActions, usePlayerStore } from "./playerStore";

const WHO = { country: "br", region: "SAM", archetype: "mechanical", origin: "grinder", color: "#1f52e0", diff: "normal", mentor: null } as const;

const made = (name: string, seed: number): PlayerSave => ({
  ...createSave({ ...WHO, name, seed, now: 1_000 }),
  savedAt: 1_000_000,
  seq: 1,
});

const metaOf = (row: number, s: PlayerSave, revision: number): CloudSlotMeta => ({
  slot: row,
  careerId: `p-${s.seed}-${s.createdAt}`,
  saveVersion: 1,
  seq: s.seq ?? 0,
  revision,
  savedAt: s.savedAt ?? 0,
  updatedAt: 1,
  deviceId: "other",
  summary: { orgName: s.me.name, seasonIndex: s.clock.s, day: s.clock.w * 10 + s.clock.step, ended: false },
});

const slots = () => usePlayerStore.getState().slots;
const cloud = () => usePlayerCloudStore.getState();
const settle = async () => {
  await cloud().ready();
  await new Promise((r) => setTimeout(r, 20));
};
const signIn = () => useAccountStore.setState({ session: { user: { id: "u1" } } as never, status: "signedIn" });

beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, String(v)),
    removeItem: (k: string) => void data.delete(k),
  });
  resetPlayerCloudForTests();
  useAccountStore.setState({ session: null, status: "signedOut" });
  usePlayerStore.setState({ slots: [null, null, null, null], activeSlot: null });
  for (const f of Object.values(h)) f.mockReset();
  h.fetchCareerMetas.mockResolvedValue({ status: "ok", slots: [] });
  h.pushCareerSave.mockResolvedValue({ status: "ok", revision: 1, updatedAt: 1 });
});

afterEach(() => {
  resetPlayerCloudForTests();
  vi.unstubAllGlobals();
});

describe("the player career in the account", () => {
  it("goes up to its own rows, after the manager's four", async () => {
    usePlayerStore.setState({ slots: [null, made("Kid", 7), null] });
    cloud().start();
    signIn();
    await settle();
    expect(h.pushCareerSave).toHaveBeenCalledTimes(1);
    expect(h.pushCareerSave.mock.calls[0][1]).toMatchObject({ slot: 5, careerId: "p-7-1000", summary: { orgName: "Kid" } });
    expect(cloud().slots[1].status).toBe("synced");
  });

  it("comes down on a device that has none, and the manager's rows are not its business", async () => {
    const theirs = made("From the PC", 9);
    h.fetchCareerMetas.mockResolvedValue({ status: "ok", slots: [metaOf(0, theirs, 1), metaOf(4, theirs, 2)] });
    h.fetchCareerSave.mockResolvedValue({ status: "ok", meta: metaOf(4, theirs, 2), payload: await encodeSaveText(JSON.stringify(theirs)) });
    cloud().start();
    signIn();
    await settle();
    expect(h.fetchCareerSave).toHaveBeenCalledWith("u1", 4);
    expect(slots()[0]?.me.name).toBe("From the PC");
    expect(slots()[0]?.savedAt).toBe(theirs.savedAt);
    expect(h.pushCareerSave).not.toHaveBeenCalled();
    expect(cloud().notice).toMatchObject({ kind: "restored", orgName: "From the PC" });
  });

  it("two different players live side by side", async () => {
    usePlayerStore.setState({ slots: [made("Phone", 1), null, null, null] });
    const theirs = made("PC", 2);
    h.fetchCareerMetas.mockResolvedValue({ status: "ok", slots: [metaOf(4, theirs, 1)] });
    h.fetchCareerSave.mockResolvedValue({ status: "ok", meta: metaOf(4, theirs, 1), payload: await encodeSaveText(JSON.stringify(theirs)) });
    cloud().start();
    signIn();
    await settle();
    expect(slots().map((x) => x?.me.name ?? null)).toEqual(["Phone", "PC", null, null]);
    expect(h.pushCareerSave.mock.calls[0][1]).toMatchObject({ slot: 5 });
  });

  it("every write of the career moves its stamp; only the clock of the time away does not", () => {
    playerActions.create(0, { ...WHO, name: "Kid" }, 5);
    const first = slots()[0]!;
    expect(first.seq).toBe(1);
    playerActions.setView({ speed: 2 });
    const second = slots()[0]!;
    expect(second.savedAt!).toBeGreaterThan(first.savedAt!);
    expect(second.seq).toBe(2);
    playerActions.liveAway();
    expect(slots()[0]!.savedAt).toBe(second.savedAt);
  });
});
