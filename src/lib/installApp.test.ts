import { describe, expect, it } from "vitest";
import { installPlatformOf, shouldOfferInstall } from "./installApp";

describe("the install card (v2.2.1)", () => {
  it("knows a phone from its user agent", () => {
    expect(installPlatformOf("Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/131 Mobile Safari/537.36")).toBe("android");
    expect(installPlatformOf("Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 Version/18.1 Mobile/15E148 Safari/604.1")).toBe("ios");
    // iPadOS reports a Mac; its touch screen gives it away. A real Mac and Windows get no card.
    expect(installPlatformOf("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.1 Safari/605.1.15", 5)).toBe("ios");
    expect(installPlatformOf("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.1 Safari/605.1.15", 0)).toBeNull();
    expect(installPlatformOf("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36")).toBeNull();
  });

  it("shows only on a phone, outside the installed app, not snoozed, to a player who has played", () => {
    const base = { platform: "android" as const, standalone: false, snoozed: false, played: true };
    expect(shouldOfferInstall(base)).toBe(true);
    expect(shouldOfferInstall({ ...base, platform: null })).toBe(false);
    expect(shouldOfferInstall({ ...base, standalone: true })).toBe(false);
    expect(shouldOfferInstall({ ...base, snoozed: true })).toBe(false);
    expect(shouldOfferInstall({ ...base, played: false })).toBe(false);
  });
});
