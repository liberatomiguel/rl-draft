import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { todayKey } from "@/lib/dailyPlan";
import {
  CLOCK_PATH,
  dayFloorOf,
  gameDay,
  gameNow,
  hasTrustedClock,
  readDateHeader,
  registerDayFloor,
  resetGameClockForTests,
  subscribeGameClock,
  syncGameClock,
  whenClockSettled,
} from "./gameClock";

// #374: the game day comes from our host's Date header; without one, the device
// day never goes back past the profile's latest day.

let floor: string | null = null;

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout"] });
  resetGameClockForTests();
  floor = null;
  registerDayFloor(() => floor);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.useRealTimers();
  resetGameClockForTests();
  registerDayFloor(null);
});

describe("dayFloorOf", () => {
  it("is the latest day the profile holds, across login, missions, Dailies and quiz days", () => {
    expect(dayFloorOf({})).toBeNull();
    expect(
      dayFloorOf({
        login: { lastDay: "2026-12-10" },
        missions: { daily: { key: "2026-12-12" } },
        dailyResults: { "2026-12-01": {}, "2026-12-13": {} },
        quiz: { results: { "2026-12-11": {} } },
      }),
    ).toBe("2026-12-13");
    expect(dayFloorOf({ login: { lastDay: null }, quiz: { results: { "2026-12-09": {} } } })).toBe("2026-12-09");
  });

  it("ignores anything that is not a day", () => {
    expect(dayFloorOf({ login: { lastDay: "garbage" }, dailyResults: { "9999": {}, "2026-12-02": {} } })).toBe("2026-12-02");
  });
});

describe("without a reading from the host", () => {
  it("uses the device day", () => {
    vi.setSystemTime(new Date("2026-12-14T09:30:00Z"));
    expect(hasTrustedClock()).toBe(false);
    expect(gameDay()).toBe("2026-12-14");
    expect(todayKey()).toBe("2026-12-14");
  });

  it("never goes back past the floor (a clock put back stays on the latest day)", () => {
    floor = "2026-12-14";
    vi.setSystemTime(new Date("2026-12-10T09:30:00Z"));
    expect(gameDay()).toBe("2026-12-14");
    expect(gameNow().toISOString()).toBe("2026-12-14T09:30:00.000Z"); // the floor's day at the device's hour
    expect(todayKey()).toBe("2026-12-14");
  });

  it("moves forward with the device once past the floor", () => {
    floor = "2026-12-14";
    vi.setSystemTime(new Date("2026-12-15T00:05:00Z"));
    expect(gameDay()).toBe("2026-12-15");
  });
});

describe("with a reading from the host", () => {
  it("follows the host's time, whatever the device says", () => {
    vi.setSystemTime(new Date("2026-12-14T09:00:00Z"));
    const perf = vi.spyOn(performance, "now").mockReturnValue(1_000);
    expect(readDateHeader("Mon, 14 Dec 2026 15:00:00 GMT", 900, 1_100)).toBe(true);
    expect(hasTrustedClock()).toBe(true);
    expect(gameDay()).toBe("2026-12-14");

    // The player moves the system date two days ahead, then a week back: nothing moves.
    vi.setSystemTime(new Date("2026-12-16T09:00:00Z"));
    expect(gameDay()).toBe("2026-12-14");
    vi.setSystemTime(new Date("2026-12-07T09:00:00Z"));
    expect(gameDay()).toBe("2026-12-14");

    // The page's own clock runs on: nine hours later the host's day has turned.
    perf.mockReturnValue(1_000 + 9 * 3_600_000);
    expect(gameDay()).toBe("2026-12-15");
  });

  it("wins over the floor (a profile holding a future day still plays today's Daily)", () => {
    floor = "2027-03-01";
    vi.spyOn(performance, "now").mockReturnValue(0);
    readDateHeader("Mon, 14 Dec 2026 15:00:00 GMT", 0, 0);
    expect(gameDay()).toBe("2026-12-14");
  });

  it("refuses a missing or implausible header", () => {
    expect(readDateHeader(null, 0, 0)).toBe(false);
    expect(readDateHeader("not a date", 0, 0)).toBe(false);
    expect(readDateHeader("Thu, 01 Jan 1970 00:00:00 GMT", 0, 0)).toBe(false);
    expect(hasTrustedClock()).toBe(false);
  });
});

describe("syncGameClock", () => {
  it("settles at once on the server / in Node (no window): device day", async () => {
    vi.useRealTimers();
    await syncGameClock();
    await whenClockSettled(10);
    expect(hasTrustedClock()).toBe(false);
  });

  it("reads the Date header of a HEAD request on our own origin, once for concurrent calls", async () => {
    vi.useRealTimers();
    vi.stubGlobal("window", {});
    const fetchMock = vi.fn(async () => ({ headers: new Headers({ date: "Mon, 14 Dec 2026 15:00:00 GMT" }) }));
    vi.stubGlobal("fetch", fetchMock);
    const heard = vi.fn();
    const stop = subscribeGameClock(heard);
    await Promise.all([syncGameClock(), syncGameClock(), whenClockSettled()]);
    stop();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url.startsWith(`${CLOCK_PATH}?`)).toBe(true);
    expect(init).toMatchObject({ method: "HEAD", cache: "no-store" });
    expect(heard).toHaveBeenCalledTimes(1);
    expect(hasTrustedClock()).toBe(true);
    expect(gameDay()).toBe("2026-12-14");
  });

  it("a failed request leaves the device day (with the floor) and still tells the listeners", async () => {
    vi.useRealTimers();
    vi.stubGlobal("window", {});
    vi.stubGlobal("fetch", vi.fn(async () => Promise.reject(new TypeError("offline"))));
    const heard = vi.fn();
    subscribeGameClock(heard);
    await syncGameClock();
    expect(hasTrustedClock()).toBe(false);
    expect(heard).toHaveBeenCalledTimes(1);
  });

  it("whenClockSettled gives up after its timeout", async () => {
    vi.stubGlobal("window", {});
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {}))); // never answers
    const done = vi.fn();
    void whenClockSettled(2_500).then(done);
    await vi.advanceTimersByTimeAsync(2_499);
    expect(done).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    expect(done).toHaveBeenCalled();
  });
});
