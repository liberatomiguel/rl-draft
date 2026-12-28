/**
 * BALANCE_VERSION is hand-bumped by every tuning commit (OBS-01, DESIGN-
 * DECISIONS #145): analytics sends it as `balanceVersion`, so data splits
 * across retunes inside one release. This fingerprint of every balance.ts
 * export (values, and functions by their source; FEATURES excepted, it reads
 * the build's env) fails the suite when a value changes without the bump.
 *
 * When it fails, the message names the fix: add 1 to BALANCE_VERSION in
 * balance.ts and paste the printed FINGERPRINT here, in the same commit.
 */
import { describe, expect, it } from "vitest";
import * as balance from "./balance";

const FINGERPRINT = { balanceVersion: 85, hash: "7b4db3c6" }; // 85 = v2.4.0-rc.22 the opening knockout, the Season 2 rating table, the Legacy note (R480, #442, #443). 84 = v2.4.0-rc.14 Friends League countdowns of 3 s at most (#434). 83 = v2.4.0-rc.11 the career game plan on two axes and the training week (R470, R471, R472). 82 = v2.3.14 OCE Legacy rivals (#406). 81 = v2.3.7 rerolls 5, the matchup before game 1, the chat burst. 80 = v2.3.7 Friends League back to the round after a series, live scores. 79 = v2.3.6 Friends League boards of the same level and the room chat. 78 = v2.3.5 Friends League 5 s between games and the skip votes. 77 = v2.3.2 Hall of Fame tiers rarer, Legacy Orgs at the rare rate and from Silver, rank special chance x0.8. 76 = v2.3 Friends League round 5 (the three-minute draft). 75 = v2.3 Friends League round 4 (the lobby, the timed draft, the load gate). 74: v2.2.16 tiers + v2.3 Friends League. 73: v2.2.16 Hall of Fame + Legacy Org tiers. 72: v2.2.11 post-Kick-Off review and tournament MVP potential. 71: R451 the org-mode calibration. 70: v2.2.4 the RLCS 2027 viewer colours. 69: v2.3.0-rc.14 highlights at 1x. 68: v2.3.0-rc.11 skip pacing and the plan board. 67: v2.3.0-rc.6 the match viewer (MATCH_VIEWER). 66: v2.3.0-rc.5 the Cup's fixed bracket (R438). 65: v2.3.0-rc.4 club era fixes (R361-R436). 64: v2.3.0-rc.3 regional pyramid + preparation (R317-R360). 63: Specialist/Breakout rarities. 62: club era (R268-R276, worlds2026 recap) + R295 club prize lift and leaderboard curve + R313 league tables

/** Stable text of any value: sorted keys, functions by their whitespace-free source. */
function canon(value: unknown): string {
  if (typeof value === "function") return `fn:${String(value).replace(/\s+/g, "")}`;
  if (typeof value === "number") return `n:${Object.is(value, -0) ? "-0" : String(value)}`;
  if (value === null || typeof value !== "object") return JSON.stringify(value) ?? String(value);
  if (value instanceof Map) return `map:${canon([...value.entries()])}`;
  if (value instanceof Set) return `set:${canon([...value.values()])}`;
  if (Array.isArray(value)) return `[${value.map(canon).join(",")}]`;
  const obj = value as Record<string, unknown>;
  return `{${Object.keys(obj)
    .sort()
    .map((k) => `${JSON.stringify(k)}:${canon(obj[k])}`)
    .join(",")}}`;
}

/** FNV-1a, 32 bits, hex. */
function fnv1a(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

describe("BALANCE_VERSION (hand-bumped with every tuning change)", () => {
  it("matches the fingerprint of balance.ts", () => {
    const { BALANCE_VERSION, FEATURES: _features, STAGING_BUILD: _staging, RELEASE_BUILD: _release, ...tuned } = balance;
    void _features;
    void _release;
    void _staging;
    const hash = fnv1a(canon(tuned));
    const changed = hash !== FINGERPRINT.hash;
    const next = changed && BALANCE_VERSION === FINGERPRINT.balanceVersion ? BALANCE_VERSION + 1 : BALANCE_VERSION;
    const fix =
      next !== BALANCE_VERSION
        ? `balance.ts changed: set BALANCE_VERSION = ${next} in balance.ts and FINGERPRINT = ${JSON.stringify({ balanceVersion: next, hash })} here`
        : `set FINGERPRINT = ${JSON.stringify({ balanceVersion: BALANCE_VERSION, hash })} here`;
    expect({ balanceVersion: BALANCE_VERSION, hash }, fix).toEqual(FINGERPRINT);
  });

  it("is a positive integer", () => {
    expect(Number.isInteger(balance.BALANCE_VERSION) && balance.BALANCE_VERSION > 0).toBe(true);
  });
});
