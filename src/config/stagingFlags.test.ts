/**
 * v2.1.0-rc.2/rc.3: every Etapa 1 flag (Matchday styles, decisions and box
 * score, Mundo vivo) and, since v2.2, the Pro career are ON in the staging build only. The staging Worker
 * builds with NEXT_PUBLIC_NOINDEX=1; production, the playtest Worker, dev and
 * tests must keep them all OFF.
 */
import { afterEach, describe, expect, it, vi } from "vitest";

const FLAGS = ["matchdayStyles", "worldLife", "matchdayDecisions", "matchdayBoxScore", "realOrgStart", "board", "endlessVariety", "fanFeed", "lockerRoom", "mediaDays", "eventFormats"] as const; // v2.3 FEED, v2.3 LOCKER, v2.3 MEDIA, rc9 ENDGAME (eventFormats)
const PROBE_VARS = [
  "NEXT_PUBLIC_MATCHDAY_STYLES",
  "NEXT_PUBLIC_WORLD_LIFE",
  "NEXT_PUBLIC_MATCHDAY_DECISIONS",
  "NEXT_PUBLIC_MATCHDAY_BOXSCORE",
  "NEXT_PUBLIC_PRO_CAREER",
  "NEXT_PUBLIC_REAL_ORG_START",
  "NEXT_PUBLIC_BOARD",
  "NEXT_PUBLIC_ENDLESS_VARIETY",
  "NEXT_PUBLIC_FAN_FEED", // v2.3 FEED

  "NEXT_PUBLIC_LOCKER_ROOM",
  "NEXT_PUBLIC_MEDIA_DAYS", // v2.3 MEDIA
  "NEXT_PUBLIC_EVENT_FORMATS", // rc9 ENDGAME
];

type Build = { nodeEnv: string; noindex?: string; playtest?: string };

async function featuresFor(build: Build) {
  vi.resetModules();
  vi.stubEnv("NODE_ENV", build.nodeEnv);
  vi.stubEnv("NEXT_PUBLIC_NOINDEX", build.noindex ?? "");
  vi.stubEnv("NEXT_PUBLIC_PLAYTEST", build.playtest ?? "");
  for (const v of PROBE_VARS) vi.stubEnv(v, "");
  const { FEATURES } = await import("./balance");
  return { pro: FEATURES.proCareer, ...Object.fromEntries(FLAGS.map((f) => [f, FEATURES[f]])) };
}

const all = (on: boolean) => ({ pro: false, ...Object.fromEntries(FLAGS.map((f) => [f, on])) });

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("v2.2 FRENCH: frenchLocale is on in every build but the playtest; NEXT_PUBLIC_FRENCH=0 turns it off", () => {
  async function french(build: Build & { french?: string }) {
    vi.resetModules();
    vi.stubEnv("NODE_ENV", build.nodeEnv);
    vi.stubEnv("NEXT_PUBLIC_NOINDEX", build.noindex ?? "");
    vi.stubEnv("NEXT_PUBLIC_PLAYTEST", build.playtest ?? "");
    vi.stubEnv("NEXT_PUBLIC_FRENCH", build.french ?? "");
    return (await import("./balance")).FEATURES.frenchLocale;
  }
  it("follows the build", async () => {
    expect(await french({ nodeEnv: "development" })).toBe(true);
    expect(await french({ nodeEnv: "test" })).toBe(true);
    expect(await french({ nodeEnv: "production", noindex: "1" })).toBe(true);
    expect(await french({ nodeEnv: "production" })).toBe(true);
    expect(await french({ nodeEnv: "production", noindex: "1", playtest: "1" })).toBe(false);
    expect(await french({ nodeEnv: "production", french: "0" })).toBe(false);
  });
});

