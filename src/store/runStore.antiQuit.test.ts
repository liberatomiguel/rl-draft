/**
 * v2.2.5 anti-quit (DESIGN-DECISIONS #369): once a round of the tournament has
 * been played, leaving the run (Home, reset, starting another run) no longer
 * discards it. The remaining rounds are played out and the run is recorded
 * exactly as if the player had played on, so quitting after a lost series
 * gains nothing. Before the first round a reset stays a free fresh draft.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { neededKinds, slotsForKind } from "@/engine/draft";
import { todayKey } from "@/lib/dailyPlan";
import { useProfileStore } from "./profileStore";
import { tournamentBegun, useRunStore } from "./runStore";

const store = () => useRunStore.getState();
const run = () => store().run!;
const profile = () => useProfileStore.getState();
const PROFILE0 = useProfileStore.getState();

beforeEach(() => {
  useRunStore.setState({ run: null });
  useProfileStore.setState(PROFILE0, true);
});

function draftThrough(): void {
  for (let i = 0; i < 200 && run().phase === "draft"; i++) {
    const { draft } = run();
    const fits = (kind: Parameters<typeof slotsForKind>[0]) => slotsForKind(kind).some((s) => !draft.roster[s]);
    const cards = (draft.offer?.cards ?? []).filter((c) => c.availability === "available" && fits(c.kind));
    const need = neededKinds(draft.roster, draft.mode);
    const pick = cards.find((c) => need.includes(c.kind)) ?? cards[0];
    if (!pick) {
      store().reroll();
      continue;
    }
    store().pickCard(pick, slotsForKind(pick.kind).find((s) => !draft.roster[s])!);
  }
  expect(run().phase).toBe("review");
}

function startClassic(): string {
  store().startRun({ mode: "classic", difficulty: "hard", showOverall: false, regionLock: null });
  draftThrough();
  store().startTournament();
  return run().runId;
}

const recorded = (runId: string) => profile().runHistory.find((e) => e.runId === runId);

describe("anti-quit: a begun tournament is settled, not dropped", () => {
  it("a reset during the draft or before the first round stays free", () => {
    store().startRun({ mode: "classic", difficulty: "hard", showOverall: false, regionLock: null });
    const draftId = run().runId;
    store().restartRun();
    expect(recorded(draftId)).toBeUndefined();

    const id = startClassic();
    expect(tournamentBegun(run())).toBe(false);
    store().restartRun();
    expect(recorded(id)).toBeUndefined();
    expect(profile().runsCompleted).toBe(PROFILE0.runsCompleted);
    expect(run().phase).toBe("draft");
  });

  it("a reset after a round records the run, then starts a new draft", () => {
    const id = startClassic();
    store().playRound();
    expect(tournamentBegun(run())).toBe(true);
    store().restartRun();
    expect(recorded(id)).toBeDefined();
    expect(profile().runsCompleted).toBe(PROFILE0.runsCompleted + 1);
    expect(profile().season.runs).toBe(PROFILE0.season.runs + 1);
    expect(run().runId).not.toBe(id);
    expect(run().phase).toBe("draft");
  });

  it("leaving the run (clearRun, the Home / route guard path) records the same result as playing on", () => {
    const id = startClassic();
    store().playRound();
    // Both stores update immutably: the current references are snapshots.
    const runAfterRound = run();
    const profileAfterRound = useProfileStore.getState();

    // Path A: play on to the end.
    for (let i = 0; i < 40 && run().tournament!.stage !== "finished"; i++) store().playRound();
    store().finishRun();
    const played = { placement: recorded(id)!.placement, mmr: profile().mmr, xp: profile().xp };

    // Path B: the same moment, the player leaves instead.
    useRunStore.setState({ run: runAfterRound });
    useProfileStore.setState(profileAfterRound, true);
    store().clearRun();
    expect(store().run).toBeNull();
    expect({ placement: recorded(id)!.placement, mmr: profile().mmr, xp: profile().xp }).toStrictEqual(played);
  });

  it("starting another run over a begun tournament records it first", () => {
    const id = startClassic();
    store().playRound();
    store().startRun({ mode: "quick", difficulty: "easy", showOverall: true, regionLock: null });
    expect(recorded(id)).toBeDefined();
    expect(run().mode).toBe("quick");
  });

  it("a begun Daily is recorded on reset and cannot be replayed today", () => {
    store().startDailyRun();
    draftThrough();
    store().startTournament();
    store().playRound();
    store().restartRun();
    expect(profile().dailyResults[todayKey()]).toBeDefined();
    expect(run().phase).toBe("results");
    store().startDailyRun();
    expect(run().phase).toBe("results");
  });
});

describe("a classic tournament draws fresh randomness when it starts (#371)", () => {
  afterEach(() => vi.restoreAllMocks());

  /** Start the same reviewed draft twice, the entropy source returning `a` then `b`. */
  function twice(mode: "classic" | "daily", a: number, b: number): [number, number] {
    if (mode === "classic") {
      store().startRun({ mode: "classic", difficulty: "hard", showOverall: false, regionLock: null });
    } else {
      store().startDailyRun();
    }
    draftThrough();
    const reviewed = run();
    const out: number[] = [];
    for (const value of [a, b]) {
      vi.spyOn(globalThis.crypto, "getRandomValues").mockImplementation((arr) => {
        (arr as Uint32Array)[0] = value;
        return arr;
      });
      useRunStore.setState({ run: reviewed });
      store().startTournament();
      out.push(run().rngState);
      vi.restoreAllMocks();
    }
    return [out[0], out[1]];
  }

  it("the reviewed draft no longer decides the tournament: two starts differ", () => {
    const [first, second] = twice("classic", 11, 987654321);
    expect(first).not.toBe(second);
  });

  it("the Daily stays the same run for everyone (no fresh randomness)", () => {
    const [first, second] = twice("daily", 11, 987654321);
    expect(first).toBe(second);
  });
});
