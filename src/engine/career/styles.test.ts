import { describe, expect, it } from "vitest";
import { CAREER_DEV, CAREER_GAME_PLAN as GP } from "@/config/balance";
import { createRng } from "@/lib/rng";
import type { GameStyleId, PlaysId, Stats, StyleKey, StylePick, TeamStyle, TournamentTeam } from "../types";
import { deriveAttrOffsets } from "./development";
import type { ArchetypeId } from "./types";
import {
  clubStyleFor,
  convertLegacyStyle,
  executionOf,
  fitIn,
  fitLevelOf,
  GAME_STYLES,
  gameStyleBeats,
  isTeamStyle,
  leanOfTrio,
  PLAYS,
  playsBeat,
  STYLE_KEYS,
  styleExecution,
  styleKeyBeats,
  styleMatchupBonus,
  teamStyleFor,
  type StylePlayer,
} from "./styles";

const flat = (v: number): Stats => ({ offense: v, defense: v, mechanics: v, consistency: v, experience: v, clutch: v });
const ARCHETYPES = ["mechanical", "anchor", "playmaker", "icecold", "veteranmind", "allround"];

function randomPlayer(rng: ReturnType<typeof createRng>, withArchetype: boolean): StylePlayer {
  const base = rng.int(72, 95);
  const stats = {} as Stats;
  for (const k of Object.keys(flat(0)) as (keyof Stats)[]) stats[k] = base + rng.int(-5, 5);
  return withArchetype ? { stats, archetype: rng.pick(ARCHETYPES) } : { stats };
}

const styleOf = (pick: StylePick, fit: number): TeamStyle => ({
  game: { natural: pick.game, fit: { pressure: fit, balanced: fit, counter: fit } },
  plays: { natural: pick.plays, fit: { demos: fit, passing: fit, solo: fit } },
});
const side = (id: string, pick: StylePick, fit: number) => ({ id, style: styleOf(pick, fit) }) as unknown as TournamentTeam;

