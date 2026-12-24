import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useCosmeticUnlocks } from "./cosmeticUnlockStore";
import { useProfileStore } from "./profileStore";

const GIFT = ["xmas-banner-snow-day", "xmas-title-north-pole-mvp"];
const base = useProfileStore.getState();
const queued = () => useCosmeticUnlocks.getState().queue.filter((id) => GIFT.includes(id)).sort();

describe("the Christmas 2026 gift pop-up", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-24T12:00:00Z"));
    useProfileStore.setState({ ...base, flags: { ...base.flags } });
    useCosmeticUnlocks.getState().clear();
  });
  afterEach(() => vi.useRealTimers());

  it("queues both items on the login, and not again on the next visit", () => {
    useProfileStore.getState().recordLogin();
    expect(queued()).toEqual(GIFT);
    useCosmeticUnlocks.getState().clear();
    useProfileStore.getState().recordLogin();
    expect(queued()).toEqual([]);
  });

  it("reaches a player whose login of the day was counted before the gift shipped", () => {
    useProfileStore.setState({ login: { lastDay: "2026-12-24", streak: 1, best: 1, total: 1 } });
    useProfileStore.getState().recordLogin();
    expect(Object.keys(useProfileStore.getState().cosmetics.owned)).toEqual(expect.arrayContaining(GIFT));
    expect(queued()).toEqual(GIFT);
  });
});
