/**
 * v2.2.16: the match viewer's script. The picture must play the career's result: every goal of the
 * timeline, on its side, at its second, by its scorer; the user's side is always the viewer's team 1; the
 * plan and the players' numbers go in as habits only.
 */

import { describe, expect, it } from "vitest";
import type { GameResult, SeriesResult, TournamentTeam } from "@/engine/types";
import { buildGameTimeline } from "./matchTimeline";
import { buildViewerScript, tagOf, viewerArenaOf, viewerFieldColors, viewerSkill, viewerThemeOf } from "./viewerScript";
import { seasonYear } from "./development";
import { teamStyleFor } from "./styles";
import { MATCH_VIEWER } from "@/config/balance";

function team(id: string, name: string, extra: Partial<TournamentTeam> = {}): TournamentTeam {
  return {
    id,
    name,
    isUser: id === "user",
    region: "EU",
    rating: { avgPlayerOverall: 84, coachMod: 0, subMod: 0, orgMod: 0, chemMod: 0, specialMod: 0, difficultyShift: 0, total: 86 },
    chemistry: { raw: 0, max: 0, percent: 0, tier: "low", items: [] } as unknown as TournamentTeam["chemistry"],
    stats: { offense: 85, defense: 80, mechanics: 88, consistency: 80, experience: 80, clutch: 80 },
    specialIds: [],
    playerNames: [`${name} one`, `${name} two`, `${name} three`],
    orgId: id,
    ...extra,
  };
}

function fixture(aWon: boolean, w: number, l: number, overtime = false): { series: SeriesResult; game: GameResult } {
  const game: GameResult = {
    index: 1,
    winnerTeamId: aWon ? "user" : "opp",
    score: [w, l],
    overtime,
    deciding: false,
    notes: [],
    scorers: aWon ? { a: [w, 0, 0], b: [0, l, 0] } : { a: [0, 0, l], b: [w, 0, 0] },
  };
  return {
    game,
    series: { teamAId: "user", teamBId: "opp", games: [game], score: aWon ? [1, 0] : [0, 1], winnerTeamId: game.winnerTeamId, ratingDiff: 2, upset: false },
  };
}

