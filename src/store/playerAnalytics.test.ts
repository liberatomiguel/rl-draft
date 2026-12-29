/**
 * Player Career analytics: the events read off the writes (`playerAnalytics.ts`),
 * and the store sending them to a fake sink on the production host.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PC_RANK_MIN, PC_RANKS } from "@/config/playerCareer";
import { botSeason } from "@/engine/player/bot";
import { createSave } from "@/engine/player/create";
import { endTalk } from "@/engine/player/early";
import { retire } from "@/engine/player/legacy";
import type { PlayerSave } from "@/engine/player/types";
import { ANALYTICS_VISIT_GAP_MS, connectAnalytics, resetAnalyticsForTests, type TrackedEvent } from "@/lib/analytics";
import { catalogProblems } from "@/lib/analyticsCatalog";
import { drillCounts, endedEvent, playedEvent, playerEventsFor, playerIdOf, playerStepsFor, visitCounts, visitEvent } from "./playerAnalytics";
import { activePlayer, playerActions, usePlayerStore } from "./playerStore";

const NAME = "Zzkaique";
const INPUT = { name: NAME, country: "br", region: "SAM", archetype: "mechanical", origin: "grinder", color: "#f97316", diff: "normal", mentor: null } as const;
const fresh = (seed = 42): PlayerSave => createSave({ ...INPUT, seed, now: 0 });

describe("the events of a career, read off its writes", () => {
  const events: TrackedEvent[] = [];
  const steps: string[] = [];
  const s = fresh();
  let was = structuredClone(s);
  const read = () => {
    events.push(...playerEventsFor(was, s, undefined, 0));
    steps.push(...playerStepsFor(was, s));
    was = structuredClone(s);
  };
  for (let i = 0; i < 3; i++) botSeason(s, "good", read, read);
  read();

  it("every payload is in the catalogue, and none carries a name", () => {
    expect(events.length).toBeGreaterThan(5);
    for (const e of events) expect(catalogProblems(e.name, e.props), e.name).toEqual([]);
    const text = JSON.stringify(events);
    expect(text).not.toContain(NAME);
    for (const m of was.team?.mates ?? []) expect(text).not.toContain(m.n);
    if (was.team) expect(text).not.toContain(was.team.name);
  });

  it("one season event a season, one per chapter, and few in all", () => {
    expect(events.filter((e) => e.name === "player_season_completed").map((e) => e.props.seasonIndex)).toEqual([0, 1, 2]);
    const chapters = events.flatMap((e) => (e.name === "player_milestone" && e.props.kind === "chapter" ? [e.props.value] : []));
    expect(chapters).toEqual(Array.from({ length: was.path.ch - 1 }, (_, i) => i + 2));
    expect(events.length / 3).toBeLessThan(15);
    expect(new Set(events.map((e) => (e.props as { actionId: string }).actionId)).size).toBe(events.length);
  });

  it("each first time once, for a career that starts from zero", () => {
    expect([...steps].sort()).toEqual(["player_first_event", "player_first_game", "player_first_ranked", "player_first_team", "player_first_training", "player_first_week"]);
  });

  it("a career already past them sends none", () => {
    expect(playerStepsFor(was, structuredClone(was))).toEqual([]);
  });

  it("retiring is one event, not a chapter", () => {
    const end = structuredClone(was);
    retire(end);
    const out = playerEventsFor(was, end, undefined, 0);
    expect(out.map((e) => e.name)).toEqual(["player_ended"]);
    expect(catalogProblems("player_ended", out[0].props)).toEqual([]);
    expect(catalogProblems("player_ended", endedEvent(was, "deleted", 0))).toEqual([]);
    expect(playerEventsFor(end, { ...end, chair: { k: "closed" } }, undefined, 0)[0].props).toMatchObject({ kind: "managerPassed" });
  });

  it("the id is the career's own, the same in every event", () => {
    expect(playerIdOf(fresh(1))).not.toBe(playerIdOf(fresh(2)));
    expect(new Set(events.map((e) => (e.props as { careerId: string }).careerId))).toEqual(new Set([playerIdOf(s)]));
  });

  it("the day and the visit are in the catalogue", () => {
    expect(catalogProblems("player_played", playedEvent(was, 0))).toEqual([]);
    const top = structuredClone(was);
    top.me.q["2v2"].peak = PC_RANK_MIN["2v2"][PC_RANKS.length - 1];
    expect(playedEvent(top, 0).peakRank).toBe("ssl");
    const n = { actions: 4, ...drillCounts("beat", "ended", 0.7), ...drillCounts("dash", "left") };
    const v = visitEvent(was, n, "compete", 0);
    expect(catalogProblems("player_visit", v)).toEqual([]);
    expect(v).toMatchObject({ drills: "beat:1:70:0:0|dash:0:0:1:0", drillQuits: 1, area: "compete" });
    expect(visitEvent(was, n, "<b>", 0).area).toBe("home");
  });
});

describe("what a write adds to the visit", () => {
  it("purchases by kind, weeks, and nothing for a page seen", () => {
    const b = fresh();
    const a = structuredClone(b);
    expect(visitCounts(b, a, { k: "quiet" })).toEqual({});
    a.me.money -= 50;
    a.clock.w += 3;
    expect(visitCounts(b, a, { k: "spend", on: "Car" })).toEqual({ weeks: 3, spentCar: 50 });
  });
});

describe("the store", () => {
  let sent: { name: string; props: Record<string, unknown>; options?: unknown }[];
  const named = (name: string) => sent.filter((e) => e.name === name);
  let hide: () => void;

  beforeEach(() => {
    vi.useFakeTimers({ now: Date.UTC(2026, 11, 30, 12), toFake: ["Date"] });
    resetAnalyticsForTests();
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_NOINDEX", "");
    vi.stubEnv("NEXT_PUBLIC_PLAYTEST", "");
    vi.stubGlobal("window", { location: { hostname: "rocketdraft.app", href: "https://rocketdraft.app/player", pathname: "/player", hash: "#life/shop" } });
    sent = [];
    connectAnalytics({ capture: (name, props, options) => void sent.push({ name, props: { ...props }, options }) });
    usePlayerStore.setState({ slots: [null, null, null], activeSlot: null, alone: null, aloneTold: null });
    // Leaving the career sends what is counted, whatever the time since the last.
    hide = () => playerActions.select(null);
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.useRealTimers();
    resetAnalyticsForTests();
  });
  const later = (ms: number) => vi.setSystemTime(Date.now() + ms);
  const start = () => {
    playerActions.create(0, INPUT, 42);
    const s = structuredClone(activePlayer(usePlayerStore.getState())!);
    s.path.fresh = null;
    endTalk(s, 0);
    delete s.friend!.talk;
    usePlayerStore.setState({ slots: [s, null, null] });
  };

  it("creation: the event and the first step, with the career's id", () => {
    start();
    const id = playerIdOf(activePlayer(usePlayerStore.getState())!);
    expect(named("career_created")[0].props).toMatchObject({ start: "player", careerId: id });
    expect(named("onboarding_step").map((e) => e.props.step)).toEqual(["player_created"]);
  });

  it("one player_played a day", () => {
    start();
    playerActions.wake();
    playerActions.wake();
    expect(named("player_played")).toHaveLength(1);
    later(86_400_000);
    playerActions.wake();
    expect(named("player_played")).toHaveLength(2);
    expect(named("player_played")[1].props).toMatchObject({ careerDays: 1, awayHours: null });
  });

  it("a training and a ranked night make two first times and one visit", () => {
    start();
    playerActions.drilled("combo", "ended", 0.8);
    playerActions.play({ a: "train", p: "freeplay" }, 0.8);
    later(60_000);
    playerActions.sit("ranked", { q: "2v2" });
    playerActions.sessionGame();
    playerActions.simSession();
    expect(named("onboarding_step").map((e) => e.props.step)).toEqual(expect.arrayContaining(["player_first_training", "player_first_game", "player_first_ranked"]));
    expect(named("player_visit")).toHaveLength(0);
    hide();
    const [v] = named("player_visit");
    expect(v.props).toMatchObject({ trainHand: 1, drills: "combo:1:80:0:0", rankedNights: 1, gamesPlayed: 1, activeSec: 60, area: "life" });
    expect(v.props.ranked2v2).toBe(1 + (v.props.gamesSimmed as number));
    expect(v.options).toEqual({ send_instantly: true, transport: "sendBeacon" });
  });

  it("nothing done, nothing sent; deleting a career says where it stopped", () => {
    start();
    hide();
    expect(named("player_visit")).toHaveLength(0);
    playerActions.remove(0);
    expect(named("player_ended")[0].props).toMatchObject({ reason: "deleted", chapter: 1 });
  });

  it("every event the store sent is in the catalogue", () => {
    start();
    playerActions.wake();
    playerActions.play({ a: "train", p: "freeplay" }, 0.5);
    playerActions.skip(3);
    hide();
    for (const e of sent) {
      const own = { ...e.props };
      for (const k of ["release", "balanceVersion", "schemaVersion", "season", "environment", "locale", "sampleWeight", "sampleBucket", "gameMode"]) delete own[k];
      expect(catalogProblems(e.name, own), e.name).toEqual([]);
    }
    expect(ANALYTICS_VISIT_GAP_MS).toBeGreaterThan(60_000);
  });

  it("silent off the production host", () => {
    resetAnalyticsForTests();
    vi.stubGlobal("window", { location: { hostname: "staging.rocketdraft.app", href: "", pathname: "/player", hash: "" } });
    connectAnalytics({ capture: (name, props) => void sent.push({ name, props: { ...props } }) });
    start();
    playerActions.play({ a: "train", p: "freeplay" }, 0.5);
    hide();
    expect(sent).toEqual([]);
  });
});
