import { describe, expect, it } from "vitest";
import { kickoffBroadcastDay } from "./kickoffNotice";

describe("RLCS Club Kick-Off announcement window", () => {
  it.each([
    ["2026-12-09T18:00:00Z", null],
    ["2026-12-10T14:59:59Z", null],
    ["2026-12-10T15:00:00Z", "2026-12-10"],
    ["2026-12-11T02:30:00Z", "2026-12-10"],
    ["2026-12-11T03:00:00Z", null],
    ["2026-12-11T15:00:00Z", "2026-12-11"],
    ["2026-12-12T15:00:00Z", "2026-12-12"],
    ["2026-12-13T15:00:00Z", "2026-12-13"],
    ["2026-12-14T02:59:59Z", "2026-12-13"],
    ["2026-12-14T03:00:00Z", null],
    ["2026-12-14T15:00:00Z", null],
  ])("at %s uses the Brasília broadcast day %s", (time, day) => {
    expect(kickoffBroadcastDay(Date.parse(time))).toBe(day);
  });
});