describe("buildViewerScript", () => {
  const A = team("user", "Rocket Club");
  const B = team("opp", "Night Owls", {
    starters: [
      { ovr: 96, off: 97, def: 88, mech: 98, arch: "mechanical" },
      { ovr: 90, off: 85, def: 93, mech: 86, arch: "anchor" },
      { ovr: 88, off: 86, def: 84, mech: 90 },
    ],
    traits: [["hotHeaded"], [], ["decisive"]],
  });

  it("plays every goal of the timeline, the user's side as team 1", () => {
    for (const [aWon, w, l, ot] of [[true, 3, 1, false], [false, 4, 2, false], [true, 2, 1, true], [false, 1, 0, true]] as const) {
      const { series, game } = fixture(aWon, w, l, ot);
      const { script, flipped } = buildViewerScript({ series, game, roundKey: "sw:0", teamA: A, teamB: B, userSide: "a" });
      expect(flipped).toBe(true);
      expect(script.teams[1].name).toBe("Rocket Club");
      const timeline = buildGameTimeline(series, game, "sw:0");
      const goals = timeline.beats.filter((b) => b.kind === "goal");
      expect(script.goals).toHaveLength(goals.length);
      const userGoals = script.goals.filter((g) => g.team === 1).length;
      expect(userGoals).toBe(timeline.final[0]);
      expect(script.goals.length - userGoals).toBe(timeline.final[1]);
      for (const g of script.goals) {
        expect(g.scorer).toBeGreaterThanOrEqual(0);
        expect(g.scorer).toBeLessThan(3);
        if (!g.overtime) expect(g.at).toBeGreaterThan(0);
        if (!g.overtime) expect(g.at).toBeLessThan(300);
      }
      expect(script.goals.some((g) => g.overtime)).toBe(ot);
    }
  });

  it("keeps the sides when the user is B", () => {
    const { series, game } = fixture(true, 2, 0);
    const { script, flipped } = buildViewerScript({ series, game, roundKey: "po:1", teamA: B, teamB: A, userSide: "b" });
    expect(flipped).toBe(false);
    expect(script.teams[0].name).toBe("Night Owls");
    expect(script.teams[1].name).toBe("Rocket Club");
  });

  it("is the same script every time (the seed is the timeline's)", () => {
    const { series, game } = fixture(true, 3, 2);
    const one = buildViewerScript({ series, game, roundKey: "sw:2", teamA: A, teamB: B, userSide: "a" });
    const two = buildViewerScript({ series, game, roundKey: "sw:2", teamA: A, teamB: B, userSide: "a" });
    expect(two).toEqual(one);
  });

  it("carries the players' numbers, archetypes, traits and the plan as habits", () => {
    const { series, game } = fixture(true, 1, 0);
    const { script } = buildViewerScript({
      series,
      game,
      roundKey: "sw:0",
      teamA: { ...A, style: teamStyleFor([]) },
      teamB: B,
      userSide: "a",
      planA: { kickoff: "aggressive", game: "pressure", plays: "demos", mark: 0 },
      planB: { kickoff: "safe" },
    });
    const [owls, club] = script.teams;
    expect(club.risk).toBe(1);
    // R470: the two axes go in as they are, with how well the side plays each.
    const style = teamStyleFor([]);
    expect([club.game, club.plays]).toEqual(["pressure", "demos"]);
    expect(club.fit).toEqual({ game: style.game.fit.pressure, plays: style.plays.fit.demos });
    // The plan is the side's: its players keep only the habits of their own.
    expect(club.players.every((p) => p.habits === undefined)).toBe(true);
    // A side with no style of its own plays a normal game.
    expect([owls.game, owls.plays, owls.fit]).toEqual([undefined, undefined, undefined]);
    expect(club.mark).toBe(0);
    expect(owls.risk).toBe(-1);
    expect(owls.players[0].style).toBe("mechanic");
    expect(owls.players[0].skill).toBeCloseTo(viewerSkill(96));
    expect(owls.players[0].habits?.demos).toBeGreaterThan(0);
    expect(owls.players[1].style).toBe("anchor");
    expect(owls.players[2].attrs?.shooting).toBeGreaterThan(owls.players[2].attrs?.offense ?? 1);
    // Without starters the side reads its averages.
    expect(club.players[0].skill).toBeCloseTo(viewerSkill(84));
  });
});

describe("viewer helpers", () => {
  it("draws short tags", () => {
    expect(tagOf("FURIA")).toBe("FUR");
    expect(tagOf("G2")).toBe("G2");
    expect(tagOf("Gentle Mates")).toBe("GM");
    expect(tagOf("Rocket Club Academy")).toBe("RCA");
    expect(tagOf("Karmine")).toBe("KAR");
  });

  it("tells the overalls under 60 apart (the Player Career starts at 50)", () => {
    const climb = [46, 50, 55, 60, 70, 84, 98].map(viewerSkill);
    for (let i = 1; i < climb.length; i++) expect(climb[i]).toBeGreaterThan(climb[i - 1]);
    // From 60 up the scale is the one it always was, and it ends at both sides.
    expect([60, 79, 98, 105].map(viewerSkill)).toEqual([0, 0.5, 1, 1]);
    expect(viewerSkill(30)).toBe(viewerSkill(44));
  });

  it("plays a series in one map order, whatever its length", () => {
    // Night Stadium, Temple, Arc Dome, Park, Downtown, Neon District, Grand Stadium.
    expect([0, 1, 2, 3, 4, 5, 6].map((g) => viewerArenaOf(g))).toEqual([0, 4, 1, 3, 2, 5, 6]);
    expect(viewerArenaOf(9)).toBe(6);
  });
});