describe("2.1 release flags: production and staging; Pro career never", () => {
  it("are ON in a production build", async () => {
    expect(await featuresFor({ nodeEnv: "production" })).toEqual(all(true));
  });

  it("are OFF in the playtest build (it also sets NOINDEX)", async () => {
    expect(await featuresFor({ nodeEnv: "production", noindex: "1", playtest: "1" })).toEqual(all(false));
  });

  it("are OFF in dev and tests, even with NOINDEX", async () => {
    expect(await featuresFor({ nodeEnv: "development", noindex: "1" })).toEqual(all(false));
    expect(await featuresFor({ nodeEnv: "test" })).toEqual(all(false));
  });

  it("are ON in the staging build (NEXT_PUBLIC_NOINDEX=1)", async () => {
    expect(await featuresFor({ nodeEnv: "production", noindex: "1" })).toEqual(all(true));
  });

  it("match analytics' own idea of staging", async () => {
    vi.resetModules();
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_NOINDEX", "1");
    vi.stubEnv("NEXT_PUBLIC_PLAYTEST", "");
    const { analyticsEnvironment } = await import("@/lib/analytics");
    const { STAGING_BUILD } = await import("./balance");
    expect(analyticsEnvironment()).toBe("staging");
    expect(STAGING_BUILD).toBe(true);
  });
});

describe.each([
  ["clubEra", "NEXT_PUBLIC_CLUB_ERA"],
  ["matchViewer", "NEXT_PUBLIC_MATCH_VIEWER"],
] as const)("2.2 release flag: %s", (flag, override) => {
  async function enabled(build: Build & { enabled?: string }) {
    vi.resetModules();
    vi.stubEnv("NODE_ENV", build.nodeEnv);
    vi.stubEnv("NEXT_PUBLIC_NOINDEX", build.noindex ?? "");
    vi.stubEnv("NEXT_PUBLIC_PLAYTEST", build.playtest ?? "");
    vi.stubEnv(override, build.enabled ?? "");
    const { FEATURES } = await import("./balance");
    return FEATURES[flag];
  }

  it("is on in staging and production, off in the playtest, dev and tests", async () => {
    expect(await enabled({ nodeEnv: "production", noindex: "1" })).toBe(true);
    expect(await enabled({ nodeEnv: "production" })).toBe(true);
    expect(await enabled({ nodeEnv: "production", noindex: "1", playtest: "1" })).toBe(false);
    expect(await enabled({ nodeEnv: "development" })).toBe(false);
    expect(await enabled({ nodeEnv: "test" })).toBe(false);
  });

  it("can be enabled explicitly", async () => {
    expect(await enabled({ nodeEnv: "production", enabled: "1" })).toBe(true);
    expect(await enabled({ nodeEnv: "test", enabled: "1" })).toBe(true);
  });
});

describe("Player Career: on in every build since v2.4.0; off on the playtest", () => {
  async function player(build: Build & { force?: string }) {
    vi.resetModules();
    vi.stubEnv("NODE_ENV", build.nodeEnv);
    vi.stubEnv("NEXT_PUBLIC_NOINDEX", build.noindex ?? "");
    vi.stubEnv("NEXT_PUBLIC_PLAYTEST", build.playtest ?? "");
    vi.stubEnv("NEXT_PUBLIC_PLAYER_CAREER", build.force ?? "");
    return (await import("./balance")).FEATURES.playerCareer;
  }

  it("follows the build, and the variable forces it", async () => {
    expect(await player({ nodeEnv: "production" })).toBe(true);
    expect(await player({ nodeEnv: "production", force: "0" })).toBe(false);
    expect(await player({ nodeEnv: "production", playtest: "1", noindex: "1" })).toBe(false);
    expect(await player({ nodeEnv: "production", noindex: "1" })).toBe(true);
    expect(await player({ nodeEnv: "development" })).toBe(true);
    expect(await player({ nodeEnv: "production", force: "1" })).toBe(true);
    expect(await player({ nodeEnv: "production", noindex: "1", force: "0" })).toBe(false);
  });
});
