/**
 * v2.2.5 (DESIGN-DECISIONS #372): a progress reset done by moderation on the
 * server sticks. A synced profile with a newer `resetAt` replaces what this
 * device held instead of being merged with it, and the stamp survives the
 * player's own reset so it is not applied twice.
 */
import { beforeEach, describe, expect, it } from "vitest";
import { toDurable } from "@/lib/profileSync";
import { useProfileStore } from "./profileStore";

const profile = () => useProfileStore.getState();
const PROFILE0 = useProfileStore.getState();
const RESET = "2026-12-13T21:00:00.000Z";

beforeEach(() => {
  useProfileStore.setState(PROFILE0, true);
});

describe("server reset (#372)", () => {
  it("a newer stamp replaces the device's progress, including fields the synced copy lacks", () => {
    useProfileStore.setState({
      xp: 3_000_000,
      runsCompleted: 2897,
      podiums: 900,
      nationalDiscovered: { arg: "2026-12-12T00:00:00.000Z" },
      regionTitles: { NA: 40 },
    });
    const fresh = { ...toDurable(PROFILE0), resetAt: RESET };
    delete (fresh as Partial<typeof fresh>).nationalDiscovered;
    delete (fresh as Partial<typeof fresh>).regionTitles;
    profile().hydrateDurable(fresh);
    expect(profile().resetAt).toBe(RESET);
    expect(profile().xp).toBe(0);
    expect(profile().runsCompleted).toBe(0);
    expect(profile().podiums).toBe(0);
    expect(profile().nationalDiscovered).toEqual({});
    expect(profile().regionTitles).toEqual({});
  });

  it("once applied, the same stamp merges as usual (progress after the reset is kept)", () => {
    profile().hydrateDurable({ ...toDurable(PROFILE0), resetAt: RESET });
    useProfileStore.setState({ runsCompleted: 4, regionTitles: { EU: 1 } });
    profile().hydrateDurable({ ...toDurable(profile()), runsCompleted: 4 });
    expect(profile().runsCompleted).toBe(4);
    expect(profile().regionTitles).toEqual({ EU: 1 });
  });

  it("the player's own reset keeps the stamp", () => {
    profile().hydrateDurable({ ...toDurable(PROFILE0), resetAt: RESET });
    useProfileStore.setState({ xp: 500 });
    profile().resetAll();
    expect(profile().xp).toBe(0);
    expect(profile().resetAt).toBe(RESET);
    expect(toDurable(profile()).resetAt).toBe(RESET);
  });
});