describe("viewerThemeOf (v2.2.4, each season's broadcast look)", () => {
  // Seasons found by year rather than hardcoded.
  const at = (year: number) => Array.from({ length: 20 }, (_, i) => i).find((i) => seasonYear(i) === year)!;
  const def = (year: number, extra: Record<string, unknown> = {}) => ({ seasonIndex: at(year), tier: "regional" as const, split: 1 as const, ...extra });

  it("gives each dataset season's official events its look, by split and for the Worlds", () => {
    expect(viewerThemeOf(def(2021))).toBe("s21");
    expect(viewerThemeOf(def(2022, { tier: "major" }))).toBe("s21");
    expect(viewerThemeOf(def(2023, { tier: "worlds" }))).toBe("s23");
    expect(viewerThemeOf(def(2024, { tier: "major", split: 2 }))).toBe("s24");
    expect(viewerThemeOf(def(2024, { tier: "worlds" }))).toBe("s24w");
    expect(viewerThemeOf(def(2025, { tier: "qualifier" }))).toBe("s25m1");
    expect(viewerThemeOf(def(2025, { tier: "major", split: 2 }))).toBe("s25m2");
    expect(viewerThemeOf(def(2025, { tier: "worlds" }))).toBe("s25w");
    expect(viewerThemeOf(def(2026, { tier: "major" }))).toBe("s26m1");
    expect(viewerThemeOf(def(2026, { split: 3 }))).toBe("s26m2");
    expect(viewerThemeOf(def(2026, { tier: "worlds" }))).toBe("s26w");
  });

  it("wears turquoise from the 2027 Kick-Off on, the league's events only", () => {
    expect(viewerThemeOf(def(2027, { tier: "qualifier", club: { kind: "kopen", phase: "swiss", group: 1 } }))).toBe("k27");
    expect(viewerThemeOf(def(2027, { tier: "major", club: { kind: "london" } }))).toBe("k27");
    expect(viewerThemeOf(def(2028, { tier: "worlds", club: { kind: "finale" } }))).toBe("k27");
    expect(viewerThemeOf(def(2029, { tier: "major" }))).toBe("k27");
    expect(viewerThemeOf(def(2027, { club: { kind: "series", region: "EU", stop: 1 } }))).toBe("default");
    expect(viewerThemeOf(def(2027, { club: { kind: "cup", region: "EU", round: 1 } }))).toBe("default");
  });

  it("keeps the default look for the unofficial and side events", () => {
    expect(viewerThemeOf(def(2026, { tier: "t3" }))).toBe("default");
    expect(viewerThemeOf(def(2024, { tier: "t2" }))).toBe("default");
    expect(viewerThemeOf(def(2027, { teamSize: 2 }))).toBe("default");
    expect(viewerThemeOf(def(2025, { tier: "major", endless: "legends" }))).toBe("default");
    expect(viewerThemeOf(null)).toBe("default");
  });

  it("paints the arena only for the 2026 Worlds and the 2027 league", () => {
    const classic = MATCH_VIEWER.hudThemes.default.teams;
    for (const id of Object.keys(MATCH_VIEWER.hudThemes) as (keyof typeof MATCH_VIEWER.hudThemes)[]) {
      const field = viewerFieldColors(id);
      if (id === "s26w" || id === "k27") expect(field).toEqual(MATCH_VIEWER.hudThemes[id].teams);
      else expect(field).toEqual(classic);
      for (const hex of MATCH_VIEWER.hudThemes[id].teams) expect(hex).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });

  it("keeps the 2027 turquoise off the arena at the online regionals (Miguel, 14/12)", () => {
    const classic = MATCH_VIEWER.hudThemes.default.teams;
    const k27 = MATCH_VIEWER.hudThemes.k27.teams;
    for (const kind of ["london", "finale"] as const) {
      const d = def(2027, { tier: "major", club: { kind } });
      expect(viewerThemeOf(d)).toBe("k27");
      expect(viewerFieldColors("k27", d)).toEqual(k27);
    }
    for (const kind of ["kopen", "lopen", "league", "chal", "chalpo"] as const) {
      const d = def(2027, { tier: "regional", club: { kind } });
      expect(viewerThemeOf(d)).toBe("k27");
      expect(viewerFieldColors("k27", d)).toEqual(classic);
    }
    expect(viewerFieldColors("k27", def(2028, { tier: "worlds" }))).toEqual(k27);
    expect(viewerFieldColors("k27", def(2028, { tier: "regional" }))).toEqual(classic);
    expect(viewerFieldColors("s26w", def(2026, { tier: "worlds" }))).toEqual(MATCH_VIEWER.hudThemes.s26w.teams);
  });
});