describe("the two axes of a style (R470)", () => {
  it("each axis is a cycle of three: every style beats one and loses to one", () => {
    expect([...GAME_STYLES].sort()).toEqual(["balanced", "counter", "pressure"]);
    expect([...PLAYS].sort()).toEqual(["demos", "passing", "solo"]);
    expect(gameStyleBeats("pressure")).toBe("balanced");
    expect(gameStyleBeats("balanced")).toBe("counter");
    expect(gameStyleBeats("counter")).toBe("pressure");
    expect(playsBeat("demos")).toBe("passing");
    expect(playsBeat("passing")).toBe("solo");
    expect(playsBeat("solo")).toBe("demos");
    expect(new Set(STYLE_KEYS.map(styleKeyBeats)).size).toBe(6);
  });

  it("is deterministic and does not touch its input", () => {
    const rng = createRng(77);
    const players = [randomPlayer(rng, true), randomPlayer(rng, true), randomPlayer(rng, false)];
    const copy = JSON.parse(JSON.stringify(players));
    expect(teamStyleFor(players)).toEqual(teamStyleFor(copy));
    expect(players).toEqual(copy);
  });

  it("reads attributes against each player's own mean, so overall alone never picks a style", () => {
    const three = (v: number) => [{ stats: flat(v) }, { stats: flat(v) }, { stats: flat(v) }];
    expect(teamStyleFor(three(95))).toEqual(teamStyleFor(three(70)));
  });

  it("leans on the attributes and the archetype", () => {
    const wall = { stats: { ...flat(84), defense: 94 } };
    expect(leanOfTrio([wall, wall, wall]).game).toBe("counter");
    const hands = { stats: { ...flat(84), mechanics: 94 } };
    expect(leanOfTrio([hands, hands, hands]).plays).toBe("solo");
    for (const [archetype, keys] of Object.entries(GP.archetypeLean as Record<string, readonly StyleKey[]>)) {
      const lean = leanOfTrio([0, 1, 2].map(() => ({ stats: flat(85), archetype })));
      for (const key of keys) expect([lean.game, lean.plays]).toContain(key);
    }
  });

  it("keeps every fit in 0..1 and knows its own styles best under a better coach", () => {
    const rng = createRng(4242);
    for (let i = 0; i < 2000; i++) {
      const players = [randomPlayer(rng, i % 2 === 0), randomPlayer(rng, true), randomPlayer(rng, false)];
      const s = teamStyleFor(players, 0.4);
      const better = teamStyleFor(players, 0.9);
      for (const key of STYLE_KEYS) {
        expect(fitIn(s, key)).toBeGreaterThanOrEqual(0);
        expect(fitIn(s, key)).toBeLessThanOrEqual(1);
      }
      for (const key of GAME_STYLES) expect(s.game.fit[key]).toBeLessThanOrEqual(s.game.fit[s.game.natural]);
      for (const key of PLAYS) expect(s.plays.fit[key]).toBeLessThanOrEqual(s.plays.fit[s.plays.natural]);
      expect(better.game.fit[better.game.natural]).toBeGreaterThan(s.game.fit[s.game.natural]);
    }
  });

  it("spreads the world over both axes (no style dominates)", () => {
    // Real career players: the archetype mix of CAREER_DEV and development.ts's offsets.
    const rng = createRng(9100);
    const weights = Object.entries(CAREER_DEV.archetypeWeights as Record<string, number>);
    const total = weights.reduce((s, [, w]) => s + w, 0);
    const pickArchetype = () => {
      let u = rng.next() * total;
      for (const [id, w] of weights) if ((u -= w) < 0) return id;
      return weights[weights.length - 1][0];
    };
    const count = Object.fromEntries(STYLE_KEYS.map((s) => [s, 0])) as Record<StyleKey, number>;
    const n = 5000;
    for (let i = 0; i < n; i++) {
      const players = [0, 1, 2].map((j) => {
        const archetype = pickArchetype();
        const off = deriveAttrOffsets(`p${i}-${j}`, 9100, archetype as ArchetypeId);
        const s = flat(85);
        for (const k of Object.keys(s) as (keyof Stats)[]) s[k] += off[k];
        return { stats: s, archetype };
      });
      const lean = leanOfTrio(players);
      count[lean.game]++;
      count[lean.plays]++;
    }
    for (const key of STYLE_KEYS) {
      expect(count[key] / n, key).toBeGreaterThan(0.15);
      expect(count[key] / n, key).toBeLessThan(0.55);
    }
  });

  it("gives each axis's matchup to one side at most, never above its cap x fit", () => {
    for (const ga of GAME_STYLES) for (const gb of GAME_STYLES) for (const pa of PLAYS) for (const pb of PLAYS) {
      const a = side("a", { game: ga, plays: pa }, 1);
      const b = side("b", { game: gb, plays: pb }, 0.7);
      const gameA = gameStyleBeats(ga) === gb ? GP.matchupCap.game : 0;
      const playsA = playsBeat(pa) === pb ? GP.matchupCap.plays : 0;
      const gameB = gameStyleBeats(gb) === ga ? GP.matchupCap.game * 0.7 : 0;
      const playsB = playsBeat(pb) === pa ? GP.matchupCap.plays * 0.7 : 0;
      expect(styleMatchupBonus(a, b)).toBeCloseTo(gameA + playsA, 10);
      expect(styleMatchupBonus(b, a)).toBeCloseTo(gameB + playsB, 10);
      expect(gameA === 0 || gameB === 0).toBe(true);
      expect(playsA === 0 || playsB === 0).toBe(true);
    }
    const plain = { id: "c" } as TournamentTeam;
    const styled = side("a", { game: "pressure", plays: "demos" }, 1);
    expect(styleMatchupBonus(styled, plain)).toBe(0);
    expect(styleMatchupBonus(plain, styled)).toBe(0);
    expect(styleExecution(plain)).toBe(0);
  });

  it("uses the played style when a plan sets one", () => {
    const a = side("a", { game: "counter", plays: "solo" }, 1);
    a.style!.game.played = "pressure";
    expect(styleMatchupBonus(a, side("b", { game: "balanced", plays: "solo" }, 1))).toBeCloseTo(GP.matchupCap.game, 10);
  });

  it("a drilled side plays above its rating and one still learning under it", () => {
    expect(executionOf(GP.execPar)).toBeCloseTo(0, 10);
    expect(executionOf(1)).toBeGreaterThan(0);
    expect(executionOf(0.2)).toBeLessThan(0);
    expect(styleExecution(side("a", { game: "pressure", plays: "solo" }, 1))).toBeCloseTo(2 * executionOf(1), 10);
  });

  it("the club plays its own plan, each starter bringing his own proficiency", () => {
    const fits = (v: number) => Object.fromEntries(STYLE_KEYS.map((k) => [k, v])) as Record<StyleKey, number>;
    const s = clubStyleFor([fits(0.9), fits(0.6), fits(0.3)], { game: "counter", plays: "demos" });
    expect([s.game.natural, s.plays.natural]).toEqual(["counter", "demos"]);
    expect(s.game.fit.counter).toBeCloseTo(0.6, 3);
    // An empty seat knows nothing.
    expect(clubStyleFor([fits(0.9), fits(0.9)], { game: "counter", plays: "demos" }).game.fit.counter).toBeCloseTo(0.6, 3);
  });

  it("names a proficiency by the levels of balance.ts", () => {
    expect(fitLevelOf(0)).toBe(0);
    GP.levels.forEach((at, i) => {
      expect(fitLevelOf(at)).toBe(i + 1);
      expect(fitLevelOf(at - 0.001)).toBe(i);
    });
  });

  it("moves an event team saved with the five-style cycle to the two axes", () => {
    const fit = { pressure: 0.8, possession: 0.9, counter: 0.7, individual: 0.6, teamplay: 0.85 };
    for (const natural of Object.keys(fit)) {
      const s = convertLegacyStyle({ natural, fit });
      expect(isTeamStyle(s)).toBe(true);
      expect(GAME_STYLES).toContain(s!.game.natural as GameStyleId);
      expect(PLAYS).toContain(s!.plays.natural as PlaysId);
      for (const key of STYLE_KEYS) expect(fitIn(s!, key)).toBeGreaterThan(0);
    }
    expect(isTeamStyle({ natural: "pressure", fit })).toBe(false);
  });
});
