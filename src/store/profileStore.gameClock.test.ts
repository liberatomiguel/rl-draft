import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { todayKey } from "@/lib/dailyPlan";
import { readDateHeader, resetGameClockForTests } from "@/lib/gameClock";
import { selectDailyStreak, useProfileStore } from "./profileStore";
import { useRewardToasts } from "./rewardToastStore";
import { useRunStore } from "./runStore";

// #374 through the real stores: moving the device's date neither replays a Daily,
// nor starts missions over, nor counts logins.

const at = (iso: string) => vi.setSystemTime(new Date(iso));

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  resetGameClockForTests();
  useProfileStore.getState().resetAll();
  useRunStore.setState({ run: null });
  useRewardToasts.setState({ queue: [], loginModal: null });
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
  resetGameClockForTests();
});

describe("game clock in the profile and run stores (#374)", () => {
  it("a clock put back stays on the latest day: no login, no new missions, today's Daily", () => {
    at("2026-12-14T12:00:00Z");
    const first = useProfileStore.getState().recordLogin();
    expect(first.counted).toBe(true);
    useProfileStore.getState().rollMissions();
    const missions = useProfileStore.getState().missions;
    expect(missions.daily?.key).toBe("2026-12-14");
    const xp = useProfileStore.getState().xp;

    at("2026-12-10T12:00:00Z");
    expect(todayKey()).toBe("2026-12-14");
    expect(useProfileStore.getState().recordLogin().counted).toBe(false);
    useProfileStore.getState().rollMissions();
    expect(useProfileStore.getState().missions).toBe(missions);
    expect(useProfileStore.getState().xp).toBe(xp);
    useRunStore.getState().startDailyRun();
    expect(useRunStore.getState().run?.daily?.date).toBe("2026-12-14");

    // The real next day still counts and rolls.
    useRunStore.setState({ run: null });
    at("2026-12-15T08:00:00Z");
    const next = useProfileStore.getState().recordLogin();
    expect(next).toMatchObject({ counted: true, streak: 2 });
    useProfileStore.getState().rollMissions();
    expect(useProfileStore.getState().missions.daily?.key).toBe("2026-12-15");
  });

  it("with the host's time, the device's date does not matter", () => {
    at("2027-01-20T12:00:00Z"); // the device is five weeks ahead
    vi.spyOn(performance, "now").mockReturnValue(0);
    readDateHeader("Mon, 14 Dec 2026 15:00:00 GMT", 0, 0);
    expect(todayKey()).toBe("2026-12-14");
    useProfileStore.getState().recordLogin();
    useProfileStore.getState().rollMissions();
    expect(useProfileStore.getState().login.lastDay).toBe("2026-12-14");
    expect(useProfileStore.getState().missions.daily?.key).toBe("2026-12-14");
    expect(useProfileStore.getState().missions.weekly?.key).toBe("2026-W51");
    useRunStore.getState().startDailyRun();
    expect(useRunStore.getState().run?.daily?.date).toBe("2026-12-14");
  });

  it("the Daily streak (a board column) counts back from the game day, not the device's", () => {
    const champion = { placement: "champion" } as never;
    useProfileStore.setState({ dailyResults: { "2026-12-13": champion, "2026-12-14": champion } });
    at("2026-12-01T12:00:00Z"); // clock put back: the floor is the latest Daily, 14/12
    expect(selectDailyStreak(useProfileStore.getState())).toBe(2);
    at("2026-12-25T12:00:00Z"); // clock moved ahead, no host reading: the streak is broken, not inflated
    expect(selectDailyStreak(useProfileStore.getState())).toBe(0);
  });
});
